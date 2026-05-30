"use client";

import React from 'react';
import { useTheme } from './ThemeProvider';
import styles from './ThemeToggle.module.css';

export default function ThemeToggle() {
  const { theme, changeTheme } = useTheme();

  return (
    <div className={styles.themeToggle}>
      <select 
        value={theme} 
        onChange={(e) => changeTheme(e.target.value)}
        className={styles.select}
      >
        <option value="light">☀️ Light</option>
        <option value="dark">🌙 Dark</option>
        <option value="glass">🔮 Glassmorphism</option>
      </select>
    </div>
  );
}
