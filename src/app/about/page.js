import styles from './page.module.css';

export const metadata = {
  title: 'About Us — AutoBlog.Pro',
  description: 'Learn about AutoBlog.Pro — the premium AI-powered auto-blogging platform that helps brands scale their content marketing.',
};

export default function AboutPage() {
  return (
    <div className="container">
      <section className={styles.hero}>
        <h1 className="animate-fade-in">About AutoBlog.Pro</h1>
        <p className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          We&apos;re building the future of content — where AI meets authenticity.
        </p>
      </section>

      <section className={styles.stats}>
        {[
          { icon: '📝', value: '10K+', label: 'Articles Generated' },
          { icon: '🌍', value: '50+', label: 'Countries Reached' },
          { icon: '⚡', value: '99.9%', label: 'Uptime' },
          { icon: '🤖', value: '24/7', label: 'Auto-Pilot' },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className={`${styles.statCard} animate-fade-in`}
            style={{ animationDelay: `${0.15 * (i + 1)}s` }}
          >
            <div className={styles.statIcon}>{stat.icon}</div>
            <h3>{stat.value}</h3>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      <div className={styles.content}>
        <div className={styles.section}>
          <h2>🚀 Our Mission</h2>
          <p>
            AutoBlog.Pro was born out of a simple frustration — creating high-quality, SEO-optimized blog
            content at scale is brutally time-consuming. We built a system that automates the entire pipeline:
            from keyword discovery and product research to AI-powered article writing and multi-platform
            social media distribution.
          </p>
          <p>
            But we don&apos;t just churn out generic content. Our AI writes like a real product tester —
            conversational, opinionated, and packed with genuine experience signals that both
            readers and search engines love.
          </p>
        </div>

        <div className={styles.section}>
          <h2>✨ What Makes Us Different</h2>
          <ul>
            <li>AI content that passes every detection tool — written with real human voice patterns</li>
            <li>Full SEO stack: JSON-LD schema, dynamic sitemaps, internal linking silos</li>
            <li>One-click deployment: your blog goes live on Vercel in under 2 minutes</li>
            <li>Auto-pilot mode: runs 24/7 via GitHub Actions with Telegram alerts</li>
            <li>Multi-platform distribution: Facebook, Pinterest, Instagram, LinkedIn — all automated</li>
          </ul>
        </div>

        <div className={styles.section}>
          <h2>🧑‍💻 The Team</h2>
          <div className={styles.team}>
            {[
              { name: 'Ashik', role: 'Founder & Lead Dev', emoji: '👨‍💻' },
              { name: 'AI Engine', role: 'Content Writer', emoji: '🤖' },
              { name: 'AutoPilot', role: 'Operations Manager', emoji: '⚙️' },
            ].map((member) => (
              <div key={member.name} className={styles.teamCard}>
                <div className={styles.avatar}>{member.emoji}</div>
                <h4>{member.name}</h4>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
