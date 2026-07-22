'use client';

import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle({ className = '' }) {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('evanshi-theme', next ? 'dark' : 'light');
  };

  if (!mounted) {
    return (
      <div className={`w-9 h-9 rounded-full ${className}`} aria-hidden="true" />
    );
  }

  return (
    <button
      onClick={toggle}
      aria-label="Toggle color theme"
      className={`relative w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${className}`}
      style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
    >
      {isDark ? (
        <Sun size={16} strokeWidth={2} />
      ) : (
        <Moon size={16} strokeWidth={2} />
      )}
    </button>
  );
}
