import { PageHero } from '../components/Hero';
import ContactForm from '../components/ContactForm';
import { Accent, Icon, Reveal, Surface } from '../components/ui';
import { contactPage } from '../data/contact';
import { brand, offices } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';

export default function Contact() {
  usePageMeta('Contact', 'Book an Olivexar demo or talk to our team in Sri Lanka and the USA.');
  return (
    <>
      <PageHero label={contactPage.label} title="Book a *demo*" sub={contactPage.sub} />
      <Surface>
        <section aria-labelledby="contact-title" className="wrap grid gap-10 pt-16 md:pt-24 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <Reveal>
            <h2 id="contact-title" className="h2"><Accent text={contactPage.heading} /></h2>
            <p className="mt-4 max-w-md text-muted">{contactPage.sub}</p>
            <ul className="mt-8 space-y-3">
              <li><a href={`mailto:${brand.email}`} className="flex min-h-[44px] items-center gap-3 font-medium hover:text-accent-deep">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white"><Icon name="Mail" className="h-4 w-4" /></span>{brand.email}</a></li>
              <li><a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="flex min-h-[44px] items-center gap-3 font-medium hover:text-accent-deep">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white"><Icon name="Phone" className="h-4 w-4" /></span>{brand.phone}</a></li>
            </ul>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {offices.map((o) => (
                <address key={o.country} className="card p-6 not-italic">
                  <p className="flex items-center gap-2 font-display font-bold"><Icon name="MapPin" className="h-4 w-4 text-accent" />{o.country}</p>
                  <p className="mt-3 text-sm font-medium">{o.entity}</p>
                  <p className="mt-1 text-sm text-muted">{o.address[0]}<br />{o.address[1]}</p>
                  <a href={`tel:${o.phone.replace(/\s/g, '')}`} className="mt-3 inline-flex min-h-[44px] items-center text-sm font-medium hover:text-accent-deep">{o.phone}</a>
                </address>
              ))}
            </div>
          </Reveal>
          <Reveal delay={100}><ContactForm /></Reveal>
        </section>
      </Surface>
    </>
  );
}
