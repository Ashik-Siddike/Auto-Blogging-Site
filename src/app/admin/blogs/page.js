'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('blogs')
      .select('*')
      .order('created_at', { ascending: false });

    if (error && error.code !== '42P01') {
      console.error('Error fetching blogs:', error);
    } else {
      setBlogs(data || []);
    }
    setLoading(false);
  };

  const deleteBlog = async (id) => {
    if (!confirm('Are you sure you want to delete this blog?')) return;
    const { error } = await supabase.from('blogs').delete().eq('id', id);
    if (error) {
      alert('Error deleting blog');
    } else {
      fetchBlogs();
    }
  };

  if (loading) return <div>Loading blogs...</div>;

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Manage Blogs</h1>
      <p style={{ color: 'var(--dim-color)' }}>Edit or remove AI-generated blogs if you do not like them.</p>

      {blogs.length === 0 ? (
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
          No blogs found. Your AI bot has not published anything yet!
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
          {blogs.map(blog => (
            <div key={blog.id} className="glass-panel" style={{ padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0' }}>{blog.title}</h3>
                <div style={{ fontSize: '0.85rem', color: 'var(--dim-color)' }}>
                  {new Date(blog.created_at).toLocaleString()} • {blog.category}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  onClick={() => alert('Edit feature coming soon!')}
                  style={{ padding: '0.5rem 1rem', background: 'var(--primary-color)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Edit
                </button>
                <button 
                  onClick={() => deleteBlog(blog.id)}
                  style={{ padding: '0.5rem 1rem', background: '#ff4d4f', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
