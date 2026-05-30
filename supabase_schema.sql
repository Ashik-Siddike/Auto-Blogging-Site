-- Supabase Auto-Blogging SaaS Migration Schema
-- Run this script in the SQL Editor of your Client's Supabase Project

-- 1. Create the blogs table
CREATE TABLE public.blogs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    summary TEXT,
    content TEXT,
    category TEXT DEFAULT 'Article',
    tags TEXT[],
    read_time TEXT DEFAULT '5 min read',
    author TEXT DEFAULT 'AI Bot',
    image TEXT,
    is_published BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Create the blog_sources table (for Twitter scraping inputs)
CREATE TABLE public.blog_sources (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    twitter_handle TEXT NOT NULL UNIQUE,
    niche TEXT NOT NULL,
    is_active BOOLEAN DEFAULT true,
    error_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Create the bot_config table (for global bot settings)
CREATE TABLE public.bot_config (
    key TEXT PRIMARY KEY,
    value TEXT,
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Insert Default Configs
INSERT INTO public.bot_config (key, value) VALUES 
('interval', '6'),
('max_articles', '5'),
('run_mode', 'autopilot')
ON CONFLICT (key) DO NOTHING;

-- 4. Set up Row Level Security (RLS) for public access to blogs
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;

-- Allow public read access to published blogs
CREATE POLICY "Public profiles are viewable by everyone."
ON public.blogs FOR SELECT
USING (is_published = true);

-- Allow authenticated users (Admin) full access
CREATE POLICY "Admins can do everything on blogs."
ON public.blogs FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- End of Schema
