'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import styles from './Admin.module.css';

export default function AdminLayout({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const pathname = usePathname();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthError(error.message);
  };

  if (loading) {
    return <div className={styles.loading}>Loading Admin Panel...</div>;
  }

  if (!session) {
    return (
      <div className={styles.loginContainer}>
        <form onSubmit={handleLogin} className={`glass-panel ${styles.loginForm}`}>
          <h2>Client Admin Login</h2>
          {authError && <div className={styles.error}>{authError}</div>}
          <input 
            type="email" 
            placeholder="Email Address" 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            required 
            className={styles.input}
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            required 
            className={styles.input}
          />
          <button type="submit" className={styles.button}>Login</button>
        </form>
      </div>
    );
  }

  return (
    <div className={styles.adminLayout}>
      <aside className={styles.sidebar}>
        <h2>Admin Panel</h2>
        <nav className={styles.nav}>
          <Link href="/admin" className={pathname === '/admin' ? styles.active : ''}>📊 Dashboard</Link>
          <Link href="/admin/blogs" className={pathname === '/admin/blogs' ? styles.active : ''}>📝 Manage Blogs</Link>
          <Link href="/admin/settings" className={pathname === '/admin/settings' ? styles.active : ''}>⚙️ Settings</Link>
          <button onClick={() => supabase.auth.signOut()} className={styles.logoutBtn}>🚪 Logout</button>
        </nav>
      </aside>
      <main className={styles.mainContent}>
        {children}
      </main>
    </div>
  );
}
