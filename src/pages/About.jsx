import { PageHero } from '../components/Hero';
import { Audiences, CtaBox } from '../components/sections';
import { Accent, Icon, Reveal, Section, SectionHeader, Surface } from '../components/ui';
import { about } from '../data/company';
import { offices } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';

export default function About() {
  usePageMeta('About', 'Olivexar Innovations builds the AgentOps workspace for AI agent projects, deployments and governance. Founded 2023 by Sharan Yogarajah.');
  return (
    <>
      <PageHero label={about.label} title={about.heading} sub={about.sub} />
      <Surface>
        <Section labelledBy="story-title">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <h2 id="story-title" className="h2"><Accent text={about.story.heading} /></h2>
              {about.story.paragraphs.map((p) => <p key={p.slice(0, 20)} className="mt-5 text-muted">{p}</p>)}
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

        <Section labelledBy="values-title">
          <SectionHeader id="values-title" {...about.values} />
          <div className="grid gap-5 md:grid-cols-3">
            {about.values.items.map((v, i) => (
              <Reveal key={v.title} delay={i * 80} className="card p-7 transition hover:border-accent">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white"><Icon name={v.icon} className="h-6 w-6" /></span>
                <h3 className="mt-6 font-display text-xl font-bold">{v.title}</h3>
                <p className="mt-3 text-sm text-muted">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Audiences />

        <Section labelledBy="offices-title">
          <SectionHeader id="offices-title" label="Offices" heading="Where to *find* us" />
          <div className="grid gap-5 md:grid-cols-2">
            {offices.map((o) => (
              <Reveal key={o.country} as="address" className="card p-7 not-italic">
                <p className="flex items-center gap-2 font-display text-lg font-bold"><Icon name="MapPin" className="h-5 w-5 text-accent" />{o.country}</p>
                <p className="mt-3 font-medium">{o.entity}</p>
                <p className="mt-1 text-muted">{o.address[0]}<br />{o.address[1]}</p>
                <a href={`tel:${o.phone.replace(/\s/g, '')}`} className="mt-3 inline-flex min-h-[44px] items-center font-medium hover:text-accent-deep">{o.phone}</a>
              </Reveal>
            ))}
          </div>
        </Section>

        <CtaBox />
      </Surface>
    </>
  );
}
