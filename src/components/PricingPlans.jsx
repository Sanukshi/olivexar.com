import { useState } from 'react';
import { Link } from 'react-router-dom';
import { pricing } from '../data/pricing';
import { Accent, Icon, Reveal } from './ui';

function Shape({ type, className = 'h-8 w-8' }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 3, strokeLinejoin: 'round' };
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      {type === 'circle' && <circle cx="16" cy="16" r="10" {...common} />}
      {type === 'triangle' && <path d="M16 6 L27 25 H5 Z" {...common} />}
      {type === 'hexagon' && <path d="M16 4 L26.4 10 V22 L16 28 L5.6 22 V10 Z" {...common} />}
    </svg>
  );
}

/** Decorative arcs and guide lines behind the cards. */
function Backdrop() {
  return (
    <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="pp-glow" cx="50%" cy="30%" r="50%">
          <stop offset="0" stopColor="#FF6A13" stopOpacity=".18" />
          <stop offset="1" stopColor="#FF6A13" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="700" fill="url(#pp-glow)" />
      <g fill="none" stroke="#fff" strokeOpacity=".06">
        <circle cx="600" cy="560" r="380" strokeDasharray="4 8" />
        <circle cx="600" cy="560" r="300" />
        <line x1="600" y1="0" x2="600" y2="700" />
        <line x1="200" y1="0" x2="200" y2="700" />
        <line x1="1000" y1="0" x2="1000" y2="700" />
        <path d="M330 230 L600 120 L870 230" />
      </g>
    </svg>
  );
}

export default function PricingPlans({ highlight, showHeading = true }) {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="relative isolate overflow-hidden rounded-card bg-ink px-5 pb-14 pt-14 text-white md:px-10 md:pt-20">
      <Backdrop />

      {showHeading && (
        <Reveal className="relative text-center">
          <h2 id="pricing-title" className="mx-auto max-w-2xl font-display text-3xl font-bold leading-tight md:text-5xl">
            <Accent text={pricing.heading} />
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/70">{pricing.sub}</p>
        </Reveal>
      )}

      <div className="relative mt-10 flex justify-center">
        <div role="group" aria-label="Billing period" className="inline-flex rounded-2xl border border-white/15 bg-white/[0.04] p-1.5 shadow-lg shadow-black/40">
          {[['Monthly', false], ['Annual', true]].map(([l, v]) => (
            <button key={l} type="button" aria-pressed={annual === v} onClick={() => setAnnual(v)}
              className={`min-h-[48px] min-w-[130px] rounded-xl px-6 text-sm font-bold uppercase tracking-wider transition ${annual === v ? 'bg-gradient-to-b from-accent to-accent-hover text-ink shadow-md' : 'text-white/70 hover:text-white'}`}>
              {l}
            </button>
          ))}
        </div>
      </div>
      <p className="relative mt-3 text-center text-xs text-white/60" aria-live="polite">
        {annual ? 'Annual billing · 2 months free' : 'Switch to annual for 2 months free'}
      </p>

      <ul className="relative mx-auto mt-20 grid max-w-5xl gap-16 lg:grid-cols-3 lg:items-start lg:gap-0">
        {pricing.plans.map((p, i) => {
          const featured = highlight ? highlight === p.id : p.popular;
          const price = p.monthly == null ? null : annual ? Math.round((p.monthly * 10) / 12) : p.monthly;
          return (
            <Reveal as="li" key={p.id} delay={i * 90}
              className={`relative flex flex-col rounded-[28px] border px-7 pb-8 pt-16 text-center ${
                featured
                  ? 'z-10 border-accent/60 bg-gradient-to-b from-[#3a1a07] via-[#1d120c] to-[#161210] shadow-2xl shadow-accent/10 lg:-mt-10 lg:pb-14'
                  : `border-white/15 bg-white/[0.03] ${i === 0 ? 'lg:rounded-r-none lg:border-r-0' : 'lg:rounded-l-none lg:border-l-0'}`
              }`}>
              {/* Icon badge */}
              <span className={`absolute left-1/2 -translate-x-1/2 rounded-full border bg-ink p-2 ${featured ? '-top-11 border-accent/70' : '-top-9 border-white/15'}`}>
                <span className={`absolute -top-1.5 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[6px] border-t-[7px] border-x-transparent ${featured ? 'border-t-accent' : 'border-t-white/40'}`} aria-hidden="true" />
                <span className={`flex items-center justify-center rounded-full ${featured ? 'h-[72px] w-[72px] bg-accent text-ink' : 'h-14 w-14 bg-white/[0.06] text-accent'}`}>
                  <Shape type={p.shape} className={featured ? 'h-9 w-9' : 'h-7 w-7'} />
                </span>
              </span>

              <span className={`mx-auto inline-flex rounded-full border-2 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.3em] ${featured ? 'border-accent text-accent' : 'border-white/30 text-white/85'}`}>
                {p.name}
              </span>

              <p className="mt-6 flex items-start justify-center gap-1 font-display font-extrabold">
                {price == null ? (
                  <span className="text-5xl md:text-6xl">Custom</span>
                ) : (
                  <>
                    <span className={`text-5xl md:text-6xl ${featured ? 'text-accent' : ''}`}>${price}</span>
                    <span className="mt-2 text-xs font-medium text-white/70">/ MO</span>
                  </>
                )}
              </p>
              <p className="mt-3 text-white/85">{highlight === p.id ? 'Suggested for you' : p.note}</p>
              <p className="mt-1 h-4 text-xs text-white/60">
                {price == null ? 'Tailored pricing' : annual ? `Billed $${price * 12} yearly` : 'Billed monthly'}
              </p>

              <hr className={`my-7 ${featured ? 'border-accent/20' : 'border-white/10'}`} />

              <ul className="space-y-4 text-left text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                      <Icon name="CircleCheck" className="h-4 w-4 text-accent" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <Link to={p.to || '/contact#demo'}
                className={`group mx-auto mt-9 inline-flex min-h-[52px] items-center gap-4 rounded-xl border py-1.5 pl-1.5 pr-6 text-sm font-bold uppercase tracking-wide transition ${
                  featured ? 'border-accent bg-accent text-ink hover:bg-accent-hover' : 'border-white/15 bg-white/[0.06] hover:border-accent'
                }`}>
                <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${featured ? 'bg-ink/15' : 'bg-ink text-accent'}`}>
                  <Shape type={p.shape} className="h-5 w-5" />
                </span>
                {p.cta}
              </Link>
              {featured && <p className="mt-5 text-xs text-accent">— {highlight === p.id ? 'Matches your selection' : 'Most popular'} —</p>}
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}
