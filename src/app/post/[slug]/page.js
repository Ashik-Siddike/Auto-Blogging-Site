import { supabase } from '@/lib/supabaseClient';
import styles from './page.module.css';
import { notFound } from 'next/navigation';

export const revalidate = 60;

// Dynamic SEO metadata
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data: post } = await supabase
    .from('blogs')
    .select('title, summary')
    .eq('slug', slug)
    .single();

  if (!post) {
    return { title: 'Post Not Found' };
  }

  return {
    title: `${post.title} | AutoBlog.Pro`,
    description: post.summary,
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  
  const { data: post, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error || !post) {
    notFound();
  }

  return (
    <article className="container animate-fade-in">
      <header className={styles.header}>
        <div className={styles.meta}>
          <span className={styles.category}>{post.category || 'Article'}</span>
          <span className={styles.date}>
            {new Date(post.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </span>
          <span className={styles.readTime}>⏱️ {post.read_time || '5 min read'}</span>
        </div>
        <h1 className={styles.title}>{post.title}</h1>
      </header>

      {post.image && (
        <div className={styles.featuredImage} style={{ backgroundImage: `url(${post.image})` }} />
      )}

      <div className={styles.content}>
        {/* Render markdown or HTML content */}
        {/* Since the bot generates Markdown, we could use a package like react-markdown, 
            but for now we will just dangerouslySetInnerHTML if it's HTML, or pre-wrap text */}
        {post.content && post.content.startsWith('<') ? (
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        ) : (
          <div style={{ whiteSpace: 'pre-wrap' }}>{post.content}</div>
        )}
      </div>

      <footer className={styles.footer}>
        <div className={styles.tags}>
          {post.tags && post.tags.map(tag => (
            <span key={tag} className={styles.tag}>#{tag}</span>
          ))}
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              "headline": post.title,
              "image": [
                post.image || `${process.env.NEXT_PUBLIC_SITE_URL}/default-og.jpg`
               ],
              "datePublished": new Date(post.created_at).toISOString(),
              "author": [{
                  "@type": "Person",
                  "name": "Admin"
              }]
            })
          }}
        />

        <div className={styles.author}>
          <div className={styles.avatar}>🤖</div>
          <div className={styles.authorInfo}>
            <h4>Written by AutoBlog AI</h4>
            <p>Automated insight generation.</p>
          </div>
        </div>
      </footer>
    </article>
  );
}
