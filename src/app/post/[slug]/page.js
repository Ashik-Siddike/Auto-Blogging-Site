import { supabase } from '@/lib/supabaseClient';
import styles from './page.module.css';
import { notFound } from 'next/navigation';

export const revalidate = 60;

// ── Dynamic SEO Metadata ─────────────────────────────────────────────────────
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data: post } = await supabase
    .from('blogs')
    .select('title, summary, image, category, created_at')
    .eq('slug', slug)
    .single();

  if (!post) return { title: 'Post Not Found' };

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://auto-blogging-site.vercel.app';

  return {
    title: `${post.title} | AutoBlog`,
    description: post.summary || `Read about ${post.title}`,
    openGraph: {
      title: post.title,
      description: post.summary,
      url: `${siteUrl}/post/${slug}`,
      type: 'article',
      publishedTime: post.created_at,
      images: post.image ? [{ url: post.image, width: 1200, height: 630 }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.summary,
      images: post.image ? [post.image] : [],
    },
  };
}

// ── Post Page ────────────────────────────────────────────────────────────────
export default async function PostPage({ params }) {
  const { slug } = await params;

  const { data: post, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .single();

  if (error || !post) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://auto-blogging-site.vercel.app';

  // Parse FAQs — handle both JSON array and stringified JSON
  let faqs = [];
  try {
    if (Array.isArray(post.faqs)) faqs = post.faqs;
    else if (typeof post.faqs === 'string') faqs = JSON.parse(post.faqs);
  } catch { faqs = []; }

  // JSON-LD Article Schema
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.summary,
    image: post.image ? [post.image] : [],
    datePublished: new Date(post.created_at).toISOString(),
    dateModified: new Date(post.updated_at || post.created_at).toISOString(),
    author: [{ '@type': 'Organization', name: 'AutoBlog AI' }],
    publisher: {
      '@type': 'Organization',
      name: 'AutoBlog',
      url: siteUrl,
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${siteUrl}/post/${slug}` },
  };

  // FAQ Schema (for rich snippets)
  const faqSchema = faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  } : null;

  return (
    <article className={`container animate-fade-in ${styles.article}`}>

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header className={styles.header}>
        <div className={styles.meta}>
          <span className={styles.category}>{post.category || 'Article'}</span>
          <span className={styles.date}>
            {new Date(post.created_at).toLocaleDateString('en-US', {
              month: 'long', day: 'numeric', year: 'numeric',
            })}
          </span>
          <span className={styles.readTime}>⏱️ {post.read_time || '5 min read'}</span>
        </div>
        <h1 className={styles.title}>{post.title}</h1>

        {/* Twitter source attribution */}
        {post.source_author && (
          <div className={styles.sourceAttribution}>
            <span className={styles.sourceIcon}>🐦</span>
            <span>Inspired by{' '}
              <a
                href={post.source_tweet_url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.sourceLink}
              >
                {post.source_author}
              </a>{' '}on X (Twitter)
            </span>
          </div>
        )}
      </header>

      {/* ── Featured Image ──────────────────────────────────────────────────── */}
      {post.image && (
        <div
          className={styles.featuredImage}
          style={{ backgroundImage: `url(${post.image})` }}
          role="img"
          aria-label={post.title}
        />
      )}

      {/* ── Article Content ─────────────────────────────────────────────────── */}
      <div className={styles.content}>
        {post.content && post.content.trim().startsWith('<') ? (
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        ) : (
          <div style={{ whiteSpace: 'pre-wrap' }}>{post.content}</div>
        )}
      </div>

      {/* ── Amazon Affiliate Box (affiliate posts only) ──────────────────────── */}
      {post.amazon_affiliate_link && (
        <div className={styles.affiliateBox}>
          <div className={styles.affiliateContent}>
            <div className={styles.affiliateInfo}>
              {post.brand && <span className={styles.affiliateBrand}>{post.brand}</span>}
              <p className={styles.affiliateTitle}>{post.title}</p>
            </div>
            <a
              href={post.amazon_affiliate_link}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className={styles.affiliateBtn}
              id={`amazon-buy-${slug}`}
            >
              🛒 Check Price on Amazon
            </a>
          </div>
          <p className={styles.affiliateDisclaimer}>
            * As an Amazon Associate, we earn from qualifying purchases.
          </p>
        </div>
      )}

      {/* ── FAQ Section ─────────────────────────────────────────────────────── */}
      {faqs.length > 0 && (
        <section className={styles.faqSection}>
          <h2 className={styles.faqTitle}>❓ Frequently Asked Questions</h2>
          <div className={styles.faqList}>
            {faqs.map((faq, i) => (
              <details key={i} className={styles.faqItem}>
                <summary className={styles.faqQuestion}>
                  {faq.question}
                </summary>
                <p className={styles.faqAnswer}>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* ── Tags & Author Footer ─────────────────────────────────────────────── */}
      <footer className={styles.footer}>
        {post.tags && post.tags.length > 0 && (
          <div className={styles.tags}>
            {post.tags.map(tag => (
              <span key={tag} className={styles.tag}>#{tag}</span>
            ))}
          </div>
        )}

        <div className={styles.author}>
          <div className={styles.avatar}>🤖</div>
          <div className={styles.authorInfo}>
            <h4>Written by AutoBlog AI</h4>
            <p>AI-powered content generation from the latest trends.</p>
          </div>
        </div>
      </footer>

      {/* ── JSON-LD Schemas ──────────────────────────────────────────────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </article>
  );
}
