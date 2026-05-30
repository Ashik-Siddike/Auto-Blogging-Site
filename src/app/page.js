import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import styles from './page.module.css';
import Newsletter from "@/components/Newsletter";

export const revalidate = 60; // Revalidate every 60 seconds

export default async function Home() {
  const { data: posts, error } = await supabase
    .from('blogs')
    .select('id, title, slug, summary, category, created_at, read_time, image')
    .order('created_at', { ascending: false })
    .limit(20);

  let postsData = posts;

  if (error) {
    console.log('Note: Supabase "blogs" table not found or RLS restricted. Showing placeholder data.');
    // Provide placeholder data for UI demonstration
    postsData = [
      {
        id: '1',
        title: 'How to Build an AI Auto-Blogging System',
        slug: 'how-to-build-ai-auto-blogging',
        summary: 'Learn the architecture behind a fully automated blogging system using Python, Next.js, and Supabase.',
        category: 'Automation',
        created_at: new Date().toISOString(),
        read_time: '6 min read',
      },
      {
        id: '2',
        title: 'Next.js 15 App Router: SEO Best Practices',
        slug: 'nextjs-15-seo-best-practices',
        summary: 'Discover how Server-Side Rendering and dynamic metadata can boost your blog rankings on Google.',
        category: 'Web Dev',
        created_at: new Date(Date.now() - 86400000).toISOString(),
        read_time: '4 min read',
      },
      {
        id: '3',
        title: 'Mastering Premium UI with Glassmorphism',
        slug: 'mastering-premium-ui-glassmorphism',
        summary: 'A complete guide to designing modern, eye-catching user interfaces with CSS glassmorphism.',
        category: 'Design',
        created_at: new Date(Date.now() - 172800000).toISOString(),
        read_time: '5 min read',
      }
    ];
  }

  return (
    <div className="container">
      <section className={styles.hero}>
        <h1 className="animate-fade-in">Insights & Tutorials</h1>
        <p className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Discover the latest articles on web development, automation, and AI.
        </p>
      </section>

      <section className={styles.grid}>
        {postsData && postsData.length > 0 ? (
          postsData.map((post, i) => (
            <Link 
              href={`/post/${post.slug}`} 
              key={post.id} 
              className={`${styles.card} glass-panel animate-fade-in`}
              style={{ animationDelay: `${0.1 * (i + 2)}s` }}
            >
              {post.image && (
                <div className={styles.cardImage} style={{ backgroundImage: `url(${post.image})` }} />
              )}
              <div className={styles.cardContent}>
                <div className={styles.meta}>
                  <span className={styles.category}>{post.category || 'Article'}</span>
                  <span className={styles.date}>
                    {new Date(post.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
                <h2 className={styles.title}>{post.title}</h2>
                <p className={styles.summary}>{post.summary}</p>
                <div className={styles.footer}>
                  <span className={styles.readTime}>⏱️ {post.read_time || '5 min read'}</span>
                  <span className={styles.readMore}>Read Article →</span>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className={styles.empty}>
            <h2>No articles found</h2>
            <p>Check back later for new premium content!</p>
          </div>
        )}
      </section>

      <Newsletter />
    </div>
  );
}
