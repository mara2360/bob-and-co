import { useEffect, useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from 'react';

/**
 * A small client-side router: clean URLs (/kitchens), real links that still work with
 * middle-click and new tabs, and hash targets (/contact#kitchens, /about#qualifications).
 * vercel.json rewrites every path to index.html so deep links load the app.
 */
const NAV_EVENT = 'bc:navigate';

function subscribe(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  window.addEventListener(NAV_EVENT, onChange);
  return () => {
    window.removeEventListener('popstate', onChange);
    window.removeEventListener(NAV_EVENT, onChange);
  };
}

const getLocation = () => window.location.pathname + window.location.hash;

export function useLocation() {
  const href = useSyncExternalStore(subscribe, getLocation, getLocation);
  const hashAt = href.indexOf('#');
  const rawPath = hashAt === -1 ? href : href.slice(0, hashAt);
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, '').replace(/\.html$/, '').replace(/^\/index$/, '/') : '/';
  return { path, hash: hashAt === -1 ? '' : href.slice(hashAt + 1) };
}

export function navigate(to: string) {
  if (to === getLocation()) {
    scrollToHash(to.split('#')[1] ?? '');
    return;
  }
  window.history.pushState(null, '', to);
  window.dispatchEvent(new Event(NAV_EVENT));
}

export function scrollToHash(hash: string) {
  const target = hash ? document.getElementById(decodeURIComponent(hash)) : null;
  if (target) target.scrollIntoView({ block: 'start' });
  else window.scrollTo({ top: 0 });
}

/** Scroll to the hash target (or the top) whenever the page changes. */
export function useScrollOnNavigate() {
  const { path, hash } = useLocation();
  useEffect(() => {
    // Wait a frame so the new page has rendered before looking for the hash target.
    const id = requestAnimationFrame(() => scrollToHash(hash));
    return () => cancelAnimationFrame(id);
  }, [path, hash]);
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

export function Link({ to, onClick, ...rest }: LinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (rest.target && rest.target !== '_self') return;
    e.preventDefault();
    navigate(to);
  };
  return <a href={to} onClick={handleClick} {...rest} />;
}
