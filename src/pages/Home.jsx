import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import DashboardPreview from '../components/DashboardPreview';
import { CtaBox, FeatureBand, LifecycleTimeline, PlatformCards, Testimonials } from '../components/sections';
import PricingPlans from '../components/PricingPlans';
import { ArchitectureSection, ContactSection, FaqShowcase, PlatformTabs } from '../components/HomeExtras';
import { Band, Reveal, Section, SectionHeader, Surface } from '../components/ui';
import { dashboard, faq, howItWorks } from '../data/home';
import usePageMeta from '../hooks/usePageMeta';

export default function Home() {
  usePageMeta('', 'Olivexar is an AgentOps workspace to plan, document, configure and govern AI agent projects, deployments and execution records.');
  return (
    <>
      <Hero />
      <Surface flush>
        <Band>
          <PlatformCards />
          <FeatureBand />
        </Band>

        <Band dark><PlatformTabs /></Band>

        <Band>
          <Section id="how" labelledBy="how-title">
            <SectionHeader id="how-title" {...howItWorks} />
            <LifecycleTimeline />
          </Section>
        </Band>

        <Band dark>
          <Section id="dashboard" labelledBy="dash-title">
            <SectionHeader id="dash-title" {...dashboard} />
            <Reveal><DashboardPreview /></Reveal>
          </Section>
        </Band>

        <Band><ArchitectureSection /></Band>
        <Band><Testimonials /></Band>

        <Band>
          <Section id="pricing" labelledBy="pricing-title">
            <PricingPlans />
            <div className="mt-8 flex justify-center">
              <Link to="/pricing" className="btn-outline-dark">Compare plans</Link>
            </div>
          </Section>
        </Band>

        <Band dark><FaqShowcase {...faq} /></Band>

        <Band>
          <CtaBox />
          <ContactSection />
        </Band>
      </Surface>
    </>
  );
}
