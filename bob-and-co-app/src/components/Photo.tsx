import type { Photo as PhotoData } from '../data/services';

type Props = {
  photo: PhotoData;
  className?: string;
  /** Lazy-load images below the fold; the first image on a page loads right away. */
  lazy?: boolean;
  /** Show the Before/After label. */
  showBadge?: boolean;
};

export function Photo({ photo, className, lazy = true, showBadge = true }: Props) {
  return (
    <div className={`photo${className ? ` ${className}` : ''} has-img`}>
      <img src={photo.src} alt={photo.alt} loading={lazy ? 'lazy' : undefined} />
      {showBadge && photo.badge && <span className="photo-badge">{photo.badge}</span>}
    </div>
  );
}
