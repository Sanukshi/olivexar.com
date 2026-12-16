import { PageHero } from '../components/Hero';
import { Reveal, Surface } from '../components/ui';
import { legal } from '../data/company';
import usePageMeta from '../hooks/usePageMeta';

export default function Legal({ doc }) {
  const page = legal[doc];
  const plain = page.title.replace(/\*/g, '');
  usePageMeta(plain, `${plain} for Olivexar Innovations.`);
  return (
    <>
      <PageHero label="Legal" title={page.title} sub={`Last updated: ${page.updated}`} />
      <Surface>
        <div className="wrap pt-16 md:pt-24">
          <Reveal as="article" className="card mx-auto max-w-3xl p-7 md:p-12">
            {page.sections.map((s) => (
              <section key={s.h} className="border-b border-line py-6 first:pt-0 last:border-0 last:pb-0">
                <h2 className="font-display text-xl font-bold">{s.h}</h2>
                <p className="mt-3 text-muted">{s.p}</p>
              </section>
            ))}
          </Reveal>
        </div>
      </Surface>
    </>
  );
}
