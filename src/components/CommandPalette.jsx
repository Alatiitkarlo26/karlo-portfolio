import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Command,
  Copy,
  Keyboard,
  Layers,
  Moon,
  Search,
  SlidersHorizontal,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { profile, projects } from '../data/portfolioData';
import { useAccessibility } from '../context/AccessibilityContext';

export default function CommandPalette({
  dialogRef,
  onOpenSettings,
  onOpenTerminal,
  onSelectProject,
  onReplayIntro,
}) {
  const [query, setQuery] = useState('');
  const [feedback, setFeedback] = useState('');
  const inputRef = useRef(null);
  const { resolvedTheme, setColorScheme, prefs, updatePref } = useAccessibility();

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (dialog.open) {
          dialog.close();
        } else {
          setQuery('');
          setFeedback('');
          dialog.showModal();
          setTimeout(() => inputRef.current?.focus(), 20);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dialogRef]);

  // Safari light-dismiss fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, [dialogRef]);

  const closePalette = () => dialogRef.current?.close();

  const jumpTo = (hash) => {
    closePalette();
    const target = document.querySelector(hash);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  const actions = useMemo(
    () => [
      {
        id: 'nav-works',
        group: 'Navigate',
        label: 'Go to Selected Works',
        hint: '#works',
        icon: ArrowRight,
        run: () => jumpTo('#works'),
      },
      {
        id: 'nav-skills',
        group: 'Navigate',
        label: 'Go to Technical Skills',
        hint: '#skills',
        icon: ArrowRight,
        run: () => jumpTo('#skills'),
      },
      {
        id: 'nav-studio',
        group: 'Interactive',
        label: 'Wire the System Studio',
        hint: '#studio',
        icon: Layers,
        run: () => jumpTo('#studio'),
      },
      {
        id: 'act-dev-terminal',
        group: 'Interactive',
        label: 'Open Developer Terminal',
        hint: 'Press `',
        icon: Terminal,
        run: () => {
          closePalette();
          onOpenTerminal?.();
        },
      },
      {
        id: 'nav-about',
        group: 'Navigate',
        label: 'Go to About Me & Credentials',
        hint: '#about',
        icon: ArrowRight,
        run: () => jumpTo('#about'),
      },
      {
        id: 'nav-arcade',
        group: 'Minigame',
        label: 'Play Code Typing Sprint',
        hint: '#arcade',
        icon: Keyboard,
        run: () => jumpTo('#arcade'),
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Go to Get In Touch',
        hint: '#contact',
        icon: ArrowRight,
        run: () => jumpTo('#contact'),
      },
      ...projects.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Inspect Project',
        label: `${p.title} — ${p.subtitle}`,
        hint: p.category,
        icon: Layers,
        run: () => {
          closePalette();
          onSelectProject(p);
        },
      })),
      {
        id: 'act-theme',
        group: 'Preferences',
        label: `Switch to ${resolvedTheme === 'dark' ? 'Light' : 'Dark'} Theme`,
        hint: 'Theme',
        icon: resolvedTheme === 'dark' ? Sun : Moon,
        run: () => {
          setColorScheme(resolvedTheme === 'dark' ? 'light' : 'dark');
          setFeedback(`Switched to ${resolvedTheme === 'dark' ? 'Light' : 'Dark'} theme.`);
        },
      },
      {
        id: 'act-motion',
        group: 'Preferences',
        label: `${prefs.reducedMotion === 'reduce' ? 'Enable Full' : 'Enable Reduced'} Motion`,
        hint: 'Accessibility',
        icon: SlidersHorizontal,
        run: () => {
          const next = prefs.reducedMotion === 'reduce' ? 'no-preference' : 'reduce';
          updatePref('reducedMotion', next);
          setFeedback(`Motion set to ${next === 'reduce' ? 'Reduced' : 'Full'}.`);
        },
      },
      {
        id: 'act-settings',
        group: 'Preferences',
        label: 'Open Settings & Accessibility Modal',
        hint: 'Controls',
        icon: SlidersHorizontal,
        run: () => {
          closePalette();
          onOpenSettings();
        },
      },
      {
        id: 'act-replay-intro',
        group: 'Motion',
        label: 'Replay Iris Intro Preloader',
        hint: 'Preloader',
        icon: Command,
        run: () => {
          closePalette();
          onReplayIntro?.();
        },
      },
      {
        id: 'act-copy-email',
        group: 'Contact',
        label: `Copy Gmail (${profile.contacts.email})`,
        hint: 'Clipboard',
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.contacts.email);
            setFeedback('Gmail copied to clipboard.');
          } catch {
            setFeedback(profile.contacts.email);
          }
        },
      },
    ],
    [resolvedTheme, prefs.reducedMotion, onOpenSettings, onOpenTerminal, onSelectProject, onReplayIntro, setColorScheme, updatePref]
  );

  const filtered = actions.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.label.toLowerCase().includes(q) ||
      item.group.toLowerCase().includes(q) ||
      item.hint.toLowerCase().includes(q)
    );
  });

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cmd-palette-title"
      closedby="any"
      className="w-[min(94vw,38rem)] overflow-hidden rounded-2xl p-0"
    >
      <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-5 py-4">
        <Search className="h-4 w-4 shrink-0 text-[var(--gold-accent)]" aria-hidden="true" />
        <h1 id="cmd-palette-title" className="sr-only">
          Command Palette
        </h1>
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search sections, projects, or settings..."
          aria-label="Search commands"
          autoFocus
          className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
        />
        <button
          type="button"
          onClick={closePalette}
          aria-label="Close command palette"
          className="btn-outline-gold flex min-h-[34px] min-w-[34px] cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="max-h-[22rem] overflow-y-auto p-3">
        {filtered.length > 0 ? (
          <ul className="m-0 list-none space-y-1 p-0">
            {filtered.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={item.run}
                    className="press-tactile group flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border border-transparent px-3.5 py-2.5 text-left transition-colors hover:border-[var(--border-gold)] hover:bg-[var(--gold-soft)]"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <Icon
                        className="h-4 w-4 shrink-0 text-[var(--gold-accent)] transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                      <span className="truncate text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--gold-bright)]">
                        {item.label}
                      </span>
                    </span>
                    <span className="shrink-0 text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      {item.group}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
            No matching commands for “{query}”.
          </p>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs text-[var(--text-muted)]">
        <span aria-live="polite" className="text-[var(--gold-bright)]">
          {feedback || 'Tip: Press Ctrl+K anytime to open this menu.'}
        </span>
        <span className="hidden items-center gap-1 sm:inline-flex">
          <Command className="h-3 w-3" aria-hidden="true" />K
        </span>
      </div>
    </dialog>
  );
}
