import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Search, TrendingUp, Activity, Brain, BarChart3, Clock, AlertTriangle, Home } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { toast } from '@/hooks/use-toast'
import { stockAPI } from '@/lib/supabase'
import { StockData, RedditSentiment, AIInsights } from '@/types/stock'
import StockChart from './StockChart'
import SentimentAnalysis from './SentimentAnalysis'
import AIInsightsComponent from './AIInsights'
import AnalysisHistory from './AnalysisHistory'
import StockMetrics from './StockMetrics'
import OpenClawAssistantCard from './OpenClawAssistantCard'

const Dashboard: React.FC = () => {
  const [symbol, setSymbol] = useState('')
  const [activeSymbol, setActiveSymbol] = useState('')
  const [analysisStep, setAnalysisStep] = useState(0)

  // Stock data query
  const stockQuery = useQuery({
    queryKey: ['stockData', activeSymbol],
    queryFn: () => stockAPI.fetchStockData(activeSymbol),
    enabled: !!activeSymbol,
    retry: 1,
  })

  // Reddit sentiment query
  const redditQuery = useQuery({
    queryKey: ['redditSentiment', activeSymbol],
    queryFn: () => stockAPI.fetchRedditSentiment(activeSymbol),
    enabled: !!activeSymbol && stockQuery.isSuccess,
    retry: 1,
  })

  // AI insights query
  const aiInsightsQuery = useQuery({
    queryKey: ['aiInsights', activeSymbol, stockQuery.data, redditQuery.data],
    queryFn: () => stockAPI.generateAIInsights(stockQuery.data, redditQuery.data),
    enabled: !!activeSymbol && stockQuery.isSuccess,
    retry: 1,
  })

  const handleSearch = () => {
    if (!symbol.trim()) {
      toast({
        title: "Error",
        description: "Please enter a valid stock symbol",
        variant: "destructive"
      })
      return
    }

    const cleanSymbol = symbol.trim().toUpperCase()
    setActiveSymbol(cleanSymbol)
    setAnalysisStep(0)
    toast({
      title: "Analysis Started",
      description: `Analyzing ${cleanSymbol}...`
    })
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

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

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-between">
          <Link
            to="/landing"
            className="inline-flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors"
          >
            <Home className="h-4 w-4" />
            Back to landing
          </Link>
          <div />
        </div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          Stock Analyzer Pro
        </h1>
        <p className="text-slate-400 text-lg">
          Comprehensive stock analysis with financial data, social sentiment, and AI insights
        </p>
      </div>

      {/* Search Section */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardContent className="pt-6">
          <div className="flex gap-4 max-w-md mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <Input
                className="pl-10 bg-slate-800 border-slate-700 focus:border-blue-500"
                placeholder="Enter stock symbol (e.g., AAPL, TSLA, GOOGL)"
                value={symbol}
                onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                onKeyPress={handleKeyPress}
              />
            </div>
            <Button 
              onClick={handleSearch}
              className="bg-blue-600 hover:bg-blue-700"
              disabled={stockQuery.isLoading || redditQuery.isLoading || aiInsightsQuery.isLoading}
            >
              {stockQuery.isLoading ? 'Analyzing...' : 'Analyze'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Loading Steps */}
      {activeSymbol && (
        <div className="flex justify-center">
          <Card className="bg-slate-900/50 border-slate-800 w-full max-w-2xl">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-center">Analysis Progress for {activeSymbol}</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      stockQuery.isSuccess ? 'bg-green-500' : stockQuery.isLoading ? 'bg-blue-500 animate-pulse' : 'bg-slate-700'
                    }`}>
                      {stockQuery.isSuccess ? '✓' : stockQuery.isError ? '✗' : '1'}
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      <span>Fetching financial data</span>
                      {stockQuery.isLoading && <div className="h-2 w-2 bg-blue-500 rounded-full animate-ping" />}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      redditQuery.isSuccess ? 'bg-green-500' : redditQuery.isLoading ? 'bg-blue-500 animate-pulse' : 'bg-slate-700'
                    }`}>
                      {redditQuery.isSuccess ? '✓' : redditQuery.isError ? '✗' : '2'}
                    </div>
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4" />
                      <span>Analyzing social sentiment</span>
                      {redditQuery.isLoading && <div className="h-2 w-2 bg-blue-500 rounded-full animate-ping" />}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      aiInsightsQuery.isSuccess ? 'bg-green-500' : aiInsightsQuery.isLoading ? 'bg-blue-500 animate-pulse' : 'bg-slate-700'
                    }`}>
                      {aiInsightsQuery.isSuccess ? '✓' : aiInsightsQuery.isError ? '✗' : '3'}
                    </div>
                    <div className="flex items-center gap-2">
                      <Brain className="h-4 w-4" />
                      <span>Generating AI insights</span>
                      {aiInsightsQuery.isLoading && <div className="h-2 w-2 bg-blue-500 rounded-full animate-ping" />}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Error Display */}
      {(stockQuery.isError || redditQuery.isError || aiInsightsQuery.isError) && (
        <Card className="bg-red-900/20 border-red-500/30">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-red-400">
              <AlertTriangle className="h-5 w-5" />
              <span className="font-medium">Analysis Error</span>
            </div>
            <div className="mt-2 space-y-2 text-sm">
              {stockQuery.isError && (
                <p>Stock data: {stockQuery.error?.message || 'Failed to fetch financial data'}</p>
              )}
              {redditQuery.isError && (
                <p>Reddit sentiment: {redditQuery.error?.message || 'Failed to analyze social sentiment'}</p>
              )}
              {aiInsightsQuery.isError && (
                <p>AI insights: {aiInsightsQuery.error?.message || 'Failed to generate AI insights'}</p>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Main Analysis Results */}
      {stockQuery.isSuccess && (
        <div className="space-y-8">
          {/* Stock Overview */}
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <BarChart3 className="h-6 w-6 text-blue-400" />
                      <div>
                        <h2 className="text-xl font-bold">{stockQuery.data.symbol}</h2>
                        <p className="text-slate-400 text-sm">{stockQuery.data.companyName}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">
                        ${stockQuery.data.currentPrice?.toFixed(2)}
                      </div>
                      <div className={`flex items-center gap-1 text-sm ${
                        (stockQuery.data.priceChange || 0) >= 0 ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {(stockQuery.data.priceChange || 0) >= 0 ? '↗' : '↘'}
                        ${Math.abs(stockQuery.data.priceChange || 0).toFixed(2)} 
                        ({(stockQuery.data.priceChangePercent || 0).toFixed(2)}%)
                      </div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <StockChart data={stockQuery.data} />
                </CardContent>
              </Card>
            </div>
            
            <div>
              <StockMetrics data={stockQuery.data} />
            </div>
          </div>

          {/* AI Insights */}
          {aiInsightsQuery.isSuccess && (
            <Card className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 border-purple-500/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Brain className="h-6 w-6 text-purple-400" />
                  <span>AI Investment Analysis</span>
                  <Badge 
                    className={getRecommendationColor(aiInsightsQuery.data?.recommendation || '')}
                  >
                    {aiInsightsQuery.data?.recommendation}
                  </Badge>
                  <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                    {aiInsightsQuery.data?.confidenceScore}% Confidence
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <AIInsightsComponent data={aiInsightsQuery.data} />
              </CardContent>
            </Card>
          )}

          {/* Sentiment Analysis */}
          {redditQuery.isSuccess && (
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Activity className="h-6 w-6 text-green-400" />
                  <span>Social Sentiment Analysis</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <SentimentAnalysis data={redditQuery.data} symbol={activeSymbol} />
              </CardContent>
            </Card>
          )}

          {/* Ask OpenClaw */}
          <OpenClawAssistantCard />

          {/* Analysis History */}
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Clock className="h-6 w-6 text-orange-400" />
                <span>Recent Analysis History</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AnalysisHistory symbol={activeSymbol} />
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

export default Dashboard
