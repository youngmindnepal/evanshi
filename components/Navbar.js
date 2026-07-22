'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Users,
  Code2,
  BookOpen,
  Calendar,
  Sparkles,
  Star,
  Zap,
  Hexagon,
  Sun,
  Moon,
} from 'lucide-react';

const megaMenuData = [
  {
    name: 'Programs',
    href: '/programs',
    icon: BookOpen,
    color: '#3b82f6',
    sections: [
      {
        title: 'Training',
        icon: BookOpen,
        items: [
          {
            name: 'Student Training',
            desc: 'Hands-on tech bootcamps',
            href: '/programs/training',
            badge: 'Popular',
          },
          {
            name: 'Corporate Training',
            desc: 'Upskill your workforce',
            href: '/programs/corporate',
          },
          {
            name: 'Workshops',
            desc: 'Short-term skill sessions',
            href: '/programs/workshops',
            badge: 'New',
          },
        ],
      },
      {
        title: 'Career Paths',
        icon: Star,
        items: [
          {
            name: 'Internship Programs',
            desc: 'Real-world project experience',
            href: '/programs/internship',
            badge: 'Hiring',
          },
          {
            name: 'Job Placement',
            desc: 'Land your dream role',
            href: '/programs/placement',
          },
          {
            name: 'Mentorship',
            desc: '1-on-1 expert guidance',
            href: '/programs/mentorship',
          },
        ],
      },
      {
        title: 'Featured',
        icon: Sparkles,
        items: [
          {
            name: 'Featured Courses',
            desc: 'Top-rated curriculum',
            href: '/programs/courses',
          },
          {
            name: 'Certifications',
            desc: 'Industry-recognized certs',
            href: '/programs/certifications',
          },
        ],
      },
    ],
  },
  {
    name: 'Services',
    href: '/services',
    icon: Code2,
    color: '#06b6d4',
    sections: [
      {
        title: 'Development',
        icon: Code2,
        items: [
          {
            name: 'Software Development',
            desc: 'Custom web & mobile apps',
            href: '/services/development',
          },
          {
            name: 'UI/UX Design',
            desc: 'User-centered interfaces',
            href: '/services/design',
            badge: 'Trending',
          },
          {
            name: 'MVP Building',
            desc: 'Launch your startup fast',
            href: '/services/mvp',
          },
        ],
      },
      {
        title: 'Business',
        icon: Star,
        items: [
          {
            name: 'Startup Support',
            desc: 'From idea to scale',
            href: '/services/startup',
          },
          {
            name: 'Tech Consulting',
            desc: 'Strategic architecture',
            href: '/services/consulting',
          },
          {
            name: 'Digital Marketing',
            desc: 'Growth & visibility',
            href: '/services/marketing',
          },
        ],
      },
      {
        title: 'Support',
        icon: Users,
        items: [
          {
            name: 'Career Counseling',
            desc: 'Find your tech path',
            href: '/services/career',
          },
          {
            name: 'Resume Review',
            desc: 'Stand out to employers',
            href: '/services/resume',
          },
        ],
      },
    ],
  },
  {
    name: 'About',
    href: '/about',
    icon: Users,
    color: '#8b5cf6',
    sections: [
      {
        title: 'Company',
        icon: Hexagon,
        items: [
          { name: 'Our Story', desc: 'How we started', href: '/about' },
          {
            name: 'Mentor Team',
            desc: 'Meet the experts',
            href: '/about/team',
          },
          {
            name: 'Careers',
            desc: 'Join our mission',
            href: '/about/careers',
            badge: "We're Hiring",
          },
        ],
      },
      {
        title: 'Impact',
        icon: Star,
        items: [
          {
            name: 'Success Stories',
            desc: 'Student transformations',
            href: '/about/success',
          },
          {
            name: 'Partners',
            desc: 'Trusted collaborators',
            href: '/about/partners',
          },
          {
            name: 'Testimonials',
            desc: 'What they say',
            href: '/about/testimonials',
          },
        ],
      },
    ],
  },
  {
    name: 'Community',
    href: '/community',
    icon: Calendar,
    color: '#f59e0b',
    sections: [
      {
        title: 'Connect',
        icon: Users,
        items: [
          {
            name: 'Events',
            desc: 'Workshops & meetups',
            href: '/community/events',
          },
          {
            name: 'Webinars',
            desc: 'Live online sessions',
            href: '/community/webinars',
            badge: 'Live',
          },
          {
            name: 'Discord',
            desc: 'Join the conversation',
            href: '/community/discord',
          },
        ],
      },
      {
        title: 'Resources',
        icon: BookOpen,
        items: [
          { name: 'Blog', desc: 'Tech insights & tips', href: '/blog' },
          { name: 'FAQ', desc: 'Common questions', href: '/faq' },
          { name: 'Newsletter', desc: 'Stay updated', href: '/newsletter' },
        ],
      },
    ],
  },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [isDark, setIsDark] = useState(true);
  const [mounted, setMounted] = useState(false);
  const closeTimeoutRef = useRef(null);

  // Initialize theme
  useEffect(() => {
    const stored = localStorage.getItem('evanshi-theme');
    const prefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches;
    const dark = stored ? stored === 'dark' : prefersDark;
    setIsDark(dark);
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    setMounted(true);
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('evanshi-theme', next ? 'dark' : 'light');
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseEnter = (name) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveMegaMenu(name);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => setActiveMegaMenu(null), 200);
  };

  const closeMobileMenu = () => {
    setIsMobileOpen(false);
    setMobileExpanded(null);
  };

  // Dark theme styles
  const darkNavBg = isScrolled
    ? 'rgba(10, 15, 30, 0.9)'
    : 'rgba(10, 15, 30, 0.65)';
  const lightNavBg = isScrolled
    ? 'rgba(255, 255, 255, 0.9)'
    : 'rgba(255, 255, 255, 0.75)';

  const darkBorder = 'rgba(255, 255, 255, 0.08)';
  const lightBorder = 'rgba(0, 0, 0, 0.08)';

  const darkShadow = isScrolled
    ? '0 20px 60px -20px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05) inset'
    : '0 10px 40px -10px rgba(0, 0, 0, 0.3)';
  const lightShadow = isScrolled
    ? '0 20px 60px -20px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.03) inset'
    : '0 10px 40px -10px rgba(0, 0, 0, 0.05)';

  if (!mounted) {
    return (
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl rounded-2xl bg-slate-900/80 backdrop-blur-2xl">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16" />
        </div>
      </nav>
    );
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl transition-all duration-500"
        style={{
          background: isDark ? darkNavBg : lightNavBg,
          backdropFilter: 'blur(30px) saturate(180%)',
          WebkitBackdropFilter: 'blur(30px) saturate(180%)',
          border: `1px solid ${isDark ? darkBorder : lightBorder}`,
          borderRadius: '20px',
          boxShadow: isDark ? darkShadow : lightShadow,
        }}
      >
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 group flex-shrink-0"
            >
              <div className="relative w-20 h-20 sm:w-24 sm:h-24">
                <Image
                  src="/logo.png"
                  alt="EVANSHI Logo"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain"
                  sizes="44px"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span
                  className={`font-bold text-base sm:text-lg tracking-tight leading-none ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  EVANSHI
                </span>
                <span className="text-blue-400 text-[9px] sm:text-[10px] font-semibold tracking-[0.2em] uppercase leading-tight">
                  Solution
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {megaMenuData.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(item.name)}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                      activeMegaMenu === item.name
                        ? isDark
                          ? 'text-white bg-white/10'
                          : 'text-slate-900 bg-slate-100'
                        : isDark
                        ? 'text-white/60 hover:text-white hover:bg-white/5'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <span>{item.name}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-300 ${
                        activeMegaMenu === item.name ? 'rotate-180' : ''
                      }`}
                      strokeWidth={2}
                    />
                  </Link>

                  {activeMegaMenu === item.name && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${item.color}, ${item.color}80, transparent)`,
                      }}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`relative p-2.5 rounded-xl transition-all duration-300 border border-transparent hover:border-current ${
                  isDark
                    ? 'text-white/60 hover:text-white hover:bg-white/10'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
                aria-label={
                  isDark ? 'Switch to light mode' : 'Switch to dark mode'
                }
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                <AnimatePresence mode="wait">
                  {isDark ? (
                    <motion.div
                      key="sun"
                      initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Sun size={18} strokeWidth={2} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="moon"
                      initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Moon size={18} strokeWidth={2} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>

              <Link
                href="/contact"
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${
                  isDark
                    ? 'text-white/70 hover:text-white hover:bg-white/10 border-white/10'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border-slate-200'
                }`}
              >
                Contact
              </Link>
              <Link
                href="/apply"
                className="group relative px-5 py-2.5 rounded-full text-sm font-bold text-white overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                  boxShadow: '0 10px 30px -10px rgba(59, 130, 246, 0.5)',
                }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Zap className="w-4 h-4" strokeWidth={2.5} />
                  Apply Now
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </Link>
            </div>

            {/* Mobile Actions */}
            <div className="flex lg:hidden items-center gap-2 flex-shrink-0">
              {/* Mobile Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-xl transition-all duration-300 ${
                  isDark
                    ? 'text-white/60 hover:text-white hover:bg-white/10'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
                aria-label={
                  isDark ? 'Switch to light mode' : 'Switch to dark mode'
                }
              >
                {isDark ? (
                  <Sun size={18} strokeWidth={2} />
                ) : (
                  <Moon size={18} strokeWidth={2} />
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className={`p-2.5 rounded-xl transition-all duration-300 ${
                  isDark
                    ? 'text-white/80 hover:text-white hover:bg-white/10'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                }`}
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait">
                  {isMobileOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X size={22} strokeWidth={2} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu size={22} strokeWidth={2} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mega Menu Overlay */}
      <AnimatePresence>
        {activeMegaMenu && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm"
              onClick={() => setActiveMegaMenu(null)}
            />

            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              onMouseEnter={() => {
                if (closeTimeoutRef.current) {
                  clearTimeout(closeTimeoutRef.current);
                  closeTimeoutRef.current = null;
                }
              }}
              onMouseLeave={handleMouseLeave}
              className="fixed top-24 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-5xl"
              style={{
                background: isDark
                  ? 'rgba(15, 20, 40, 0.98)'
                  : 'rgba(255, 255, 255, 0.98)',
                backdropFilter: 'blur(40px) saturate(200%)',
                WebkitBackdropFilter: 'blur(40px) saturate(200%)',
                border: `1px solid ${
                  isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)'
                }`,
                borderRadius: '24px',
                boxShadow: isDark
                  ? '0 40px 100px -20px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.05) inset'
                  : '0 40px 100px -20px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.03) inset',
              }}
            >
              <div className="p-8 lg:p-10">
                {megaMenuData.map(
                  (menu) =>
                    activeMegaMenu === menu.name && (
                      <motion.div
                        key={menu.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
                      >
                        {menu.sections.map((section) => (
                          <div key={section.title}>
                            <div className="flex items-center gap-2 mb-4">
                              <div
                                className="w-8 h-8 rounded-lg flex items-center justify-center"
                                style={{ backgroundColor: `${menu.color}20` }}
                              >
                                <section.icon
                                  className="w-4 h-4"
                                  style={{ color: menu.color }}
                                  strokeWidth={2}
                                />
                              </div>
                              <h3
                                className={`text-xs font-bold uppercase tracking-widest ${
                                  isDark ? 'text-white/40' : 'text-slate-500'
                                }`}
                              >
                                {section.title}
                              </h3>
                            </div>
                            <div className="space-y-1">
                              {section.items.map((subItem) => (
                                <Link
                                  key={subItem.name}
                                  href={subItem.href}
                                  onClick={() => setActiveMegaMenu(null)}
                                  onMouseEnter={() =>
                                    setHoveredItem(subItem.name)
                                  }
                                  onMouseLeave={() => setHoveredItem(null)}
                                  className={`block group relative rounded-xl p-3 transition-all duration-300 ${
                                    isDark
                                      ? 'hover:bg-white/5'
                                      : 'hover:bg-slate-50'
                                  }`}
                                >
                                  <div className="flex items-center justify-between">
                                    <div>
                                      <div className="flex items-center gap-2">
                                        <p
                                          className={`text-sm font-semibold transition-colors ${
                                            isDark
                                              ? 'text-white/80 group-hover:text-white'
                                              : 'text-slate-800 group-hover:text-slate-900'
                                          }`}
                                        >
                                          {subItem.name}
                                        </p>
                                        {subItem.badge && (
                                          <span
                                            className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                                            style={{
                                              backgroundColor: `${menu.color}20`,
                                              color: menu.color,
                                            }}
                                          >
                                            {subItem.badge}
                                          </span>
                                        )}
                                      </div>
                                      <p
                                        className={`text-xs mt-0.5 transition-colors ${
                                          isDark
                                            ? 'text-white/30 group-hover:text-white/50'
                                            : 'text-slate-500 group-hover:text-slate-600'
                                        }`}
                                      >
                                        {subItem.desc}
                                      </p>
                                    </div>
                                    <ArrowRight
                                      className={`w-4 h-4 transition-all duration-300 ${
                                        hoveredItem === subItem.name
                                          ? 'opacity-100 translate-x-0'
                                          : 'opacity-0 -translate-x-2'
                                      }`}
                                      style={{ color: menu.color }}
                                      strokeWidth={2}
                                    />
                                  </div>
                                  <div
                                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-0 rounded-full transition-all duration-300 group-hover:h-8"
                                    style={{ backgroundColor: menu.color }}
                                  />
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    )
                )}
              </div>

              <div
                className="px-8 lg:px-10 py-4 border-t flex items-center justify-between"
                style={{
                  borderColor: isDark
                    ? 'rgba(255, 255, 255, 0.06)'
                    : 'rgba(0, 0, 0, 0.06)',
                }}
              >
                <div
                  className={`flex items-center gap-2 text-sm ${
                    isDark ? 'text-white/40' : 'text-slate-500'
                  }`}
                >
                  <Zap className="w-4 h-4 text-blue-400" strokeWidth={2} />
                  <span>
                    Explore all{' '}
                    {activeMegaMenu &&
                      megaMenuData
                        .find((m) => m.name === activeMegaMenu)
                        ?.name.toLowerCase()}
                  </span>
                </div>
                <Link
                  href={
                    activeMegaMenu
                      ? megaMenuData.find((m) => m.name === activeMegaMenu)
                          ?.href || '/'
                      : '/'
                  }
                  onClick={() => setActiveMegaMenu(null)}
                  className="flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                >
                  View All
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 lg:hidden bg-black/40 backdrop-blur-sm"
            onClick={closeMobileMenu}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed top-24 right-4 z-40 w-[calc(100%-32px)] max-w-md max-h-[70vh] overflow-y-auto lg:hidden"
            style={{
              background: isDark
                ? 'rgba(15, 20, 40, 0.98)'
                : 'rgba(255, 255, 255, 0.98)',
              backdropFilter: 'blur(40px) saturate(200%)',
              WebkitBackdropFilter: 'blur(40px) saturate(200%)',
              border: `1px solid ${
                isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)'
              }`,
              borderRadius: '24px',
              boxShadow: isDark
                ? '0 40px 100px -20px rgba(0, 0, 0, 0.6)'
                : '0 40px 100px -20px rgba(0, 0, 0, 0.1)',
            }}
          >
            <div className="p-6 space-y-2">
              {megaMenuData.map((item) => (
                <div key={item.name}>
                  <button
                    onClick={() =>
                      setMobileExpanded(
                        mobileExpanded === item.name ? null : item.name
                      )
                    }
                    className={`flex items-center justify-between w-full p-4 rounded-xl font-medium transition-all duration-300 ${
                      isDark
                        ? 'text-white hover:bg-white/5'
                        : 'text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${item.color}20` }}
                      >
                        <item.icon
                          className="w-4 h-4"
                          style={{ color: item.color }}
                          strokeWidth={2}
                        />
                      </div>
                      <span className="text-sm">{item.name}</span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-300 ${
                        mobileExpanded === item.name ? 'rotate-180' : ''
                      } ${isDark ? 'text-white/40' : 'text-slate-400'}`}
                      strokeWidth={2}
                    />
                  </button>
                  <AnimatePresence>
                    {mobileExpanded === item.name && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div
                          className="ml-4 pl-4 border-l-2 py-2 space-y-4"
                          style={{ borderColor: `${item.color}30` }}
                        >
                          {item.sections.map((section) => (
                            <div key={section.title}>
                              <h4
                                className={`text-[10px] font-bold uppercase tracking-widest mb-2 ${
                                  isDark ? 'text-white/30' : 'text-slate-400'
                                }`}
                              >
                                {section.title}
                              </h4>
                              <div className="space-y-1">
                                {section.items.map((subItem) => (
                                  <Link
                                    key={subItem.name}
                                    href={subItem.href}
                                    onClick={closeMobileMenu}
                                    className={`block p-3 rounded-xl transition-all ${
                                      isDark
                                        ? 'text-white/60 hover:text-white hover:bg-white/5'
                                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                                    }`}
                                  >
                                    <div className="flex items-center gap-2">
                                      <span className="text-sm font-medium">
                                        {subItem.name}
                                      </span>
                                      {subItem.badge && (
                                        <span
                                          className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                                          style={{
                                            backgroundColor: `${item.color}20`,
                                            color: item.color,
                                          }}
                                        >
                                          {subItem.badge}
                                        </span>
                                      )}
                                    </div>
                                    <p
                                      className={`text-xs mt-0.5 ${
                                        isDark
                                          ? 'text-white/30'
                                          : 'text-slate-500'
                                      }`}
                                    >
                                      {subItem.desc}
                                    </p>
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              <div className="pt-4 space-y-3">
                <Link
                  href="/contact"
                  onClick={closeMobileMenu}
                  className={`flex items-center justify-center gap-2 w-full p-4 rounded-full text-sm font-medium transition-all border ${
                    isDark
                      ? 'text-white/70 hover:text-white border-white/10 hover:border-white/20'
                      : 'text-slate-700 hover:text-slate-900 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  Contact Us
                </Link>
                <Link
                  href="/apply"
                  onClick={closeMobileMenu}
                  className="flex items-center justify-center gap-2 w-full p-4 rounded-full text-sm font-bold text-white transition-all"
                  style={{
                    background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                    boxShadow: '0 10px 30px -10px rgba(59, 130, 246, 0.5)',
                  }}
                >
                  <Zap className="w-4 h-4" strokeWidth={2.5} />
                  Apply Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
