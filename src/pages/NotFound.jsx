import { Link } from 'react-router-dom';
import { HeroNodes } from '../components/Hero';
import { Accent } from '../components/ui';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found', 'The page you were looking for could not be found.');
  return (
    <section aria-labelledby="nf-title" className="relative isolate overflow-hidden bg-ink">
      <HeroNodes className="absolute -right-6 top-24 w-[300px] opacity-50" />
      <div className="wrap flex min-h-[80vh] flex-col items-center justify-center py-32 text-center">
        <p className="font-display text-7xl font-extrabold text-accent md:text-9xl">404</p>
        <h1 id="nf-title" className="mt-4 font-display text-4xl font-extrabold uppercase tracking-tight text-white md:text-6xl">
          <Accent text="This agent went *off track*" accentClass="font-medium italic text-accent" />
        </h1>
        <p className="mt-5 max-w-md text-white/75">The page you're looking for doesn't exist or has moved.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn-primary">Back to home</Link>
          <Link to="/contact" className="btn-outline-light">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
