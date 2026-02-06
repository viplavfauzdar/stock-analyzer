import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Stock analysis functions
export const stockAPI = {
  async fetchStockData(symbol: string) {
    const { data, error } = await supabase.functions.invoke('fetch-stock-data', {
      body: { symbol },
    });

    if (error) {
      console.error('Stock data fetch error:', error);
      throw error;
    }

    return data?.data;
  },

  async fetchRedditSentiment(symbol: string) {
    const { data, error } = await supabase.functions.invoke('scrape-reddit-sentiment', {
      body: { symbol },
    });

    if (error) {
      console.error('Reddit sentiment fetch error:', error);
      throw error;
    }

    return data?.data;
  },

  async generateAIInsights(stockData: any, redditSentiment: any) {
    // Local OpenClaw proxy (uses OpenClaw gateway + stored OAuth for openai-codex/gpt-5.2)
    const res = await fetch('http://127.0.0.1:4010/api/generate-ai-insights', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ stockData, redditSentiment }),
    })

    const json = await res.json().catch(() => ({} as any))

    if (!res.ok) {
      console.error('AI insights generation error:', json)
      throw new Error(json?.error || `AI insights request failed (${res.status})`)
    }

    return json?.data
  },

  async getAnalysisHistory(symbol?: string) {
    let query = supabase
      .from('stock_analyses')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20);

    if (symbol) {
      query = query.eq('symbol', symbol.toUpperCase());
    }

    const { data, error } = await query;

    if (error) {
      console.error('Analysis history fetch error:', error);
      throw error;
    }

    return data;
  },

  async getAIInsightsHistory(symbol?: string) {
    let query = supabase
      .from('ai_insights')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(10);

    if (symbol) {
      query = query.eq('stock_symbol', symbol.toUpperCase());
    }

    const { data, error } = await query;

    if (error) {
      console.error('AI insights history fetch error:', error);
      throw error;
    }

    return data;
  },

  async getRedditSentimentHistory(symbol?: string) {
    let query = supabase
      .from('reddit_sentiment')
      .select('*')
      .order('scraped_at', { ascending: false })
      .limit(50);

    if (symbol) {
      query = query.eq('stock_symbol', symbol.toUpperCase());
    }

    const { data, error } = await query;

    if (error) {
      console.error('Reddit sentiment history fetch error:', error);
      throw error;
    }

    return data;
  }
};
