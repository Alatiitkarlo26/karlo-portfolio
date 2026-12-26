import { useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Cloud,
  Database,
  Layers,
  Plus,
  RotateCcw,
  Server,
  Zap,
} from 'lucide-react';
import { MaskedLine, OTTO_EASE, Reveal } from './Reveal';
import SpotlightCard from './SpotlightCard';

const MODULES = [
  {
    id: 'frontend',
    title: 'React + Vite',
    role: 'Client UI',
    detail: 'Component views, Tailwind styling, and accessible state.',
    icon: Layers,
  },
  {
    id: 'backend',
    title: 'Node.js API',
    role: 'Server Engine',
    detail: 'REST routes, matching logic, and transactional validation.',
    icon: Server,
  },
  {
    id: 'database',
    title: 'Supabase',
    role: 'Postgres + Auth',
    detail: 'Relational schemas, Row-Level Security, and storage buckets.',
    icon: Database,
  },
  {
    id: 'hosting',
    title: 'Vercel & Render',
    role: 'Cloud Edge',
    detail: 'Automated GitHub deployments for frontend and API services.',
    icon: Cloud,
  },
];

export default function SystemStudioSection() {
  const [wiredIds, setWiredIds] = useState(['frontend']);

  const toggleModule = (id) => {
    setWiredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const wireAll = () => setWiredIds(MODULES.map((m) => m.id));
  const resetAll = () => setWiredIds([]);

  const isWired = (id) => wiredIds.includes(id);
  const allWired = wiredIds.length === MODULES.length;

  const link1Active = isWired('frontend') && isWired('backend');
  const link2Active = isWired('backend') && isWired('database');
  const link3Active = isWired('database') && isWired('hosting');

  return (
    <section
      id="studio"
      className="relative overflow-hidden border-t border-[var(--border-subtle)] py-20 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="flex flex-col gap-6 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display heading-balance m-0 text-3xl font-bold tracking-[-0.02em] text-[var(--gold-accent)] sm:text-4xl">
              <MaskedLine>Wire the System</MaskedLine>
            </h2>
            <p className="prose-pretty mt-3 max-w-[58ch] text-base text-[var(--text-secondary)]">
              Click modules on the workbench to slot them into the live full-stack pipeline and connect the architecture.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={wireAll}
              style={{ background: 'var(--cta-bg)', color: 'var(--cta-text)' }}
              className="btn-gold-sheen inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em]"
            >
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              Wire All
            </button>
            <button
              type="button"
              onClick={resetAll}
              className="btn-outline-gold inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)] hover:text-[var(--gold-bright)]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Workbench Tray */}
          <Reveal delay={0.1} className="space-y-3 lg:col-span-4">
            <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
              Workbench Modules ({wiredIds.length} / {MODULES.length} Wired)
            </span>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {MODULES.map((mod) => {
                const Icon = mod.icon;
                const active = isWired(mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleModule(mod.id)}
                    className={`press-tactile group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border p-4 text-left transition-all ${
                      active
                        ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--gold-bright)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--border-gold)] hover:bg-[var(--bg-surface)]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                          active
                            ? 'border-[var(--gold-accent)] bg-[var(--bg-canvas)] text-[var(--gold-bright)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--gold-accent)]'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold">{mod.title}</span>
                        <span className="block text-xs text-[var(--text-muted)]">{mod.role}</span>
                      </span>
                    </span>

                    {active ? (
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[var(--gold-bright)]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Plus
                        className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:rotate-90 group-hover:text-[var(--gold-accent)]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Interactive Architecture Stage */}
          <Reveal delay={0.16} className="lg:col-span-8">
            <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-gold)] bg-[var(--bg-elevated)] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold-accent)]">
                  Live Architecture Stage
                </span>
                <span
                  aria-live="polite"
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                    allWired
                      ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--gold-bright)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
                  }`}
                >
                  {allWired
                    ? 'System Online — Full-Stack Pipeline Ready'
                    : `${wiredIds.length} of ${MODULES.length} Layers Connected`}
                </span>
              </div>

              {/* 4 Connected Slots with Animated SVG Data Bus */}
              <div className="relative my-6">
                {/* Desktop horizontal signal bus */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 24"
                  preserveAspectRatio="none"
                  className="pointer-events-none mb-4 hidden h-6 w-full md:block"
                  fill="none"
                >
                  {/* Base guide rail */}
                  <line
                    x1="60"
                    y1="12"
                    x2="540"
                    y2="12"
                    stroke="var(--border-subtle)"
                    strokeWidth="1.5"
                    strokeDasharray="4 6"
                  />
                  {/* Signal segment 1 -> 2 */}
                  <motion.line
                    x1="60"
                    y1="12"
                    x2="220"
                    y2="12"
                    stroke="var(--gold-bright)"
                    strokeWidth="2"
                    initial={false}
                    animate={{ pathLength: link1Active ? 1 : 0, opacity: link1Active ? 1 : 0 }}
                    transition={{ duration: 0.65, ease: OTTO_EASE }}
                  />
                  {/* Signal segment 2 -> 3 */}
                  <motion.line
                    x1="220"
                    y1="12"
                    x2="380"
                    y2="12"
                    stroke="var(--gold-bright)"
                    strokeWidth="2"
                    initial={false}
                    animate={{ pathLength: link2Active ? 1 : 0, opacity: link2Active ? 1 : 0 }}
                    transition={{ duration: 0.65, ease: OTTO_EASE }}
                  />
                  {/* Signal segment 3 -> 4 */}
                  <motion.line
                    x1="380"
                    y1="12"
                    x2="540"
                    y2="12"
                    stroke="var(--gold-bright)"
                    strokeWidth="2"
                    initial={false}
                    animate={{ pathLength: link3Active ? 1 : 0, opacity: link3Active ? 1 : 0 }}
                    transition={{ duration: 0.65, ease: OTTO_EASE }}
                  />
                  {/* Node pins */}
                  {[60, 220, 380, 540].map((cx, idx) => {
                    const active = isWired(MODULES[idx].id);
                    return (
                      <circle
                        key={cx}
                        cx={cx}
                        cy="12"
                        r={active ? 5 : 3.5}
                        fill={active ? 'var(--gold-bright)' : 'var(--bg-canvas)'}
                        stroke={active ? 'var(--gold-bright)' : 'var(--border-subtle)'}
                        strokeWidth="1.5"
                      />
                    );
                  })}
                </svg>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-4">
                  {MODULES.map((mod) => {
                    const Icon = mod.icon;
                    const active = isWired(mod.id);
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleModule(mod.id)}
                        className={`press-tactile flex min-h-[146px] cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                          active
                            ? 'border-[var(--border-gold)] bg-[var(--bg-canvas)] shadow-[0_12px_28px_rgba(0,0,0,0.3)]'
                            : 'border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 hover:border-[var(--border-gold)]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[var(--gold-accent)]">
                            {mod.role}
                          </span>
                          <Icon
                            className={`h-4 w-4 ${
                              active ? 'text-[var(--gold-bright)]' : 'text-[var(--text-muted)] opacity-50'
                            }`}
                            aria-hidden="true"
                          />
                        </div>

                        {active ? (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, ease: OTTO_EASE }}
                            className="mt-3"
                          >
                            <p className="font-display m-0 text-sm font-semibold text-[var(--text-primary)]">
                              {mod.title}
                            </p>
                            <p className="m-0 mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                              {mod.detail}
                            </p>
                          </motion.div>
                        ) : (
                          <div className="mt-4">
                            <p className="m-0 text-xs font-medium text-[var(--text-muted)]">
                              Empty Slot
                            </p>
                            <p className="m-0 mt-1 text-[0.7rem] text-[var(--text-muted)]">
                              Click to connect {mod.title}
                            </p>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="m-0 border-t border-[var(--border-subtle)] pt-4 text-xs leading-relaxed text-[var(--text-muted)]">
                Tip: Click any wired slot or workbench module to toggle it. This mirrors the architecture powering <strong className="text-[var(--text-primary)]">Project SEENta</strong> and this portfolio.
              </p>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
