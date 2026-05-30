import React from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            AutoBlog<span style={{ color: 'var(--accent-color)' }}>.Pro</span>
          </Link>
          <p className={styles.desc}>
            Premium SEO-optimized blogging platform powered by Next.js and AI.
          </p>
        </div>
        
        <div className={styles.links}>
          <div className={styles.column}>
            <h4>Pages</h4>
            <Link href="/">Home</Link>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className={styles.column}>
            <h4>Legal</h4>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} AutoBlog.Pro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
