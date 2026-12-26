import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { logAnalyticsEvent } from '../lib/portfolioService';

const NAV_LINKS = [
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/process', label: 'Process' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { theme, toggleTheme, settings } = usePortfolio();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (!location.pathname.startsWith('/admin')) {
      logAnalyticsEvent('page_view', location.pathname).catch(() => {});
    }
  }, [location.pathname]);

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] dark:bg-[#07090E] dark:text-[#F1F5F9] transition-colors duration-200 overflow-x-clip">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 h-16 border-b border-slate-200/80 dark:border-slate-800/80 bg-[#F8FAFC]/90 dark:bg-[#07090E]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto h-full px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <Link
            to="/"
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            Saurabh Tiwari
          </Link>

          {/* Zone 2: 5 Concise Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#2563EB] dark:text-[#60A5FA]'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action (Desktop) / Menu Toggle (Mobile) */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
            >
              Start a Project
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bottom-0 z-30 bg-[#F8FAFC] dark:bg-[#07090E] border-t border-slate-200 dark:border-slate-800 px-6 py-8 flex flex-col justify-between overflow-y-auto">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <Link
              to="/"
              className="py-3.5 text-lg font-medium border-b border-slate-200 dark:border-slate-800/80 text-slate-900 dark:text-white"
            >
              Home
            </Link>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="py-3.5 text-lg font-medium border-b border-slate-200 dark:border-slate-800/80 text-slate-900 dark:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="py-3.5 text-lg font-medium border-b border-slate-200 dark:border-slate-800/80 text-[#2563EB] dark:text-[#60A5FA]"
            >
              Contact
            </Link>
          </nav>

          <div className="pt-8 space-y-4">
            <Link
              to="/contact"
              className="w-full inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#2563EB] text-white text-sm font-medium"
            >
              Start a Project
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">{children}</main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#05070B]">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-200 dark:border-slate-800/70">
            <div className="md:col-span-5 space-y-4">
              <Link
                to="/"
                className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white inline-block"
              >
                Saurabh Tiwari
              </Link>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
                Freelance Java Full Stack Developer building responsive React interfaces, Spring Boot APIs, and normalized relational web applications.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle color theme"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors whitespace-nowrap"
                >
                  {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  {theme === 'dark' ? 'Light Theme' : 'Dark Theme'}
                </button>
              </div>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Navigation</h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><Link to="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Home</Link></li>
                <li><Link to="/about" className="hover:text-slate-900 dark:hover:text-white transition-colors">About</Link></li>
                <li><Link to="/services" className="hover:text-slate-900 dark:hover:text-white transition-colors">Services</Link></li>
                <li><Link to="/projects" className="hover:text-slate-900 dark:hover:text-white transition-colors">Projects</Link></li>
                <li><Link to="/skills" className="hover:text-slate-900 dark:hover:text-white transition-colors">Skills</Link></li>
                <li><Link to="/process" className="hover:text-slate-900 dark:hover:text-white transition-colors">My Process</Link></li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Direct Contact</h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <a
                    href={`mailto:${settings.email}`}
                    className="hover:text-slate-900 dark:hover:text-white transition-colors break-all"
                  >
                    {settings.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                    className="hover:text-slate-900 dark:hover:text-white transition-colors tabular-nums"
                  >
                    {settings.phone}
                  </a>
                </li>
                <li>
                  <Link to="/contact" className="text-[#2563EB] dark:text-[#60A5FA] hover:underline font-medium">
                    Submit a Project Inquiry
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Profiles</h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <a
                    href={settings.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={settings.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-500">
            <p>© {currentYear} Saurabh Tiwari. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <Link to="/privacy-policy" className="hover:text-slate-900 dark:hover:text-slate-300 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/admin" className="hover:text-slate-900 dark:hover:text-slate-300 transition-colors">
                Admin Portal
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
