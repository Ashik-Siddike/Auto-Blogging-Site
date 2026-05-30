'use client';
import { useState, useEffect } from 'react';
import { useTheme } from '@/components/ThemeProvider';

export default function AdminSettings() {
  const { theme, toggleTheme } = useTheme();
  const [siteName, setSiteName] = useState('Premium Blog');
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    // In a real app, this would save to Supabase 'bot_config' or similar
    localStorage.setItem('siteName', siteName);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  useEffect(() => {
    const savedName = localStorage.getItem('siteName');
    if (savedName) setSiteName(savedName);
  }, []);

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Site Settings</h1>
      <p style={{ color: 'var(--dim-color)' }}>Customize the appearance and basic information of your blog.</p>

      <div style={{ display: 'grid', gap: '2rem', marginTop: '2rem', maxWidth: '600px' }}>
        
        {/* Appearance Settings */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ margin: '0 0 1rem 0' }}>🎨 Appearance</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--dim-color)', marginBottom: '1rem' }}>
            Choose the default theme for your website. Current theme: <strong>{theme}</strong>
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              onClick={() => toggleTheme('light')}
              style={{ padding: '0.8rem 1.5rem', borderRadius: '8px', cursor: 'pointer', border: theme === 'light' ? '2px solid var(--primary-color)' : '1px solid var(--border-color)', background: '#ffffff', color: '#111827' }}
            >
              Light
            </button>
            <button 
              onClick={() => toggleTheme('dark')}
              style={{ padding: '0.8rem 1.5rem', borderRadius: '8px', cursor: 'pointer', border: theme === 'dark' ? '2px solid var(--primary-color)' : '1px solid var(--border-color)', background: '#111827', color: '#ffffff' }}
            >
              Dark
            </button>
            <button 
              onClick={() => toggleTheme('glass')}
              style={{ padding: '0.8rem 1.5rem', borderRadius: '8px', cursor: 'pointer', border: theme === 'glass' ? '2px solid var(--primary-color)' : '1px solid var(--border-color)', background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.0))', color: 'inherit', backdropFilter: 'blur(10px)' }}
            >
              Glassmorphism
            </button>
          </div>
        </div>

        {/* General Settings */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ margin: '0 0 1rem 0' }}>⚙️ General Information</h3>
          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Website Name</label>
              <input 
                type="text" 
                value={siteName}
                onChange={e => setSiteName(e.target.value)}
                style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)', fontSize: '1rem' }}
              />
            </div>
            <button type="submit" style={{ padding: '0.8rem', borderRadius: '6px', background: 'var(--primary-color)', color: 'white', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>
              {saved ? 'Saved Successfully!' : 'Save Settings'}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
