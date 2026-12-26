import { useEffect, useRef, useState } from 'react';
import { Keyboard, RotateCcw, Trophy } from 'lucide-react';
import { typingSnippets } from '../data/portfolioData';
import { MaskedLine, Reveal } from './Reveal';
import SpotlightCard from './SpotlightCard';

const BEST_WPM_KEY = 'karlo-typing-best-wpm';

function getSavedBestWpm() {
  try {
    const val = Number(localStorage.getItem(BEST_WPM_KEY));
    return Number.isFinite(val) && val > 0 ? val : 0;
  } catch {
    return 0;
  }
}

export default function TypingSprintSection() {
  const [selectedId, setSelectedId] = useState(typingSnippets[0].id);
  const [typed, setTyped] = useState('');
  const [startedAt, setStartedAt] = useState(null);
  const [now, setNow] = useState(null);
  const [completedStats, setCompletedStats] = useState(null);
  const [bestWpm, setBestWpm] = useState(getSavedBestWpm);
  const inputRef = useRef(null);

  const activeSnippet =
    typingSnippets.find((s) => s.id === selectedId) || typingSnippets[0];
  const target = activeSnippet.code;

  useEffect(() => {
    if (!startedAt || completedStats) return;
    const timer = setInterval(() => setNow(Date.now()), 120);
    return () => clearInterval(timer);
  }, [startedAt, completedStats]);

  const resetSprint = (nextId = selectedId) => {
    setSelectedId(nextId);
    setTyped('');
    setStartedAt(null);
    setNow(null);
    setCompletedStats(null);
  };

  const computeStats = (value, startMs, endMs) => {
    const elapsedMin = Math.max((endMs - startMs) / 60000, 1 / 60);
    let correct = 0;
    for (let i = 0; i < value.length; i += 1) {
      if (value[i] === target[i]) correct += 1;
    }
    const accuracy = value.length > 0 ? Math.round((correct / value.length) * 100) : 100;
    const wpm = Math.max(0, Math.round(correct / 5 / elapsedMin));
    return { wpm, accuracy, correct };
  };

  const handleChange = (e) => {
    if (completedStats) return;
    const nextValue = e.target.value.slice(0, target.length);
    const ts = Date.now();
    const start = startedAt || (nextValue.length > 0 ? ts : null);
    if (!startedAt && nextValue.length > 0) {
      setStartedAt(ts);
      setNow(ts);
    }
    setTyped(nextValue);

    if (nextValue.length === target.length && start) {
      const result = computeStats(nextValue, start, ts);
      setCompletedStats(result);
      if (result.wpm > bestWpm && result.accuracy >= 85) {
        setBestWpm(result.wpm);
        try {
          localStorage.setItem(BEST_WPM_KEY, String(result.wpm));
        } catch {
          /* ignore */
        }
      }
    }
  };

  const liveStats = completedStats
    ? completedStats
    : startedAt && now
      ? computeStats(typed, startedAt, now)
      : { wpm: 0, accuracy: 100, correct: 0 };

  const progressPct = Math.round((typed.length / target.length) * 100);

  return (
    <section
      id="arcade"
      className="relative overflow-hidden border-t border-[var(--border-subtle)] py-20 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="flex flex-col gap-6 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display heading-balance m-0 text-3xl font-bold tracking-[-0.02em] text-[var(--gold-accent)] sm:text-4xl">
              <MaskedLine>Code Typing Sprint</MaskedLine>
            </h2>
            <p className="prose-pretty mt-3 max-w-[58ch] text-base text-[var(--text-secondary)]">
              Take a quick break and test your typing speed on real code patterns from my portfolio stacks.
            </p>
          </div>

          <div role="group" aria-label="Choose code snippet language" className="flex flex-wrap gap-2">
            {typingSnippets.map((snippet) => {
              const active = snippet.id === selectedId;
              return (
                <button
                  key={snippet.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    resetSprint(snippet.id);
                    setTimeout(() => inputRef.current?.focus(), 10);
                  }}
                  className={`press-tactile min-h-[38px] cursor-pointer rounded-lg border px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.14em] ${
                    active
                      ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--gold-bright)]'
                      : 'border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-gold)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {snippet.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.12} className="mt-10">
          <SpotlightCard className="rounded-2xl border border-[var(--border-gold)] bg-[var(--bg-elevated)] p-6 sm:p-8">
            {/* Telemetry bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--gold-accent)]">
                <Keyboard className="h-4 w-4" aria-hidden="true" />
                <span>{activeSnippet.source}</span>
              </div>

              <div className="flex flex-wrap items-center gap-5 font-mono text-xs tabular-nums">
                <span className="text-[var(--text-secondary)]">
                  WPM:{' '}
                  <strong className="text-sm text-[var(--gold-bright)]">{liveStats.wpm}</strong>
                </span>
                <span className="text-[var(--text-secondary)]">
                  Accuracy:{' '}
                  <strong className="text-sm text-[var(--text-primary)]">
                    {liveStats.accuracy}%
                  </strong>
                </span>
                <span className="text-[var(--text-secondary)]">
                  Progress:{' '}
                  <strong className="text-sm text-[var(--text-primary)]">{progressPct}%</strong>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                  <Trophy className="h-3.5 w-3.5 text-[var(--gold-accent)]" aria-hidden="true" />
                  Best:{' '}
                  <strong className="text-sm text-[var(--gold-bright)]">
                    {bestWpm > 0 ? `${bestWpm} WPM` : '—'}
                  </strong>
                </span>
              </div>
            </div>

            {/* Character-by-character interactive target */}
            <div
              onClick={() => inputRef.current?.focus()}
              className="mt-6 cursor-text rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 font-mono text-base leading-relaxed tracking-normal sm:text-lg"
            >
              {target.split('').map((char, idx) => {
                const isTyped = idx < typed.length;
                const isCurrent = idx === typed.length && !completedStats;
                const isMatch = isTyped && typed[idx] === char;

                let cls = 'text-[var(--text-muted)]';
                if (isTyped) {
                  cls = isMatch
                    ? 'text-[var(--gold-bright)]'
                    : 'bg-red-500/20 text-red-400 underline';
                }
                if (isCurrent) {
                  cls += ' border-b-2 border-[var(--gold-bright)] text-[var(--text-primary)]';
                }

                return (
                  <span key={`${activeSnippet.id}-${idx}`} className={cls}>
                    {char}
                  </span>
                );
              })}
            </div>

            {/* Progress bar */}
            <div
              aria-hidden="true"
              className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-surface)]"
            >
              <div
                style={{
                  width: `${progressPct}%`,
                  background: 'var(--gold-bright)',
                }}
                className="h-full transition-all duration-150"
              />
            </div>

            {/* Accessible typing input + reset */}
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <label htmlFor="typing-sprint-input" className="sr-only">
                Type the code snippet shown above
              </label>
              <input
                id="typing-sprint-input"
                ref={inputRef}
                type="text"
                value={typed}
                onChange={handleChange}
                disabled={Boolean(completedStats)}
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                placeholder="Click here and start typing the line above..."
                className="field-control flex-1 font-mono text-sm"
              />

              <button
                type="button"
                onClick={() => {
                  resetSprint();
                  setTimeout(() => inputRef.current?.focus(), 10);
                }}
                className="btn-outline-gold inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--border-gold)] px-5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-primary)] hover:text-[var(--gold-bright)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {completedStats ? 'Play Again' : 'Reset'}
              </button>
            </div>

            <div aria-live="polite" className="mt-3 min-h-[1.25rem] text-xs">
              {completedStats && (
                <p className="m-0 font-medium text-[var(--gold-bright)]">
                  Completed at {completedStats.wpm} WPM with {completedStats.accuracy}% accuracy.
                  {completedStats.accuracy < 85
                    ? ' Reach 85%+ accuracy to record a personal best.'
                    : ''}
                </p>
              )}
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
