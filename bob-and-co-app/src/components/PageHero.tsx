import type { ReactNode } from 'react';
import type { Photo as PhotoData } from '../data/services';
import { SITE } from '../data/site';
import { Link } from '../router';
import { Icon, type IconName } from './Icon';
import { Photo } from './Photo';

type Crumb = { label: string; to?: string };
type Pill = { icon: IconName; label: string };

export const STANDARD_PILLS: Pill[] = [
  { icon: 'shield', label: '1-year labor warranty' },
  { icon: 'star', label: '5.0 overall rating' },
  { icon: 'pin', label: SITE.state },
];

type Props = {
  image: PhotoData;
  crumbs: Crumb[];
  title: string;
  lede: string;
  pills?: Pill[];
  /** Buttons or links under the lede. */
  children?: ReactNode;
};

/** The dark photo banner at the top of every inner page. */
export function PageHero({ image, crumbs, title, lede, pills = STANDARD_PILLS, children }: Props) {
  return (
    <section className="page-hero small" aria-labelledby="page-title">
      <Photo photo={image} lazy={false} showBadge={false} />
      <div className="hero-shade" />
      <div className="wrap page-hero-inner" style={{ paddingLeft: 'var(--gutter)', paddingRight: 'var(--gutter)' }}>
        <p className="crumbs">
          {crumbs.map((c, i) => (
            <span key={c.label}>
              {i > 0 && ' / '}
              {c.to ? <Link to={c.to}>{c.label}</Link> : c.label}
            </span>
          ))}
        </p>
        <h1 id="page-title">{title}</h1>
        <p>{lede}</p>
        {children}
        {pills.length > 0 && (
          <div className="hero-pills">
            {pills.map((p) => (
              <span className="hero-pill" key={p.label}><Icon name={p.icon} />{p.label}</span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/** "Tell Us About Your Project" plus the phone link, used in several page heroes. */
export function HeroActions() {
  return (
    <div className="btn-row" style={{ alignItems: 'center', gap: '14px 24px' }}>
      <Link to="/contact" className="btn btn-accent">Tell Us About Your Project <Icon name="arrow" /></Link>
      <a className="call-link" href={`tel:${SITE.tel}`}><Icon name="phone" />{SITE.phone}</a>
    </div>
  );
}
