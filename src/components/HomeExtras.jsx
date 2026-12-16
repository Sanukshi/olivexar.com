import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PlatformMock from './PlatformMocks';
import ArchitectureDiagram from './ArchitectureDiagram';
import ContactForm from './ContactForm';
import { Accent, Icon, Reveal, Section, SectionHeader } from './ui';
import { platformPage, architecture } from '../data/platform';
import { about } from '../data/company';
import { contactPage } from '../data/contact';
import { brand, offices } from '../data/site';

/** Tabbed tour of all 5 platform modules (ARIA tabs pattern). */
const MODULE_ICONS = { projects: 'Bot', configuration: 'Wrench', deployment: 'Rocket', monitoring: 'Activity', governance: 'ShieldCheck' };

export function PlatformTabs() {
  const { sections } = platformPage;
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const s = sections[active];
  const [paused, setPaused] = useState(false);
  const [stopped, setStopped] = useState(false);
  useEffect(() => {
    if (paused || stopped || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setTimeout(() => setActive((a) => (a + 1) % sections.length), 7000);
    return () => clearTimeout(id);
  }, [active, paused, stopped, sections.length]);
  const pick = (i) => { setStopped(true); setActive(i); };

  const onKey = (e) => {
    const n = sections.length;
    let next = null;
    if (e.key === 'ArrowRight') next = (active + 1) % n;
    if (e.key === 'ArrowLeft') next = (active - 1 + n) % n;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = n - 1;
    if (next !== null) {
      e.preventDefault();
      pick(next);
      tabs.current[next]?.focus();
    }
  };

  return (
    <Section id="modules" labelledBy="modules-title">
      <SectionHeader id="modules-title" label="Modules" heading="Five modules, one *workspace*" sub={platformPage.sub} />
      <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div role="tablist" aria-label="Platform modules" onKeyDown={onKey}
        className="-mx-5 mb-8 grid auto-cols-[minmax(170px,1fr)] grid-flow-col gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:px-0">
        {sections.map((t, i) => {
          const on = active === i;
          return (
            <button key={t.id} ref={(el) => (tabs.current[i] = el)} role="tab" type="button"
              id={`tab-${t.id}`} aria-selected={on} aria-controls={`panel-${t.id}`} tabIndex={on ? 0 : -1}
              onClick={() => pick(i)}
              className={`mod-tab group relative flex min-h-[76px] items-center gap-3 overflow-hidden rounded-2xl border px-4 py-3 text-left backdrop-blur transition-all duration-300 ${on ? 'mod-tab-on border-accent bg-gradient-to-br from-accent to-[#FF8A45] text-white' : 'border-white/10 bg-white/[.05] text-white/80 hover:-translate-y-1 hover:border-accent/60 hover:bg-white/[.09] hover:text-white'}`}>
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${on ? 'bg-white/20 text-white' : 'bg-white/[.07] text-accent group-hover:scale-110'}`}>
                <Icon name={MODULE_ICONS[t.id] || 'Layers'} className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className={`block font-mono text-[11px] tracking-wider ${on ? 'text-white/80' : 'text-white/45 group-hover:text-accent'}`}>{String(i + 1).padStart(2, '0')}</span>
                <span className="block text-sm font-semibold leading-snug">{t.label}</span>
              </span>
              {on && <span key={`${active}-${paused || stopped}`} aria-hidden="true"
                className={`mod-progress absolute bottom-0 left-0 h-[3px] bg-white/80 ${paused || stopped ? 'w-full' : ''}`} />}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id={`panel-${s.id}`} aria-labelledby={`tab-${s.id}`}
        className="mod-panel relative grid gap-8 overflow-hidden rounded-card border border-white/10 bg-white p-6 text-text shadow-[0_40px_80px_-40px_rgba(255,106,19,.45)] md:p-10 lg:grid-cols-2 lg:items-center">
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent via-[#FFB27A] to-accent" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
        <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />
        <span aria-hidden="true" className="mod-bignum pointer-events-none absolute bottom-2 left-6 select-none font-display text-[140px] font-extrabold leading-none text-ink/[.04]">{String(active + 1).padStart(2, '0')}</span>
        <div key={s.id} className="mod-content relative">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-[#FF8A45] text-white shadow-[0_10px_24px_-10px_rgba(255,106,19,.8)]">
              <Icon name={MODULE_ICONS[s.id] || 'Layers'} className="h-6 w-6" />
            </span>
            <p className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent-deep">Module {active + 1} of {sections.length}</p>
          </div>
          <h3 className="mt-4 font-display text-2xl font-bold md:text-3xl"><Accent text={s.heading} /></h3>
          <p className="mt-4 text-muted">{s.text}</p>
          <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
            {s.features.map((f, i) => (
              <li key={f} style={{ animationDelay: `${150 + i * 70}ms` }} className="mod-feature flex gap-2.5 rounded-xl border border-line/70 bg-surface/60 p-3 transition hover:border-accent hover:bg-white">
                <Icon name="CircleCheck" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{f}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to={`/platform#${s.id}`} className="btn-outline-dark">Explore {s.label} <Icon name="ArrowRight" className="h-4 w-4" /></Link>
            <div className="ml-auto flex items-center gap-2">
              <button type="button" aria-label="Previous module" onClick={() => pick((active - 1 + sections.length) % sections.length)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition hover:border-accent hover:bg-accent hover:text-white">
                <Icon name="ArrowLeft" className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {sections.map((d, i) => (
                  <span key={d.id} className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-accent' : 'w-1.5 bg-line'}`} />
                ))}
              </div>
              <button type="button" aria-label="Next module" onClick={() => pick((active + 1) % sections.length)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition hover:border-accent hover:bg-accent hover:text-white">
                <Icon name="ArrowRight" className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
        <div key={`m-${s.id}`} className="mod-mock relative">
          <div className="mod-mock-frame rounded-2xl p-[2px]"><div className="rounded-[14px] bg-white"><PlatformMock type={s.mock} /></div></div>
        </div>
      </div>
      </div>
    </Section>
  );
}

export function ArchitectureSection() {
  return (
    <Section id="architecture" labelledBy="arch-title">
      <div className="arch-stage relative isolate overflow-hidden rounded-[28px] border border-line p-6 sm:p-10 lg:p-14">
        <div className="arch-bg-grid" aria-hidden="true" />
        <div className="arch-orb arch-orb-a" aria-hidden="true" />
        <div className="arch-orb arch-orb-b" aria-hidden="true" />
        <div className="arch-scan" aria-hidden="true" />
        {[...Array(8)].map((_, i) => (
          <span key={i} className="arch-particle" style={{ left: `${8 + i * 12}%`, animationDelay: `${i * 0.9}s` }} aria-hidden="true" />
        ))}
        <SectionHeader id="arch-title" label={architecture.label} heading={architecture.heading} sub={architecture.sub} />
        <Reveal className="arch-diagram-wrap"><ArchitectureDiagram showEcosystem={false} /></Reveal>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {architecture.governance.items.map((g, i) => (
            <Reveal key={g.title} delay={i * 120} className="arch-gov card relative flex gap-4 overflow-hidden p-6">
              <span className="arch-gov-ico relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-white"><Icon name={g.icon} className="h-5 w-5" /></span>
              <div>
                <h3 className="font-display font-bold">{g.title}</h3>
                <p className="mt-1 text-sm text-muted">{g.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function AboutSection() {
  return (
    <Section id="about" labelledBy="about-title">
      <SectionHeader id="about-title" label={about.label} heading={about.story.heading} />
      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="card p-7 md:p-10">
          {about.story.paragraphs.map((p) => <p key={p.slice(0, 20)} className="mt-4 text-muted first:mt-0">{p}</p>)}
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {about.values.items.map((v) => (
              <li key={v.title}>
                <Icon name={v.icon} className="h-5 w-5 text-accent" />
                <p className="mt-2 font-display font-bold">{v.title}</p>
                <p className="mt-1 text-xs text-muted">{v.text}</p>
              </li>
            ))}
          </ul>
          <Link to="/about" className="btn-outline-dark mt-8">More about us</Link>
        </Reveal>
        <Reveal delay={100} className="rounded-card bg-ink p-8 text-white">
          <dl className="space-y-6">
            {about.facts.map((f) => (
              <div key={f.label} className="border-b border-white/10 pb-5 last:border-0 last:pb-0">
                <dt className="text-xs uppercase tracking-wide text-white/60">{f.label}</dt>
                <dd className="mt-1 font-display text-xl font-bold">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}

export function ContactSection() {
  return (
    <Section id="contact" labelledBy="contact-title">
      <div className="contact-panel relative overflow-hidden rounded-[28px] bg-ink p-6 text-white sm:p-10 lg:p-14">
        <span aria-hidden="true" className="contact-blob left-[-80px] top-[-80px] h-72 w-72 bg-accent/40" />
        <span aria-hidden="true" className="contact-blob contact-blob-b bottom-[-100px] right-[30%] h-80 w-80 bg-[#B84A00]/40" />
        <span aria-hidden="true" className="contact-grid absolute inset-0" />
        <div className="relative grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[13px] font-medium text-white/80">
              <span className="relative flex h-2 w-2" aria-hidden="true"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-accent" /></span>
              {contactPage.label}
            </p>
            <h2 id="contact-title" className="h2 mt-5 text-white"><Accent text={contactPage.heading} /></h2>
            <p className="mt-4 max-w-md text-white/70">{contactPage.sub}</p>
            <ul className="mt-8 space-y-3">
              <li style={{ animationDelay: '0ms' }} className="contact-item">
                <a href={`mailto:${brand.email}`} className="contact-card group">
                  <span className="contact-ico"><Icon name="Mail" className="h-5 w-5" /></span>
                  <span className="min-w-0"><span className="block text-xs uppercase tracking-wide text-white/50">Email us</span><span className="block truncate font-semibold">{brand.email}</span></span>
                  <Icon name="ArrowUpRight" className="ml-auto h-4 w-4 shrink-0 text-white/40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </a>
              </li>
              {offices.map((o, i) => (
                <li key={o.country} style={{ animationDelay: `${(i + 1) * 120}ms` }} className="contact-item">
                  <a href={`tel:${o.phone.replace(/\s/g, '')}`} className="contact-card group">
                    <span className="contact-ico"><Icon name="Phone" className="h-5 w-5" /></span>
                    <span><span className="block text-xs uppercase tracking-wide text-white/50">{o.country}</span><span className="block font-semibold">{o.phone}</span></span>
                    <Icon name="ArrowUpRight" className="ml-auto h-4 w-4 shrink-0 text-white/40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/70">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5"><Icon name="Clock" className="h-4 w-4 text-accent" /> Reply within 1 business day</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5"><Icon name="ShieldCheck" className="h-4 w-4 text-accent" /> Your details stay private</span>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="contact-form-card rounded-card bg-white p-6 text-text sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/** FAQ split view: question list on the left, featured answer card on the right. */
export function FaqShowcase({ items, label, heading, sub }) {
  const [active, setActive] = useState(0);
  const btns = useRef([]);
  const it = items[active];
  const onKey = (e) => {
    const n = items.length;
    let next = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (active + 1) % n;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (active - 1 + n) % n;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = n - 1;
    if (next !== null) { e.preventDefault(); setActive(next); btns.current[next]?.focus(); }
  };
  return (
    <Section id="faq" labelledBy="faq-title">
      <SectionHeader id="faq-title" label={label} heading={heading} sub={sub} center />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        <div role="tablist" aria-label="Frequently asked questions" aria-orientation="vertical" onKeyDown={onKey} className="flex flex-col gap-2">
          {items.map((q, i) => {
            const on = i === active;
            return (
              <button key={q.q} ref={(el) => (btns.current[i] = el)} type="button" role="tab"
                id={`faqx-tab-${i}`} aria-selected={on} aria-controls="faqx-panel" tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                className={`group flex min-h-[56px] items-center gap-4 rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${
                  on ? 'border-accent/60 bg-white/[.08] text-white' : 'border-transparent text-white/60 hover:border-white/10 hover:bg-white/[.04] hover:text-white'
                }`}>
                <span className={`font-mono text-xs transition-colors ${on ? 'text-accent' : 'text-white/35 group-hover:text-accent'}`}>{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1 font-display text-sm font-semibold md:text-base">{q.q}</span>
                <Icon name="ArrowRight" className={`h-4 w-4 shrink-0 transition-all duration-300 ${on ? 'translate-x-0 text-accent opacity-100' : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60'}`} />
              </button>
            );
          })}
        </div>
        <div id="faqx-panel" role="tabpanel" aria-labelledby={`faqx-tab-${active}`} aria-live="polite"
          className="relative flex flex-col overflow-hidden rounded-card bg-white p-7 text-text shadow-[0_40px_80px_-40px_rgba(255,106,19,.5)] md:p-10 lg:sticky lg:top-28 lg:self-start">
          <span aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-accent/15 blur-3xl" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-6 right-4 select-none font-display text-[160px] font-extrabold leading-none text-ink/[.04]">?</span>
          <div key={active} className="mod-content relative">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-[#FF8A45] text-white shadow-[0_10px_24px_-10px_rgba(255,106,19,.8)]">
              <Icon name="Sparkles" className="h-6 w-6" />
            </span>
            <p className="mt-6 font-mono text-xs tracking-wider text-accent">QUESTION {String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</p>
            <h3 className="mt-2 font-display text-2xl font-bold md:text-3xl">{it.q}</h3>
            <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">{it.a}</p>
          </div>
          <div className="relative mt-10 flex flex-wrap items-center gap-4 border-t border-line pt-6">
            <p className="text-sm text-muted">Still have questions?</p>
            <Link to="/contact" className="btn-outline-dark">Talk to us <Icon name="ArrowRight" className="h-4 w-4" /></Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
