'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type NavbarProps = {
  theme?: 'light' | 'dark';
  onThemeChange?: (theme: string) => void;
};

export function Navbar({ theme = 'light', onThemeChange }: NavbarProps) {
  const [isScrolled, isScrolledSet] = useState(false);
  const [activeTheme, setActiveTheme] = useState<string>('cream');

  useEffect(() => {
    const handleScroll = () => {
      isScrolledSet(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const applyTheme = (t: string) => {
    setActiveTheme(t);
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.theme = t;
    }
    onThemeChange?.(t);
  };

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-blue-300/60 bg-blue-950/75 shadow-lg backdrop-blur-2xl'
          : 'bg-blue-950/45 backdrop-blur-xl'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container-shell">
        <div className="flex items-center justify-between py-4 sm:py-6">
          {/* Logo */}
          <motion.div
            className="flex flex-col"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-100">
              Royal Marriage Lawn
            </p>
            <p className="text-sm font-medium text-blue-100/80">Premium Wedding Venue</p>
          </motion.div>

          {/* Navigation Links - Desktop Only */}
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                  className="rounded-full px-3 py-1.5 text-sm font-medium text-blue-50 transition-all hover:bg-blue-900/40 hover:text-white"
                  whileHover={{ y: -2, scale: 1.02 }}
              >
                {link.label}
              </motion.a>
            ))}
          </nav>

          {/* Theme Switcher */}
          <div className="flex items-center gap-3">
            <motion.div
              className="hidden items-center gap-2 sm:flex"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {[
                { name: 'cream', color: 'from-sky-100 to-sky-200' },
                { name: 'gold', color: 'from-slate-900 to-slate-800' },
                { name: 'pink', color: 'from-sky-100 to-sky-200' },
              ].map((t) => (
                <motion.button
                  key={t.name}
                  onClick={() => applyTheme(t.name)}
                  className={`h-8 w-8 rounded-full border-2 transition-all ${
                    activeTheme === t.name
                      ? 'border-blue-300 ring-2 ring-offset-2 ring-blue-300'
                      : 'border-blue-200'
                  }`}
                  style={{
                    background: t.color.includes('sky')
                      ? 'linear-gradient(135deg, #bfdbfe 0%, #1d4ed8 100%)'
                      : 'linear-gradient(135deg, #1e3a8a 0%, #172554 100%)',
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
