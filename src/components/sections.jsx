import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { platformCards, included, audiences, testimonials, cta } from '../data/home';
import { ecosystem, images, lifecycle } from '../data/site';
import TestimonialCard from './TestimonialCard';
import { Accent, ArrowLink, EcosystemNote, Icon, Reveal, Section, SectionHeader, SmartImage } from './ui';

export function PlatformCards() {
  return (
    <Section id="platform" labelledBy="platform-title">
      <SectionHeader id="platform-title" {...platformCards} />
      <div className="grid gap-5 lg:grid-cols-2">
        {platformCards.items.map((c, i) => (
          <Reveal key={c.title} delay={i * 80}
            className="plat-card group relative grid overflow-hidden rounded-card border border-line bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_30px_60px_-30px_rgba(255,106,19,.45)] sm:grid-cols-2">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-gradient-to-r from-accent to-[#FFB27A] transition-transform duration-500 group-hover:scale-x-100" />
            <div className="relative overflow-hidden sm:rounded-r-card">
              <SmartImage {...images[c.image]} className="aspect-[4/3] h-full w-full transition-transform duration-700 ease-out group-hover:scale-105 sm:aspect-auto sm:min-h-[260px]" />
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span aria-hidden="true" className="absolute left-4 top-4 flex h-9 min-w-9 items-center justify-center rounded-xl bg-white/90 px-2 font-mono text-xs font-bold text-accent-deep shadow-sm backdrop-blur">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <div className="relative flex flex-col p-6">
              <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              <h3 className="relative font-display text-lg font-bold text-accent-deep">{c.title}</h3>
              <span aria-hidden="true" className="mt-2 block h-0.5 w-8 rounded-full bg-accent transition-all duration-500 group-hover:w-16" />
              <p className="relative mt-3 text-sm text-muted">{c.text}</p>
              <ul className="relative mt-4 space-y-2 text-sm">
                {c.bullets.map((b, j) => (
                  <li key={b} style={{ transitionDelay: `${j * 60}ms` }} className="flex gap-2.5 transition-transform duration-300 group-hover:translate-x-1">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent"><Icon name="Check" className="h-3 w-3" /></span>{b}
                  </li>
                ))}
              </ul>
              <div className="relative mt-auto flex justify-end pt-5">
                <ArrowLink to={c.to} label={`Learn more about ${c.title}`} />
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function FeatureBand({ heading = included.heading, text = included.text, items = included.items, children }) {
  return (
    <section aria-labelledby="band-title" className="wrap pt-20 md:pt-28">
      <Reveal className="relative isolate grid gap-10 overflow-hidden rounded-card bg-gradient-to-br from-[#FF7A2A] via-accent to-[#E04E00] px-6 py-12 text-white shadow-[0_40px_80px_-40px_rgba(255,106,19,.7)] md:px-12 md:py-16 lg:grid-cols-[1fr_1.5fr] lg:items-center">
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[.12] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]" />
        <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full border-[40px] border-white/10" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-16 -z-10 h-80 w-80 rounded-full bg-ink/20 blur-3xl" />
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur">
            <Icon name="Sparkles" className="h-3.5 w-3.5" /> {items.length} core features
          </p>
          <h2 id="band-title" className="mt-4 font-display text-3xl font-bold leading-tight md:text-[44px]">
            <Accent text={heading} accentClass="font-medium italic text-ink" />
          </h2>
          <p className="mt-3 max-w-sm text-white/90">{text}</p>
          {children}
        </div>
        <ul className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:grid-cols-3">
          {items.map((it, i) => (
            <li key={it.label} style={{ transitionDelay: `${i * 40}ms` }}
              className="group flex flex-col gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 text-sm font-semibold backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-ink hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,.45)]">
              <span className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                  <Icon name={it.icon} className="h-5 w-5" />
                </span>
                <Icon name="CircleCheck" className="h-4 w-4 text-white/70 transition-colors group-hover:text-accent" />
              </span>
              {it.label}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

export function LifecycleTimeline() {
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const n = lifecycle.length;
  useEffect(() => {
    if (hold || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % n), 2600);
    return () => clearInterval(t);
  }, [hold, n]);
  const pct = (active / (n - 1)) * 100;
  return (
    <div className="hiw-stage relative overflow-hidden rounded-[28px] border border-line bg-white p-6 sm:p-10" onMouseLeave={() => setHold(false)}>
      <div className="hiw-dots" aria-hidden="true" />
      <div className="relative hidden md:block" aria-hidden="true">
        <div className="hiw-track"><div className="hiw-fill" style={{ width: `${pct}%` }} /></div>
        <div className="hiw-rail"><span className="hiw-runner" style={{ left: `${pct}%` }} /></div>
      </div>
      <ol className="relative grid gap-4 md:mt-[-22px] md:grid-cols-6">
        {lifecycle.map((s, i) => {
          const state = i === active ? 'is-active' : i < active ? 'is-done' : '';
          return (
            <Reveal as="li" key={s.name} delay={i * 90} className={`hiw-step ${state}`}>
              <button type="button" className="flex w-full flex-col items-start text-left md:items-center md:text-center"
                onMouseEnter={() => { setHold(true); setActive(i); }} onFocus={() => { setHold(true); setActive(i); }} aria-pressed={i === active}>
                <span className="hiw-ico relative z-10 flex h-11 w-11 items-center justify-center rounded-full">
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <span className="hiw-card mt-4 block w-full rounded-2xl p-4">
                  <span className="hiw-num font-display">0{i + 1}</span>
                  <span className="block font-display text-base font-bold">{s.name}</span>
                  <span className="mt-1 block text-sm text-muted">{s.text}</span>
                </span>
              </button>
            </Reveal>
          );
        })}
      </ol>
      <div className="relative mt-8 flex items-center justify-center gap-2" aria-hidden="true">
        {lifecycle.map((s, i) => <span key={s.name} className={`hiw-pip ${i === active ? 'on' : ''}`} />)}
      </div>
    </div>
  );
}

export function Audiences() {
  return (
    <Section id="who" labelledBy="who-title">
      <SectionHeader id="who-title" {...audiences} />
      <div className="grid gap-5 md:grid-cols-3">
        {audiences.items.map((a, i) => (
          <Reveal key={a.title} delay={i * 80} className="card p-7 transition hover:border-accent">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface text-accent-deep"><Icon name={a.icon} className="h-6 w-6" /></span>
            <h3 className="mt-6 font-display text-xl font-bold">{a.title}</h3>
            <p className="mt-3 text-sm text-muted">{a.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Ecosystem() {
  return (
    <Section id="ecosystem" labelledBy="eco-title">
      <SectionHeader id="eco-title" {...ecosystem} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ecosystem.items.map((e, i) => (
          <Reveal key={e.name} delay={i * 70} className="card p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-accent"><Icon name={e.icon} /></span>
            <h3 className="mt-5 font-display text-lg font-bold">{e.name}</h3>
            <p className="mt-2 text-sm text-muted">{e.text}</p>
          </Reveal>
        ))}
      </div>
      <EcosystemNote text={ecosystem.note} />
    </Section>
  );
}

export function Testimonials() {
  const track = useRef(null);
  const scroll = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('li');
    el.scrollBy({ left: dir * ((card?.offsetWidth || 320) + 20), behavior: 'smooth' });
  };
  return (
    <Section id="testimonials" labelledBy="testimonials-title">
      <SectionHeader id="testimonials-title" {...testimonials}>
        <div className="mt-6 flex gap-2">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous testimonial" aria-controls="testimonial-track"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-text/20 bg-white hover:border-accent"><Icon name="ArrowLeft" className="h-4 w-4" /></button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next testimonial" aria-controls="testimonial-track"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white hover:bg-accent-hover"><Icon name="ArrowRight" className="h-4 w-4" /></button>
        </div>
      </SectionHeader>
      {/* Content lives in src/data/testimonials.js — examples until real, approved ones replace them. */}
      <ul id="testimonial-track" ref={track} aria-roledescription="carousel" aria-label="Customer testimonials"
        className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mx-0 md:px-0">
        {testimonials.items.map((t, i) => (
          <li key={i} aria-roledescription="slide" aria-label={`${i + 1} of ${testimonials.items.length}`}
            className="w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-[calc((100%-40px)/3)]">
            <TestimonialCard t={t} index={i} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function PricingCards({ plans, annual = false, highlight }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {plans.map((p, i) => {
        const marked = highlight ? highlight === p.id : p.popular;
        return (
          <Reveal key={p.id} delay={i * 70}
            className={`relative flex flex-col rounded-card border bg-white p-6 transition hover:border-accent ${marked ? 'border-2 border-accent' : 'border-line'}`}>
            {(p.popular || highlight === p.id) && (
              <span className="chip absolute -top-3 left-6 bg-accent text-white">
                {highlight === p.id ? 'Suggested for you' : 'Most popular'}
              </span>
            )}
            <h3 className="font-display text-lg font-bold">{p.name}</h3>
            <p className="mt-1 text-sm text-muted">{p.note}</p>
            <ul className="mt-6 space-y-3 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2.5"><Icon name="CircleCheck" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{f}</li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <div className="flex items-end justify-between border-t border-line pt-5">
                <p className="font-display text-2xl font-extrabold">{p.price}</p>
                {p.price !== 'Custom' && <p className="text-sm text-muted">/ month</p>}
              </div>
              <p className="mt-1 text-xs text-muted">
                {p.price === 'Custom' ? 'Tailored to your organisation' : annual ? 'Billed annually · 2 months free' : 'Billed monthly'}
              </p>
              <Link to={p.to || '/contact#demo'} className="btn-primary mt-5 w-full">{p.cta}</Link>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

export function CtaBox({ heading = cta.heading, text = cta.text }) {
  return (
    <section aria-labelledby="cta-title" className="wrap pt-20 md:pt-28">
      <Reveal className="relative isolate overflow-hidden rounded-card bg-ink px-6 py-16 text-center md:px-16 md:py-24">
        <SmartImage {...images.cta} className="absolute inset-0 -z-20 h-full w-full" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(18,18,18,.75),rgba(18,18,18,.2)_75%)]" aria-hidden="true" />
        <h2 id="cta-title" className="mx-auto max-w-3xl font-display text-3xl font-extrabold uppercase leading-[1.02] tracking-tight text-white md:text-5xl">
          <Accent text={heading} accentClass="font-medium italic text-accent" />
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-white/80">{text}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/contact#demo" className="btn-primary">Book a demo</Link>
          <Link to="/pricing" className="btn-outline-light">View pricing</Link>
        </div>
      </Reveal>
    </section>
  );
}
