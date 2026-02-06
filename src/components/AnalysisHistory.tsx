import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Clock, TrendingUp, TrendingDown, Eye, RefreshCw } from 'lucide-react'
import { stockAPI } from '@/lib/supabase'
import { formatDistanceToNow } from 'date-fns'

interface Props {
  symbol?: string
}

const AnalysisHistory: React.FC<Props> = ({ symbol }) => {
  // Fetch analysis history
  const analysisHistoryQuery = useQuery({
    queryKey: ['analysisHistory', symbol],
    queryFn: () => stockAPI.getAnalysisHistory(symbol),
    refetchInterval: 30000, // Refresh every 30 seconds
  })

  // Fetch AI insights history  
  const aiHistoryQuery = useQuery({
    queryKey: ['aiInsightsHistory', symbol],
    queryFn: () => stockAPI.getAIInsightsHistory(symbol),
  })

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation?.toLowerCase()) {
      case 'strong buy':
      case 'buy':
        return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'hold':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
      case 'sell':
      case 'strong sell':
        return 'bg-red-500/20 text-red-400 border-red-500/30'
      default:
        return 'bg-slate-500/20 text-slate-400 border-slate-500/30'
    }
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value)
  }

  if (analysisHistoryQuery.isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"></div>
        <span className="ml-3 text-slate-400">Loading analysis history...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-orange-400" />
          <span className="font-medium">
            {symbol ? `${symbol} Analysis History` : 'Recent Analysis History'}
          </span>
        </div>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => {
            analysisHistoryQuery.refetch()
            aiHistoryQuery.refetch()
          }}
          className="bg-slate-800 border-slate-700 hover:bg-slate-700"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Stock Analysis History */}
      {analysisHistoryQuery.data && analysisHistoryQuery.data.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-4 text-slate-300">Financial Data History</h3>
          <div className="grid gap-4">
            {analysisHistoryQuery.data.slice(0, 5).map((analysis, index) => (
              <Card key={analysis.id} className="bg-slate-800/30 border-slate-700 hover:bg-slate-800/50 transition-colors">
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                        {analysis.symbol}
                      </Badge>
                      <span className="font-medium text-slate-200">
                        {analysis.company_name}
                      </span>
                    </div>
                    <span className="text-sm text-slate-500">
                      {formatDistanceToNow(new Date(analysis.created_at), { addSuffix: true })}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Current Price</p>
                      <p className="font-medium text-slate-200">
                        {formatCurrency(analysis.current_price)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Change</p>
                      <p className={`font-medium flex items-center gap-1 ${
                        analysis.price_change >= 0 ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {analysis.price_change >= 0 ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        {analysis.price_change_percent?.toFixed(2)}%
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1">P/E Ratio</p>
                      <p className="font-medium text-slate-200">
                        {analysis.pe_ratio?.toFixed(2) || 'N/A'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Volume</p>
                      <p className="font-medium text-slate-200">
                        {analysis.volume ? 
                          (analysis.volume / 1000000).toFixed(1) + 'M' : 
                          'N/A'
                        }
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* AI Insights History */}
      {aiHistoryQuery.data && aiHistoryQuery.data.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-4 text-slate-300">AI Recommendations History</h3>
          <div className="grid gap-4">
            {aiHistoryQuery.data.slice(0, 3).map((insight, index) => (
              <Card key={insight.id} className="bg-slate-800/30 border-slate-700 hover:bg-slate-800/50 transition-colors">
                <CardContent className="pt-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                        {insight.stock_symbol}
                      </Badge>
                      <Badge 
                        variant="outline" 
                        className={getRecommendationColor(insight.recommendation)}
                      >
                        {insight.recommendation}
                      </Badge>
                      <Badge variant="outline" className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                        {Math.round((insight.confidence_score || 0) * 100)}% Confidence
                      </Badge>
                    </div>
                    <span className="text-sm text-slate-500">
                      {formatDistanceToNow(new Date(insight.created_at), { addSuffix: true })}
                    </span>
                  </div>
                  
                  <p className="text-slate-300 text-sm mb-3 line-clamp-2">
                    {insight.summary}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span>Type: {insight.insight_type}</span>
                      {insight.price_target && (
                        <span>Target: {formatCurrency(insight.price_target)}</span>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-2 h-auto text-slate-400 hover:text-slate-200"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {(!analysisHistoryQuery.data || analysisHistoryQuery.data.length === 0) && 
       (!aiHistoryQuery.data || aiHistoryQuery.data.length === 0) && (
        <div className="text-center py-8">
          <Clock className="h-12 w-12 text-slate-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-400 mb-2">No Analysis History</h3>
          <p className="text-slate-500 text-sm">
            {symbol 
              ? `No previous analysis found for ${symbol}. Start an analysis to see historical data here.`
              : 'No recent analysis found. Analyze some stocks to see the history here.'
            }
          </p>
        </div>
      )}
    </div>
  )
}

export default AnalysisHistory