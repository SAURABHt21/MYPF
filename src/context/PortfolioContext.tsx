import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  ADMIN_EMAIL,
  auth,
  logOut,
  signInWithGoogle,
  testFirestoreConnection,
} from '../lib/firebase';
import {
  fetchApprovedTestimonials,
  fetchProjects,
  fetchServices,
  fetchSiteSettings,
} from '../lib/portfolioService';
import {
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
} from '../data/defaults';
import type {
  ProjectItem,
  ServiceItem,
  SiteSettings,
  TestimonialItem,
} from '../types/portfolio';

type ThemeMode = 'dark' | 'light';

interface PortfolioContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  settings: SiteSettings;
  projects: ProjectItem[];
  services: ServiceItem[];
  testimonials: TestimonialItem[];
  loadingContent: boolean;
  refreshPublicContent: () => Promise<void>;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  signIn: () => Promise<void>;
  signOutUser: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

const THEME_STORAGE_KEY = 'saurabh_portfolio_theme';

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage failure
    }
    return 'dark';
  });

  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [projects, setProjects] = useState<ProjectItem[]>(DEFAULT_PROJECTS);
  const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [loadingContent, setLoadingContent] = useState<boolean>(true);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage failure
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const refreshPublicContent = useCallback(async () => {
    setLoadingContent(true);
    try {
      const [s, p, srv, t] = await Promise.all([
        fetchSiteSettings(),
        fetchProjects(),
        fetchServices(),
        fetchApprovedTestimonials(),
      ]);
      setSettings(s);
      setProjects(p);
      setServices(srv.filter((item) => item.active));
      setTestimonials(t);
    } finally {
      setLoadingContent(false);
    }
  }, []);

  useEffect(() => {
    testFirestoreConnection();
    refreshPublicContent();
  }, [refreshPublicContent]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const isAdmin = Boolean(
    user &&
      user.emailVerified &&
      user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );

  const signIn = useCallback(async () => {
    await signInWithGoogle();
  }, []);

  const signOutUser = useCallback(async () => {
    await logOut();
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        theme,
        toggleTheme,
        settings,
        projects,
        services,
        testimonials,
        loadingContent,
        refreshPublicContent,
        user,
        authReady,
        isAdmin,
        signIn,
        signOutUser,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider');
  }
  return ctx;
}
