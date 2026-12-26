import { useEffect, useRef, useState } from 'react';
import { Mail, Play, RotateCcw, ShoppingCart, Terminal, Trash2 } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

const INITIAL_INVENTORY = [
  { id: '8e5cfb50', name: 'Laptop', price: 800, stock: 10 },
  { id: 'fe9100e9', name: 'Smartphone', price: 500, stock: 15 },
  { id: 'e9b48086', name: 'Headphones', price: 75, stock: 30 },
  { id: '76514512', name: 'Keyboard', price: 40, stock: 20 },
  { id: 'b1b1d55e', name: 'Mouse', price: 25, stock: 25 },
  { id: '243bb6e1', name: 'PC', price: 2000, stock: 5 },
  { id: '3260cd31', name: 'Monitor', price: 150, stock: 12 },
];

const INITIAL_HISTORY = [
  {
    id: 'a4c91f20-88b1',
    date: '04/12 14:22',
    product: 'Laptop',
    qty: 1,
    total: 800,
  },
  {
    id: 'd73e09ab-41c2',
    date: '04/13 09:45',
    product: 'Headphones',
    qty: 2,
    total: 150,
  },
];

function makeInitialLog() {
  return [
    { tone: 'muted', text: '$ dotnet run --project GadgetStore.csproj' },
    { tone: 'accent', text: "==== KARLO'S GADGET STORE ====" },
    { tone: 'normal', text: '1. New Transaction' },
    { tone: 'normal', text: '2. View Sales History' },
    { tone: 'normal', text: '3. Exit' },
    { tone: 'prompt', text: 'Select Action: _' },
  ];
}

