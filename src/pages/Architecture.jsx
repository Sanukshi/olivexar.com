import { PageHero } from '../components/Hero';
import ArchitectureDiagram from '../components/ArchitectureDiagram';
import { CtaBox } from '../components/sections';
import { Icon, Reveal, Section, SectionHeader, Surface } from '../components/ui';
import { architecture } from '../data/platform';
import usePageMeta from '../hooks/usePageMeta';

export default function Architecture() {
  usePageMeta('Architecture', 'How Olivexar is built: a responsive web app, a PHP/Laravel application layer and SQL storage, designed for governance and traceability.');
  const { governance } = architecture;
  return (
    <>
      <PageHero label={architecture.label} title={architecture.heading} sub={architecture.sub} />
      <Surface>
        <Section labelledBy="diagram-title">
          <h2 id="diagram-title" className="sr-only">System diagram</h2>
          <Reveal><ArchitectureDiagram /></Reveal>
        </Section>
        <Section id="governance" labelledBy="gov-title">
          <SectionHeader id="gov-title" {...governance} />
          <div className="grid gap-5 md:grid-cols-3">
            {governance.items.map((g, i) => (
              <Reveal key={g.title} delay={i * 80} className="card p-7 transition hover:border-accent">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white"><Icon name={g.icon} className="h-6 w-6" /></span>
                <h3 className="mt-6 font-display text-xl font-bold">{g.title}</h3>
                <p className="mt-3 text-sm text-muted">{g.text}</p>
              </Reveal>
            ))}
          </div>
        </Section>
        <CtaBox />
      </Surface>
    </>
  );
}
