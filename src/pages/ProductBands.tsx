import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, RotateCcw } from "lucide-react";
import { AREAS, SCALE } from "@/data/productBands";

type Ratings = Record<string, number>;
type Notes = Record<number, { moment?: string; stretch?: string }>;
type State = { ratings: Ratings; notes: Notes };

const LS_KEY = "product-bands-reflection-v1";
const TOTAL = AREAS.reduce((n, a) => n + a.rows.length, 0);
const rid = (ai: number, ri: number) => `${ai}_${ri}`;

function load(): State {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const d = JSON.parse(raw);
      return { ratings: d.ratings || {}, notes: d.notes || {} };
    }
  } catch {
    /* storage unavailable */
  }
  return { ratings: {}, notes: {} };
}

function areaAvg(ai: number, r: Ratings) {
  let n = 0, sum = 0;
  AREAS[ai].rows.forEach((_, ri) => {
    const v = r[rid(ai, ri)];
    if (v) { n++; sum += v; }
  });
  return { rated: n, avg: n ? sum / n : null };
}

const fmt = (v: number | null) => (v == null ? "–" : v.toFixed(1));

function Radar({ ratings }: { ratings: Ratings }) {
  const N = AREAS.length, cx = 240, cy = 215, R = 140;
  const ang = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / N;
  const pt = (i: number, v: number) => [cx + Math.cos(ang(i)) * (R * v) / 4, cy + Math.sin(ang(i)) * (R * v) / 4];
  const poly = (vals: number[]) => vals.map((v, i) => pt(i, v).map((n) => n.toFixed(1)).join(",")).join(" ");
  const self = AREAS.map((_, i) => areaAvg(i, ratings).avg ?? 0);

  return (
    <svg viewBox="-50 0 580 430" role="img" aria-label="Radar chart of your average rating in each capability area" className="w-full h-auto">
      {[4, 3, 2, 1].map((v) => (
        <polygon key={v} points={poly(Array(N).fill(v))} fill="none" stroke="#D6D3D3" strokeWidth={v === 3 ? 1.6 : 1} strokeDasharray={v === 1 ? "2 4" : undefined} />
      ))}
      {[1, 2, 3, 4].map((v) => {
        const [x, y] = pt(0, v);
        return <text key={v} x={x + 6} y={y + 4} fontSize="10" fill="#6B7280">{SCALE[v - 1].name}</text>;
      })}
      {AREAS.map((_, i) => {
        const [x, y] = pt(i, 4);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#D6D3D3" />;
      })}
      <polygon points={poly(self)} fill="#FF6B6B" fillOpacity={0.22} stroke="#FF6B6B" strokeWidth={2.5} strokeLinejoin="round" />
      {self.map((v, i) => {
        if (!v) return null;
        const [x, y] = pt(i, v);
        return <circle key={i} cx={x} cy={y} r={4} fill="#FF6B6B" />;
      })}
      {AREAS.map((a, i) => {
        const [x, y] = pt(i, 4.55);
        const anchor = Math.abs(x - cx) < 8 ? "middle" : x > cx ? "start" : "end";
        return (
          <text key={a.short} x={x} y={y + 4} fontSize="13" fontWeight={600} fill="#1A2238" textAnchor={anchor}>
            {a.short}
          </text>
        );
      })}
    </svg>
  );
}

