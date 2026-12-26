export default function BackgroundAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="bg-atmosphere-layer pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Gentle ambient monochrome & warm bone depth washes */}
      <div
        className="absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, light-dark(rgba(107, 86, 54, 0.06), rgba(229, 211, 179, 0.06)) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-[38%] -left-48 h-[30rem] w-[30rem] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, light-dark(rgba(107, 86, 54, 0.05), rgba(237, 237, 237, 0.04)) 0%, transparent 72%)',
        }}
      />
      <div
        className="absolute -bottom-36 right-[12%] h-[28rem] w-[28rem] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, light-dark(rgba(107, 86, 54, 0.05), rgba(229, 211, 179, 0.05)) 0%, transparent 70%)',
        }}
      />

      {/* Whisper-quiet classical architectural framing rails */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full text-[var(--gold-accent)] opacity-[0.055]"
        fill="none"
      >
        <line x1="96" y1="0" x2="96" y2="900" stroke="currentColor" strokeWidth="0.75" />
        <line x1="1344" y1="0" x2="1344" y2="900" stroke="currentColor" strokeWidth="0.75" />
        <circle cx="96" cy="240" r="3" fill="currentColor" />
        <circle cx="1344" cy="640" r="3" fill="currentColor" />
      </svg>

      {/* Whisper-quiet classical compass & arc on upper-left margin */}
      <svg
        viewBox="0 0 420 420"
        className="absolute -top-24 -left-24 h-[26rem] w-[26rem] text-[var(--gold-accent)] opacity-[0.07]"
        fill="none"
      >
        <circle cx="210" cy="210" r="190" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="210" cy="210" r="145" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 8" />
        <path d="M210 20V400M20 210H400" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
      </svg>

      {/* Whisper-quiet isometric architectural chevron lattice on lower-right margin */}
      <svg
        viewBox="0 0 320 320"
        className="absolute right-0 bottom-10 h-[20rem] w-[20rem] text-[var(--gold-accent)] opacity-[0.065]"
        fill="none"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M ${80 + i * 24} 30 L ${290} ${120 + i * 24} L ${180 - i * 16} 290`}
            stroke="currentColor"
            strokeWidth="0.9"
          />
        ))}
      </svg>
    </div>
  );
}
