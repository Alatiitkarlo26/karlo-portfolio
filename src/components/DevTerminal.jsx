import { useEffect, useRef, useState } from 'react';
import { Terminal, X } from 'lucide-react';
import { credentials, profile, projects, skillGroups } from '../data/portfolioData';
import { useAccessibility } from '../context/AccessibilityContext';

const COMMAND_NAMES = [
  'help',
  'whoami',
  'ls',
  'open',
  'goto',
  'skills',
  'honors',
  'education',
  'contact',
  'theme',
  'preset',
  'replay',
  'clear',
  'exit',
];

const QUICK_CHIPS = [
  'help',
  'whoami',
  'ls projects',
  'skills react',
  'honors',
  'open gadget',
];

const WELCOME_LINES = [
  { tone: 'accent', text: 'KARLO.OS // Developer Terminal v1.0' },
  {
    tone: 'muted',
    text: "Type 'help' to list commands, Tab to autocomplete, or Esc to close.",
  },
];

export default function DevTerminal({
  dialogRef,
  onSelectProject,
  onReplayIntro,
}) {
  const [entries, setEntries] = useState(WELCOME_LINES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const inputRef = useRef(null);
  const logRef = useRef(null);

  const { setColorScheme, applyPrefs, resetAll } = useAccessibility();

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  // Global backtick (`) / tilde (~) shortcut outside text inputs
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== '`' && e.key !== '~') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const tag = document.activeElement?.tagName?.toLowerCase();
      const isEditable =
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        document.activeElement?.isContentEditable;

      const dialog = dialogRef.current;
      if (!dialog) return;

      // Allow closing with ` if terminal itself is open and input is empty
      if (dialog.open) {
        if (document.activeElement === inputRef.current && input.length > 0) return;
        e.preventDefault();
        dialog.close();
        return;
      }

      if (isEditable) return;

      e.preventDefault();
      dialog.showModal();
      setTimeout(() => inputRef.current?.focus(), 20);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dialogRef, input.length]);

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

  const closeTerminal = () => dialogRef.current?.close();

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIdx(-1);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ').toLowerCase();

    const out = [{ tone: 'prompt', text: `karlo@portfolio:~$ ${trimmed}` }];

    switch (cmd) {
      case 'help':
        out.push(
          { tone: 'accent', text: 'Available commands:' },
          { tone: 'normal', text: '  whoami                 Profile, degree & bio' },
          { tone: 'normal', text: '  ls [projects]          List all featured software projects' },
          { tone: 'normal', text: '  open <name>            Inspect project (seenta | solevaults | im-code | gadget)' },
          { tone: 'normal', text: '  skills [filter]        Browse or filter stack (e.g. skills sql)' },
          { tone: 'normal', text: '  honors                 Academic & leadership credentials' },
          { tone: 'normal', text: '  education              University & senior high timeline' },
          { tone: 'normal', text: '  contact                Gmail, phone & social links' },
          { tone: 'normal', text: '  goto <section>         Jump to works | skills | studio | about | arcade | contact' },
          { tone: 'normal', text: '  theme <mode>           Switch dark | light | system' },
          { tone: 'normal', text: '  preset <name>          Apply reading | focus | default accessibility preset' },
          { tone: 'normal', text: '  replay                 Replay the circular iris intro preloader' },
          { tone: 'normal', text: '  clear | exit           Clear log or close terminal' }
        );
        break;

      case 'whoami':
        out.push(
          { tone: 'accent', text: `${profile.fullName} — ${profile.role}` },
          { tone: 'muted', text: profile.school },
          { tone: 'normal', text: profile.bio }
        );
        break;

      case 'ls':
        out.push(
          { tone: 'accent', text: 'Featured Projects (4):' },
          ...projects.map((p) => ({
            tone: 'normal',
            text: `  [${p.id.padEnd(15, ' ')}] ${p.title} (${p.category}) — ${p.stack.join(', ')}`,
          })),
          { tone: 'muted', text: "Tip: run 'open seenta' or 'open gadget' to inspect." }
        );
        break;

      case 'open': {
        if (!arg) {
          out.push({ tone: 'error', text: 'Usage: open <seenta | solevaults | im-code | gadget>' });
          break;
        }
        const match = projects.find(
          (p) =>
            p.id.toLowerCase().includes(arg) ||
            p.title.toLowerCase().includes(arg)
        );
        if (!match) {
          out.push({ tone: 'error', text: `Project '${arg}' not found. Try 'ls' to view IDs.` });
          break;
        }
        out.push({ tone: 'success', text: `Opening ${match.title} inspection modal...` });
        setEntries((prev) => [...prev, ...out]);
        setTimeout(() => {
          closeTerminal();
          onSelectProject(match, match.id === 'order-status' ? 'preview' : 'architecture');
        }, 120);
        return;
      }

      case 'skills': {
        const allItems = skillGroups.flatMap((g) =>
          g.items.map((item) => ({ ...item, group: g.title }))
        );
        const matches = arg
          ? allItems.filter(
              (item) =>
                item.name.toLowerCase().includes(arg) ||
                item.group.toLowerCase().includes(arg) ||
                item.summary.toLowerCase().includes(arg)
            )
          : allItems;

        if (matches.length === 0) {
          out.push({ tone: 'error', text: `No skills matched '${arg}'.` });
        } else {
          out.push(
            {
              tone: 'accent',
              text: arg
                ? `Skills matching "${arg}" (${matches.length}):`
                : `Technical Stack (${matches.length} technologies):`,
            },
            ...matches.map((item) => ({
              tone: 'normal',
              text: `  • ${item.name.padEnd(22, ' ')} [${item.group}]${
                item.projects.length ? ` -> ${item.projects.join(', ')}` : ''
              }`,
            }))
          );
        }
        break;
      }

      case 'honors':
        out.push(
          { tone: 'accent', text: 'Credentials & Achievements:' },
          ...credentials.map((c) => ({
            tone: 'normal',
            text: `  ★ ${c.title} (${c.category})`,
          }))
        );
        break;

      case 'education':
        out.push(
          { tone: 'accent', text: 'Education Timeline:' },
          ...profile.education.map((edu) => ({
            tone: 'normal',
            text: `  ${edu.period.padEnd(15, ' ')} | ${edu.school} (${edu.program})`,
          }))
        );
        break;

      case 'contact':
        out.push(
          { tone: 'accent', text: 'Direct Channels:' },
          { tone: 'normal', text: `  Gmail:     ${profile.contacts.email}` },
          { tone: 'normal', text: `  Phone:     ${profile.contacts.phone}` },
          { tone: 'normal', text: `  GitHub:    ${profile.contacts.githubUrl}` },
          { tone: 'normal', text: `  Facebook:  ${profile.contacts.facebookUrl}` },
          { tone: 'normal', text: `  Instagram: ${profile.contacts.instagramUrl}` }
        );
        break;

      case 'goto': {
        const map = {
          home: '#home',
          works: '#works',
          projects: '#works',
          skills: '#skills',
          studio: '#studio',
          about: '#about',
          arcade: '#arcade',
          sprint: '#arcade',
          contact: '#contact',
          settings: '#accessibility',
          accessibility: '#accessibility',
        };
        const selector = map[arg];
        if (!selector) {
          out.push({
            tone: 'error',
            text: 'Unknown section. Try: works, skills, studio, about, arcade, contact, settings.',
          });
          break;
        }
        out.push({ tone: 'success', text: `Jumping to ${selector}...` });
        setEntries((prev) => [...prev, ...out]);
        setTimeout(() => {
          closeTerminal();
          document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
        return;
      }

      case 'theme':
        if (arg === 'dark' || arg === 'light' || arg === 'system') {
          setColorScheme(arg);
          out.push({ tone: 'success', text: `Theme appearance set to '${arg}'.` });
        } else {
          out.push({ tone: 'error', text: 'Usage: theme <dark | light | system>' });
        }
        break;

      case 'preset':
        if (arg === 'reading') {
          applyPrefs({
            fontScale: 'lg',
            readableFont: true,
            reducedMotion: 'reduce',
            highContrast: false,
          });
          out.push({ tone: 'success', text: 'Applied preset: Reading Comfort.' });
        } else if (arg === 'focus') {
          applyPrefs({ highContrast: true, reducedMotion: 'reduce' });
          out.push({ tone: 'success', text: 'Applied preset: High Focus.' });
        } else if (arg === 'default') {
          resetAll();
          out.push({ tone: 'success', text: 'Restored Studio Default preferences.' });
        } else {
          out.push({ tone: 'error', text: 'Usage: preset <reading | focus | default>' });
        }
        break;

      case 'replay':
        out.push({ tone: 'success', text: 'Replaying circular iris preloader...' });
        setEntries((prev) => [...prev, ...out]);
        setTimeout(() => {
          closeTerminal();
          onReplayIntro?.();
        }, 120);
        return;

      case 'clear':
        setEntries(WELCOME_LINES);
        return;

      case 'exit':
      case 'quit':
        closeTerminal();
        return;

      default:
        out.push({
          tone: 'error',
          text: `Command not found: '${cmd}'. Type 'help' to see supported commands.`,
        });
    }

    setEntries((prev) => [...prev, ...out]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const current = input;
    setInput('');
    runCommand(current);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = COMMAND_NAMES.find((c) => c.startsWith(val));
      if (match) setInput(match);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="dev-terminal-title"
      closedby="any"
      style={{ backgroundColor: '#090909', color: '#ededed' }}
      className="w-[min(95vw,46rem)] overflow-hidden rounded-2xl border border-[#e5d3b3]/35 bg-[#090909] p-0 text-[#ededed] shadow-2xl"
    >
      {/* Header Bar */}
      <div className="flex items-center justify-between gap-3 border-b border-[#262626] bg-[#141414] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <Terminal className="h-4 w-4 text-[#e5d3b3]" aria-hidden="true" />
          <h1
            id="dev-terminal-title"
            className="m-0 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#e5d3b3]"
          >
            karlo@portfolio:~
          </h1>
          <span className="hidden rounded border border-[#262626] bg-[#0c0c0c] px-2 py-0.5 font-mono text-[0.65rem] text-[#8a8a8a] sm:inline">
            Shortcut: `
          </span>
        </div>

        <button
          type="button"
          onClick={closeTerminal}
          aria-label="Close developer terminal"
          className="press-tactile flex min-h-[34px] min-w-[34px] cursor-pointer items-center justify-center rounded-lg border border-[#262626] text-[#8a8a8a] hover:border-[#e5d3b3]/50 hover:text-[#ededed]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Output Log */}
      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        onClick={() => inputRef.current?.focus()}
        className="h-72 cursor-text overflow-y-auto bg-[#090909] px-5 py-4 font-mono text-xs leading-relaxed sm:h-80"
      >
        {entries.map((entry, idx) => {
          const color =
            entry.tone === 'accent'
              ? 'text-[#e5d3b3] font-semibold'
              : entry.tone === 'prompt'
                ? 'text-[#ededed] mt-2.5 font-semibold'
                : entry.tone === 'success'
                  ? 'text-emerald-400'
                  : entry.tone === 'error'
                    ? 'text-red-400'
                    : entry.tone === 'muted'
                      ? 'text-[#8a8a8a]'
                      : 'text-[#cccccc]';

          return (
            <div key={`${idx}-${entry.text.slice(0, 12)}`} className={`whitespace-pre-wrap ${color}`}>
              {entry.text}
            </div>
          );
        })}
      </div>

      {/* Command Prompt Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2.5 border-t border-[#262626] bg-[#0e0e0e] px-5 py-3"
      >
        <span className="shrink-0 font-mono text-xs font-semibold text-[#e5d3b3]">
          karlo@portfolio:~$
        </span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          spellCheck={false}
          aria-label="Developer terminal command input"
          placeholder="Type 'help', 'ls projects', 'open gadget'..."
          className="w-full bg-transparent font-mono text-xs text-[#ededed] placeholder:text-[#666666] focus:outline-none"
        />
      </form>

      {/* Quick Command Chips */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#202020] bg-[#141414] px-5 py-2.5">
        <div className="flex flex-wrap gap-1.5">
          {QUICK_CHIPS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="press-tactile cursor-pointer rounded-md border border-[#262626] bg-[#0c0c0c] px-2 py-1 font-mono text-[0.68rem] text-[#c4c4c4] hover:border-[#e5d3b3]/50 hover:text-[#e5d3b3]"
            >
              {cmd}
            </button>
          ))}
        </div>
        <span className="hidden font-mono text-[0.65rem] text-[#777777] md:inline">
          ↑/↓ history · Tab complete · Esc close
        </span>
      </div>
    </dialog>
  );
}
