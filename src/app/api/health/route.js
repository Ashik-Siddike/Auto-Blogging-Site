import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function GET() {
  const status = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '2.0.0',
    pipelines: ['amazon-affiliate', 'twitter-blog'],
    checks: {},
  };

  // Check Supabase connection
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );
    const { count } = await supabase
      .from('blogs')
      .select('*', { count: 'exact', head: true })
      .eq('is_published', true);

    status.checks.supabase = { ok: true, published_posts: count ?? 0 };
  } catch (e) {
    status.checks.supabase = { ok: false, error: e.message };
    status.status = 'degraded';
  }

  // Check environment variables
  status.checks.env = {
    supabase_url: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
    supabase_anon_key: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    service_role_key: !!process.env.SUPABASE_SERVICE_ROLE_KEY,
    bot_secret: !!process.env.BOT_API_SECRET,
    site_url: process.env.NEXT_PUBLIC_SITE_URL || 'not set',
  };

  return NextResponse.json(status, {
    status: status.status === 'ok' ? 200 : 503,
  });
}
