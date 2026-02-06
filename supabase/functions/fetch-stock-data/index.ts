// deno-lint-ignore-file no-explicit-any
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { serve } from 'https://deno.land/std@0.224.0/http/server.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const toNumber = (value: unknown) => {
  if (typeof value === 'number') return value
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value)
    return Number.isFinite(parsed) ? parsed : null
  }
  return null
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

    const alpacaKey = Deno.env.get('ALPACA_API_KEY_ID')
    const alpacaSecret = Deno.env.get('ALPACA_API_SECRET_KEY')
    const alpacaFeed = (Deno.env.get('ALPACA_DATA_FEED') || 'IEX').toLowerCase()

    if (!alpacaKey || !alpacaSecret) {
      return new Response(JSON.stringify({ error: 'Alpaca credentials not configured' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const end = new Date()
    const start = new Date()
    start.setDate(end.getDate() - 35)

    const barsUrl = new URL(`https://data.alpaca.markets/v2/stocks/${encodeURIComponent(normalizedSymbol)}/bars`)
    barsUrl.searchParams.set('timeframe', '1Day')
    barsUrl.searchParams.set('start', start.toISOString())
    barsUrl.searchParams.set('end', end.toISOString())
    barsUrl.searchParams.set('feed', alpacaFeed)
    barsUrl.searchParams.set('limit', '35')

    const barsResponse = await fetch(barsUrl.toString(), {
      headers: {
        'APCA-API-KEY-ID': alpacaKey,
        'APCA-API-SECRET-KEY': alpacaSecret,
        'Accept': 'application/json',
      },
    })

    if (!barsResponse.ok) {
      const errorText = await barsResponse.text()
      throw new Error(`Alpaca bars failed: ${barsResponse.status} ${errorText.slice(0, 200)}`)
    }

    const barsJson = await barsResponse.json()
    const bars = barsJson?.bars ?? []

    if (!bars.length) {
      return new Response(JSON.stringify({ error: 'No bar data found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const timestamps: number[] = bars.map((bar: any) => new Date(bar.t).getTime() / 1000)
    const closes: (number | null)[] = bars.map((bar: any) => bar.c ?? null)
    const volumes: (number | null)[] = bars.map((bar: any) => bar.v ?? null)

    const historicalData = timestamps.map((timestamp, index) => ({
      date: new Date(timestamp * 1000).toISOString(),
      price: closes[index] ?? 0,
      volume: volumes[index] ?? null,
    }))

    const lastClose = [...closes].reverse().find((value) => value !== null && value !== undefined) ?? null
    const prevClose = [...closes]
      .reverse()
      .slice(1)
      .find((value) => value !== null && value !== undefined) ?? null
    const derivedChange = lastClose !== null && prevClose !== null ? lastClose - prevClose : null
    const derivedChangePercent =
      lastClose !== null && prevClose !== null && prevClose !== 0 ? (derivedChange! / prevClose) * 100 : null

    const data = {
      symbol: normalizedSymbol,
      companyName: normalizedSymbol,
      currentPrice: lastClose ?? 0,
      priceChange: derivedChange ?? 0,
      priceChangePercent: derivedChangePercent ?? 0,
      currency: 'USD',
      timezone: 'America/New_York',
      exchangeName: 'US',
      marketState: 'CLOSED',
      marketCap: undefined,
      peRatio: undefined,
      dividendYield: undefined,
      week52High: undefined,
      week52Low: undefined,
      volume: volumes[volumes.length - 1] ?? undefined,
      historicalData,
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const serviceRoleKey = Deno.env.get('SERVICE_ROLE_KEY')

    if (supabaseUrl && serviceRoleKey) {
      const supabase = createClient(supabaseUrl, serviceRoleKey)
      await supabase.from('stock_analyses').insert({
        symbol: normalizedSymbol,
        company_name: data.companyName,
        current_price: toNumber(data.currentPrice),
        price_change: toNumber(data.priceChange),
        price_change_percent: toNumber(data.priceChangePercent),
        currency: data.currency,
        exchange_name: data.exchangeName,
        market_state: data.marketState,
        market_cap: toNumber(data.marketCap ?? null),
        pe_ratio: toNumber(data.peRatio ?? null),
        dividend_yield: toNumber(data.dividendYield ?? null),
        week_52_high: toNumber(data.week52High ?? null),
        week_52_low: toNumber(data.week52Low ?? null),
        volume: data.volume ?? null,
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
