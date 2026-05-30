import styles from '../about/page.module.css';

export const metadata = {
  title: 'Privacy Policy — AutoBlog.Pro',
  description: 'Read the AutoBlog.Pro privacy policy to understand how we collect, use, and protect your data.',
};

export default function PrivacyPage() {
  return (
    <div className="container">
      <section className={styles.hero}>
        <h1 className="animate-fade-in">Privacy Policy</h1>
        <p className={styles.lastUpdated}>Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
      </section>

      <div className={styles.legalContent}>
        <p>
          At AutoBlog.Pro, your privacy is critically important to us. This Privacy Policy explains
          what information we collect, how we use it, and what rights you have in relation to it.
        </p>

        <h2>1. Information We Collect</h2>
        <p>We may collect the following types of information:</p>
        <ul>
          <li><strong>Personal Information:</strong> Name and email address when you subscribe to our newsletter or use the contact form.</li>
          <li><strong>Usage Data:</strong> Anonymous analytics data such as pages viewed, time spent on site, and referral source.</li>
          <li><strong>Cookies:</strong> We use essential cookies for theme preferences and optional analytics cookies.</li>
        </ul>

        <h2>2. How We Use Your Information</h2>
        <p>We use the collected data for the following purposes:</p>
        <ul>
          <li>To deliver and improve our blog content and services.</li>
          <li>To send newsletter updates (only if you opted in).</li>
          <li>To respond to inquiries submitted via the contact form.</li>
          <li>To analyze site performance and improve user experience.</li>
        </ul>

        <h2>3. Third-Party Services</h2>
        <p>
          We may use third-party services like Vercel (hosting), Supabase (database), and Google Analytics.
          These services have their own privacy policies, and we encourage you to review them.
        </p>

        <h2>4. Affiliate Disclosure</h2>
        <p>
          Some articles on this site contain affiliate links (e.g., Amazon Associates). When you click on these
          links and make a purchase, we may earn a small commission at no additional cost to you. This helps
          support the site and allows us to continue providing free content.
        </p>

        <h2>5. Data Retention</h2>
        <p>
          We retain your personal information only for as long as necessary to fulfill the purposes outlined
          in this policy. You can request deletion of your data at any time by contacting us.
        </p>

        <h2>6. Your Rights</h2>
        <p>You have the right to:</p>
        <ul>
          <li>Access the personal data we hold about you.</li>
          <li>Request correction or deletion of your data.</li>
          <li>Opt out of marketing communications at any time.</li>
          <li>Lodge a complaint with a data protection authority.</li>
        </ul>

        <h2>7. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please reach out to us at{' '}
          <a href="/contact" style={{ color: 'var(--accent-color)' }}>our contact page</a>.
        </p>
      </div>
    </div>
  );
}
