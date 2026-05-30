'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ totalBlogs: 0, views: 0, clicks: 0 });

  useEffect(() => {
    async function fetchStats() {
      // In a real scenario, this would aggregate from analytics or supabase
      const { count } = await supabase.from('blogs').select('*', { count: 'exact', head: true });
      setStats({
        totalBlogs: count || 0,
        views: Math.floor(Math.random() * 5000) + 1000, // Dummy data for showcase
        clicks: Math.floor(Math.random() * 500) + 50,
      });
    }
    fetchStats();
  }, []);

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Dashboard Overview</h1>
      <p style={{ color: 'var(--dim-color)' }}>Welcome back to your Auto-Blogging Admin Panel!</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
          <h3 style={{ margin: '0 0 1rem 0', color: 'var(--dim-color)' }}>Total Published Blogs</h3>
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
            {stats.totalBlogs}
          </div>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
          <h3 style={{ margin: '0 0 1rem 0', color: 'var(--dim-color)' }}>Weekly Page Views (Est.)</h3>
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#10b981' }}>
            {stats.views}
          </div>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
          <h3 style={{ margin: '0 0 1rem 0', color: 'var(--dim-color)' }}>Ad Clicks / Conversions</h3>
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#f59e0b' }}>
            {stats.clicks}
          </div>
        </div>
      </div>
    </div>
  );
}
