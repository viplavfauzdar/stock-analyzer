export interface StockData {
  symbol: string;
  companyName: string;
  currentPrice: number;
  priceChange: number;
  priceChangePercent: number;
  currency: string;
  timezone: string;
  exchangeName: string;
  marketState: string;
  marketCap?: number;
  peRatio?: number;
  dividendYield?: number;
  week52High?: number;
  week52Low?: number;
  volume?: number;
  historicalData: HistoricalData[];
}

export interface HistoricalData {
  date: string;
  price: number;
  volume: number | null;
}

export interface RedditPost {
  title: string;
  content: string;
  url: string;
  subreddit: string;
  upvotes: number;
  commentCount: number;
  sentimentScore: number;
  sentimentLabel: 'positive' | 'negative' | 'neutral';
  createdAt: string;
}

export interface RedditSentiment {
  posts: RedditPost[];
  summary: {
    totalPosts: number;
    positiveCount: number;
    negativeCount: number;
    neutralCount: number;
    avgSentimentScore: number;
  };
}

export interface AIInsights {
  recommendation: 'Strong Buy' | 'Buy' | 'Hold' | 'Sell' | 'Strong Sell';
  confidenceScore: number;
  summary: string;
  detailedAnalysis: string;
  keyFactors: string[];
  riskAssessment: string;
  priceTarget: number | null;
  insightType: string;
}

export interface AnalysisSession {
  id: number;
  sessionId: string;
  symbols: string;
  createdAt: string;
  updatedAt: string;
}

export interface StockNews {
  id: number;
  stockSymbol: string;
  headline: string;
  summary: string;
  source: string;
  articleUrl: string;
  publishedAt: string;
  scrapedAt: string;
}
