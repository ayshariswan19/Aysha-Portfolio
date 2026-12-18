import { useEffect, useState } from 'react';
import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../lib/theme';

interface NavbarProps {
  fullName: string;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ fullName, activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const tooltipLabel = theme === 'light' ? 'Light Mode · Switch to Dark' : 'Dark Mode · Switch to Light';

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg-nav)] backdrop-blur-md border-b border-[var(--border-subtle)]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-[72px] flex items-center justify-between gap-3 sm:gap-6">
        {/* Zone 1: AR Logo + Name */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-terracotta)] rounded-lg"
        >
          <span className="w-9 h-9 rounded-xl bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] font-heading font-bold text-sm tracking-tight inline-flex items-center justify-center">
            AR
          </span>
          <span className="font-heading font-bold text-[15px] sm:text-base text-[var(--text-primary)]">
            {fullName}
          </span>
        </a>

        {/* Zone 2: Minimal Single-Line Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-terracotta)] rounded-sm ${
                  isActive
                    ? 'text-[var(--accent-terracotta)]'
                    : 'text-[var(--text-body)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[var(--accent-terracotta)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Let's Talk Rounded Button + Mobile Menu Button */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="relative group">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={tooltipLabel}
              aria-pressed={theme === 'dark'}
              title={tooltipLabel}
              className="w-10 h-10 sm:w-auto sm:px-3.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--accent-terracotta)] transition-colors inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-terracotta)]"
            >
              {theme === 'light' ? (
                <Sun className="w-4 h-4 text-[var(--accent-terracotta)] shrink-0" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-[var(--accent-peach)] shrink-0" aria-hidden="true" />
              )}
              <span className="hidden sm:inline text-xs font-medium whitespace-nowrap">
                {theme === 'light' ? 'Light' : 'Dark'}
              </span>
            </button>

            {/* Hover / Focus Tooltip */}
            <span
              role="tooltip"
              className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150 absolute right-0 top-full mt-2 px-2.5 py-1 rounded-lg bg-[var(--toast-bg)] text-[var(--toast-text)] border border-[var(--border-subtle)] text-[11px] font-medium whitespace-nowrap shadow-md"
            >
              {theme === 'light' ? 'Light Mode' : 'Dark Mode'}
            </span>
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('contact');
            }}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-xs font-medium hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-text)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-terracotta)]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-11 h-11 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] inline-flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-terracotta)] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-drawer)] px-6 py-4 space-y-1 shadow-lg"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`block py-3 text-sm font-medium border-b border-[var(--border-subtle)] last:border-b-0 ${
                  isActive ? 'text-[var(--accent-terracotta)]' : 'text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-3">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-xs font-medium hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-text)] transition-colors"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
