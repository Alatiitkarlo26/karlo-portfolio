import { useEffect } from 'react';
import { Monitor, Moon, RotateCcw, Sun, X } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

const FONT_SCALES = [
  { id: 'sm', label: 'Compact' },
  { id: 'md', label: 'Default' },
  { id: 'lg', label: 'Large' },
  { id: 'xl', label: 'Extra Large' },
];

const MOTION_OPTIONS = [
  { id: 'system', label: 'System' },
  { id: 'reduce', label: 'Reduced' },
  { id: 'no-preference', label: 'Full' },
];

export function AccessibilityControls() {
  const {
    colorScheme,
    setColorScheme,
    systemPrefersDark,
    prefs,
    updatePref,
    resetAll,
  } = useAccessibility();

  const themeOptions = [
    { id: 'dark', label: 'Dark', icon: Moon },
    { id: 'light', label: 'Light', icon: Sun },
    {
      id: 'system',
      label: `System (${systemPrefersDark ? 'Dark' : 'Light'})`,
      icon: Monitor,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Theme Mode (Light / Dark / System) */}
      <div>
        <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold-accent)]">
          Theme Appearance
        </span>
        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {themeOptions.map(({ id, label, icon: Icon }) => {
            const active = colorScheme === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => setColorScheme(id)}
                className={`press-tactile flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--gold-bright)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-gold)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Font Size / Scale */}
      <div>
        <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold-accent)]">
          Text Size
        </span>
        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {FONT_SCALES.map((scale) => {
            const active = prefs.fontScale === scale.id;
            return (
              <button
                key={scale.id}
                type="button"
                aria-pressed={active}
                onClick={() => updatePref('fontScale', scale.id)}
                className={`press-tactile min-h-[40px] cursor-pointer rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--gold-bright)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-gold)] hover:text-[var(--text-primary)]'
                }`}
              >
                {scale.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Motion Preference */}
      <div>
        <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold-accent)]">
          Motion &amp; Transitions
        </span>
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {MOTION_OPTIONS.map((opt) => {
            const active = prefs.reducedMotion === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => updatePref('reducedMotion', opt.id)}
                className={`press-tactile min-h-[40px] cursor-pointer rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--gold-bright)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-gold)] hover:text-[var(--text-primary)]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* High Contrast & Readable Font toggles */}
      <div className="space-y-3 border-t border-[var(--border-subtle)] pt-4">
        <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
          <div>
            <p className="m-0 text-sm font-medium text-[var(--text-primary)]">High Contrast Mode</p>
            <p className="m-0 mt-0.5 text-xs text-[var(--text-muted)]">
              Increases foreground contrast and strengthens element borders.
            </p>
          </div>
          <button
            type="button"
            aria-pressed={prefs.highContrast}
            onClick={() => updatePref('highContrast', !prefs.highContrast)}
            className={`press-tactile min-h-[36px] min-w-[74px] shrink-0 cursor-pointer rounded-lg border px-3 text-xs font-semibold uppercase tracking-[0.12em] ${
              prefs.highContrast
                ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--gold-bright)]'
                : 'border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)]'
            }`}
          >
            {prefs.highContrast ? 'On' : 'Off'}
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
          <div>
            <p className="m-0 text-sm font-medium text-[var(--text-primary)]">
              Readable / Dyslexia-Friendly Font
            </p>
            <p className="m-0 mt-0.5 text-xs text-[var(--text-muted)]">
              Switches body text to Atkinson Hyperlegible with generous letter spacing.
            </p>
          </div>
          <button
            type="button"
            aria-pressed={prefs.readableFont}
            onClick={() => updatePref('readableFont', !prefs.readableFont)}
            className={`press-tactile min-h-[36px] min-w-[74px] shrink-0 cursor-pointer rounded-lg border px-3 text-xs font-semibold uppercase tracking-[0.12em] ${
              prefs.readableFont
                ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--gold-bright)]'
                : 'border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)]'
            }`}
          >
            {prefs.readableFont ? 'On' : 'Off'}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
        <span className="text-xs text-[var(--text-muted)]">
          Preferences are saved automatically in this browser.
        </span>
        <button
          type="button"
          onClick={resetAll}
          className="press-tactile inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-gold)] hover:text-[var(--text-primary)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>
    </div>
  );
}

export default function SettingsDialog({ dialogRef }) {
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

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="settings-dialog-title"
      closedby="any"
      className="w-[min(94vw,36rem)] rounded-2xl p-6 sm:p-7"
    >
      <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <h1
            id="settings-dialog-title"
            className="font-display m-0 text-xl font-bold tracking-[-0.015em] text-[var(--gold-accent)]"
          >
            Settings &amp; Accessibility
          </h1>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Customize theme, motion, text scale, contrast, and font legibility.
          </p>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close Settings and Accessibility"
          autoFocus
          className="press-tactile flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-gold)] hover:text-[var(--text-primary)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-6">
        <AccessibilityControls />
      </div>
    </dialog>
  );
}
