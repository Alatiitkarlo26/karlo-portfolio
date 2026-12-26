import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Camera,
  Code2,
  ExternalLink,
  GitBranch,
  Layers,
  Monitor,
  Smartphone,
  Terminal,
  X,
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import { CurtainReveal, MaskedLine, OTTO_EASE, Reveal } from './Reveal';
import SpotlightCard from './SpotlightCard';
import FlipProjectCard from './FlipProjectCard';
import GadgetStoreConsole from './GadgetStoreConsole';

const CATEGORIES = ['All', 'Full-Stack Web', 'Web Apps', 'Systems & C#'];

export default function WorksSection({
  dialogRef,
  activeProject,
  preferredModalTab = 'architecture',
  onSelectProject,
  highlightedStack,
  onToggleStack,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [modalTab, setModalTab] = useState('architecture'); // 'architecture' | 'preview'
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [previewDevice, setPreviewDevice] = useState('desktop');

  const visibleProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const flagship = visibleProjects.find((p) => p.featured);
  const others = visibleProjects.filter((p) => !p.featured);

  const openProjectModal = (project, initialTab = 'architecture') => {
    setModalTab(initialTab);
    setSelectedNodeId(project.flowNodes?.[0]?.id || null);
    setPreviewDevice('desktop');
    onSelectProject(project, initialTab);
    dialogRef.current?.showModal();
  };

  const closeProjectModal = () => {
    dialogRef.current?.close();
  };

  useEffect(() => {
    if (activeProject) {
      setModalTab(preferredModalTab || 'architecture');
      setPreviewDevice('desktop');
      if (activeProject.flowNodes?.length) {
        setSelectedNodeId((prev) =>
          activeProject.flowNodes.some((n) => n.id === prev)
            ? prev
            : activeProject.flowNodes[0].id
        );
      }
    }
  }, [activeProject, preferredModalTab]);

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

  const activeNode =
    activeProject?.flowNodes?.find((n) => n.id === selectedNodeId) ||
    activeProject?.flowNodes?.[0];

  const isProjectHighlighted = (project) => {
    if (!highlightedStack) return false;
    const target = highlightedStack.toLowerCase();
    return project.stack.some(
      (tech) => tech.toLowerCase().includes(target) || target.includes(tech.toLowerCase())
    );
  };

  return (
    <section
      id="works"
      className="relative overflow-hidden border-t border-[var(--border-subtle)] py-20 lg:py-28"
    >
      {/* Scroll-drawn geometric diamond & hairline ornament */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 260"
        className="section-ornament pointer-events-none absolute top-14 -right-16 h-64 w-64 text-[var(--gold-accent)] opacity-[0.1]"
        fill="none"
      >
        <motion.path
          d="M130 16L244 130L130 244L16 130Z"
          stroke="currentColor"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.4, ease: OTTO_EASE }}
        />
        <motion.path
          d="M130 52L208 130L130 208L52 130Z"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="3 6"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.4, delay: 0.2, ease: OTTO_EASE }}
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="flex flex-col gap-6 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display heading-balance m-0 text-3xl font-bold tracking-[-0.02em] text-[var(--gold-accent)] sm:text-4xl">
              <MaskedLine>Selected Works</MaskedLine>
            </h2>
            <p className="prose-pretty mt-3 max-w-[58ch] text-base text-[var(--text-secondary)]">
              Real student-built platforms, web stores, inventory tools, and layered C# systems. Click any tech chip to highlight matching builds.
            </p>
          </div>

          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`press-tactile relative min-h-[38px] cursor-pointer overflow-hidden rounded-lg border px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? 'border-[var(--gold-accent)] text-[var(--gold-bright)]'
                      : 'border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-gold)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="works-filter-pill"
                      transition={{ type: 'spring', bounce: 0, duration: 0.35 }}
                      className="absolute inset-0 z-0 bg-[var(--gold-soft)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {highlightedStack && (
          <div className="mt-5 flex items-center justify-between gap-4 rounded-xl border border-[var(--border-gold)] bg-[var(--gold-soft)] px-4 py-2.5 text-xs">
            <span className="text-[var(--gold-bright)]">
              Highlighting projects using <strong>{highlightedStack}</strong>
            </span>
            <button
              type="button"
              onClick={() => onToggleStack(null)}
              className="cursor-pointer font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)] hover:text-[var(--gold-bright)]"
            >
              Clear Filter
            </button>
          </div>
        )}

        {/* Flagship spotlight with OTTO clip-path curtain reveal */}
        {flagship && (
          <CurtainReveal delay={0.1} className="mt-10">
            <SpotlightCard
              as="article"
              className={`card-interactive grid grid-cols-1 gap-8 rounded-2xl border bg-[var(--bg-elevated)] p-6 sm:p-8 lg:grid-cols-12 lg:p-10 ${
                highlightedStack && !isProjectHighlighted(flagship)
                  ? 'border-[var(--border-subtle)] opacity-55'
                  : 'border-[var(--border-gold)]'
              }`}
            >
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em]">
                    <span className="text-[var(--gold-bright)]">{flagship.category}</span>
                    <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
                    <span className="text-[var(--text-muted)]">{flagship.year}</span>
                  </div>

                  <h3 className="font-display mt-3 text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-3xl">
                    {flagship.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--gold-accent)]">
                    {flagship.subtitle}
                  </p>

                  <p className="prose-pretty mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)]">
                    {flagship.summary}
                  </p>

                  <ul className="mt-5 space-y-2 pl-5 text-sm text-[var(--text-secondary)]">
                    {flagship.architecture.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openProjectModal(flagship)}
                    style={{ background: 'var(--cta-bg)', color: 'var(--cta-text)' }}
                    className="btn-gold-sheen inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em]"
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    Inspect Project
                  </button>

                  {flagship.liveUrl && (
                    <a
                      href={flagship.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-outline-gold group inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--border-gold)] px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[var(--text-primary)] no-underline hover:text-[var(--gold-bright)]"
                    >
                      Live App
                      <ExternalLink
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}

                  <a
                    href={flagship.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline-gold inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)]"
                  >
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    GitHub
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 lg:col-span-5">
                <div>
                  {flagship.preview?.desktop ? (
                    <button
                      type="button"
                      onClick={() => openProjectModal(flagship, 'preview')}
                      aria-label={`Open full preview of ${flagship.title}`}
                      className="group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-left transition-colors hover:border-[var(--border-gold)]"
                    >
                      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2">
                        <span className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-2 w-2 rounded-full bg-[var(--text-muted)]/40" />
                          <span className="h-2 w-2 rounded-full bg-[var(--text-muted)]/40" />
                          <span className="h-2 w-2 rounded-full bg-[var(--text-muted)]/40" />
                        </span>
                        <span className="font-mono text-[0.65rem] tracking-[0.04em] text-[var(--text-muted)]">
                          {flagship.preview.urlLabel}
                        </span>
                        <span className="text-[0.65rem] font-medium uppercase tracking-[0.12em] text-[var(--gold-accent)] opacity-85 transition-opacity group-hover:opacity-100">
                          Preview
                        </span>
                      </div>
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--bg-canvas)]">
                        <img
                          src={flagship.preview.desktop}
                          alt={flagship.preview.alt}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </button>
                  ) : activeProject.consoleReplay ? (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold-accent)]">
                      Interactive C# Console Replay
                    </span>
                    <span className="font-mono text-[0.7rem] text-[var(--text-muted)]">
                      Based on Program.cs &amp; Data/Products.json
                    </span>
                  </div>
                  <div className="mt-3">
                    <GadgetStoreConsole />
                  </div>
                </div>
              ) : (
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[var(--gold-accent)]">
                        <Camera className="h-4 w-4" aria-hidden="true" />
                        <span>Visual Preview Slot</span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {flagship.screenshotStatus}.
                      </p>
                    </div>
                  )}

                  {flagship.preview?.caption && (
                    <p className="mt-3 text-xs text-[var(--text-muted)]">
                      {flagship.preview.caption}
                    </p>
                  )}
                </div>

                <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                  <span className="block text-xs font-medium uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Stack Used (Click to Cross-Filter)
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {flagship.stack.map((tech) => {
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
                              : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-gold)] hover:text-[var(--gold-bright)]'
                          }`}
                        >
                          {tech}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </CurtainReveal>
        )}

        {/* Secondary works 3D collector flip cards with clip-path curtains */}
        {others.length > 0 && (
          <div className="mt-8 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {others.map((project, idx) => {
              const highlighted = isProjectHighlighted(project);
              const dimmed = Boolean(highlightedStack && !highlighted);
              return (
                <CurtainReveal key={project.id} delay={0.14 + idx * 0.09} className="flex h-full">
                  <FlipProjectCard
                    project={project}
                    dimmed={dimmed}
                    isHighlighted={Boolean(highlightedStack && highlighted)}
                    highlightedStack={highlightedStack}
                    onToggleStack={onToggleStack}
                    onOpenModal={openProjectModal}
                  />
                </CurtainReveal>
              );
            })}
          </div>
        )}
      </div>

      {/* Native <dialog> Interactive Architecture & Preview Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        closedby="any"
        onClose={() => onSelectProject(null)}
        className="w-[min(94vw,46rem)] rounded-2xl p-6 sm:p-8"
      >
        {activeProject && (
          <div>
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <p className="m-0 text-xs font-medium uppercase tracking-[0.16em] text-[var(--gold-accent)]">
                  {activeProject.category} · {activeProject.year}
                </p>
                <h1
                  id="project-dialog-title"
                  className="font-display mt-1 text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)]"
                >
                  {activeProject.title}
                </h1>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{activeProject.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={closeProjectModal}
                aria-label="Close project details"
                autoFocus
                className="btn-outline-gold flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Interactive Mode Tabs */}
            <div
              role="group"
              aria-label="Project inspection view"
              className="mt-4 flex gap-2 border-b border-[var(--border-subtle)] pb-4"
            >
              <button
                type="button"
                aria-pressed={modalTab === 'architecture'}
                onClick={() => setModalTab('architecture')}
                className={`press-tactile inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-lg border px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] ${
                  modalTab === 'architecture'
                    ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--gold-bright)]'
                    : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-gold)]'
                }`}
              >
                <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                Architecture Explorer
              </button>

              <button
                type="button"
                aria-pressed={modalTab === 'preview'}
                onClick={() => setModalTab('preview')}
                className={`press-tactile inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-lg border px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] ${
                  modalTab === 'preview'
                    ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--gold-bright)]'
                    : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-gold)]'
                }`}
              >
                {activeProject.consoleReplay ? (
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {activeProject.consoleReplay ? 'Console Replay' : 'Preview Frame'}
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {modalTab === 'architecture' ? (
                <>
                  <p className="prose-pretty text-sm leading-relaxed text-[var(--text-secondary)]">
                    {activeProject.summary}
                  </p>

                  {activeProject.flowNodes && (
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold-accent)]">
                        Interactive System Flow (Click Any Stage)
                      </span>
                      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {activeProject.flowNodes.map((node, index) => {
                          const active = activeNode?.id === node.id;
                          return (
                            <button
                              key={node.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setSelectedNodeId(node.id)}
                              className={`press-tactile cursor-pointer rounded-xl border p-3 text-left transition-colors ${
                                active
                                  ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--gold-bright)]'
                                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-gold)] hover:text-[var(--text-primary)]'
                              }`}
                            >
                              <span className="block text-[0.65rem] uppercase tracking-[0.14em] opacity-75">
                                Stage {index + 1}
                              </span>
                              <span className="mt-0.5 block text-xs font-semibold">
                                {node.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {activeNode && (
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeNode.id}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2 }}
                            className="mt-3 rounded-xl border border-[var(--border-gold)] bg-[var(--bg-surface)] p-4"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <strong className="text-sm font-semibold text-[var(--text-primary)]">
                                {activeNode.label}
                              </strong>
                              <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[0.7rem] uppercase tracking-[0.12em] text-[var(--gold-accent)]">
                                {activeNode.layer}
                              </span>
                            </div>
                            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                              {activeNode.detail}
                            </p>
                          </motion.div>
                        </AnimatePresence>
                      )}
                    </div>
                  )}

                  <div>
                    <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold-accent)]">
                      Tech Stack
                    </h2>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--text-primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              ) : activeProject.consoleReplay ? (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold-accent)]">
                      Interactive C# Console Replay
                    </span>
                    <span className="font-mono text-[0.7rem] text-[var(--text-muted)]">
                      Based on Program.cs &amp; Data/Products.json
                    </span>
                  </div>
                  <div className="mt-3">
                    <GadgetStoreConsole />
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold-accent)]">
                      Viewport Preview Mode
                    </span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        aria-pressed={previewDevice === 'desktop'}
                        onClick={() => setPreviewDevice('desktop')}
                        className={`press-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1 text-xs ${
                          previewDevice === 'desktop'
                            ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--gold-bright)]'
                            : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
                        }`}
                      >
                        <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                        Desktop
                      </button>
                      <button
                        type="button"
                        aria-pressed={previewDevice === 'mobile'}
                        onClick={() => setPreviewDevice('mobile')}
                        className={`press-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1 text-xs ${
                          previewDevice === 'mobile'
                            ? 'border-[var(--gold-accent)] bg-[var(--gold-soft)] text-[var(--gold-bright)]'
                            : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
                        }`}
                      >
                        <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                        Mobile
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:p-6">
                    {activeProject.preview?.desktop ? (
                      previewDevice === 'desktop' ? (
                        <div className="w-full overflow-hidden rounded-xl border border-[var(--border-gold)] bg-[var(--bg-surface)] shadow-xl">
                          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2">
                            <span className="flex items-center gap-1.5" aria-hidden="true">
                              <span className="h-2 w-2 rounded-full bg-[var(--text-muted)]/45" />
                              <span className="h-2 w-2 rounded-full bg-[var(--text-muted)]/45" />
                              <span className="h-2 w-2 rounded-full bg-[var(--text-muted)]/45" />
                            </span>
                            <span className="font-mono text-[0.7rem] text-[var(--text-muted)]">
                              {activeProject.preview.urlLabel}
                            </span>
                            <span className="font-mono text-[0.65rem] text-[var(--text-muted)]">
                              1440×900
                            </span>
                          </div>
                          <img
                            src={activeProject.preview.desktop}
                            alt={activeProject.preview.alt}
                            className="block w-full h-auto"
                          />
                        </div>
                      ) : activeProject.preview.mobile ? (
                        <div className="w-[248px] sm:w-[272px] overflow-hidden rounded-[1.5rem] border border-[var(--border-gold)] bg-[var(--bg-surface)] p-2 shadow-2xl">
                          <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-[var(--border-subtle)]" aria-hidden="true" />
                          <div className="overflow-hidden rounded-[1.1rem] border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                            <img
                              src={activeProject.preview.mobile}
                              alt={`${activeProject.title} mobile viewport preview`}
                              className="block w-full h-auto"
                            />
                          </div>
                        </div>
                      ) : activeProject.consoleReplay ? (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold-accent)]">
                      Interactive C# Console Replay
                    </span>
                    <span className="font-mono text-[0.7rem] text-[var(--text-muted)]">
                      Based on Program.cs &amp; Data/Products.json
                    </span>
                  </div>
                  <div className="mt-3">
                    <GadgetStoreConsole />
                  </div>
                </div>
              ) : (
                        <div className="w-full max-w-sm rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-center">
                          <Monitor
                            className="mx-auto h-7 w-7 text-[var(--gold-accent)]"
                            aria-hidden="true"
                          />
                          <p className="mt-3 text-sm font-medium text-[var(--text-primary)]">
                            Desktop-First Admin Console
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {activeProject.title} is designed for wide desktop inventory tables. Switch back to Desktop view to inspect the live console capture.
                          </p>
                          <button
                            type="button"
                            onClick={() => setPreviewDevice('desktop')}
                            className="btn-outline-gold mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-gold)] px-3.5 py-1.5 text-xs font-medium text-[var(--gold-bright)]"
                          >
                            <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                            View Desktop Capture
                          </button>
                        </div>
                      )
                    ) : activeProject.consoleReplay ? (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold-accent)]">
                      Interactive C# Console Replay
                    </span>
                    <span className="font-mono text-[0.7rem] text-[var(--text-muted)]">
                      Based on Program.cs &amp; Data/Products.json
                    </span>
                  </div>
                  <div className="mt-3">
                    <GadgetStoreConsole />
                  </div>
                </div>
              ) : (
                      <div
                        className={`rounded-xl border border-[var(--border-gold)] bg-[var(--bg-surface)] p-6 text-center transition-all duration-300 ${
                          previewDevice === 'mobile' ? 'w-60' : 'w-full'
                        }`}
                      >
                        <Camera
                          className="mx-auto h-7 w-7 text-[var(--gold-accent)]"
                          aria-hidden="true"
                        />
                        <p className="mt-3 text-sm font-medium text-[var(--text-primary)]">
                          {activeProject.title} ({previewDevice === 'desktop' ? '1440×900' : '390×844'})
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {activeProject.screenshotStatus}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-4">
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ background: 'var(--cta-bg)', color: 'var(--cta-text)' }}
                  className="btn-gold-sheen inline-flex min-h-[40px] items-center gap-2 rounded-lg px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] no-underline"
                >
                  Open Repository
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline-gold inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border-gold)] px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[var(--text-primary)] no-underline hover:text-[var(--gold-bright)]"
                  >
                    Visit Live App
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
