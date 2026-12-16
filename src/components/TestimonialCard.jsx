import { useState } from 'react';
import { Icon } from './ui';

const palettes = [
  ['#FF6A13', '#7A2E00'], ['#2B2B2B', '#FF6A13'], ['#B84A00', '#161616'],
  ['#3A3A3A', '#9A9A9A'], ['#FF8A45', '#3A1D0B'], ['#161616', '#B84A00'],
];

function initials(text) {
  return text.split(/[\s,]+/).filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join('');
}

/** Client photo with a generated gradient avatar fallback until the real photo is added. */
export function ClientAvatar({ src, label, index = 0, size = 'h-14 w-14' }) {
  const [failed, setFailed] = useState(!src);
  const [a, b] = palettes[index % palettes.length];
  if (failed) {
    return (
      <span role="img" aria-label={label}
        className={`${size} flex shrink-0 items-center justify-center rounded-full font-display text-sm font-bold text-white ring-2 ring-white`}
        style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
        {initials(label)}
      </span>
    );
  }
  return <img src={src} alt={label} loading="lazy" onError={() => setFailed(true)} className={`${size} shrink-0 rounded-full object-cover ring-2 ring-white`} />;
}

export default function TestimonialCard({ t, index, className = '' }) {
  const who = [t.name, t.role].filter(Boolean).join(', ');
  const where = t.company || t.org;
  return (
    <figure className={`card flex h-full flex-col p-7 transition hover:border-accent ${className}`}>
      <div className="flex items-center justify-between">
        <Icon name="Quote" className="h-7 w-7 text-accent" />
        {t.sample && <span className="chip bg-surface text-muted">Example</span>}
      </div>
      <blockquote className="mt-5 flex-1 text-[17px] leading-relaxed">“{t.quote}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-4 border-t border-line pt-5">
        <ClientAvatar src={t.photo} label={`${who} — ${where}`} index={index} />
        <div>
          <p className="font-display font-bold">{who}</p>
          <p className="text-sm text-muted">{where}</p>
        </div>
      </figcaption>
    </figure>
  );
}
