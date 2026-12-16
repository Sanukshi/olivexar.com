import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { hero } from '../data/home';
import { images } from '../data/site';
import { Accent, Icon, SmartImage } from './ui';

/** Low-opacity "agent nodes" connected by thin lines, used in hero corners. */
export function HeroNodes({ className = '' }) {
  const nodes = [[40, 60], [140, 30], [230, 90], [110, 150], [200, 200], [300, 160], [280, 40], [60, 230]];
  const edges = [[0, 1], [1, 2], [0, 3], [3, 2], [3, 4], [4, 5], [2, 5], [2, 6], [1, 6], [3, 7], [7, 4]];
  return (
    <svg viewBox="0 0 340 260" className={`pointer-events-none ${className}`} aria-hidden="true">
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#FF6A13" strokeOpacity=".35" strokeWidth="1" />
      ))}
      {nodes.map(([x, y], i) => (
        <g key={i} className="node-pulse" style={{ animationDelay: `${i * 0.4}s` }}>
          <circle cx={x} cy={y} r="10" fill="#FF6A13" opacity=".15" />
          <circle cx={x} cy={y} r="3.5" fill="#FF6A13" />
        </g>
      ))}
    </svg>
  );
}

function PillSelect({ name, label, options, value, onChange }) {
  const id = `hero-${name}`;
  return (
    <div className="relative flex min-w-0 flex-1 items-center border-b border-line last:border-0 md:border-b-0 md:border-r">
      <label htmlFor={id} className="sr-only">{label}</label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        className="min-h-[48px] w-full cursor-pointer appearance-none truncate bg-transparent py-2 pl-5 pr-10 text-sm text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-accent md:rounded-full"
      >
        <option value="">{label}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <Icon name="ChevronDown" className="pointer-events-none absolute right-4 h-4 w-4 text-muted" />
    </div>
  );
}

export default function Hero() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ usecase: '' });
  const set = (k, v) => setValues((s) => ({ ...s, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    const qs = new URLSearchParams(Object.entries(values).filter(([, v]) => v)).toString();
    navigate(`/pricing${qs ? `?${qs}` : ''}`);
  };

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink">
      <SmartImage {...images.hero} eager className="absolute inset-0 -z-20 h-full w-full" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/70 to-ink/30" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" aria-hidden="true" />
      <HeroNodes className="absolute -left-16 bottom-24 hidden w-[260px] rotate-180 opacity-30 lg:block" />

      <div className="wrap grid min-h-[760px] items-center gap-14 pb-32 pt-32 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pt-36">
        {/* Left: title */}
        <div className="text-center lg:text-left">
          <p className="chip mx-auto border border-accent/40 bg-accent/10 text-orange-200 lg:mx-0">
            <span className="h-1.5 w-1.5 rounded-full bg-accent node-pulse" aria-hidden="true" /> {hero.eyebrow}
          </p>
          <h1 id="hero-title" className="mt-6 font-display text-[40px] font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-white sm:text-6xl xl:text-[72px]">
            <Accent text={hero.title} accentClass="font-medium italic text-accent" />
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-base text-white/80 md:text-lg lg:mx-0">{hero.sub}</p>

          <form onSubmit={submit} className="mx-auto mt-9 w-full max-w-2xl lg:mx-0" aria-label="Find the right plan">
            <div className="flex flex-col overflow-hidden rounded-3xl bg-white p-1.5 shadow-2xl shadow-black/40 md:flex-row md:items-center md:rounded-full">
              {hero.filters.map((f) => (
                <PillSelect key={f.name} {...f} value={values[f.name]} onChange={set} />
              ))}
              <button type="submit" className="btn-primary mt-1.5 shrink-0 md:ml-1.5 md:mt-0">
                {hero.cta} <Icon name="ArrowRight" className="h-4 w-4" />
              </button>
            </div>
          </form>

          <ul className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
            {hero.chips.map((c) => (
              <li key={c} className="chip border border-white/20 bg-white/10 text-white backdrop-blur">
                <Icon name="Check" className="h-3.5 w-3.5 text-accent" /> {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: product image with floating status cards */}
        <div className="relative mx-auto w-full max-w-[600px]">
          <div className="absolute -inset-10 -z-10 rounded-full bg-accent/25 blur-3xl" aria-hidden="true" />
          <HeroNodes className="absolute -right-10 -top-16 -z-10 w-[260px] opacity-70" />
          <div className="float-slow rounded-[26px] border border-white/10 bg-white/5 p-2 shadow-2xl shadow-black/60 backdrop-blur">
            <SmartImage {...images.heroVisual} eager className="aspect-[560/460] w-full rounded-[20px]" />
          </div>

          <div className="float absolute -left-4 top-10 hidden items-center gap-3 rounded-2xl border border-white/10 bg-ink/90 p-3 pr-5 shadow-xl backdrop-blur sm:flex md:-left-10" aria-hidden="true">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-ink"><Icon name="GitBranch" className="h-5 w-5" /></span>
            <span><span className="block text-sm font-semibold text-white">Config v13</span><span className="block text-xs text-white/60">Approved by Reviewer</span></span>
          </div>

          <div className="float-slow absolute -bottom-6 -right-2 hidden items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-xl sm:flex md:-right-8" aria-hidden="true">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ok/15 text-green-700"><Icon name="Rocket" className="h-5 w-5" /></span>
            <span><span className="block text-sm font-semibold text-text">Deployed to Production</span><span className="block text-xs text-muted">support-triage · v2.4.0</span></span>
          </div>

          <div className="float absolute -bottom-10 left-8 hidden items-center gap-2 rounded-full border border-white/10 bg-ink/90 px-4 py-2 text-xs text-white/85 shadow-xl backdrop-blur md:flex" aria-hidden="true">
            <Icon name="ShieldCheck" className="h-4 w-4 text-accent" /> Activity logged
          </div>
        </div>
      </div>
    </section>
  );
}

/** Shorter dark header for inner pages. */
export function PageHero({ label, title, sub, children }) {
  return (
    <section aria-labelledby="page-title" className="relative isolate overflow-hidden bg-ink">
      <SmartImage {...images.hero} eager className="absolute inset-0 -z-20 h-full w-full opacity-60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/80 to-ink/90" aria-hidden="true" />
      <HeroNodes className="absolute -right-4 top-16 hidden w-[300px] opacity-50 md:block" />
      <div className="wrap pb-24 pt-36 md:pb-28 md:pt-44">
        <p className="flex items-center gap-2 text-[13px] font-medium text-white/75">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" /> {label}
        </p>
        <h1 id="page-title" className="mt-5 max-w-4xl font-display text-[40px] font-extrabold uppercase leading-[1] tracking-[-0.03em] text-white md:text-6xl">
          <Accent text={title} accentClass="font-medium italic text-accent" />
        </h1>
        {sub && <p className="mt-6 max-w-xl text-base text-white/80 md:text-lg">{sub}</p>}
        {children}
      </div>
    </section>
  );
}
