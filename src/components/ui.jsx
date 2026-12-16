import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity, Archive, ArrowLeft, ArrowRight, ArrowUpRight, Bot, Boxes, BrainCircuit, Check, ChevronDown, Circle, CircleCheck, Clock, Code2, Cpu,
  Database, FlaskConical, FolderArchive, GitBranch, Github, History, Info, Layers, Linkedin, Mail, MapPin, Menu,
  MonitorSmartphone, Phone, Plus, Quote, Rocket, Route, ScrollText, Server, ServerCog, ShieldCheck, Sparkles,
  TriangleAlert, Twitter, User, Users, Workflow, Wrench, X, Youtube,
} from 'lucide-react';

// Explicit map keeps the bundle small — add new icons here when you use them.
const Lucide = {
  Activity, Archive, ArrowLeft, ArrowRight, ArrowUpRight, Bot, Boxes, BrainCircuit, Check, ChevronDown, Circle, CircleCheck, Clock, Code2, Cpu,
  Database, FlaskConical, FolderArchive, GitBranch, Github, History, Info, Layers, Linkedin, Mail, MapPin, Menu,
  MonitorSmartphone, Phone, Plus, Quote, Rocket, Route, ScrollText, Server, ServerCog, ShieldCheck, Sparkles,
  TriangleAlert, Twitter, User, Users, Workflow, Wrench, X, Youtube,
};
import useInView from '../hooks/useInView';

/** Lucide icon by name, decorative by default. */
export function Icon({ name, className = 'h-5 w-5', ...rest }) {
  // Custom brand icons live in /public/icons — painted with currentColor via a CSS mask so they match the theme.
  if (typeof name === 'string' && name.startsWith('/')) {
    const mask = `url("${name}") center / contain no-repeat`;
    return <span className={`inline-block bg-current ${className}`} aria-hidden="true" style={{ WebkitMask: mask, mask }} {...rest} />;
  }
  const Cmp = Lucide[name] || Lucide.Circle;
  return <Cmp className={className} aria-hidden="true" strokeWidth={1.75} {...rest} />;
}

/** Renders "text with *accent* word" — the *word* becomes italic orange. */
export function Accent({ text, accentClass = 'accent-word' }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return parts.map((p, i) =>
    p.startsWith('*') && p.endsWith('*') ? (
      <em key={i} className={accentClass}>{p.slice(1, -1)}</em>
    ) : (
      <span key={i}>{p}</span>
    ),
  );
}

/** Fades content up when it enters the viewport. */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const [ref, visible] = useInView();
  return (
    <Tag ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

/** "● Label" on the left, big H2 on the right. */
export function SectionHeader({ label, heading, sub, id, dark = false, center = false, children }) {
  if (center) {
    return (
      <Reveal className="sec-head mx-auto mb-10 flex max-w-3xl flex-col items-center text-center md:mb-14">
        <p className={`flex items-center gap-2 text-[13px] font-medium ${dark ? 'text-white/75' : 'text-muted'}`}>
          <span className={`h-2 w-2 rounded-full ${dark ? 'bg-accent' : 'bg-text'}`} aria-hidden="true" />
          {label}
        </p>
        <h2 id={id} className={`h2 mt-4 ${dark ? 'text-white' : ''}`}><Accent text={heading} /></h2>
        {sub && <p className={`mx-auto mt-4 max-w-xl text-base ${dark ? 'text-white/75' : 'text-muted'}`}>{sub}</p>}
        {children}
      </Reveal>
    );
  }
  return (
    <Reveal className="sec-head mb-10 grid gap-6 md:mb-14 md:grid-cols-[1fr_2fr] md:gap-10">
      <p className={`flex items-center gap-2 pt-2 text-[13px] font-medium ${dark ? 'text-white/75' : 'text-muted'}`}>
        <span className={`h-2 w-2 rounded-full ${dark ? 'bg-accent' : 'bg-text'}`} aria-hidden="true" />
        {label}
      </p>
      <div>
        <h2 id={id} className={`h2 max-w-2xl ${dark ? 'text-white' : ''}`}>
          <Accent text={heading} />
        </h2>
        {sub && <p className={`mt-4 max-w-xl text-base ${dark ? 'text-white/75' : 'text-muted'}`}>{sub}</p>}
        {children}
      </div>
    </Reveal>
  );
}

/** Image with a dark gradient placeholder (showing the file name) until the real file exists. */
export function SmartImage({ src: primary, fallback, alt, className = '', eager = false }) {
  const [src, setSrc] = useState(primary);
  const [failed, setFailed] = useState(false);
  const onError = () => (fallback && src !== fallback ? setSrc(fallback) : setFailed(true));
  if (failed) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-gradient-to-br from-[#2a2a2a] via-[#1a1a1a] to-[#3a1d0b] ${className}`}>
        <span className="rounded-full bg-black/40 px-3 py-1 font-mono text-[11px] text-white/80">{src.split('/').pop()}</span>
      </div>
    );
  }
  return (
    <img src={src} alt={alt} className={`object-cover ${className}`} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={onError} />
  );
}