function formatMoney(n) {
  return `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function GadgetStoreConsole() {
  const { prefs } = useAccessibility();
  const isReduced = prefs.reducedMotion === 'reduce';

  const [phase, setPhase] = useState('menu'); // 'menu' | 'shop' | 'checkout' | 'email' | 'history'
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);
  const [cart, setCart] = useState([]);
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const [lastTotal, setLastTotal] = useState(0);
  const [lines, setLines] = useState(makeInitialLog);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const screenRef = useRef(null);
  const timersRef = useRef([]);

  useEffect(() => {
    const el = screenRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const clearAutoTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
    setIsAutoPlaying(false);
  };

  const pushLines = (entries) => {
    setLines((prev) => [...prev, ...entries]);
  };

  const resetConsole = () => {
    clearAutoTimers();
    setPhase('menu');
    setInventory(INITIAL_INVENTORY);
    setCart([]);
    setHistory(INITIAL_HISTORY);
    setLastTotal(0);
    setLines(makeInitialLog());
  };

  const openShop = () => {
    clearAutoTimers();
    setPhase('shop');
    setCart([]);
    setLines([
      { tone: 'muted', text: 'Select Action: 1' },
      { tone: 'accent', text: '--- AVAILABLE PRODUCTS (Data/Products.json) ---' },
      ...inventory.map((p) => ({
        tone: 'normal',
        text: `${p.name.padEnd(13, ' ')} | ${formatMoney(p.price).padStart(9, ' ')} | Stock: ${p.stock}`,
      })),
      { tone: 'prompt', text: "Pick a gadget below to add 1 unit (or click 'Checkout'):" },
    ]);
  };

  const addItemToCart = (product) => {
    clearAutoTimers();
    const current = inventory.find((p) => p.id === product.id);
    if (!current || current.stock <= 0) {
      pushLines([{ tone: 'error', text: `Error: Not enough stock available for ${product.name}!` }]);
      return;
    }

    setCart((prev) => {
      const existing = prev.find((c) => c.id === product.id);
      if (existing) {
        return prev.map((c) => (c.id === product.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { ...product, qty: 1 }];
    });

    pushLines([
      { tone: 'muted', text: `> Enter Product Name: ${product.name} | Qty: 1` },
      { tone: 'success', text: `Added 1x ${product.name} (${formatMoney(product.price)}) to cart!` },
    ]);
  };

  const openCheckout = () => {
    clearAutoTimers();
    if (cart.length === 0) return;

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const totalWithTax = Math.round(subtotal * 1.12 * 100) / 100;
    setLastTotal(totalWithTax);
    setPhase('checkout');

    setLines([
      { tone: 'accent', text: '--- CHECKOUT (StoreEngine.CalculateTotalWithTax) ---' },
      ...cart.map((entry) => ({
        tone: 'normal',
        text: `${entry.qty}x ${entry.name.padEnd(13, ' ')} | ${formatMoney(entry.price * entry.qty)}`,
      })),
      { tone: 'muted', text: '----------------------------------' },
      { tone: 'normal', text: `Subtotal:             ${formatMoney(subtotal)}` },
      { tone: 'accent', text: `Total (Inc. 12% Tax): ${formatMoney(totalWithTax)}` },
      { tone: 'prompt', text: 'Enter Cash Amount: _' },
    ]);
  };

  const payCash = (extra = 0) => {
    clearAutoTimers();
    const cash = Math.round((lastTotal + extra) * 100) / 100;
    const change = Math.round((cash - lastTotal) * 100) / 100;

    setInventory((prev) =>
      prev.map((item) => {
        const bought = cart.find((c) => c.id === item.id);
        return bought ? { ...item, stock: Math.max(0, item.stock - bought.qty) } : item;
      })
    );

    const stamp = new Date();
    const formattedDate = `${String(stamp.getMonth() + 1).padStart(2, '0')}/${String(
      stamp.getDate()
    ).padStart(2, '0')} ${String(stamp.getHours()).padStart(2, '0')}:${String(
      stamp.getMinutes()
    ).padStart(2, '0')}`;

    const newRecords = cart.map((entry, idx) => ({
      id: `${Math.random().toString(16).slice(2, 10)}-0${idx + 1}a9`,
      date: formattedDate,
      product: entry.name,
      qty: entry.qty,
      total: entry.price * entry.qty,
    }));

    setHistory((prev) => [...newRecords, ...prev]);
    setPhase('email');

    pushLines([
      { tone: 'muted', text: `> Cash tendered: ${formatMoney(cash)}` },
      { tone: 'normal', text: `Change: ${formatMoney(change)}` },
      { tone: 'success', text: 'Transaction saved successfully! (JSON + SQL DataService)' },
      { tone: 'muted', text: '----------------------------------------' },
      { tone: 'prompt', text: 'Would you like an email receipt? (y/n)' },
    ]);
  };

  const handleEmailChoice = (send) => {
    clearAutoTimers();
    if (send) {
      pushLines([
        { tone: 'muted', text: '> y -> recipient: customer@pup.edu.ph' },
        { tone: 'normal', text: 'Connecting to Mailtrap SMTP server (StartTls)...' },
        {
          tone: 'success',
          text: `EmailService.SendReceiptEmail() -> Sent receipt (${formatMoney(lastTotal)})!`,
        },
        { tone: 'muted', text: 'Returning to main menu...' },
      ]);
    } else {
      pushLines([
        { tone: 'muted', text: '> n (Skipped SMTP receipt)' },
        { tone: 'muted', text: 'Returning to main menu...' },
      ]);
    }
    setCart([]);
    setPhase('menu');
  };

  const openHistory = () => {
    clearAutoTimers();
    setPhase('history');
    if (history.length === 0) {
      setLines([
        { tone: 'accent', text: '=== TRANSACTION HISTORY ===' },
        { tone: 'muted', text: 'No records found.' },
      ]);
      return;
    }

    setLines([
      { tone: 'accent', text: '=== TRANSACTION HISTORY (GadgetStoreJsonData) ===' },
      ...history.flatMap((t) => [
        { tone: 'muted', text: `ID: ${t.id}` },
        {
          tone: 'normal',
          text: `[${t.date}] ${t.product} (${t.qty} units) | Total: ${formatMoney(t.total)}`,
        },
      ]),
      { tone: 'prompt', text: '[D] Delete Latest | [Back] Return to Menu' },
    ]);
  };

  const deleteLatestHistory = () => {
    if (history.length === 0) return;
    const [removed, ...rest] = history;
    setHistory(rest);
    pushLines([
      { tone: 'muted', text: `> D -> Enter ID (First 8 chars): ${removed.id.slice(0, 8)}` },
      { tone: 'success', text: `StoreEngine.DeleteTransaction() -> Record ${removed.id.slice(0, 8)} deleted.` },
    ]);
  };

  const runAutoDemo = () => {
    resetConsole();
    setIsAutoPlaying(true);

    const stepDelay = isReduced ? 180 : 620;
    const sequence = [
      () => {
        setLines([
          { tone: 'muted', text: '$ dotnet run --project GadgetStore.csproj' },
          { tone: 'accent', text: "==== KARLO'S GADGET STORE ====" },
          { tone: 'muted', text: 'Select Action: 1 (New Transaction)' },
          { tone: 'accent', text: '--- AVAILABLE PRODUCTS ---' },
          { tone: 'normal', text: 'Laptop        |   $800.00 | Stock: 10' },
          { tone: 'normal', text: 'Headphones    |    $75.00 | Stock: 30' },
          { tone: 'normal', text: 'Monitor       |   $150.00 | Stock: 12' },
        ]);
      },
      () => {
        pushLines([
          { tone: 'muted', text: '> Enter Product Name: Laptop | Qty: 1' },
          { tone: 'success', text: 'Added to cart!' },
        ]);
      },
      () => {
        pushLines([
          { tone: 'muted', text: '> Enter Product Name: Headphones | Qty: 1' },
          { tone: 'success', text: 'Added to cart!' },
          { tone: 'muted', text: '> done (Proceeding to checkout)' },
        ]);
      },
      () => {
        pushLines([
          { tone: 'accent', text: '--- CHECKOUT ---' },
          { tone: 'normal', text: '1x Laptop        | $800.00' },
          { tone: 'normal', text: '1x Headphones    | $75.00' },
          { tone: 'normal', text: 'Subtotal:             $875.00' },
          { tone: 'accent', text: 'Total (Inc. 12% Tax): $980.00' },
        ]);
      },
      () => {
        pushLines([
          { tone: 'muted', text: '> Enter Cash Amount: $1,000.00' },
          { tone: 'normal', text: 'Change: $20.00' },
          { tone: 'success', text: 'Transaction saved successfully!' },
        ]);
      },
      () => {
        pushLines([
          { tone: 'muted', text: '> Email receipt? y -> customer@pup.edu.ph' },
          { tone: 'normal', text: 'Connecting to Mailtrap server...' },
          { tone: 'success', text: 'Email sent successfully!' },
          { tone: 'prompt', text: 'Demo complete — try any interactive command below.' },
        ]);
        setIsAutoPlaying(false);
        setPhase('menu');
      },
    ];

    timersRef.current = sequence.map((fn, idx) =>
      setTimeout(fn, (idx + 1) * stepDelay)
    );
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="w-full overflow-hidden rounded-xl border border-[var(--border-gold)] bg-[#090909] text-[#ededed] shadow-2xl">
      {/* Console Window Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262626] bg-[#141414] px-3.5 py-2">
        <div className="flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-[#e5d3b3]" aria-hidden="true" />
          <span className="font-mono text-[0.7rem] text-[#c4c4c4]">
            GadgetStore.csproj · Program.cs Replay
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={runAutoDemo}
            disabled={isAutoPlaying}
            className="press-tactile inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#e5d3b3]/45 bg-[#e5d3b3]/12 px-2.5 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-[#e5d3b3] hover:bg-[#e5d3b3]/20 disabled:opacity-50"
          >
            <Play className="h-3 w-3" aria-hidden="true" />
            {isAutoPlaying ? 'Running...' : 'Auto-Play'}
          </button>
          <button
            type="button"
            onClick={resetConsole}
            className="press-tactile inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#262626] px-2 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-[#8a8a8a] hover:border-[#e5d3b3]/40 hover:text-[#ededed]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      {/* Live Console Output Buffer */}
      <div
        ref={screenRef}
        role="log"
        aria-live="polite"
        className="h-56 overflow-y-auto px-4 py-3.5 font-mono text-xs leading-relaxed"
      >
        {lines.map((line, i) => {
          const color =
            line.tone === 'accent'
              ? 'text-[#e5d3b3] font-semibold'
              : line.tone === 'success'
                ? 'text-emerald-400'
                : line.tone === 'error'
                  ? 'text-red-400'
                  : line.tone === 'prompt'
                    ? 'text-[#ededed] mt-1.5'
                    : line.tone === 'muted'
                      ? 'text-[#8a8a8a]'
                      : 'text-[#d4d4d4]';

          return (
            <div key={`${i}-${line.text.slice(0, 16)}`} className={`whitespace-pre-wrap ${color}`}>
              {line.text}
            </div>
          );
        })}
      </div>

      {/* Interactive Step Controls */}
      <div className="border-t border-[#262626] bg-[#111111] px-3.5 py-3">
        {phase === 'menu' && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={openShop}
              className="press-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#e5d3b3]/50 bg-[#e5d3b3]/12 px-3 py-1.5 font-mono text-xs font-medium text-[#e5d3b3] hover:bg-[#e5d3b3]/22"
            >
              <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
              [1] New Transaction
            </button>
            <button
              type="button"
              onClick={openHistory}
              className="press-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#262626] bg-[#181818] px-3 py-1.5 font-mono text-xs text-[#c4c4c4] hover:border-[#e5d3b3]/45 hover:text-[#ededed]"
            >
              [2] View Sales History ({history.length})
            </button>
          </div>
        )}

        {phase === 'shop' && (
          <div className="space-y-2.5">
            <div className="flex flex-wrap gap-1.5">
              {inventory.slice(0, 5).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => addItemToCart(item)}
                  className="press-tactile cursor-pointer rounded-md border border-[#262626] bg-[#181818] px-2.5 py-1 font-mono text-[0.7rem] text-[#ededed] hover:border-[#e5d3b3]/50 hover:text-[#e5d3b3]"
                >
                  + {item.name} ({formatMoney(item.price)})
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#202020] pt-2">
              <span className="font-mono text-[0.7rem] text-[#8a8a8a]">
                Cart: {cart.reduce((s, c) => s + c.qty, 0)} item(s) · Subtotal {formatMoney(subtotal)}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={resetConsole}
                  className="press-tactile cursor-pointer rounded-md border border-[#262626] px-2.5 py-1 font-mono text-[0.7rem] text-[#8a8a8a] hover:text-[#ededed]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={cart.length === 0}
                  onClick={openCheckout}
                  className="press-tactile cursor-pointer rounded-md border border-[#e5d3b3]/60 bg-[#e5d3b3] px-3 py-1 font-mono text-[0.7rem] font-semibold text-[#0c0c0c] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  done → Checkout (12% Tax)
                </button>
              </div>
            </div>
          </div>
        )}

        {phase === 'checkout' && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => payCash(0)}
              className="press-tactile cursor-pointer rounded-lg border border-[#e5d3b3]/60 bg-[#e5d3b3] px-3 py-1.5 font-mono text-xs font-semibold text-[#0c0c0c]"
            >
              Pay Exact ({formatMoney(lastTotal)})
            </button>
            <button
              type="button"
              onClick={() => payCash(100)}
              className="press-tactile cursor-pointer rounded-lg border border-[#e5d3b3]/45 bg-[#e5d3b3]/12 px-3 py-1.5 font-mono text-xs text-[#e5d3b3]"
            >
              Pay {formatMoney(lastTotal + 100)} (+$100)
            </button>
          </div>
        )}

        {phase === 'email' && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleEmailChoice(true)}
              className="press-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#e5d3b3]/60 bg-[#e5d3b3] px-3 py-1.5 font-mono text-xs font-semibold text-[#0c0c0c]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              [y] Send Mailtrap Receipt
            </button>
            <button
              type="button"
              onClick={() => handleEmailChoice(false)}
              className="press-tactile cursor-pointer rounded-lg border border-[#262626] bg-[#181818] px-3 py-1.5 font-mono text-xs text-[#c4c4c4] hover:text-[#ededed]"
            >
              [n] Skip Email
            </button>
          </div>
        )}

        {phase === 'history' && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={history.length === 0}
              onClick={deleteLatestHistory}
              className="press-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-400/35 bg-red-500/10 px-3 py-1.5 font-mono text-xs text-red-300 hover:bg-red-500/20 disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              [D] Delete Latest Record
            </button>
            <button
              type="button"
              onClick={resetConsole}
              className="press-tactile cursor-pointer rounded-lg border border-[#262626] bg-[#181818] px-3 py-1.5 font-mono text-xs text-[#c4c4c4] hover:text-[#ededed]"
            >
              Back to Main Menu
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