const ProductBands = () => {
  const [state, setState] = useState<State>(load);
  const ratedCount = Object.values(state.ratings).filter(Boolean).length;
  const [tab, setTab] = useState<"rate" | "map">(ratedCount ? "map" : "rate");
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    document.title = "Product Bands | HollyV, LLC";
    return () => { document.title = "Holly Vezina | Fractional Head of Product & CPO | HollyV, LLC"; };
  }, []);

  useEffect(() => {
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch { /* ignore */ }
  }, [state]);

  const rate = (ai: number, ri: number, v: number) =>
    setState((s) => {
      const ratings = { ...s.ratings };
      if (ratings[rid(ai, ri)] === v) delete ratings[rid(ai, ri)];
      else ratings[rid(ai, ri)] = v;
      return { ...s, ratings };
    });

  const note = (ai: number, key: "moment" | "stretch", text: string) =>
    setState((s) => ({ ...s, notes: { ...s.notes, [ai]: { ...s.notes[ai], [key]: text } } }));

  const reset = () => {
    if (window.confirm("Clear all your ratings and notes? This can't be undone.")) {
      setState({ ratings: {}, notes: {} });
      setTab("rate");
    }
  };

  const insights = useMemo(() => {
    const areas = AREAS.map((a, i) => ({ a, ...areaAvg(i, state.ratings) })).filter((x) => x.rated >= 3 && x.avg != null);
    const sorted = [...areas].sort((x, y) => (y.avg as number) - (x.avg as number));
    const top = sorted.slice(0, 2);
    const edges = sorted.length > 2 ? sorted.slice(-2).reverse() : [];
    const modeling: string[] = [];
    AREAS.forEach((a, ai) => a.rows.forEach((t, ri) => { if (state.ratings[rid(ai, ri)] === 4) modeling.push(t); }));
    return { top, edges, modeling, enough: areas.length >= 3 };
  }, [state.ratings]);

  return (
    <main className="min-h-screen bg-cream text-navy">
      {/* Header, matching the homepage hero */}
      <header className="bg-navy text-white">
        <div className="container mx-auto px-6 pt-6 pb-12">
          <Link to="/" className="text-sm text-gray-300 hover:text-coral transition-colors">← Holly Vezina</Link>
          <div className="mt-10 max-w-3xl">
            <h1 className="text-5xl font-bold mb-3">Product Bands</h1>
            <h2 className="text-xl md:text-2xl text-coral mb-5 tracking-wide">A PM CAPABILITIES SELF-REFLECTION</h2>
            <p className="text-lg text-gray-300">
              Rate yourself across {TOTAL} capabilities in eight areas, from entry-level PM work through executive
              product leadership, and see where you're strongest and where you're growing. Skip anything you can't
              speak to yet.
            </p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 pb-20">
        {/* Tabs */}
        <nav role="tablist" aria-label="Sections" className="flex gap-1 border-b border-[#D6D3D3] mt-8 mb-8">
          {([["rate", "Rate myself"], ["map", "My map"]] as const).map(([k, label]) => (
            <button
              key={k}
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={`px-4 py-3 -mb-px border-b-[3px] font-medium transition-colors ${
                tab === k ? "border-coral text-navy font-semibold" : "border-transparent text-gray-500 hover:text-navy"
              }`}
            >
              {label}
            </button>
          ))}
          <span className="ml-auto self-center text-sm text-gray-500">
            {ratedCount} of {TOTAL} rated
          </span>
        </nav>

        {tab === "rate" && (
          <section>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
              {SCALE.map((s) => (
                <div key={s.v} className="bg-white rounded-lg border border-[#E5E2E2] p-3 text-sm">
                  <b className="block text-navy">{s.v} · {s.name}</b>
                  <span className="text-gray-600">{s.desc}</span>
                </div>
              ))}
            </div>

            {AREAS.map((a, ai) => {
              const st = areaAvg(ai, state.ratings);
              const isOpen = open === ai;
              return (
                <div key={a.name} className="bg-white rounded-xl border border-[#E5E2E2] mb-3 overflow-hidden">
                  <button
                    onClick={() => setOpen(isOpen ? null : ai)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center gap-3 px-5 py-4 text-left font-semibold hover:bg-cream/60"
                  >
                    <ChevronRight className={`h-4 w-4 text-gray-400 transition-transform ${isOpen ? "rotate-90" : ""}`} />
                    <span className="flex-1">{a.name}</span>
                    <span className="text-sm font-normal text-gray-500 hidden sm:inline">{st.rated} of {a.rows.length} rated</span>
                    <span className="text-sm bg-cream rounded-full px-3 py-0.5 min-w-[3rem] text-center">{fmt(st.avg)}</span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4">
                      {a.rows.map((t, ri) => {
                        const cur = state.ratings[rid(ai, ri)];
                        return (
                          <div key={ri} className="grid md:grid-cols-[1fr_auto] gap-3 items-center py-3 border-t border-[#EEEBEB]">
                            <p className="m-0">{t}</p>
                            <div role="radiogroup" aria-label={t} className="inline-flex rounded-lg border border-[#D6D3D3] overflow-hidden w-full md:w-auto">
                              {SCALE.map((s) => (
                                <button
                                  key={s.v}
                                  role="radio"
                                  aria-checked={cur === s.v}
                                  title={`${s.name}: ${s.desc}`}
                                  onClick={() => rate(ai, ri, s.v)}
                                  className={`flex-1 md:flex-none px-3 py-1.5 text-sm border-r last:border-r-0 border-[#D6D3D3] transition-colors ${
                                    cur === s.v ? "bg-coral text-white" : "bg-cream/50 hover:bg-coral/10"
                                  }`}
                                >
                                  <b>{s.v}</b>
                                  <span className="hidden lg:inline"> {s.name}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                      <div className="grid md:grid-cols-2 gap-3 pt-4 border-t border-[#EEEBEB]">
                        {([["moment", "A recent moment that shows this (optional)"], ["stretch", "Something I want to stretch on (optional)"]] as const).map(([k, label]) => (
                          <label key={k} className="grid gap-1 text-sm font-semibold text-gray-600">
                            {label}
                            <textarea
                              value={state.notes[ai]?.[k] || ""}
                              onChange={(e) => note(ai, k, e.target.value)}
                              rows={3}
                              className="font-normal text-navy bg-cream/50 border border-[#D6D3D3] rounded-lg p-2.5 resize-y focus:outline-none focus:ring-2 focus:ring-coral"
                            />
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <div className="flex flex-wrap gap-3 mt-6">
              <button onClick={() => { setTab("map"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="bg-coral text-white px-6 py-3 rounded-lg hover:bg-opacity-90 transition-colors">
                See my map
              </button>
            </div>
          </section>
        )}

        {tab === "map" && (
          <section className="grid lg:grid-cols-[minmax(320px,480px)_1fr] gap-8 items-start">
            <div className="bg-white rounded-2xl border border-[#E5E2E2] p-4 lg:sticky lg:top-4">
              <Radar ratings={state.ratings} />
              <p className="text-center text-sm text-gray-500 mt-1">Your average rating per area (1–4)</p>
            </div>

            <div>
              {!insights.enough ? (
                <div className="bg-white border border-dashed border-[#D6D3D3] rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-2">Your map fills in as you rate</h3>
                  <p className="text-gray-600 mb-4">Rate at least three capabilities in three or more areas to see your strengths and growth edges.</p>
                  <button onClick={() => setTab("rate")} className="bg-coral text-white px-6 py-3 rounded-lg hover:bg-opacity-90 transition-colors">
                    Start rating
                  </button>
                </div>
              ) : (
                <div className="grid gap-4 mb-8">
                  <div className="border-l-4 border-[#2A7A4B] pl-4">
                    <h3 className="font-semibold">Where you're strongest</h3>
                    <p className="text-gray-700">
                      {insights.top.map((x, i) => (
                        <span key={x.a.name}>{i > 0 && " and "}<b>{x.a.name}</b> ({fmt(x.avg)})</span>
                      ))}
                      .
                    </p>
                  </div>
                  {insights.edges.length > 0 && (
                    <div className="border-l-4 border-coral pl-4">
                      <h3 className="font-semibold">Your growth edges</h3>
                      <p className="text-gray-700">
                        {insights.edges.map((x, i) => (
                          <span key={x.a.name}>{i > 0 && " and "}<b>{x.a.name}</b> ({fmt(x.avg)})</span>
                        ))}
                        . Pick one capability here to practice over the next 30 days.
                      </p>
                    </div>
                  )}
                  {insights.modeling.length > 0 && (
                    <div className="border-l-4 border-navy pl-4">
                      <h3 className="font-semibold">Where others learn from you</h3>
                      <ul className="text-gray-700 list-disc pl-5 mt-1">
                        {insights.modeling.slice(0, 5).map((t) => <li key={t}>{t}</li>)}
                      </ul>
                      {insights.modeling.length > 5 && <p className="text-sm text-gray-500 mt-1">+ {insights.modeling.length - 5} more</p>}
                    </div>
                  )}
                </div>
              )}

              <h3 className="text-xl font-bold mb-2">By area</h3>
              <ul className="grid gap-0">
                {AREAS.map((a, ai) => {
                  const st = areaAvg(ai, state.ratings);
                  return (
                    <li key={a.name} className="grid grid-cols-[minmax(140px,1fr)_2fr_3rem] gap-3 items-center py-3 border-t border-[#E5E2E2]">
                      <span className="font-semibold">{a.name}</span>
                      <span className="relative h-2.5 bg-[#EEEBEB] rounded-full">
                        <i className="absolute inset-y-0 left-0 bg-coral rounded-full" style={{ width: `${((st.avg ?? 0) / 4) * 100}%` }} />
                      </span>
                      <span className="text-right font-semibold">{fmt(st.avg)}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}

        <footer className="mt-16 pt-6 border-t border-[#E5E2E2] text-sm text-gray-500 flex flex-wrap gap-4 justify-between items-center">
          <span>Your ratings and notes are saved in this browser only. Nothing is sent anywhere.</span>
          <span className="flex gap-4 items-center">
            <button onClick={reset} className="inline-flex items-center gap-1 hover:text-coral transition-colors">
              <RotateCcw className="h-3.5 w-3.5" /> Start over
            </button>
            <span>Product Bands by <Link to="/" className="text-navy hover:text-coral">Holly Vezina</Link> · HollyV, LLC</span>
          </span>
        </footer>
      </div>
    </main>
  );
};

export default ProductBands;
