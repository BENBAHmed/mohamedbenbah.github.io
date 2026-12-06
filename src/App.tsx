import React, { lazy, Suspense, useEffect, useState } from 'react';
import { ECO_STORAGE_KEYS, readEcoCookie, setEcoCookie, writeSessionPreference } from './clientStorage';
import {
  ArrowUpRight,
  AudioLines,
  ChevronRight,
  CircleHelp,
  Clock3,
  Code2,
  Github,
  House,
  Info,
  ListMusic,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  ShieldCheck,
  Sun,
  UserPlus,
  X,
} from 'lucide-react';
import MusicPlayer from './components/MusicPlayer';
import { EcoPreferencesPanel } from '@eco/browser-preferences/react';
import PwaInstallButton from './components/PwaInstallButton';
import LanguageShowcase from './components/LanguageShowcase';
import GitHubFollowButton from './components/GitHubFollowButton';
import TimelinePage from './TimelinePage';
import ProtectedUsersPage from './protectedUSERS_root_path_secure/ProtectedUsersPage';
import { sitePath } from './sitePath';

const ThreeBackground = lazy(() => import('./components/ThreeBackground'));

const PROFILE_URL = 'https://github.com/BENBAHmed';
const REPOSITORIES_URL = 'https://github.com/BENBAHmed?tab=repositories';
const PROTECTED_USERS_URL = sitePath('protectedUSERS_root_path_secure/');
const SOURCE_URL = 'https://github.com/simoouahbiGHALINOA/HYPERSCALE-ecosystem';

function ThemeModeIcon({ className = '' }: { className?: string }) {
  return (
    <>
      <img className={`brand-mode-icon brand-logo-dark ${className}`} src={sitePath('icons/LOGOO-outline-avatar-white.png')} alt="" aria-hidden="true" />
      <img className={`brand-mode-icon brand-logo-light ${className}`} src={sitePath('icons/LOGOO-outline-avatar-black.png')} alt="" aria-hidden="true" />
    </>
  );
}

function EcoHeader({
  leftOpen,
  rightOpen,
  onToggleLeft,
  onToggleRight,
}: {
  leftOpen: boolean;
  rightOpen: boolean;
  onToggleLeft: () => void;
  onToggleRight: () => void;
}) {
  return (
    <header className="eco-header">
      <div className="header-side">
        <button className="icon-button toggle-button" type="button" onClick={onToggleLeft} aria-label="Toggle navigation" aria-expanded={leftOpen} title="Toggle navigation (Ctrl+B)">
          {leftOpen ? <PanelLeftClose size={19} /> : <PanelLeftOpen size={19} />}
        </button>
        <a className="header-link github-link repositories-link" href={REPOSITORIES_URL} target="_blank" rel="noreferrer" aria-label="View repositories for BENBAHmed"><ThemeModeIcon className="header-logo-icon" /><span className="repository-label">BENBAHmed</span></a>
        <nav className="header-nav" aria-label="Main navigation">
          <a href={sitePath()}>Home</a>
          <a href={sitePath('about.html')}>About</a>
          <a href={sitePath('timeline.html')}>Timeline</a>
        </nav>
      </div>
      <div className="header-side header-side-right">
        <a className="header-link github-link repositories-link" href={REPOSITORIES_URL} target="_blank" rel="noreferrer" aria-label="View repositories for BENBAHmed"><Github size={16} /><span className="repository-label">Git repo</span></a>
        <a className="header-link github-link ecosystem-source-link" href={SOURCE_URL} target="_blank" rel="noreferrer" aria-label="Open the portfolio starter source"><ThemeModeIcon className="header-logo-icon" /><span className="ecosystem-label">Site starter</span></a>
        <a className="icon-button toggle-button" href={PROTECTED_USERS_URL} aria-label="Sign in with GitHub" title="Sign in with GitHub"><UserPlus size={19} /></a>
        <button className="icon-button toggle-button right-toggle" type="button" onClick={onToggleRight} aria-label="Toggle right sidebar" aria-expanded={rightOpen} title="Toggle right sidebar (Ctrl+M)">
          {rightOpen ? <PanelRightClose size={19} /> : <PanelRightOpen size={19} />}
        </button>
      </div>
    </header>
  );
}

function EcoLeftSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      {open && <button className="sidebar-backdrop left-backdrop" type="button" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`left-sidebar ${open ? 'sidebar-open' : ''}`} aria-hidden={!open}>
        <div className="sidebar-content">
          <div className="sidebar-section-label">Navigation</div>
          <nav className="sidebar-nav" aria-label="ECO pages">
            <a href={sitePath()} className="sidebar-link"><House size={18} /><span>Home</span><ChevronRight size={15} /></a>
            <a href={sitePath('about.html')} className="sidebar-link"><Info size={18} /><span>About</span></a>
            <a href={sitePath('timeline.html')} className="sidebar-link"><Clock3 size={18} /><span>Work timeline</span></a>
            <a href={sitePath('#languages')} className="sidebar-link"><Code2 size={18} /><span>Languages &amp; starters</span></a>
            <a href={sitePath('#listen')} className="sidebar-link"><ListMusic size={18} /><span>Music library</span></a>
            <div className="sidebar-divider" />
            <a href={SOURCE_URL} className="sidebar-link" target="_blank" rel="noreferrer"><ArrowUpRight size={18} /><span>Site starter source</span></a>
            <a href={PROFILE_URL} className="sidebar-link" target="_blank" rel="noreferrer"><Github size={18} /><span>GitHub profile</span></a>
            <a href={PROTECTED_USERS_URL} className="sidebar-link"><UserPlus size={18} /><span>Protected users</span></a>
          </nav>
          <p className="sidebar-footnote">Mohamed Benbah’s personal portfolio and project links.</p>
        </div>
        <button type="button" className="sidebar-close icon-button" aria-label="Close navigation" onClick={onClose}><X size={18} /></button>
      </aside>
    </>
  );
}

function EcoRightSidebar({
  open,
  onClose,
  theme,
  onToggleTheme,
}: {
  open: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}) {
  return (
    <>
      {open && <button className="sidebar-backdrop right-backdrop" type="button" aria-label="Close settings" onClick={onClose} />}
      <aside className={`right-sidebar ${open ? 'sidebar-open' : ''}`} aria-hidden={!open}>
        <div className="sidebar-content settings-content">
          <div className="settings-title-row"><div><span className="sidebar-section-label">PREFERENCES</span><h2>Settings</h2></div><button type="button" className="icon-button" aria-label="Close settings" onClick={onClose}><X size={18} /></button></div>
          <section className="settings-section">
            <h3>Appearance</h3>
            <button type="button" className="setting-action" onClick={onToggleTheme}>
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
              <span>{theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}</span>
            </button>
          </section>
          <EcoPreferencesPanel prefix="eco" />
          <section className="settings-section">
            <h3>Install this app</h3>
            <PwaInstallButton />
          </section>
          <section className="settings-section">
            <h3>Your music</h3>
            <a className="setting-action" href={sitePath('#listen')}><AudioLines size={17} /><span>Open your music library</span><ChevronRight size={15} /></a>
            <p className="settings-note">Private tracks and saved links stay in this browser on this device. They are never uploaded by this site.</p>
          </section>
          <section className="settings-section">
            <h3>Project information</h3>
            <a className="setting-action" href="https://github.com/BENBAHmed/mohamedbenbah.github.io/blob/main/SECURITY.md" target="_blank" rel="noreferrer"><ShieldCheck size={17} /><span>Security policy</span><ArrowUpRight size={14} /></a>
            <a className="setting-action" href="https://github.com/BENBAHmed/mohamedbenbah.github.io/blob/main/TERMS.md" target="_blank" rel="noreferrer"><CircleHelp size={17} /><span>Terms</span><ArrowUpRight size={14} /></a>
            <a className="setting-action" href="https://github.com/BENBAHmed/mohamedbenbah.github.io/blob/main/COOKIE_POLICY.md" target="_blank" rel="noreferrer"><CircleHelp size={17} /><span>Cookie policy</span><ArrowUpRight size={14} /></a>
          </section>
          <a href={SOURCE_URL} target="_blank" rel="noreferrer" className="settings-version">ECO starter · source <ArrowUpRight size={13} /></a>
        </div>
      </aside>
    </>
  );
}

