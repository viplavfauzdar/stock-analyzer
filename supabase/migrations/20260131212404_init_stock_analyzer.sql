create extension if not exists "uuid-ossp";

create table if not exists public.stock_analyses (
  id bigserial primary key,
  symbol text not null,
  company_name text,
  current_price numeric,
  price_change numeric,
  price_change_percent numeric,
  currency text,
  exchange_name text,
  market_state text,
  market_cap numeric,
  pe_ratio numeric,
  dividend_yield numeric,
  week_52_high numeric,
  week_52_low numeric,
  volume bigint,
  created_at timestamptz not null default now()
);

create index if not exists stock_analyses_symbol_created_at_idx
  on public.stock_analyses (symbol, created_at desc);

create table if not exists public.ai_insights (
  id bigserial primary key,
  stock_symbol text not null,
  recommendation text,
  confidence_score numeric,
  summary text,
  detailed_analysis text,
  key_factors text[],
  risk_assessment text,
  price_target numeric,
  insight_type text,
  created_at timestamptz not null default now()
);

create index if not exists ai_insights_symbol_created_at_idx
  on public.ai_insights (stock_symbol, created_at desc);

create table if not exists public.reddit_sentiment (
  id bigserial primary key,
  stock_symbol text not null,
  total_posts integer,
  positive_count integer,
  negative_count integer,
  neutral_count integer,
  avg_sentiment_score numeric,
  top_posts jsonb,
  scraped_at timestamptz not null default now()
);

create index if not exists reddit_sentiment_symbol_scraped_at_idx
  on public.reddit_sentiment (stock_symbol, scraped_at desc);

alter table public.stock_analyses enable row level security;
alter table public.ai_insights enable row level security;
alter table public.reddit_sentiment enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'stock_analyses' and policyname = 'Allow anon read'
  ) then
    create policy "Allow anon read" on public.stock_analyses for select using (true);
  end if;
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'ai_insights' and policyname = 'Allow anon read'
  ) then
    create policy "Allow anon read" on public.ai_insights for select using (true);
  end if;
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'reddit_sentiment' and policyname = 'Allow anon read'
  ) then
    create policy "Allow anon read" on public.reddit_sentiment for select using (true);
  end if;
end $$;
