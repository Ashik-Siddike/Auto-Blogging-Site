import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

// Use Service Role Key for server-side writes (bypasses RLS)
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

const BOT_API_SECRET = process.env.BOT_API_SECRET || 'super_secret_bot_key_2025';

export async function POST(request) {
  try {
    // 1. Authenticate the bot
    const authHeader = request.headers.get('x-bot-api-secret');
    if (!authHeader || authHeader !== BOT_API_SECRET) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 2. Parse the incoming post data
    const body = await request.json();
    const {
      title,
      slug,
      content,
      imageUrl,
      modelNumber,
      brand,
      amazonAffiliateLink,
      faqs,
      category,
      summary,
      tags,
      read_time,
    } = body;

    if (!title || !slug || !content) {
      return NextResponse.json(
        { error: 'Missing required fields: title, slug, content' },
        { status: 400 }
      );
    }

    // 3. Auto-generate summary if not provided
    const autoSummary = summary || content.replace(/<[^>]*>/g, '').substring(0, 200) + '...';

    // 4. Auto-detect category
    const autoCategory = category || detectCategory(title, slug);

    // 5. Build the blog post object
    const blogPost = {
      title,
      slug,
      content,
      image: imageUrl || null,
      summary: autoSummary,
      category: autoCategory,
      tags: tags || [],
      read_time: read_time || '5 min read',
      model_number: modelNumber || null,
      brand: brand || null,
      amazon_affiliate_link: amazonAffiliateLink || null,
      faqs: faqs || [],
      is_published: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // 6. Insert into Supabase
    const { data, error } = await supabaseAdmin
      .from('blogs')
      .insert([blogPost])
      .select()
      .single();

    if (error) {
      console.error('[API] Supabase insert error:', error);
      return NextResponse.json(
        { error: 'Database error', details: error.message },
        { status: 500 }
      );
    }

    console.log(`[API] ✅ Post published successfully: ${title}`);

    return NextResponse.json(
      {
        success: true,
        message: 'Post published successfully',
        slug: data.slug,
        id: data.id,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('[API] Unexpected error:', err);
    return NextResponse.json(
      { error: 'Internal Server Error', details: err.message },
      { status: 500 }
    );
  }
}

// GET: List all published posts (public)
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '20');
    const category = searchParams.get('category');
    const page = parseInt(searchParams.get('page') || '1');
    const offset = (page - 1) * limit;

    let query = supabaseAdmin
      .from('blogs')
      .select('id, title, slug, summary, category, created_at, read_time, image, brand, tags')
      .eq('is_published', true)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (category) {
      query = query.eq('category', category);
    }

    const { data, error, count } = await query;

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ posts: data, total: count, page, limit });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

function detectCategory(title, keyword = '') {
  const text = (title + ' ' + keyword).toLowerCase();
  if (text.match(/waterproof|diving|swimming|swim/)) return 'waterproof';
  if (text.match(/under \$?20|budget|cheap|affordable/)) return 'budget-under-20';
  if (text.match(/digital|led|lcd|alarm/)) return 'digital';
  if (text.match(/military|tactical|outdoor|hiking|camping|survival/)) return 'tactical';
  if (text.match(/sport|running|fitness|gym|chronograph/)) return 'sports';
  if (text.match(/luxury|gold|silver|dress|elegant/)) return 'luxury';
  return 'reviews';
}
