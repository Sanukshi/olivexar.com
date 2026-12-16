import { Link } from 'react-router-dom';
import { brand, footerColumns, offices, socials } from '../data/site';
import { Icon, Logo } from './ui';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-white/75">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm">{brand.tagline}</p>
          <ul className="mt-6 flex gap-2" aria-label="Social media">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} aria-label={s.label} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-accent hover:text-accent">
                  <Icon name={s.icon} className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-white/60">{brand.founded}</p>
        </div>
        {footerColumns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="font-display text-sm font-bold text-white">{col.title}</h2>
            <ul className="mt-4 space-y-1 text-sm">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="inline-flex min-h-[36px] items-center hover:text-accent">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="wrap grid gap-4 border-t border-white/10 py-10 md:grid-cols-2">
        {offices.map((o) => (
          <address key={o.country} className="not-italic text-sm">
            <p className="font-display font-bold text-white">{o.country} · <span className="font-normal text-white/75">{o.entity}</span></p>
            <p className="mt-1">{o.address.join(', ')}</p>
            <a href={`tel:${o.phone.replace(/\s/g, '')}`} className="mt-1 inline-block hover:text-accent">{o.phone}</a>
          </address>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Olivexar Innovations. All rights reserved.</p>
          <ul className="flex gap-6">
            <li><Link to="/privacy" className="hover:text-accent">Privacy</Link></li>
            <li><Link to="/terms" className="hover:text-accent">Terms</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
