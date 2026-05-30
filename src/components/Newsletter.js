'use client';
import styles from './Newsletter.module.css';

export default function Newsletter() {
  return (
    <div className={`${styles.newsletter} glass-panel`}>
      <div className={styles.content}>
        <h2>Get the Latest Insights 🚀</h2>
        <p>Subscribe to our newsletter and never miss an update from our AI-powered blog.</p>
        <form className={styles.form} onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); }}>
          <input 
            type="email" 
            placeholder="Enter your email address" 
            required 
            className={styles.input}
          />
          <button type="submit" className={styles.button}>Subscribe</button>
        </form>
        <p className={styles.spam}>We promise not to spam. Unsubscribe at any time.</p>
      </div>
    </div>
  );
}