function HomePage() {
  return (
    <main id="main" className="page-main" tabIndex={-1}>
      <section className="hero-section">
        <div className="hero-content">
          <p className="eyebrow">MOHAMED BENBAH · @BENBAHmed</p>
          <h1>Welcome to <span>Mohamed Benbah’s</span><br /><span className="gradient-text">portfolio</span></h1>
          <p className="hero-subtitle">Explore Mohamed’s public profile, projects, and updates on GitHub.</p>
          <div className="hero-actions">
            <a className="primary-button logo-button" href={sitePath('about.html')}><ThemeModeIcon /> About Mohamed <ArrowUpRight size={16} /></a>
            <GitHubFollowButton />
            <a className="secondary-button" href="#listen" onClick={(event) => {
              event.preventDefault();
              window.dispatchEvent(new Event('eco:open-music-library'));
            }}><AudioLines size={16} /> Open music player</a>
          </div>
          <p className="hero-caption">Personal site for Mohamed Benbah</p>
        </div>
      </section>

      <section className="content-section intro-section" id="ecosystem">
        <div className="section-heading"><span className="eyebrow">MOHAMED’S PROFILE</span><h2>Projects and updates.</h2><p>Visit Mohamed’s GitHub profile to see the latest public repositories and project details.</p></div>
        <div className="feature-grid">
          <article className="feature-card"><span className="feature-icon">◈</span><h3>GitHub profile</h3><p>Open the public account for repositories and activity.</p></article>
          <article className="feature-card"><span className="feature-icon">✳</span><h3>Personal site</h3><p>A responsive space for Mohamed’s profile and work.</p></article>
          <article className="feature-card"><span className="feature-icon">♫</span><h3>Private music player</h3><p>Use the player with audio stored locally in your browser.</p></article>
        </div>
      </section>

      <section className="content-section source-section">
        <div><span className="eyebrow">PROJECT TIMELINE</span><h2>Follow future updates.</h2><p>Project milestones can be added here as Mohamed’s public work grows.</p></div>
        <a className="secondary-button" href={sitePath('timeline.html')}>View timeline <ArrowUpRight size={15} /></a>
      </section>

      <LanguageShowcase />

      <section className="content-section listen-section" aria-labelledby="listen-heading">
        <div className="listen-card">
          <span className="eyebrow">MUSIC, YOUR WAY</span>
          <h2 id="listen-heading">Press play. Make yourself at home.</h2>
          <p>Add audio files from your device or save audio links in your private browser library. Your music stays on this device.</p>
          <a className="primary-button" href="#listen">Open music player <AudioLines size={16} /></a>
          <p className="privacy-caption">Your private library stays on this device. Playback resumes after you press Play again.</p>
        </div>
      </section>

      <section className="content-section source-section">
        <div><span className="eyebrow">KEEP IN TOUCH</span><h2>Follow the work.</h2><p>Visit the GitHub profile to follow new work, open a discussion, or get in touch.</p></div>
        <div className="hero-actions">
          <a className="secondary-button" href={REPOSITORIES_URL} target="_blank" rel="noreferrer"><Github size={17} /> View repositories <ArrowUpRight size={15} /></a>
          <a className="secondary-button logo-button" href={SOURCE_URL} target="_blank" rel="noreferrer"><ThemeModeIcon /> View site starter source <ArrowUpRight size={15} /></a>
        </div>
      </section>
    </main>
  );
}

function AboutPage() {
  return (
    <main id="main" className="page-main about-page" tabIndex={-1}>
      <section className="about-hero">
        <span className="eyebrow">ABOUT MOHAMED BENBAH</span>
        <h1>Welcome to <span className="gradient-text">Mohamed’s site</span>.</h1>
        <p>This site is a home for Mohamed Benbah’s public profile and projects. Visit the GitHub account for current repository and activity details.</p>
        <div className="hero-actions">
          <GitHubFollowButton />
          <a className="secondary-button" href={PROFILE_URL} target="_blank" rel="noreferrer">View GitHub profile <ArrowUpRight size={15} /></a>
        </div>
      </section>
      <section className="content-section source-section">
        <div><span className="eyebrow">GITHUB</span><h2>Find Mohamed online.</h2><p>Visit the public GitHub account for current projects and profile information.</p></div>
        <a className="secondary-button" href={PROFILE_URL} target="_blank" rel="noreferrer"><Github size={17} /> BENBAHmed <ArrowUpRight size={15} /></a>
      </section>
    </main>
  );
}

