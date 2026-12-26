import { useState } from 'react';
import { Check, Copy, ExternalLink, Phone, Send } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { isSupabaseConfigured, submitContactMessage } from '../lib/supabaseClient';
import { FacebookLogo, GitHubLogo, GmailLogo, InstagramLogo } from './BrandLogos';
import { MaskedLine, Reveal } from './Reveal';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', text: '' });
  const [copiedField, setCopiedField] = useState(null); // 'email' | 'phone' | null

  const handleCopy = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      /* fallback ignored */
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'submitting', text: '' });

    const res = await submitContactMessage(form);
    if (res.ok) {
      setStatus({ state: 'success', text: res.message });
      setForm({ name: '', email: '', subject: '', message: '' });
    } else {
      setStatus({ state: 'error', text: res.message });
    }
  };

  const socialLinks = [
    {
      id: 'github',
      platform: 'GitHub',
      label: profile.contacts.githubHandle,
      href: profile.contacts.githubUrl,
      Logo: GitHubLogo,
      logoClass: 'text-[var(--text-primary)]',
    },
    {
      id: 'facebook',
      platform: 'Facebook',
      label: profile.contacts.facebookLabel,
      href: profile.contacts.facebookUrl,
      Logo: FacebookLogo,
      logoClass: '',
    },
    {
      id: 'instagram',
      platform: 'Instagram',
      label: `@${profile.contacts.instagramHandle}`,
      href: profile.contacts.instagramUrl,
      Logo: InstagramLogo,
      logoClass: '',
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-elevated)_88%,transparent)] py-20 lg:py-28"
    >
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
        {/* Left: Direct channels with real brand logos */}
        <Reveal className="lg:col-span-5">
          <h2 className="font-display heading-balance m-0 text-3xl font-bold tracking-[-0.02em] text-[var(--gold-accent)] sm:text-4xl">
            <MaskedLine>Get In Touch</MaskedLine>
          </h2>
          <p className="prose-pretty mt-4 text-base text-[var(--text-secondary)]">
            Reach out directly by email, connect on GitHub or social links, or leave a note using the form.
          </p>

          <div className="mt-8 space-y-3.5">
            {/* Gmail card with real Gmail SVG logo */}
            <div className="card-interactive flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <a
                href={`mailto:${profile.contacts.email}`}
                className="group flex min-w-0 flex-1 items-center gap-3.5 no-underline"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition-colors group-hover:border-[var(--border-gold)]">
                  <GmailLogo className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Gmail
                  </span>
                  <span className="mt-0.5 block truncate text-sm font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--gold-bright)]">
                    {profile.contacts.email}
                  </span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy('email', profile.contacts.email)}
                aria-label="Copy email address"
                title={copiedField === 'email' ? 'Copied!' : 'Copy email address'}
                className="btn-outline-gold flex min-h-[38px] min-w-[38px] shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--gold-bright)]"
              >
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 text-[var(--gold-bright)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Phone Number card */}
            <div className="card-interactive flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <a
                href={`tel:${profile.contacts.phone}`}
                className="group flex min-w-0 flex-1 items-center gap-3.5 no-underline"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--gold-accent)] transition-colors group-hover:border-[var(--border-gold)] group-hover:text-[var(--gold-bright)]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Phone Number
                  </span>
                  <span className="mt-0.5 block truncate font-mono text-sm font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--gold-bright)]">
                    {profile.contacts.phone}
                  </span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy('phone', profile.contacts.phone)}
                aria-label="Copy phone number"
                title={copiedField === 'phone' ? 'Copied!' : 'Copy phone number'}
                className="btn-outline-gold flex min-h-[38px] min-w-[38px] shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--gold-bright)]"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 text-[var(--gold-bright)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Social links with real GitHub, Facebook & Instagram logos */}
            <div className="grid grid-cols-1 gap-3">
              {socialLinks.map(({ id, platform, label, href, Logo, logoClass }) => (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="card-interactive group flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm no-underline"
                >
                  <span className="flex items-center gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors group-hover:border-[var(--border-gold)]">
                      <Logo className={`h-5 w-5 ${logoClass}`} />
                    </span>
                    <span>
                      <span className="block text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        {platform}
                      </span>
                      <span className="block font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--gold-bright)]">
                        {label}
                      </span>
                    </span>
                  </span>
                  <ExternalLink
                    className="h-4 w-4 text-[var(--gold-accent)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          <div aria-live="polite" className="sr-only">
            {copiedField === 'email'
              ? 'Email address copied to clipboard.'
              : copiedField === 'phone'
                ? 'Phone number copied to clipboard.'
                : ''}
          </div>
        </Reveal>

        {/* Right: Contact form wired to Supabase */}
        <Reveal delay={0.14} className="lg:col-span-7">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
              <h3 className="font-display m-0 text-lg font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                Send a Message
              </h3>
              <span className="text-xs text-[var(--text-muted)]">
                {isSupabaseConfigured ? 'Connected to Supabase' : 'Supabase Preview Mode'}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Juan Dela Cruz"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="field-control"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="field-control"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Project inquiry or collaboration"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="field-control"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="field-control resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status.state === 'submitting'}
                  style={{ background: 'var(--cta-bg)', color: 'var(--cta-text)' }}
                  className="btn-gold-sheen inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  {status.state === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>

                <div aria-live="polite" className="text-xs">
                  {status.state === 'success' && (
                    <p className="m-0 text-[var(--gold-bright)]">{status.text}</p>
                  )}
                  {status.state === 'error' && (
                    <p className="m-0 text-red-400">{status.text}</p>
                  )}
                </div>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
