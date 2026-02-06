import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Target, AlertTriangle, TrendingUp, Star, CheckCircle, XCircle, Info } from 'lucide-react'
import { AIInsights } from '@/types/stock'

interface Props {
  data: AIInsights
}

const AIInsightsComponent: React.FC<Props> = ({ data }) => {
  const getRecommendationIcon = (recommendation: string) => {
    switch (recommendation?.toLowerCase()) {
      case 'strong buy':
        return <TrendingUp className="h-5 w-5 text-green-500" />
      case 'buy':
        return <TrendingUp className="h-5 w-5 text-green-400" />
      case 'hold':
        return <Target className="h-5 w-5 text-yellow-400" />
      case 'sell':
        return <TrendingUp className="h-5 w-5 text-red-400 rotate-180" />
      case 'strong sell':
        return <TrendingUp className="h-5 w-5 text-red-500 rotate-180" />
      default:
        return <Info className="h-5 w-5 text-slate-400" />
    }
  }

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation?.toLowerCase()) {
      case 'strong buy':
      case 'buy':
        return 'from-green-500 to-emerald-600'
      case 'hold':
        return 'from-yellow-500 to-orange-600'
      case 'sell':
      case 'strong sell':
        return 'from-red-500 to-red-600'
      default:
        return 'from-slate-500 to-slate-600'
    }
  }

  const getConfidenceColor = (score: number) => {
    if (score >= 80) return 'text-green-400'
    if (score >= 60) return 'text-yellow-400'
    if (score >= 40) return 'text-orange-400'
    return 'text-red-400'
  }

  if (!data) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-400 mx-auto mb-4"></div>
        <p className="text-slate-400">Generating AI insights...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 rounded-lg p-6 border border-purple-500/20">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            {getRecommendationIcon(data.recommendation)}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Investment Recommendation
              </h3>
              <div className="flex items-center gap-2">
                <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${getRecommendationColor(data.recommendation)} text-white font-medium`}>
                  {data.recommendation}
                </div>
              </div>
            </div>
            
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-300 font-medium">Confidence Level</span>
                <span className={`font-bold ${getConfidenceColor(data.confidenceScore)}`}>
                  {data.confidenceScore}%
                </span>
              </div>
              <Progress 
                value={data.confidenceScore} 
                className="h-2"
              />
            </div>

            <p className="text-slate-200 leading-relaxed">
              {data.summary}
            </p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Key Investment Factors */}
        <Card className="bg-slate-900/30 border-slate-800">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-4">
              <Star className="h-5 w-5 text-yellow-400" />
              <h3 className="text-lg font-semibold text-slate-200">Key Investment Factors</h3>
            </div>
            <div className="space-y-3">
              {data.keyFactors?.map((factor, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-slate-800/50">
                  <CheckCircle className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {factor}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Risk Assessment */}
        <Card className="bg-slate-900/30 border-slate-800">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              <h3 className="text-lg font-semibold text-slate-200">Risk Assessment</h3>
            </div>
            <div className="p-4 rounded-lg bg-red-900/20 border border-red-500/20">
              <p className="text-slate-300 leading-relaxed text-sm">
                {data.riskAssessment}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Price Target */}
      {data.priceTarget && (
        <Card className="bg-slate-900/30 border-slate-800">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-4">
              <Target className="h-5 w-5 text-green-400" />
              <h3 className="text-lg font-semibold text-slate-200">Price Target</h3>
            </div>
            <div className="text-center py-4">
              <div className="text-3xl font-bold text-green-400 mb-2">
                ${data.priceTarget.toFixed(2)}
              </div>
              <p className="text-slate-400 text-sm">
                AI-generated target price based on current analysis
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Detailed Analysis */}
      <Card className="bg-slate-900/30 border-slate-800">
        <CardContent className="pt-6">
          <div className="flex items-center gap-2 mb-4">
            <Info className="h-5 w-5 text-blue-400" />
            <h3 className="text-lg font-semibold text-slate-200">Detailed Analysis</h3>
          </div>
          <div className="prose prose-invert prose-slate max-w-none">
            <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">
              {data.detailedAnalysis}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Disclaimer */}
      <div className="p-4 rounded-lg bg-yellow-900/20 border border-yellow-500/20">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-yellow-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-yellow-400 mb-1">Investment Disclaimer</h4>
            <p className="text-yellow-200/80 text-sm leading-relaxed">
              This analysis is generated by AI and should not be considered as financial advice. 
              Please conduct your own research and consult with a qualified financial advisor before making investment decisions. 
              Past performance does not guarantee future results.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIInsightsComponent