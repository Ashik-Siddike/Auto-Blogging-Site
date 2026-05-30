'use client';

import { useState } from 'react';
import styles from '../about/page.module.css';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // In production, wire this to an API endpoint or email service
    setSubmitted(true);
  }

  return (
    <div className="container">
      <section className={styles.hero}>
        <h1 className="animate-fade-in">Get in Touch</h1>
        <p className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Have a question, partnership idea, or need a custom setup? We&apos;d love to hear from you.
        </p>
      </section>

      {submitted ? (
        <div className={`${styles.formWrapper} animate-fade-in`} style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
          <h2 style={{ marginBottom: '0.5rem' }}>Message Sent!</h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            Thanks for reaching out. We&apos;ll get back to you within 24 hours.
          </p>
        </div>
      ) : (
        <form className={`${styles.formWrapper} animate-fade-in`} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="contact-name">Your Name</label>
            <input id="contact-name" type="text" placeholder="John Doe" required />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="contact-email">Email Address</label>
            <input id="contact-email" type="email" placeholder="you@example.com" required />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="contact-subject">Subject</label>
            <input id="contact-subject" type="text" placeholder="Partnership / Support / Other" />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" placeholder="Tell us what you need..." required />
          </div>
          <button type="submit" className={styles.submitBtn}>Send Message →</button>
        </form>
      )}

      <div className={styles.contactInfo}>
        <div className={styles.infoCard}>
          <div className={styles.infoIcon}>📧</div>
          <h4>Email</h4>
          <p>hello@autoblog.pro</p>
        </div>
        <div className={styles.infoCard}>
          <div className={styles.infoIcon}>💬</div>
          <h4>Response Time</h4>
          <p>Under 24 hours</p>
        </div>
        <div className={styles.infoCard}>
          <div className={styles.infoIcon}>🌐</div>
          <h4>Based In</h4>
          <p>Bangladesh 🇧🇩</p>
        </div>
      </div>
    </div>
  );
}
