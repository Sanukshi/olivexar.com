import { useEffect, useState } from 'react';
import { PageHero } from '../components/Hero';
import PlatformMock from '../components/PlatformMocks';
import { CtaBox, FeatureBand } from '../components/sections';
import { Accent, Icon, Reveal, Surface } from '../components/ui';
import { platformPage } from '../data/platform';
import usePageMeta from '../hooks/usePageMeta';

export default function Platform() {
  usePageMeta('Platform', 'Agent projects, configuration version history, deployment lifecycle, execution records and role-based governance in one AgentOps workspace.');
  const { sections } = platformPage;
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    sections.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [sections]);

  return (
    <>
      <PageHero label={platformPage.label} title={platformPage.heading} sub={platformPage.sub} />
      <Surface>
        <div className="wrap grid gap-10 pt-16 md:pt-24 lg:grid-cols-[220px_1fr] lg:gap-16">
          <nav aria-label="Platform sections" className="hidden lg:block">
            <ul className="sticky top-28 space-y-1">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}
                    className={`flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm transition ${active === s.id ? 'bg-white font-semibold text-text shadow-sm' : 'text-muted hover:text-text'}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${active === s.id ? 'bg-accent' : 'bg-transparent'}`} aria-hidden="true" />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-20 md:space-y-28">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="grid gap-8 xl:grid-cols-2 xl:items-center">
                <Reveal>
                  <p className="flex items-center gap-2 text-[13px] font-medium text-muted">
                    <span className="h-2 w-2 rounded-full bg-text" aria-hidden="true" />0{i + 1} · {s.label}
                  </p>
                  <h2 id={`${s.id}-title`} className="h2 mt-4"><Accent text={s.heading} /></h2>
                  <p className="mt-4 text-muted">{s.text}</p>
                  <ul className="mt-6 space-y-3 text-sm">
                    {s.features.map((f) => (
                      <li key={f} className="flex gap-2.5"><Icon name="CircleCheck" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{f}</li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal delay={100}><PlatformMock type={s.mock} /></Reveal>
              </section>
            ))}
          </div>
        </div>
        <FeatureBand />
        <CtaBox />
      </Surface>
    </>
  );
}
