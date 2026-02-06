import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MessageCircle, TrendingUp, TrendingDown, ExternalLink, Users, ThumbsUp } from 'lucide-react'
import { RedditSentiment } from '@/types/stock'
import { stockAPI } from '@/lib/supabase'
import { formatDistanceToNow } from 'date-fns'

interface Props {
  data: RedditSentiment
  symbol: string
}

const SentimentAnalysis: React.FC<Props> = ({ data, symbol }) => {
  // Fetch historical sentiment data
  const historicalQuery = useQuery({
    queryKey: ['historicalSentiment', symbol],
    queryFn: () => stockAPI.getRedditSentimentHistory(symbol),
    enabled: !!symbol,
  })

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'negative':
        return 'bg-red-500/20 text-red-400 border-red-500/30'
      case 'neutral':
      default:
        return 'bg-slate-500/20 text-slate-400 border-slate-500/30'
    }
  }

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return <TrendingUp className="h-4 w-4" />
      case 'negative':
        return <TrendingDown className="h-4 w-4" />
      case 'neutral':
      default:
        return <div className="h-4 w-4 rounded-full bg-slate-500" />
    }
  }

  const getOverallSentiment = () => {
    const { summary } = data
    if (summary.totalPosts === 0) {
      return { label: 'No Data', color: 'bg-slate-500/20 text-slate-400 border-slate-500/30' }
    }

    const positiveRatio = summary.positiveCount / summary.totalPosts
    const negativeRatio = summary.negativeCount / summary.totalPosts

    if (positiveRatio > 0.6) {
      return { label: 'Very Positive', color: 'bg-green-500/20 text-green-400 border-green-500/30' }
    } else if (positiveRatio > 0.4) {
      return { label: 'Positive', color: 'bg-green-500/20 text-green-400 border-green-500/30' }
    } else if (negativeRatio > 0.6) {
      return { label: 'Very Negative', color: 'bg-red-500/20 text-red-400 border-red-500/30' }
    } else if (negativeRatio > 0.4) {
      return { label: 'Negative', color: 'bg-red-500/20 text-red-400 border-red-500/30' }
    } else {
      return { label: 'Neutral', color: 'bg-slate-500/20 text-slate-400 border-slate-500/30' }
    }
  }

  const overallSentiment = getOverallSentiment()

  if (!data || data.summary.totalPosts === 0) {
    return (
      <div className="text-center py-8">
        <MessageCircle className="h-12 w-12 text-slate-600 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-slate-400 mb-2">No Recent Discussions</h3>
        <p className="text-slate-500 text-sm max-w-md mx-auto">
          No recent Reddit discussions found for {symbol}. This could be due to:
        </p>
        <ul className="text-slate-500 text-sm mt-2 space-y-1">
          <li>• Limited recent activity on investment subreddits</li>
          <li>• Reddit's rate limiting protection</li>
          <li>• Symbol may not be widely discussed</li>
        </ul>
        <div className="mt-4">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => window.open(`https://www.reddit.com/search/?q=${symbol}`, '_blank')}
            className="bg-slate-800 border-slate-700 hover:bg-slate-700"
          >
            <ExternalLink className="h-4 w-4 mr-2" />
            Search Reddit Manually
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Sentiment Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="pt-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Users className="h-5 w-5 text-blue-400" />
            </div>
            <div className="text-2xl font-bold text-blue-400">
              {data.summary.totalPosts}
            </div>
            <p className="text-xs text-slate-400">Total Posts</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="pt-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="h-5 w-5 text-green-400" />
            </div>
            <div className="text-2xl font-bold text-green-400">
              {data.summary.positiveCount}
            </div>
            <p className="text-xs text-slate-400">Positive</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="pt-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingDown className="h-5 w-5 text-red-400" />
            </div>
            <div className="text-2xl font-bold text-red-400">
              {data.summary.negativeCount}
            </div>
            <p className="text-xs text-slate-400">Negative</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="pt-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Badge className={overallSentiment.color} variant="outline">
                {overallSentiment.label}
              </Badge>
            </div>
            <div className="text-lg font-bold">
              {data.summary.avgSentimentScore.toFixed(2)}
            </div>
            <p className="text-xs text-slate-400">Avg Score</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Posts */}
      {data.posts.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-4 text-slate-300">Recent Discussions</h3>
          <div className="space-y-4">
            {data.posts.slice(0, 5).map((post, index) => (
              <Card key={index} className="bg-slate-800/30 border-slate-700 hover:bg-slate-800/50 transition-colors">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      {getSentimentIcon(post.sentimentLabel)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h4 className="font-medium text-slate-200 line-clamp-2">
                          {post.title}
                        </h4>
                        <div className="flex-shrink-0 flex items-center gap-2">
                          <Badge className={getSentimentColor(post.sentimentLabel)} variant="outline">
                            {post.sentimentLabel}
                          </Badge>
                        </div>
                      </div>
                      
                      {post.content && (
                        <p className="text-slate-400 text-sm mb-3 line-clamp-2">
                          {post.content}
                        </p>
                      )}
                      
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <ThumbsUp className="h-3 w-3" />
                            {post.upvotes}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageCircle className="h-3 w-3" />
                            {post.commentCount}
                          </span>
                          <span>r/{post.subreddit}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span>
                            {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => window.open(post.url, '_blank')}
                            className="p-1 h-auto text-slate-400 hover:text-slate-200"
                          >
                            <ExternalLink className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Historical Sentiment Trend */}
      {historicalQuery.isSuccess && historicalQuery.data && historicalQuery.data.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-4 text-slate-300">Historical Sentiment Trend</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {historicalQuery.data.slice(0, 6).map((item, index) => (
              <Card key={index} className="bg-slate-800/30 border-slate-700">
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getSentimentColor(item.sentiment_label)} variant="outline">
                      {item.sentiment_label}
                    </Badge>
                    <span className="text-xs text-slate-500">
                      {formatDistanceToNow(new Date(item.scraped_at), { addSuffix: true })}
                    </span>
                  </div>
                  <h4 className="font-medium text-sm text-slate-200 line-clamp-1 mb-1">
                    {item.post_title}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{item.upvotes} upvotes</span>
                    <span>•</span>
                    <span>r/{item.subreddit}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default SentimentAnalysis