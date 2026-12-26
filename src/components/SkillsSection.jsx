import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Filter, Sparkles } from 'lucide-react';
import { skillGroups } from '../data/portfolioData';
import { MaskedLine, OTTO_EASE, Reveal } from './Reveal';
import SpotlightCard from './SpotlightCard';
import TechIcon from './TechIcons';

const ALL_SKILLS = skillGroups.flatMap((group) =>
  group.items.map((item) => ({
    ...item,
    groupId: group.id,
    groupTitle: group.title,
  }))
);

const INITIAL_SKILL =
  ALL_SKILLS.find((s) => s.name === 'React') || ALL_SKILLS[0];

const TABS = [
  { id: 'all', label: 'All Skills' },
  ...skillGroups.map((g) => ({ id: g.id, label: g.title })),
];

export default function SkillsSection({ onFilterWorksBySkill }) {
  const [selectedTab, setSelectedTab] = useState('all');
  const [activeSkill, setActiveSkill] = useState(INITIAL_SKILL);

  const visibleGroups =
    selectedTab === 'all'
      ? skillGroups
      : skillGroups.filter((g) => g.id === selectedTab);

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-elevated)_88%,transparent)] py-20 lg:py-28"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 300 300"
        className="section-ornament pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 text-[var(--gold-accent)] opacity-[0.09]"
        fill="none"
      >
        <motion.circle
          cx="150"
          cy="150"
          r="130"
          stroke="currentColor"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.4, ease: OTTO_EASE }}
        />
        <motion.circle
          cx="150"
          cy="150"
          r="92"
          stroke="currentColor"
          strokeWidth="0.8"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.4, delay: 0.22, ease: OTTO_EASE }}
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-10">
        {/* Header + Category Filter Pills */}
        <Reveal className="flex flex-col gap-6 border-b border-[var(--border-subtle)] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display heading-balance m-0 text-3xl font-bold tracking-[-0.02em] text-[var(--gold-accent)] sm:text-4xl">
              <MaskedLine>Technical Skills</MaskedLine>
            </h2>
            <p className="prose-pretty mt-3 max-w-[54ch] text-base text-[var(--text-secondary)]">
              Select any technology to inspect how I apply it and jump straight to matching builds.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-2"
          >
            {TABS.map((tab) => {
              const active = selectedTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedTab(tab.id);
                    if (tab.id !== 'all') {
                      const firstInGroup = ALL_SKILLS.find((s) => s.groupId === tab.id);
                      if (firstInGroup) setActiveSkill(firstInGroup);
                    }
                  }}
                  className={`press-tactile relative min-h-[38px] cursor-pointer overflow-hidden rounded-lg border px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? 'border-[var(--gold-accent)] text-[var(--gold-bright)]'
                      : 'border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-gold)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: 'spring', bounce: 0, duration: 0.35 }}
                      className="absolute inset-0 z-0 bg-[var(--gold-soft)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Balanced Master-Detail Layout */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Interactive Skill Tile Cloud grouped cleanly */}
          <Reveal delay={0.1} className="space-y-7 lg:col-span-7">
            {visibleGroups.map((group) => (
              <div key={group.id}>
                <div className="mb-3 flex items-baseline justify-between gap-4 border-b border-[var(--border-subtle)] pb-2">
                  <h3 className="font-display m-0 text-base font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                    {group.title}
                  </h3>
                  <span className="text-xs text-[var(--text-muted)]">
                    {group.items.length} skills
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((item) => {
                    const isActive = activeSkill.name === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        aria-pressed={isActive}
                        onMouseEnter={() =>
                          setActiveSkill({
                            ...item,
                            groupId: group.id,
                            groupTitle: group.title,
                          })
                        }
                        onFocus={() =>
                          setActiveSkill({
                            ...item,
                            groupId: group.id,
                            groupTitle: group.title,
                          })
                        }
                        onClick={() =>
                          setActiveSkill({
                            ...item,
                            groupId: group.id,
                            groupTitle: group.title,
                          })
                        }
                        className={`press-tactile group inline-flex min-h-[42px] cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition-all ${
                          isActive
                            ? '-translate-y-0.5 border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--gold-bright)] shadow-[0_8px_22px_rgba(229,211,179,0.12)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:-translate-y-0.5 hover:border-[var(--border-gold)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <TechIcon
                          name={item.name}
                          className={`h-4 w-4 shrink-0 transition-colors ${
                            isActive
                              ? 'text-[var(--gold-bright)]'
                              : 'text-[var(--gold-accent)] opacity-75 group-hover:opacity-100'
                          }`}
                        />
                        <span>{item.name}</span>
                        {item.projects.length > 0 && (
                          <span
                            className={`rounded-md px-1.5 py-0.5 text-[0.65rem] font-semibold tabular-nums ${
                              isActive
                                ? 'bg-[var(--bg-canvas)] text-[var(--gold-bright)]'
                                : 'bg-[var(--bg-surface)] text-[var(--text-muted)]'
                            }`}
                          >
                            {item.projects.length}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </Reveal>

          {/* Right: Sticky Live Skill Inspector Panel */}
          <Reveal delay={0.18} className="lg:sticky lg:top-24 lg:col-span-5">
            <SpotlightCard
              aria-live="polite"
              className="rounded-2xl border border-[var(--border-gold)] bg-[var(--bg-canvas)] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.35)] sm:p-7"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSkill.name}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold-accent)]">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{activeSkill.groupTitle}</span>
                      </div>
                      <h3 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                        {activeSkill.name}
                      </h3>
                    </div>

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-gold)] bg-[var(--gold-soft)] text-[var(--gold-bright)]">
                      <TechIcon name={activeSkill.name} className="h-5 w-5" />
                    </span>
                  </div>

                  <p className="prose-pretty m-0 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {activeSkill.summary}
                  </p>

                  <div className="border-t border-[var(--border-subtle)] pt-4">
                    <span className="block text-xs font-medium uppercase tracking-[0.15em] text-[var(--text-muted)]">
                      Applied In Portfolio
                    </span>

                    {activeSkill.projects.length > 0 ? (
                      <div className="mt-3 space-y-2.5">
                        <div className="flex flex-wrap gap-2">
                          {activeSkill.projects.map((projName) => (
                            <a
                              key={projName}
                              href="#works"
                              onClick={() => onFilterWorksBySkill?.(activeSkill.name)}
                              className="btn-outline-gold inline-flex items-center gap-1 rounded-lg border border-[var(--border-gold)] bg-[var(--gold-soft)] px-3 py-1.5 text-xs font-medium text-[var(--gold-bright)] no-underline"
                            >
                              <span>{projName}</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </a>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            onFilterWorksBySkill?.(activeSkill.name);
                            document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          style={{ background: 'var(--cta-bg)', color: 'var(--cta-text)' }}
                          className="btn-gold-sheen inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em]"
                        >
                          <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                          Highlight Matching Works
                        </button>
                      </div>
                    ) : (
                      <p className="mt-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
                        Used in coursework, labs, and independent engineering practice.
                      </p>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
