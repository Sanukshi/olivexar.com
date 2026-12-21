import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { brand, navLinks } from '../data/site';
import { Icon, Logo } from './ui';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname, hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // Scroll-spy: on the landing page, track which section is on screen.
  const onHome = pathname === '/';
  const [current, setCurrent] = useState('top');
  useEffect(() => {
    if (!onHome) return;
    const ids = navLinks.flatMap((l) => l.sections || []);
    const spy = () => {
      const line = window.innerHeight * 0.35;
      let found = 'top';
      let best = -Infinity;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= line && top > best) { best = top; found = id; }
      }
      // At the very bottom, the last section wins.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) found = 'contact';
      setCurrent(found);
    };
    spy();
    window.addEventListener('scroll', spy, { passive: true });
    window.addEventListener('resize', spy);
    return () => { window.removeEventListener('scroll', spy); window.removeEventListener('resize', spy); };
  }, [onHome]);

  const isActive = (l) => (onHome ? (l.sections || []).includes(current) : l.to !== '/' && pathname.startsWith(l.to));

  // On Home, links scroll to their section; elsewhere they open the page.
  const hrefFor = (l) => (onHome && l.sections ? (l.to === '/' ? '/' : `/#${l.sections[0]}`) : l.to);
  const onNavClick = (e, l) => {
    if (!onHome || !l.sections) return;
    const el = document.getElementById(l.sections[0]);
    if (!el) return;
    e.preventDefault();
    setOpen(false);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (l.sections[0] === 'top') window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    window.history.replaceState(null, '', hrefFor(l));
  };

  const solid = scrolled || open;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? 'bg-ink/90 backdrop-blur-md' : 'bg-transparent'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <nav aria-label="Main" className="wrap flex h-[72px] items-center justify-between gap-6">
        <Logo showText={false} />
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.label}>
              <NavLink
                to={hrefFor(l)}
                onClick={(e) => onNavClick(e, l)}
                aria-current={isActive(l) ? (onHome ? 'location' : 'page') : undefined}
                className={() => `relative flex min-h-[44px] items-center px-3 text-sm transition hover:text-white after:absolute after:inset-x-3 after:bottom-2 after:h-0.5 after:rounded after:bg-accent after:transition-transform after:duration-300 ${isActive(l) ? 'text-white after:scale-x-100' : 'text-white/80 after:scale-x-0'}`}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4">
          <Link to="/product" className="btn-outline-light hidden sm:inline-flex">Explore Product</Link>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'X' : 'Menu'} />
          </button>
        </div>
      </nav>
      <div id="mobile-menu" hidden={!open} className="border-t border-white/10 bg-ink lg:hidden">
        <ul className="wrap flex flex-col py-4">
          {navLinks.map((l) => (
            <li key={l.label}>
              <NavLink to={hrefFor(l)} onClick={(e) => onNavClick(e, l)}
                aria-current={isActive(l) ? (onHome ? 'location' : 'page') : undefined}
                className={() => `flex min-h-[48px] items-center border-b border-white/10 text-base ${isActive(l) ? 'text-accent' : 'text-white'}`}>
                {l.label}
              </NavLink>
            </li>
          ))}
          <li className="pt-5"><Link to="/product" className="btn-primary w-full">Explore Product</Link></li>
        </ul>
      </div>
    </header>
  );
}