/** Round orange arrow button (cards). */
export function ArrowLink({ to, label }) {
  return (
    <Link to={to} aria-label={label} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-white transition hover:bg-accent-hover group-hover:translate-x-0.5">
      <Icon name="ArrowRight" className="h-4 w-4" />
    </Link>
  );
}

export function Logo({ light = true, showText = true }) {
  return (
    <Link to="/" className="flex min-h-[44px] items-center gap-2" aria-label="Olivexar home">
      <img src="/logo.svg" alt="" className={showText ? "h-10 w-auto" : "h-14 w-auto"} />
      {showText && <span className={`font-display text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-text'}`}>Olivexar</span>}
    </Link>
  );
}

/** Light-grey rounded content container overlapping the dark hero. */
export function Band({ dark = false, children }) {
  return <div className={`band ${dark ? "band-dark bg-ink" : "band-light bg-surface"} pb-20 md:pb-28`}>{children}</div>;
}

export function Surface({ flush = false, children }) {
  return <div className={`relative z-10 -mt-8 overflow-hidden rounded-t-shell bg-surface ${flush ? "" : "pb-20 md:pb-28"}`}>{children}</div>;
}

export function Section({ id, labelledBy, className = '', children }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`wrap pt-20 md:pt-28 ${className}`}>
      {children}
    </section>
  );
}

/** Accordion used for FAQs. */
export function Accordion({ items, idPrefix = 'faq' }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div
            key={it.q}
            className={`group relative overflow-hidden rounded-card border bg-white text-text transition-all duration-300 ${
              isOpen
                ? 'border-accent/40 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.25)]'
                : 'border-line hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-[0_12px_30px_-22px_rgba(0,0,0,0.3)]'
            }`}
          >
            <span
              aria-hidden="true"
              className={`absolute inset-y-0 left-0 w-1 bg-accent transition-transform duration-300 origin-top ${isOpen ? 'scale-y-100' : 'scale-y-0'}`}
            />
            <h3>
              <button
                type="button"
                id={`${idPrefix}-btn-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${idPrefix}-panel-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex min-h-[44px] w-full items-center gap-4 px-5 py-5 text-left font-display text-text text-base font-bold md:px-6 md:text-lg"
              >
                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold tabular-nums transition-colors duration-300 ${
                    isOpen ? 'bg-accent text-white' : 'bg-surface text-muted group-hover:text-accent'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1">{it.q}</span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen ? 'rotate-45 border-accent bg-accent text-white' : 'border-line bg-white text-text group-hover:border-accent/40'
                  }`}
                >
                  <Icon name="Plus" className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <div
              id={`${idPrefix}-panel-${i}`}
              role="region"
              aria-labelledby={`${idPrefix}-btn-${i}`}
              aria-hidden={!isOpen}
              inert={isOpen ? undefined : ''}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
              <div className="overflow-hidden">
                <div className="pb-6 pl-[4.25rem] pr-6 leading-relaxed text-muted md:pl-[4.5rem]">{it.a}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function EcosystemNote({ text, dark = false }) {
  return (
    <p className={`mt-6 flex items-start gap-2 rounded-2xl border px-4 py-3 text-sm ${dark ? 'border-white/20 text-white/75' : 'border-line bg-white text-muted'}`}>
      <Icon name="Info" className="mt-0.5 h-4 w-4 shrink-0" />
      {text}
    </p>
  );
}
