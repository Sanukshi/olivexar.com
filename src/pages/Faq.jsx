import { PageHero } from '../components/Hero';
import { CtaBox } from '../components/sections';
import { Accordion, Reveal, Section, SectionHeader, Surface } from '../components/ui';
import { faqPage } from '../data/company';
import { faq } from '../data/home';
import { pricing } from '../data/pricing';
import usePageMeta from '../hooks/usePageMeta';

export default function Faq() {
  usePageMeta('FAQ', 'Answers about what Olivexar manages, roles, version history, security and pricing.');
  return (
    <>
      <PageHero label={faqPage.label} title={faqPage.heading} sub={faqPage.sub} />
      <Surface>
        <Section labelledBy="gfaq-title">
          <SectionHeader id="gfaq-title" label="Platform" heading="About the *platform*" />
          <Reveal><Accordion items={faq.items} idPrefix="gfaq" /></Reveal>
        </Section>
        <Section labelledBy="bfaq-title">
          <SectionHeader id="bfaq-title" label="Billing" heading="Pricing & *billing*" />
          <Reveal><Accordion items={pricing.faq} idPrefix="bfaq" /></Reveal>
        </Section>
        <CtaBox />
      </Surface>
    </>
  );
}
