import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  ExternalLink,
  GitBranch,
  Terminal,
} from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import SpotlightCard from './SpotlightCard';

export default function FlipProjectCard({
  project,
  dimmed,
  isHighlighted,
  highlightedStack,
  onToggleStack,
  onOpenModal,
}) {
  const [isFlipped, setIsFlipped] = useState(false);
  const { prefs } = useAccessibility();
  const isReduced = prefs.reducedMotion === 'reduce';

  const handleCardClick = (e) => {
    if (e.target.closest('a, button')) return;
    setIsFlipped((prev) => !prev);
  };

  const borderClass = dimmed
    ? 'border-[var(--border-subtle)] opacity-50'
    : isHighlighted || isFlipped
      ? 'border-[var(--border-gold)]'
      : 'border-[var(--border-subtle)]';

  return (
    <div style={{ perspective: 1300 }} className="flex h-full w-full flex-1">
      <motion.div
        initial={false}
        animate={
          isReduced
            ? { rotateY: 0 }
            : { rotateY: isFlipped ? 180 : 0 }
        }
        transition={{
          type: 'spring',
          stiffness: 240,
          damping: 26,
          mass: 0.85,
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="grid h-full w-full grid-cols-1"
      >
        {/* FRONT FACE: Overview */}
        <SpotlightCard
          as="article"
          inert={isFlipped}
          aria-hidden={isFlipped}
          onClick={handleCardClick}
          style={{
            gridArea: '1 / 1',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          className={`card-interactive flex h-full w-full cursor-pointer flex-col justify-between rounded-2xl border bg-[var(--bg-elevated)] p-6 transition-opacity duration-200 ${borderClass} ${
            isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
          } ${isReduced && isFlipped ? 'opacity-0' : 'opacity-100'}`}
        >
          <div>
            <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
              <span className="text-[var(--gold-accent)]">{project.category}</span>
              <span>{project.year}</span>
            </div>

            {/* Real website capture or authentic C# console mini-window */}
            {project.preview?.desktop ? (
              <div className="group/shot mt-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                <img
                  src={project.preview.desktop}
                  alt={project.preview.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/shot:scale-[1.04]"
                />
              </div>
            ) : project.consoleReplay ? (
              <div className="mt-4 flex aspect-[16/10] w-full flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#090909] text-left">
                <div className="flex items-center justify-between border-b border-[#222222] bg-[#141414] px-3 py-1.5">
                  <span className="flex items-center gap-1.5 font-mono text-[0.62rem] text-[#8a8a8a]">
                    <Terminal className="h-3 w-3 text-[#e5d3b3]" aria-hidden="true" />
                    GadgetStore.csproj
                  </span>
                  <span className="rounded bg-[#e5d3b3]/15 px-1.5 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-[#e5d3b3]">
                    Interactive
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-center space-y-1 px-3.5 py-2 font-mono text-[0.66rem] leading-snug text-[#c4c4c4]">
                  <div className="font-semibold text-[#e5d3b3]">
                    ==== KARLO&apos;S GADGET STORE ====
                  </div>
                  <div>1. New Transaction (12% Tax)</div>
                  <div>2. View Sales History (JSON / SQL)</div>
                  <div>3. Mailtrap SMTP Email Receipt</div>
                  <div className="pt-0.5 text-[#8a8a8a]">
                    Select Action: <span className="text-[#e5d3b3]">_</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-4 flex aspect-[16/10] w-full flex-col items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 text-center">
                <Terminal className="h-6 w-6 text-[var(--gold-accent)] opacity-80" aria-hidden="true" />
                <span className="mt-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                  .NET Console System
                </span>
                <span className="mt-1 text-[0.7rem] text-[var(--text-muted)]">
                  {project.screenshotStatus}
                </span>
              </div>
            )}

            <h3 className="font-display mt-4 text-xl font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
              {project.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
              {project.subtitle}
            </p>

            <p className="prose-pretty mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.summary}
            </p>
          </div>

          <div className="mt-6">
            <div className="flex min-h-[4rem] flex-wrap content-start gap-1.5">
              {project.stack.map((tech) => {
                const active = highlightedStack?.toLowerCase() === tech.toLowerCase();
                return (
                  <button
                    key={tech}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onToggleStack(active ? null : tech)}
                    className={`press-tactile cursor-pointer rounded-md border px-2.5 py-1 text-xs transition-colors ${
                      active
                        ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--gold-bright)]'
                        : 'border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-gold)] hover:text-[var(--gold-bright)]'
                    }`}
                  >
                    {tech}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
              <button
                type="button"
                onClick={() => onOpenModal(project)}
                className="press-tactile group inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold-bright)] hover:underline"
              >
                Details
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-[36px] items-center gap-1 text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)] no-underline hover:text-[var(--gold-bright)]"
              >
                GitHub
                <ExternalLink
                  className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </SpotlightCard>

        {/* BACK FACE: Architecture & Flow */}
        <SpotlightCard
          as="article"
          inert={!isFlipped}
          aria-hidden={!isFlipped}
          onClick={handleCardClick}
          style={{
            gridArea: '1 / 1',
            transform: isReduced ? 'none' : 'rotateY(180deg)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          className={`flex h-full w-full cursor-pointer flex-col justify-between rounded-2xl border border-[var(--border-gold)] bg-[var(--bg-surface)] p-6 shadow-[0_20px_48px_rgba(0,0,0,0.38)] transition-opacity duration-200 ${
            !isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
          } ${isReduced && !isFlipped ? 'opacity-0' : 'opacity-100'}`}
        >
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--gold-accent)]">
                <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                Architecture
              </span>
              <span className="text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {project.category}
              </span>
            </div>

            <h3 className="font-display mt-3 text-lg font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
              {project.title}
            </h3>

            {project.flowNodes && (
              <ol className="m-0 mt-3 list-none space-y-2 p-0">
                {project.flowNodes.map((node, i) => (
                  <li
                    key={node.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs"
                  >
                    <span className="font-medium text-[var(--text-primary)]">
                      {i + 1}. {node.label}
                    </span>
                    <span className="truncate text-[0.6875rem] text-[var(--gold-accent)]">
                      {node.layer}
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
            <button
              type="button"
              onClick={() => onOpenModal(project)}
              className="press-tactile group inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--gold-bright)] hover:underline"
            >
              Full Explorer
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-[36px] items-center gap-1 text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)] no-underline hover:text-[var(--gold-bright)]"
            >
              GitHub
              <ExternalLink
                className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </SpotlightCard>
      </motion.div>
    </div>
  );
}
