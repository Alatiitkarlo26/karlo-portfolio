import { useEffect, useRef, useState } from 'react';
import { Menu, Search, SlidersHorizontal, X } from 'lucide-react';
import { profile } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Works', href: '#works' },
  { label: 'Skills', href: '#skills' },
  { label: 'Studio', href: '#studio' },
  { label: 'About', href: '#about' },
  { label: 'Code Sprint', href: '#arcade' },
  { label: 'Get In Touch', href: '#contact' },
];

export default function Navbar({ onOpenSettings, onOpenCommandPalette }) {
  const mobileMenuRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 96);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openMobileMenu = () => {
    mobileMenuRef.current?.showModal();
  };

  const closeMobileMenu = () => {
    mobileMenuRef.current?.close();
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-all duration-500 ${
        isScrolled
          ? 'border-[var(--border-gold)] bg-[color-mix(in_srgb,var(--bg-canvas)_94%,transparent)] shadow-[0_12px_32px_rgba(0,0,0,0.32)]'
          : 'border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-canvas)_86%,transparent)]'
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-6 transition-all duration-500 lg:px-10 ${
          isScrolled ? 'py-2.5' : 'py-4'
        }`}
      >
        <a
          href="#home"
          className="press-tactile group flex items-center gap-3 text-[var(--text-primary)] no-underline"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-gold)] bg-[var(--bg-elevated)] shadow-[0_0_14px_rgba(229,211,179,0.1)] transition-all duration-300 group-hover:border-[var(--gold-bright)] group-hover:shadow-[0_0_20px_rgba(229,211,179,0.22)]">
            <svg
              aria-hidden="true"
              viewBox="0 0 36 36"
              className="h-6 w-6 text-[var(--gold-accent)] transition-colors group-hover:text-[var(--gold-bright)]"
              fill="none"
            >
              {/* Classical outer ring & cardinal nodes */}
              <circle cx="18" cy="18" r="15" stroke="currentColor" strokeWidth="1" opacity="0.45" />
              <circle cx="18" cy="3" r="1.2" fill="currentColor" opacity="0.75" />
              <circle cx="18" cy="33" r="1.2" fill="currentColor" opacity="0.75" />
              <circle cx="3" cy="18" r="1.2" fill="currentColor" opacity="0.75" />
              <circle cx="33" cy="18" r="1.2" fill="currentColor" opacity="0.75" />
              {/* Architectural diamond frame */}
              <path
                d="M18 6.5L29.5 18L18 29.5L6.5 18Z"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.35"
              />
              {/* IT Code brackets </> */}
              <path
                d="M13.5 14L9.5 18L13.5 22M22.5 14L26.5 18L22.5 22M19.8 12.5L16.2 23.5"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="font-display text-sm font-semibold tracking-[-0.01em] text-[var(--text-primary)] sm:text-base">
            {profile.brandMark}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          <ul className="m-0 flex list-none items-center gap-7 p-0">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="nav-link-underline text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--gold-bright)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open Command Palette (Ctrl+K)"
              title="Quick Search (Ctrl+K)"
              className="btn-outline-gold inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-transparent px-3 text-xs text-[var(--text-secondary)] hover:text-[var(--gold-bright)]"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden text-[0.6875rem] uppercase tracking-[0.12em] lg:inline">
                Ctrl K
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenSettings}
              aria-label="Open Settings and Accessibility"
              title="Settings & Accessibility"
              className="btn-outline-gold group flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:text-[var(--gold-bright)]"
            >
              <SlidersHorizontal
                className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90"
                aria-hidden="true"
              />
            </button>
          </div>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open Quick Search"
            className="press-tactile flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-gold)] hover:text-[var(--gold-bright)]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Open Settings and Accessibility"
            className="press-tactile flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-gold)] hover:text-[var(--gold-bright)]"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={openMobileMenu}
            aria-label="Open navigation menu"
            className="press-tactile flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-gold)]"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={mobileMenuRef}
        aria-labelledby="mobile-nav-title"
        closedby="any"
        className="w-[min(92vw,22rem)] rounded-2xl p-6"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
          <h2 id="mobile-nav-title" className="font-display text-sm tracking-[0.2em] text-[var(--gold-accent)]">
            NAVIGATION
          </h2>
          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label="Close navigation menu"
            className="press-tactile flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-gold)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-5">
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="block rounded-lg border border-transparent px-3 py-3 text-sm font-medium uppercase tracking-[0.16em] text-[var(--text-primary)] no-underline hover:border-[var(--border-gold)] hover:bg-[var(--gold-soft)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  closeMobileMenu();
                  onOpenSettings();
                }}
                className="flex w-full cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-gold)] bg-[var(--gold-soft)] px-3 py-3 text-left text-sm font-medium uppercase tracking-[0.16em] text-[var(--gold-bright)]"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                Settings &amp; Accessibility
              </button>
            </li>
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
