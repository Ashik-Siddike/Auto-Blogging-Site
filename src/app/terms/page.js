import styles from '../about/page.module.css';

export const metadata = {
  title: 'Terms of Service — AutoBlog.Pro',
  description: 'Review the Terms of Service for using AutoBlog.Pro and its content platform.',
};

export default function TermsPage() {
  return (
    <div className="container">
      <section className={styles.hero}>
        <h1 className="animate-fade-in">Terms of Service</h1>
        <p className={styles.lastUpdated}>Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
      </section>

      <div className={styles.legalContent}>
        <p>
          Welcome to AutoBlog.Pro. By accessing and using this website, you agree to be bound by these
          Terms of Service. If you disagree with any part of these terms, please do not use our site.
        </p>

        <h2>1. Use of Content</h2>
        <p>
          All content published on AutoBlog.Pro — including articles, images, and reviews — is for
          informational purposes only. We strive for accuracy, but we do not guarantee that all information
          is complete, correct, or up-to-date.
        </p>

        <h2>2. Affiliate Links & Disclaimers</h2>
        <p>
          This site contains affiliate links to products on Amazon and other retailers. When you click
          these links and make a purchase, we may earn a commission. This does not affect the price you
          pay. Product opinions are our own and are not influenced by affiliate partnerships.
        </p>

        <h2>3. Intellectual Property</h2>
        <p>
          Unless otherwise stated, all content on AutoBlog.Pro is the intellectual property of AutoBlog.Pro.
          You may not reproduce, distribute, or republish any content without prior written permission.
        </p>

        <h2>4. User Conduct</h2>
        <p>When using our site, you agree not to:</p>
        <ul>
          <li>Use the site for any unlawful purpose or to violate any laws.</li>
          <li>Attempt to gain unauthorized access to any part of the site or its systems.</li>
          <li>Transmit any malware, viruses, or harmful code.</li>
          <li>Scrape, crawl, or harvest content from the site without permission.</li>
        </ul>

        <h2>5. Limitation of Liability</h2>
        <p>
          AutoBlog.Pro is provided &quot;as is&quot; without any warranties, express or implied. We are not liable
          for any direct, indirect, incidental, or consequential damages arising from the use of this site
          or any products linked from it.
        </p>

        <h2>6. Newsletter & Communications</h2>
        <p>
          By subscribing to our newsletter, you consent to receiving periodic emails about new content
          and updates. You can unsubscribe at any time using the link provided in each email.
        </p>

        <h2>7. Modifications</h2>
        <p>
          We reserve the right to modify these Terms of Service at any time. Changes will be effective
          immediately upon posting. Continued use of the site after changes constitutes acceptance
          of the updated terms.
        </p>

        <h2>8. Contact</h2>
        <p>
          If you have any questions about these Terms, please visit our{' '}
          <a href="/contact" style={{ color: 'var(--accent-color)' }}>contact page</a>.
        </p>
      </div>
    </div>
  );
}