function EcoFooter() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <footer className="eco-footer">
      <span className="footer-license">© 2026 Mohamed Benbah · Built with the ECO-SYS starter</span>
      <MusicPlayer />
      <a className="footer-github-link" href={REPOSITORIES_URL} target="_blank" rel="noreferrer" aria-label="View all GitHub repositories">
        <Github size={19} />
      </a>
      <div className="footer-meta">
        <time dateTime={now.toISOString()}>{now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</time>
        <a href="https://github.com/BENBAHmed/mohamedbenbah.github.io/blob/main/TERMS.md" target="_blank" rel="noreferrer">Terms</a>
        <a href="https://github.com/BENBAHmed/mohamedbenbah.github.io/blob/main/SECURITY.md" target="_blank" rel="noreferrer">Security</a>
      </div>
    </footer>
  );
}

export default function App() {
  const [leftOpen, setLeftOpen] = useState(false);
  const [rightOpen, setRightOpen] = useState(false);
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = window.localStorage.getItem(ECO_STORAGE_KEYS.theme)
        ?? readEcoCookie(ECO_STORAGE_KEYS.cookieTheme)
        ?? window.localStorage.getItem('eco-starter:theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const isAbout = pathname.endsWith('/about.html');
  const isTimeline = pathname.endsWith('/timeline.html');
  const isProtectedUsers = pathname.startsWith(PROTECTED_USERS_URL);

  useEffect(() => {
    const appRoot = sitePath();
    const appPaths = new Set([
      appRoot,
      `${appRoot}index.html`,
      `${appRoot}about.html`,
      `${appRoot}timeline.html`,
      PROTECTED_USERS_URL,
    ]);
    const handleNavigation = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a');
      if (!anchor || (anchor.target && anchor.target !== '_self') || anchor.hasAttribute('download')) return;
      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin || !appPaths.has(destination.pathname)) return;
      if (destination.pathname === window.location.pathname && destination.search === window.location.search) {
        if (destination.hash !== window.location.hash) return;
        event.preventDefault();
        return;
      }
      event.preventDefault();
      window.history.pushState(null, '', destination.href);
      setPathname(destination.pathname);
    };
    const handleHistoryNavigation = () => setPathname(window.location.pathname);
    document.addEventListener('click', handleNavigation);
    window.addEventListener('popstate', handleHistoryNavigation);
    return () => {
      document.removeEventListener('click', handleNavigation);
      window.removeEventListener('popstate', handleHistoryNavigation);
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      window.requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.title = isProtectedUsers
      ? 'Protected Users | Mohamed Benbah'
      : isTimeline
        ? 'Project Timeline | Mohamed Benbah'
        : isAbout
          ? 'About | Mohamed Benbah'
          : 'Mohamed Benbah | Portfolio';
    try {
      window.localStorage.setItem(ECO_STORAGE_KEYS.theme, theme);
      setEcoCookie(ECO_STORAGE_KEYS.cookieTheme, theme);
      writeSessionPreference('theme', theme);
    } catch {
      // The selected theme remains active for this page even if storage is disabled.
    }
  }, [isAbout, isProtectedUsers, isTimeline, theme]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key.toLowerCase() === 'b') {
        event.preventDefault();
        setLeftOpen((open) => !open);
      } else if (event.ctrlKey && event.key.toLowerCase() === 'm') {
        event.preventDefault();
        setRightOpen((open) => !open);
      } else if (event.key === 'Escape') {
        setLeftOpen(false);
        setRightOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleSidebar = (side: 'left' | 'right') => {
    const setter = side === 'left' ? setLeftOpen : setRightOpen;
    setter((open) => !open);
  };

  const closeSidebar = (side: 'left' | 'right') => {
    (side === 'left' ? setLeftOpen : setRightOpen)(false);
  };

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Suspense fallback={<div className="three-background canvas-fallback" aria-hidden="true" />}>
        <ThreeBackground theme={theme} />
      </Suspense>
      <div className="eco-public-layout">
        <EcoHeader
          leftOpen={leftOpen}
          rightOpen={rightOpen}
          onToggleLeft={() => toggleSidebar('left')}
          onToggleRight={() => toggleSidebar('right')}
        />
        <div className="main-container">
          <EcoLeftSidebar open={leftOpen} onClose={() => closeSidebar('left')} />
          {isProtectedUsers ? <ProtectedUsersPage /> : isTimeline ? <TimelinePage /> : isAbout ? <AboutPage /> : <HomePage />}
          <EcoRightSidebar
            open={rightOpen}
            onClose={() => closeSidebar('right')}
            theme={theme}
            onToggleTheme={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
          />
        </div>
        <EcoFooter />
      </div>
    </>
  );
}
