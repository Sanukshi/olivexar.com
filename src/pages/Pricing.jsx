import { useSearchParams } from 'react-router-dom';
import { PageHero } from '../components/Hero';
import { CtaBox, Testimonials } from '../components/sections';
import PricingPlans from '../components/PricingPlans';
import { Accordion, Icon, Reveal, Section, SectionHeader, Surface } from '../components/ui';
import { pricing } from '../data/pricing';
import usePageMeta from '../hooks/usePageMeta';

function Cell({ v }) {
  if (v === true) return <><Icon name="CircleCheck" className="mx-auto h-5 w-5 text-accent" /><span className="sr-only">Included</span></>;
  if (v === false) return <><span aria-hidden="true" className="text-muted">—</span><span className="sr-only">Not included</span></>;
  return <span>{v}</span>;
}

export default function Pricing() {
  usePageMeta('Pricing', 'Olivexar plans scale by agents, projects, environments and team members. Starter, Team, Business and Enterprise.');
  const [params] = useSearchParams();
  const highlight = pricing.suggest[params.get('team')];
  const picks = ['usecase', 'team', 'env'].map((k) => params.get(k)).filter(Boolean);

  return (
    <>
      <PageHero label={pricing.label} title={pricing.heading} sub={pricing.sub} />
      <Surface>
        <Section labelledBy="plans-title">
          <h2 id="plans-title" className="sr-only">Choose a plan</h2>
          {picks.length > 0 && (
            <p role="status" className="mb-8 flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-white px-4 py-3 text-sm">
              <Icon name="Sparkles" className="h-4 w-4 text-accent" /> Based on your selection:
              {picks.map((p) => <span key={p} className="chip bg-surface">{p}</span>)}
              {highlight && <span className="text-muted">— we've highlighted a suggested plan.</span>}
            </p>
          )}
          <PricingPlans highlight={highlight} showHeading={false} />
        </Section>

        <Section id="compare" labelledBy="compare-title">
          <SectionHeader id="compare-title" label="Compare" heading="Compare plans *side by side*" />
          <Reveal className="overflow-x-auto rounded-card border border-line bg-white" tabIndex={0} role="region" aria-label="Plan comparison table, scrollable">
            <table className="w-full min-w-[640px] text-sm">
              <caption className="sr-only">Feature comparison across plans</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="p-5 text-left font-display font-bold">Feature</th>
                  {pricing.compare.columns.map((c) => <th key={c} scope="col" className="p-5 text-center font-display font-bold">{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {pricing.compare.rows.map(([name, ...vals]) => (
                  <tr key={name} className="border-b border-line last:border-0 even:bg-surface/50">
                    <th scope="row" className="p-4 pl-5 text-left font-normal">{name}</th>
                    {vals.map((v, i) => <td key={i} className="p-4 text-center"><Cell v={v} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </Section>

        <Section id="pricing-faq" labelledBy="pfaq-title">
          <SectionHeader id="pfaq-title" label="Pricing FAQ" heading="Billing questions, *answered*" />
          <Reveal><Accordion items={pricing.faq} idPrefix="pfaq" /></Reveal>
        </Section>

        <Testimonials />
        <CtaBox />
      </Surface>
    </>
  );
}
