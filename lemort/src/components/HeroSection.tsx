const INK = "#14120e";
const CREAM = "#f0ede6";
const GOLD = "#b8975a";
const MUTED = "#8a857a";

const STEPS = [
  {
    n: "I",
    title: "Choose someone",
    body: "A rock legend, a senator, your ex's mother. Public figures come from Wikipedia. Private people, from public obituaries.",
  },
  {
    n: "II",
    title: "Pay one dollar",
    body: "Per person. Once. No subscription, no renewal, no upsell. We are many things, but we are not a gym.",
  },
  {
    n: "III",
    title: "Live your life",
    body: "We keep watch around the clock. When the moment comes, you hear first, by email or text. Discreetly.",
  },
];

const FINE_PRINT = [
  ["Is this morbid?", "Yes. Tastefully so."],
  ["Who actually uses this?", "Fans, estranged relatives, heirs, historians, the professionally curious. We don't ask."],
  ["What if they outlive me?", "Then you won. The dollar is non-refundable either way."],
  ["How fast are alerts?", "Public figures are checked hourly. Private individuals, weekly."],
];

function Rule({ double = false }: { double?: boolean }) {
  return (
    <div className="w-full" aria-hidden>
      <div style={{ height: 1, background: GOLD, opacity: 0.6 }} />
      {double && <div style={{ height: 1, background: GOLD, opacity: 0.6, marginTop: 3 }} />}
    </div>
  );
}

export default function HeroSection() {
  return (
    <header style={{ background: INK, color: CREAM }}>
      {/* Top bar: fast path for people who already know the drill */}
      <nav className="max-w-3xl mx-auto flex items-center justify-between px-5 pt-5 text-xs">
        <span className="font-playfair italic" style={{ color: MUTED }}>
          Est. 2026
        </span>
        <div className="flex items-center gap-5">
          <a href="#leaderboard" className="hover:opacity-70 transition-opacity" style={{ color: CREAM }}>
            Leaderboard
          </a>
          <a
            href="#watch"
            className="rounded-full px-3 py-1.5 font-medium hover:opacity-80 transition-opacity"
            style={{ background: GOLD, color: INK }}
          >
            Start watching →
          </a>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-5 pt-14 pb-16 text-center">
        {/* Masthead */}
        <Rule double />
        <div className="py-5">
          <h1 className="font-playfair text-5xl sm:text-7xl" style={{ fontStyle: "italic", fontWeight: 700 }}>
            Les Morts
          </h1>
          <p className="font-playfair italic text-lg mt-1" style={{ color: MUTED }}>
            aka Flatlined.{" "}
            <span className="text-xs">not to be confused with la petite mort</span>
          </p>
        </div>
        <Rule double />

        {/* Headline */}
        <p className="mt-12 text-[11px] uppercase tracking-[0.3em]" style={{ color: GOLD }}>
          A notice to the living
        </p>
        <h2 className="font-playfair text-3xl sm:text-5xl leading-tight mt-4">
          Everyone dies.
          <br />
          <span style={{ fontStyle: "italic" }}>Be the first to know.</span>
        </h2>
        <p className="mt-6 text-base">Pay $1. We watch them. You get on with your life.</p>
        <p className="mt-1 text-sm" style={{ color: MUTED }}>
          Death alerts by SMS or email. No subscription. No next of kin required.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#watch"
            className="rounded-full px-6 py-3 text-sm font-medium hover:opacity-80 transition-opacity"
            style={{ background: CREAM, color: INK }}
          >
            Start watching · $1
          </a>
          <a
            href="#leaderboard"
            className="rounded-full px-6 py-3 text-sm hover:opacity-70 transition-opacity"
            style={{ border: `1px solid ${GOLD}`, color: CREAM }}
          >
            See who&rsquo;s most watched
          </a>
        </div>

        <div className="flex items-center justify-center gap-1.5 mt-6">
          <span className="live-dot inline-block h-2 w-2 rounded-full bg-green-500" />
          <span className="text-xs font-medium text-green-400 tracking-wide">live updates</span>
        </div>

        {/* How it works */}
        <div className="mt-20">
          <Rule />
          <p className="mt-8 text-[11px] uppercase tracking-[0.3em]" style={{ color: GOLD }}>
            The arrangement
          </p>
          <div className="mt-8 grid gap-10 sm:grid-cols-3 text-left">
            {STEPS.map((s) => (
              <div key={s.n}>
                <p className="font-playfair italic text-3xl" style={{ color: GOLD }}>
                  {s.n}.
                </p>
                <h3 className="font-playfair text-xl mt-2">{s.title}</h3>
                <p className="text-sm mt-2 leading-relaxed" style={{ color: "#c9c4b8" }}>
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Fine print */}
        <div className="mt-20">
          <Rule />
          <p className="mt-8 text-[11px] uppercase tracking-[0.3em]" style={{ color: GOLD }}>
            The fine print
          </p>
          <dl className="mt-8 grid gap-8 sm:grid-cols-2 text-left">
            {FINE_PRINT.map(([q, a]) => (
              <div key={q}>
                <dt className="font-playfair italic text-lg">{q}</dt>
                <dd className="text-sm mt-1 leading-relaxed" style={{ color: "#c9c4b8" }}>
                  {a}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-16">
          <Rule double />
          <p className="font-playfair italic text-lg mt-8">In lieu of flowers, pick someone.</p>
          <a
            href="#watch"
            className="inline-block mt-5 rounded-full px-6 py-3 text-sm font-medium hover:opacity-80 transition-opacity"
            style={{ background: GOLD, color: INK }}
          >
            Start watching ↓
          </a>
        </div>
      </div>
    </header>
  );
}
