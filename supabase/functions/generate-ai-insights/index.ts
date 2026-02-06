// deno-lint-ignore-file no-explicit-any
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { serve } from 'https://deno.land/std@0.224.0/http/server.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))

const heuristicInsights = (stockData: any, redditSentiment: any) => {
  const priceChangePercent = Number(stockData?.priceChangePercent ?? 0)
  const sentiment = Number(redditSentiment?.summary?.avgSentimentScore ?? 0)
  const signal = priceChangePercent / 4 + sentiment * 2

  let recommendation = 'Hold'
  if (signal >= 3) recommendation = 'Strong Buy'
  else if (signal >= 1.5) recommendation = 'Buy'
  else if (signal <= -3) recommendation = 'Strong Sell'
  else if (signal <= -1.5) recommendation = 'Sell'

  const confidencePercent = clamp(Math.round(55 + Math.abs(signal) * 10), 40, 90)

  const keyFactors = [
    `Price change ${priceChangePercent.toFixed(2)}% over the latest session`,
    `Reddit sentiment score ${sentiment.toFixed(2)} based on recent posts`,
    `Market cap ${stockData?.marketCap ? `$${(stockData.marketCap / 1e9).toFixed(1)}B` : 'not available'}`,
  ]

  const riskAssessment = priceChangePercent < -3
    ? 'Recent downside momentum increases near-term risk. Consider tighter risk controls.'
    : priceChangePercent > 3
    ? 'Momentum is positive, but elevated volatility can reverse quickly.'
    : 'Mixed signals indicate moderate risk and the need for confirmation.'

  const summary = `${recommendation} based on price action and community sentiment.`
  const detailedAnalysis = `The stock is showing a ${priceChangePercent.toFixed(2)}% move with a sentiment score of ${sentiment.toFixed(2)}. ` +
    `This combination suggests ${recommendation.toLowerCase()} conditions. Monitor earnings, macro news, and sentiment shifts for confirmation.`

  return {
    recommendation,
    confidencePercent,
    summary,
    detailedAnalysis,
    keyFactors,
    riskAssessment,
    priceTarget: stockData?.currentPrice
      ? Math.round(stockData.currentPrice * (1 + (signal / 100)) * 100) / 100
      : null,
    insightType: 'heuristic',
  }
}

const generateWithOpenAI = async (stockData: any, redditSentiment: any, apiKey: string) => {
  const prompt = `You are a market analyst. Using the JSON input below, return ONLY valid JSON with keys: recommendation (Strong Buy/Buy/Hold/Sell/Strong Sell), confidenceScore (0-100), summary, detailedAnalysis, keyFactors (array of strings), riskAssessment, priceTarget (number or null), insightType.
\nInput: ${JSON.stringify({ stockData, redditSentiment })}`

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
    }),
  })

  if (!response.ok) {
    throw new Error(`OpenAI request failed: ${response.status}`)
  }

  const json = await response.json()
  const content = json?.choices?.[0]?.message?.content
  if (!content) {
    throw new Error('OpenAI response missing content')
  }

  const parsed = JSON.parse(content)
  return {
    recommendation: parsed.recommendation,
    confidencePercent: Number(parsed.confidenceScore),
    summary: parsed.summary,
    detailedAnalysis: parsed.detailedAnalysis,
    keyFactors: parsed.keyFactors,
    riskAssessment: parsed.riskAssessment,
    priceTarget: parsed.priceTarget ?? null,
    insightType: parsed.insightType ?? 'openai',
  }
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { stockData, redditSentiment } = await req.json()
    if (!stockData) {
      return new Response(JSON.stringify({ error: 'stockData is required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const apiKey = Deno.env.get('OPENAI_API_KEY')
    let insights

    try {
      if (apiKey) {
        insights = await generateWithOpenAI(stockData, redditSentiment, apiKey)
      } else {
        insights = heuristicInsights(stockData, redditSentiment)
      }
    } catch (_error) {
      insights = heuristicInsights(stockData, redditSentiment)
    }

    const data = {
      recommendation: insights.recommendation,
      confidenceScore: insights.confidencePercent,
      summary: insights.summary,
      detailedAnalysis: insights.detailedAnalysis,
      keyFactors: insights.keyFactors,
      riskAssessment: insights.riskAssessment,
      priceTarget: insights.priceTarget,
      insightType: insights.insightType,
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const serviceRoleKey = Deno.env.get('SERVICE_ROLE_KEY')

    if (supabaseUrl && serviceRoleKey) {
      const supabase = createClient(supabaseUrl, serviceRoleKey)
      await supabase.from('ai_insights').insert({
        stock_symbol: stockData?.symbol?.toUpperCase?.() ?? null,
        recommendation: data.recommendation,
        confidence_score: data.confidenceScore / 100,
        summary: data.summary,
        detailed_analysis: data.detailedAnalysis,
        key_factors: data.keyFactors,
        risk_assessment: data.riskAssessment,
        price_target: data.priceTarget,
        insight_type: data.insightType,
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
