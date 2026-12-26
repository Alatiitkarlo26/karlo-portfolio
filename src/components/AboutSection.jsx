import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, ChevronDown, GraduationCap } from 'lucide-react';
import { credentials, profile } from '../data/portfolioData';
import { MaskedLine, OTTO_EASE, Reveal } from './Reveal';

export default function AboutSection() {
  const [expandedId, setExpandedId] = useState(credentials[0].id);

  const toggleCredential = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-[var(--border-subtle)] py-20 lg:py-28"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        className="section-ornament pointer-events-none absolute top-10 right-6 h-52 w-52 text-[var(--gold-accent)] opacity-[0.09]"
        fill="none"
      >
        <motion.rect
          x="24"
          y="24"
          width="192"
          height="192"
          rx="16"
          stroke="currentColor"
          strokeWidth="0.9"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.4, ease: OTTO_EASE }}
        />
        <motion.rect
          x="56"
          y="56"
          width="128"
          height="128"
          rx="12"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="4 6"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.4, delay: 0.2, ease: OTTO_EASE }}
        />
      </svg>

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
        {/* Left: Bio & Academic Identity */}
        <Reveal className="lg:col-span-5">
          <h2 className="font-display heading-balance m-0 text-3xl font-bold tracking-[-0.02em] text-[var(--gold-accent)] sm:text-4xl">
            <MaskedLine>About Me</MaskedLine>
          </h2>

          <p className="prose-pretty mt-6 text-lg leading-relaxed text-[var(--text-primary)]">
            {profile.bio}
          </p>

          <dl className="mt-8 space-y-5 border-t border-[var(--border-subtle)] pt-6 text-sm">
            <div>
              <dt className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Full Name
              </dt>
              <dd className="m-0 mt-1 font-medium text-[var(--text-primary)]">
                {profile.fullName}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Education
              </dt>
              <dd className="m-0 mt-2">
                <ul className="m-0 list-none space-y-3 p-0">
                  {profile.education.map((edu) => (
                    <li
                      key={edu.id}
                      className="border-l border-[var(--border-gold)] pl-3.5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <span className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                          <GraduationCap
                            className="h-4 w-4 shrink-0 text-[var(--gold-accent)]"
                            aria-hidden="true"
                          />
                          <span>{edu.school}</span>
                        </span>
                        <span className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--gold-accent)]">
                          {edu.period}
                        </span>
                      </div>
                      <p className="m-0 mt-1 text-xs text-[var(--text-secondary)]">
                        {edu.program}
                      </p>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </Reveal>

        {/* Right: Interactive Credentials, Academic Honors & Leadership Ledger */}
        <Reveal delay={0.14} className="lg:col-span-7">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-[var(--gold-accent)]" aria-hidden="true" />
              <h3 className="font-display m-0 text-lg font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                Credentials &amp; Achievements
              </h3>
            </div>
            <span className="text-xs text-[var(--text-muted)]">Click to inspect</span>
          </div>

          <ul className="m-0 list-none divide-y divide-[var(--border-subtle)] p-0">
            {credentials.map((cred) => {
              const isOpen = expandedId === cred.id;
              return (
                <li key={cred.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleCredential(cred.id)}
                    className="group w-full cursor-pointer rounded-xl bg-transparent px-3 py-5 text-left transition-colors hover:bg-[var(--bg-elevated)]"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <div>
                        <h4 className="m-0 text-base font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--gold-bright)]">
                          {cred.title}
                        </h4>
                        <p className="mt-1 text-sm text-[var(--text-secondary)]">
                          {cred.detail}
                        </p>
                      </div>
                      <span className="flex shrink-0 items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-[var(--gold-accent)]">
                        <span>{cred.category}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="mt-3 border-t border-[var(--border-subtle)] pt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {cred.expandedDetail}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
