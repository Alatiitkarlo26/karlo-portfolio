import { BookOpen, Contrast, Eye, SlidersHorizontal, Sparkles, Terminal } from 'lucide-react';
import { AccessibilityControls } from './SettingsDialog';
import { useAccessibility } from '../context/AccessibilityContext';
import { profile } from '../data/portfolioData';
import { MaskedLine, Reveal } from './Reveal';

const SCALE_LABELS = {
  sm: 'Compact (92%)',
  md: 'Default (100%)',
  lg: 'Large (112%)',
  xl: 'Extra Large (124%)',
};

const MOTION_LABELS = {
  system: 'System Default',
  reduce: 'Reduced Motion',
  'no-preference': 'Full Motion',
};

export function SettingsSection() {
  const { resolvedTheme, prefs, applyPrefs, resetAll } = useAccessibility();

  const isReadingComfort =
    prefs.fontScale === 'lg' &&
    prefs.readableFont === true &&
    prefs.reducedMotion === 'reduce' &&
    prefs.highContrast === false;

  const isHighFocus =
    prefs.highContrast === true &&
    prefs.reducedMotion === 'reduce';

  const isDefaultStudio =
    prefs.fontScale === 'md' &&
    prefs.readableFont === false &&
    prefs.reducedMotion === 'system' &&
    prefs.highContrast === false;

  const presets = [
    {
      id: 'reading',
      label: 'Reading Comfort',
      hint: 'Large text · Atkinson font · Reduced motion',
      icon: BookOpen,
      active: isReadingComfort,
      apply: () =>
        applyPrefs({
          fontScale: 'lg',
          readableFont: true,
          reducedMotion: 'reduce',
          highContrast: false,
        }),
    },
    {
      id: 'focus',
      label: 'High Focus',
      hint: 'High contrast borders · Reduced motion',
      icon: Contrast,
      active: isHighFocus,
      apply: () =>
        applyPrefs({
          highContrast: true,
          reducedMotion: 'reduce',
        }),
    },
    {
      id: 'default',
      label: 'Studio Default',
      hint: 'Balanced scale · Full OTTO motion',
      icon: Eye,
      active: isDefaultStudio,
      apply: () => resetAll(),
    },
  ];

  return (
    <section
      id="accessibility"
      className="border-t border-[var(--border-subtle)] py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-8 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <Reveal className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div>
            <h2 className="font-display heading-balance m-0 text-3xl font-bold tracking-[-0.02em] text-[var(--gold-accent)] sm:text-4xl">
              <MaskedLine>Settings &amp; Accessibility</MaskedLine>
            </h2>
            <p className="prose-pretty mt-3 text-base text-[var(--text-secondary)]">
              Tailor theme, text scale, motion, contrast, and font legibility on the fly. Changes persist locally and follow your OS defaults.
            </p>
          </div>

          {/* One-click quick profiles */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold-accent)]">
              Quick Presets
            </span>
            <div className="mt-2.5 grid grid-cols-1 gap-2">
              {presets.map(({ id, label, hint, icon: Icon, active, apply }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={apply}
                  className={`press-tactile flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                    active
                      ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--gold-bright)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--border-gold)]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0 text-[var(--gold-accent)]" aria-hidden="true" />
                    <span>
                      <span className="block text-xs font-semibold">{label}</span>
                      <span className="block text-[0.7rem] text-[var(--text-muted)]">{hint}</span>
                    </span>
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] ${
                      active
                        ? 'bg-[var(--gold-accent)] text-[var(--bg-canvas)]'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {active ? 'Active' : 'Apply'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Live responsive type & preference specimen */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold-accent)]">
                Live Specimen
              </span>
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                {resolvedTheme} · {prefs.highContrast ? 'High Contrast' : 'Standard'}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)]">
              Clean interfaces adapt to every reader—adjust any toggle on the right to preview typography, contrast, and spacing in real time.
            </p>

            <dl className="m-0 mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[var(--border-subtle)] pt-3 text-xs">
              <div>
                <dt className="text-[0.68rem] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Typeface
                </dt>
                <dd className="m-0 mt-0.5 font-medium text-[var(--text-primary)]">
                  {prefs.readableFont ? 'Atkinson Hyperlegible' : 'Onest + Bricolage'}
                </dd>
              </div>
              <div>
                <dt className="text-[0.68rem] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Text Scale
                </dt>
                <dd className="m-0 mt-0.5 font-medium text-[var(--text-primary)]">
                  {SCALE_LABELS[prefs.fontScale]}
                </dd>
              </div>
              <div>
                <dt className="text-[0.68rem] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Motion
                </dt>
                <dd className="m-0 mt-0.5 font-medium text-[var(--text-primary)]">
                  {MOTION_LABELS[prefs.reducedMotion]}
                </dd>
              </div>
              <div>
                <dt className="text-[0.68rem] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Persistence
                </dt>
                <dd className="m-0 mt-0.5 font-medium text-[var(--gold-accent)]">
                  Synced Across Tabs
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>

        <Reveal delay={0.14} className="flex lg:col-span-7">
          <div className="flex w-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8">
            <AccessibilityControls />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Footer({ onOpenSettings, onOpenTerminal, onReplayIntro }) {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-10">
        <div>
          <p className="font-display m-0 text-sm font-semibold tracking-[-0.01em] text-[var(--gold-accent)]">
            {profile.fullName}
          </p>
          <p className="m-0 mt-1 text-xs text-[var(--text-muted)]">
            {profile.role} · Built with React, Vite &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs uppercase tracking-[0.14em]">
          <a href="#home" className="nav-link-underline text-[var(--text-secondary)] no-underline hover:text-[var(--gold-bright)]">
            Top
          </a>
          <a href="#works" className="nav-link-underline text-[var(--text-secondary)] no-underline hover:text-[var(--gold-bright)]">
            Works
          </a>
          <a href="#skills" className="nav-link-underline text-[var(--text-secondary)] no-underline hover:text-[var(--gold-bright)]">
            Skills
          </a>
          <a href="#about" className="nav-link-underline text-[var(--text-secondary)] no-underline hover:text-[var(--gold-bright)]">
            About
          </a>
          <a href="#arcade" className="nav-link-underline text-[var(--text-secondary)] no-underline hover:text-[var(--gold-bright)]">
            Code Sprint
          </a>
          <button
            type="button"
            onClick={onOpenTerminal}
            title="Open Developer Terminal (shortcut: `)"
            className="btn-outline-gold inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)] hover:text-[var(--gold-bright)]"
          >
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            Terminal
          </button>
          <button
            type="button"
            onClick={onReplayIntro}
            className="btn-outline-gold inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)] hover:text-[var(--gold-bright)]"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Replay Intro
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            className="btn-outline-gold inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-gold)] px-3 py-1.5 text-xs uppercase tracking-[0.14em] text-[var(--gold-accent)] hover:text-[var(--gold-bright)]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Display Settings
          </button>
        </div>
      </div>
    </footer>
  );
}
