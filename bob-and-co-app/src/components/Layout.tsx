import { useEffect, useRef, useState, type FocusEvent, type ReactNode } from 'react';
import { SERVICES } from '../data/services';
import { SITE } from '../data/site';
import { useRevealOnScroll } from '../hooks';
import { Link, useLocation, useScrollOnNavigate } from '../router';
import { Icon } from './Icon';
import { Sprite } from './Sprite';

function TopBar() {
  return (
    <div className="topbar">
      <div className="wrap topbar-inner">
        <div className="topbar-items">
          <span><Icon name="pin" />Serving the {SITE.area}</span>
          <span className="hide-sm"><Icon name="clock" />{SITE.hoursShort}</span>
        </div>
        <a className="topbar-phone" href={`tel:${SITE.tel}`}><Icon name="phone" />{SITE.phone}</a>
      </div>
    </div>
  );
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="brand" aria-label={`${SITE.name} — home`}>
      <img
        className={`brand-mark${light ? ' footer-mark' : ''}`}
        src={light ? '/assets/logo-bc-mark-light-v2.png' : '/assets/logo-bc-mark-v2.png'}
        alt="" width={512} height={512}
      />
      <span className={`brand-word${light ? ' light' : ''}`} aria-hidden="true">Bob<span className="amp">&amp;</span>Co.</span>
    </Link>
  );
}

const PAGES = [
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

function Header() {
  const { path } = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Esc hides the Services dropdown without moving the pointer (WCAG 1.4.13).
  const [subClosed, setSubClosed] = useState(false);
  const servicesActive = path === '/services' || SERVICES.some((s) => path === `/${s.slug}`);

  // The mobile menu sits below the header; keep its top edge in step as the page scrolls.
  const setNavTop = () => {
    const bottom = headerRef.current?.getBoundingClientRect().bottom ?? 0;
    document.documentElement.style.setProperty('--nav-top', `${Math.max(0, bottom)}px`);
  };

  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
    if (open) setNavTop();
  }, [open]);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    const onScroll = () => { setScrolled(window.scrollY > 50); if (document.body.classList.contains('nav-open')) setNavTop(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); setSubClosed(true); } };
    const onResize = () => { if (window.innerWidth > 960) setOpen(false); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const current = (to: string) => (path === to ? 'page' : undefined);

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`} ref={headerRef}>
      <div className="wrap header-inner">
        <Brand />
        <button className="nav-toggle" type="button" aria-expanded={open} aria-controls="site-nav" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          <svg className="icon-open" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          <svg className="icon-close" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <nav className="nav" id="site-nav" aria-label="Main">
          <ul className="nav-links">
            <li><Link to="/" aria-current={current('/')}>Home</Link></li>
            <li
              className={`has-sub${subClosed ? ' sub-closed' : ''}`}
              onMouseLeave={() => setSubClosed(false)}
              onBlur={(e: FocusEvent<HTMLLIElement>) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setSubClosed(false); }}
            >
              <Link to="/services" aria-current={servicesActive ? 'page' : undefined}>Services</Link>
              <ul className="sub">
                {SERVICES.map((s) => (
                  <li key={s.slug}><Link to={`/${s.slug}`} aria-current={current(`/${s.slug}`)}>{s.name}</Link></li>
                ))}
              </ul>
            </li>
            {PAGES.map((p) => <li key={p.to}><Link to={p.to} aria-current={current(p.to)}>{p.label}</Link></li>)}
          </ul>
          <a className="header-phone" href={`tel:${SITE.tel}`}>
            <span className="ic"><Icon name="phone" /></span>
            <span><small>Call us</small><strong>{SITE.phone}</strong></span>
          </a>
          <Link to="/contact" className="btn btn-primary">Tell Us About Your Project</Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand light />
            <div className="socials">
              <a href={SITE.instagramUrl} target="_blank" rel="noopener" aria-label={`Instagram ${SITE.instagramHandle}`}><Icon name="ig" /></a>
            </div>
          </div>
          <div>
            <h2 className="footer-h">Services</h2>
            <ul>{SERVICES.map((s) => <li key={s.slug}><Link to={`/${s.slug}`}>{s.name}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className="footer-h">Company</h2>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/about#qualifications">Qualifications</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="footer-h">Contact</h2>
            <ul>
              <li><a href={`tel:${SITE.tel}`}>{SITE.phone}</a></li>
              <li>Serving the {SITE.area}</li>
            </ul>
          </div>
          <div>
            <h2 className="footer-h">Hours</h2>
            <ul>
              <li>Monday–Friday</li>
              <li>9:00 AM – 6:00 PM</li>
              <li>Saturday &amp; Sunday: Closed</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {SITE.name} All rights reserved.</span>
          <span>Serving {SITE.state}</span>
        </div>
      </div>
    </footer>
  );
}

function MobileBar() {
  return (
    <div className="mobile-bar">
      <a className="btn btn-outline" href={`tel:${SITE.tel}`} style={{ flex: '0 0 auto' }} aria-label={`Call ${SITE.name} at ${SITE.phone}`}>
        <Icon name="phone" />Call
      </a>
      <Link to="/contact" className="btn btn-primary">Tell Us About Your Project</Link>
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { path } = useLocation();
  useScrollOnNavigate();
  useRevealOnScroll(path);
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Sprite />
      <TopBar />
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
      <MobileBar />
    </>
  );
}
