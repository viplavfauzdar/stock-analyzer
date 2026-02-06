import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { StockData } from '@/types/stock'

interface Props {
  data: StockData
}

const StockMetrics: React.FC<Props> = ({ data }) => {
  const formatCurrency = (value: number | undefined) => {
    if (value === undefined || value === null) return 'N/A'
    return `$${value.toLocaleString()}`
  }

  const formatPercent = (value: number | undefined) => {
    if (value === undefined || value === null) return 'N/A'
    return `${(value * 100).toFixed(2)}%`
  }

  const formatLargeNumber = (value: number | undefined) => {
    if (value === undefined || value === null) return 'N/A'
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`
    return `$${value.toLocaleString()}`
  }

  const getCurrentMarketStatus = () => {
    const status = data.marketState?.toLowerCase()
    switch (status) {
      case 'open':
      case 'regular':
        return { text: 'Market Open', color: 'bg-green-500/20 text-green-400 border-green-500/30' }
      case 'closed':
        return { text: 'Market Closed', color: 'bg-red-500/20 text-red-400 border-red-500/30' }
      case 'pre':
        return { text: 'Pre-Market', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' }
      case 'post':
        return { text: 'After Hours', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' }
      default:
        return { text: 'Unknown', color: 'bg-slate-500/20 text-slate-400 border-slate-500/30' }
    }
  }

  const marketStatus = getCurrentMarketStatus()

  return (
    <div className="space-y-4">
      {/* Market Status */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardContent className="pt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Market Status</span>
            <Badge className={marketStatus.color}>
              {marketStatus.text}
            </Badge>
          </div>
          <p className="text-xs text-slate-500">
            {data.exchangeName} • {data.timezone}
          </p>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardContent className="pt-4">
          <h3 className="font-semibold mb-4 text-slate-300">Key Metrics</h3>
          <div className="space-y-4">
            {/* Market Cap */}
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm">Market Cap</span>
              <span className="font-medium">
                {formatLargeNumber(data.marketCap)}
              </span>
            </div>

            {/* P/E Ratio */}
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm">P/E Ratio</span>
              <span className="font-medium">
                {data.peRatio ? data.peRatio.toFixed(2) : 'N/A'}
              </span>
            </div>

            {/* Dividend Yield */}
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm">Dividend Yield</span>
              <span className="font-medium">
                {formatPercent(data.dividendYield)}
              </span>
            </div>

            {/* Volume */}
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm">Volume</span>
              <span className="font-medium">
                {data.volume ? data.volume.toLocaleString() : 'N/A'}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 52-Week Range */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardContent className="pt-4">
          <h3 className="font-semibold mb-4 text-slate-300">52-Week Range</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <TrendingDown className="h-4 w-4 text-red-400" />
                <span className="text-slate-400 text-sm">Low</span>
              </div>
              <span className="font-medium text-red-400">
                {formatCurrency(data.week52Low)}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-green-400" />
                <span className="text-slate-400 text-sm">High</span>
              </div>
              <span className="font-medium text-green-400">
                {formatCurrency(data.week52High)}
              </span>
            </div>

            {/* Current position indicator */}
            {data.week52Low && data.week52High && data.currentPrice && (
              <div className="mt-3">
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Low</span>
                  <span>Current</span>
                  <span>High</span>
                </div>
                <div className="relative h-2 bg-slate-700 rounded-full">
                  <div
                    className="absolute h-2 bg-gradient-to-r from-red-500 to-green-500 rounded-full"
                    style={{
                      width: '100%'
                    }}
                  />
                  <div
                    className="absolute w-1 h-4 bg-blue-400 rounded-full transform -translate-x-1/2 -translate-y-1"
                    style={{
                      left: `${((data.currentPrice - data.week52Low) / (data.week52High - data.week52Low)) * 100}%`
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Price Performance */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardContent className="pt-4">
          <h3 className="font-semibold mb-4 text-slate-300">Today's Performance</h3>
          <div className="text-center space-y-2">
            <div className={`flex items-center justify-center gap-2 text-lg font-bold ${
              (data.priceChange || 0) >= 0 ? 'text-green-400' : 'text-red-400'
            }`}>
              {(data.priceChange || 0) >= 0 ? (
                <TrendingUp className="h-5 w-5" />
              ) : (
                <TrendingDown className="h-5 w-5" />
              )}
              {(data.priceChangePercent || 0).toFixed(2)}%
            </div>
            <p className="text-slate-400 text-sm">
              {(data.priceChange || 0) >= 0 ? '+' : ''}
              ${(data.priceChange || 0).toFixed(2)}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default StockMetrics