// deno-lint-ignore-file no-explicit-any
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { serve } from 'https://deno.land/std@0.224.0/http/server.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const POSITIVE_WORDS = [
  'beat', 'bull', 'bullish', 'buy', 'growth', 'upside', 'upgrade', 'strong', 'profit', 'positive', 'breakout', 'moon',
]
const NEGATIVE_WORDS = [
  'bear', 'bearish', 'sell', 'downgrade', 'miss', 'weak', 'loss', 'negative', 'drop', 'dump', 'crash',
]

const scoreText = (text: string) => {
  const normalized = text.toLowerCase()
  let score = 0
  for (const word of POSITIVE_WORDS) {
    if (normalized.includes(word)) score += 1
  }
  for (const word of NEGATIVE_WORDS) {
    if (normalized.includes(word)) score -= 1
  }
  if (score > 0) return { score, label: 'positive' as const }
  if (score < 0) return { score, label: 'negative' as const }
  return { score: 0, label: 'neutral' as const }
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { symbol } = await req.json()
    if (!symbol || typeof symbol !== 'string') {
      return new Response(JSON.stringify({ error: 'Symbol is required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const normalizedSymbol = symbol.trim().toUpperCase()
    const query = `${normalizedSymbol} stock`
    const url = `https://www.reddit.com/search.json?q=${encodeURIComponent(query)}&limit=25&sort=new`

    const response = await fetch(url, {
      headers: {
        'User-Agent': 'stock-analyzer/1.0',
        'Accept': 'application/json',
      },
    })

    if (!response.ok) {
      const errorText = await response.text()
      if (response.status === 403 || response.status === 429) {
        const data = {
          posts: [],
          summary: {
            totalPosts: 0,
            positiveCount: 0,
            negativeCount: 0,
            neutralCount: 0,
            avgSentimentScore: 0,
          },
          note: 'Reddit blocked the request; returning empty sentiment.',
        }
        return new Response(JSON.stringify({ data }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        })
      }
      throw new Error(`Reddit search failed: ${response.status} ${errorText.slice(0, 200)}`)
    }

    const rawText = await response.text()
    let json: any
    try {
      json = JSON.parse(rawText)
    } catch (_error) {
      throw new Error(`Reddit response was not valid JSON: ${rawText.slice(0, 200)}`)
    }
    const posts = (json?.data?.children ?? []).map((child: any) => {
      const post = child?.data ?? {}
      const textContent = `${post.title ?? ''} ${post.selftext ?? ''}`
      const sentiment = scoreText(textContent)
      return {
        title: post.title ?? '',
        content: post.selftext ?? '',
        url: `https://www.reddit.com${post.permalink ?? ''}`,
        subreddit: post.subreddit ?? '',
        upvotes: post.ups ?? 0,
        commentCount: post.num_comments ?? 0,
        sentimentScore: sentiment.score,
        sentimentLabel: sentiment.label,
        createdAt: post.created_utc ? new Date(post.created_utc * 1000).toISOString() : new Date().toISOString(),
      }
    })

    const summary = posts.reduce(
      (acc: any, post: any) => {
        acc.totalPosts += 1
        if (post.sentimentLabel === 'positive') acc.positiveCount += 1
        if (post.sentimentLabel === 'negative') acc.negativeCount += 1
        if (post.sentimentLabel === 'neutral') acc.neutralCount += 1
        acc.avgSentimentScore += post.sentimentScore
        return acc
      },
      {
        totalPosts: 0,
        positiveCount: 0,
        negativeCount: 0,
        neutralCount: 0,
        avgSentimentScore: 0,
      },
    )

    if (summary.totalPosts > 0) {
      summary.avgSentimentScore = summary.avgSentimentScore / summary.totalPosts
    }

    const data = { posts, summary }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const serviceRoleKey = Deno.env.get('SERVICE_ROLE_KEY')

    if (supabaseUrl && serviceRoleKey) {
      const supabase = createClient(supabaseUrl, serviceRoleKey)
      await supabase.from('reddit_sentiment').insert({
        stock_symbol: normalizedSymbol,
        total_posts: summary.totalPosts,
        positive_count: summary.positiveCount,
        negative_count: summary.negativeCount,
        neutral_count: summary.neutralCount,
        avg_sentiment_score: summary.avgSentimentScore,
        top_posts: posts.slice(0, 10),
      })
    }

    return new Response(JSON.stringify({ data }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error'
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
