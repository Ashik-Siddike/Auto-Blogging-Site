-- ================================================================
-- 🚀 Affiliate Automation - Complete Supabase Schema
-- Run this in Supabase SQL Editor
-- ================================================================

-- 1. Create the blogs table (Full version with affiliate fields)
CREATE TABLE IF NOT EXISTS public.blogs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    summary TEXT,
    content TEXT,
    category TEXT DEFAULT 'reviews',
    tags TEXT[],
    read_time TEXT DEFAULT '5 min read',
    author TEXT DEFAULT 'AI Bot',
    image TEXT,
    -- Affiliate automation fields
    brand TEXT,
    model_number TEXT,
    amazon_affiliate_link TEXT,
    faqs JSONB DEFAULT '[]'::jsonb,
    -- SEO & Meta
    meta_description TEXT,
    meta_keywords TEXT[],
    -- Publishing control
    is_published BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. If table already exists, add missing columns (safe ALTER)
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS brand TEXT;
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS model_number TEXT;
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS amazon_affiliate_link TEXT;
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS faqs JSONB DEFAULT '[]'::jsonb;
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS meta_description TEXT;
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS meta_keywords TEXT[];
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT now();

-- 3. Create the blog_sources table (for Twitter/X scraping inputs)
CREATE TABLE IF NOT EXISTS public.blog_sources (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    twitter_handle TEXT NOT NULL UNIQUE,
    niche TEXT NOT NULL,
    is_active BOOLEAN DEFAULT true,
    error_count INTEGER DEFAULT 0,
    last_scraped_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. Create the bot_config table (for global bot settings)
CREATE TABLE IF NOT EXISTS public.bot_config (
    key TEXT PRIMARY KEY,
    value TEXT,
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Insert Default Configs
INSERT INTO public.bot_config (key, value) VALUES 
('interval', '6'),
('max_articles', '5'),
('run_mode', 'autopilot'),
('max_keywords', '3'),
('site_url', 'https://auto-blogging-site.vercel.app'),
('niche', 'watches')
ON CONFLICT (key) DO NOTHING;

-- 5. Row Level Security (RLS)
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bot_config ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Public profiles are viewable by everyone." ON public.blogs;
DROP POLICY IF EXISTS "Admins can do everything on blogs." ON public.blogs;
DROP POLICY IF EXISTS "Service role has full access." ON public.blogs;

-- Allow public READ access to published blogs (anon key)
CREATE POLICY "Public read published blogs"
ON public.blogs FOR SELECT
USING (is_published = true);

-- Allow service role FULL access (bot uses service role key)
CREATE POLICY "Service role full access"
ON public.blogs FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- Allow authenticated users (Admin panel) full access
CREATE POLICY "Admins full access"
ON public.blogs FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Bot config: only service role can modify
CREATE POLICY "Public read bot_config"
ON public.bot_config FOR SELECT
USING (true);

CREATE POLICY "Service role manages bot_config"
ON public.bot_config FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- 6. Auto-update `updated_at` trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_blogs_updated_at ON public.blogs;
CREATE TRIGGER update_blogs_updated_at
    BEFORE UPDATE ON public.blogs
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- 7. Performance indexes
CREATE INDEX IF NOT EXISTS blogs_slug_idx ON public.blogs(slug);
CREATE INDEX IF NOT EXISTS blogs_category_idx ON public.blogs(category);
CREATE INDEX IF NOT EXISTS blogs_published_idx ON public.blogs(is_published);
CREATE INDEX IF NOT EXISTS blogs_created_at_idx ON public.blogs(created_at DESC);

-- ================================================================
-- 🐦 TWITTER PIPELINE TABLES
-- ================================================================

-- 8. Twitter handles per site (influencer accounts to scrape)
CREATE TABLE IF NOT EXISTS public.twitter_handles (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    handle TEXT NOT NULL,                     -- e.g. "sama" (without @)
    display_name TEXT,                        -- e.g. "Sam Altman"
    niche TEXT DEFAULT 'technology',          -- Topic niche
    site_id UUID,                             -- NULL = applies to all sites
    is_active BOOLEAN DEFAULT true,
    error_count INTEGER DEFAULT 0,
    last_scraped_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE(handle, site_id)
);

-- 9. Processed tweets (prevent re-publishing same tweet)
CREATE TABLE IF NOT EXISTS public.processed_tweets (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    tweet_id TEXT NOT NULL,                   -- Twitter status ID
    site_id UUID,
    tweet_author TEXT,
    blog_title TEXT,
    processed_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE(tweet_id, site_id)
);

-- 10. Twitter publish log (audit trail)
CREATE TABLE IF NOT EXISTS public.twitter_publish_log (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    site_id UUID,
    tweet_id TEXT,
    tweet_author TEXT,
    blog_title TEXT,
    blog_url TEXT,
    image_url TEXT,
    score INTEGER,                            -- AI quality score (1-10)
    published_at TIMESTAMPTZ DEFAULT now()
);

-- 11. Sites table (multi-site SaaS management)
CREATE TABLE IF NOT EXISTS public.sites (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    url TEXT,
    domain TEXT,
    niche TEXT DEFAULT 'technology',
    niche_prompt TEXT,
    language TEXT DEFAULT 'English',
    -- Pipeline routing
    source_type TEXT DEFAULT 'amazon',        -- 'amazon' | 'twitter' | 'both'
    -- Amazon pipeline settings
    amazon_bestseller_url TEXT,
    affiliate_tracking_id TEXT,
    max_keywords_per_cycle INTEGER DEFAULT 2,
    products_per_kw INTEGER DEFAULT 2,
    max_articles_per_cycle INTEGER DEFAULT 3,
    internal_links BOOLEAN DEFAULT true,
    -- Twitter pipeline settings
    twitter_handles TEXT[],                   -- Array of handles e.g. ["sama","karpathy"]
    -- Publishing
    api_url TEXT,                             -- Next.js /api/posts URL
    bot_api_secret TEXT,
    publish_to_wp BOOLEAN DEFAULT true,
    make_webhook_url TEXT,
    n8n_webhook TEXT,
    -- API keys (per-client SaaS)
    gemini_api_key TEXT,
    scrapingant_api_key TEXT,
    -- Status
    status TEXT DEFAULT 'active',             -- 'active' | 'paused' | 'error'
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 12. Add Twitter source fields to blogs table (if not exists)
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS source_tweet_url TEXT;
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS source_author TEXT;
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS source_type TEXT DEFAULT 'amazon';

-- 13. RLS for new tables
ALTER TABLE public.twitter_handles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.processed_tweets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.twitter_publish_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sites ENABLE ROW LEVEL SECURITY;

-- Service role gets full access to all new tables
CREATE POLICY "Service role full twitter_handles" ON public.twitter_handles FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Service role full processed_tweets" ON public.processed_tweets FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Service role full twitter_publish_log" ON public.twitter_publish_log FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Service role full sites" ON public.sites FOR ALL TO service_role USING (true) WITH CHECK (true);

-- Authenticated admin gets full access
CREATE POLICY "Admin full twitter_handles" ON public.twitter_handles FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full sites" ON public.sites FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 14. Indexes for new tables
CREATE INDEX IF NOT EXISTS twitter_handles_site_id_idx ON public.twitter_handles(site_id);
CREATE INDEX IF NOT EXISTS twitter_handles_active_idx ON public.twitter_handles(is_active);
CREATE INDEX IF NOT EXISTS processed_tweets_tweet_id_idx ON public.processed_tweets(tweet_id);
CREATE INDEX IF NOT EXISTS processed_tweets_processed_at_idx ON public.processed_tweets(processed_at DESC);
CREATE INDEX IF NOT EXISTS sites_status_idx ON public.sites(status);
CREATE INDEX IF NOT EXISTS sites_source_type_idx ON public.sites(source_type);

-- 15. Trigger for sites.updated_at
DROP TRIGGER IF EXISTS update_sites_updated_at ON public.sites;
CREATE TRIGGER update_sites_updated_at
    BEFORE UPDATE ON public.sites
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ================================================================
-- 🌟 DEFAULT DATA — Insert sample Twitter handles
-- ================================================================
INSERT INTO public.twitter_handles (handle, display_name, niche, is_active) VALUES
('sama',         'Sam Altman',       'AI',         true),
('karpathy',     'Andrej Karpathy',  'AI',         true),
('AndrewYNg',    'Andrew Ng',        'AI',         true),
('ylecun',       'Yann LeCun',       'AI',         true),
('demishassabis','Demis Hassabis',   'AI',         true),
('GoogleAI',     'Google AI',        'AI',         true),
('OpenAI',       'OpenAI',           'AI',         true),
('AnthropicAI',  'Anthropic',        'AI',         true)
ON CONFLICT (handle, site_id) DO NOTHING;

-- ================================================================
-- ✅ FULL SCHEMA READY!
--
-- NEXT STEPS:
-- 1. Run this SQL in Supabase SQL Editor
-- 2. Go to: Project Settings > API > service_role key
-- 3. Add to Vercel env vars:
--    SUPABASE_SERVICE_ROLE_KEY = <your service_role key>
--    BOT_API_SECRET            = super_secret_bot_key_2025
--    NEXT_PUBLIC_SITE_URL      = https://auto-blogging-site.vercel.app
-- 4. Add to GitHub Secrets:
--    TWITTER_HANDLES           = sama,karpathy,AndrewYNg
--    SITE_URL                  = https://auto-blogging-site.vercel.app
--    SITE_NICHE                = AI and Technology
-- ================================================================
