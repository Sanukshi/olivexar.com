import { PageHero } from '../components/Hero';
import { CtaBox } from '../components/sections';
import { Reveal, Section, Surface } from '../components/ui';
import TestimonialCard from '../components/TestimonialCard';
import { testimonialsPage } from '../data/company';
import usePageMeta from '../hooks/usePageMeta';

export default function TestimonialsPage() {
  usePageMeta('Testimonials', 'How teams use Olivexar to keep their AI agent projects, configurations and deployments in check.');
  return (
    <>
      <PageHero label={testimonialsPage.label} title={testimonialsPage.heading} sub={testimonialsPage.sub} />
      <Surface>
        <Section labelledBy="tlist-title">
          <h2 id="tlist-title" className="sr-only">Customer testimonials</h2>
          {/* Content lives in src/data/testimonials.js. */}
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonialsPage.items.map((t, i) => (
              <Reveal as="li" key={i} delay={(i % 3) * 80}>
                <TestimonialCard t={t} index={i} />
              </Reveal>
            ))}
          </ul>
        </Section>
        <CtaBox />
      </Surface>
    </>
  );
}
