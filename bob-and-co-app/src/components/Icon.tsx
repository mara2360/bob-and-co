export type IconName =
  | 'camera' | 'check' | 'check-circle' | 'star' | 'phone' | 'clock' | 'pin' | 'shield' | 'arrow'
  | 'upload' | 'plus' | 'lock' | 'crew' | 'chat' | 'ruler' | 'badge' | 'ig' | 'fb' | 'houzz'
  | 'google' | 'mail' | 'tag' | 'award' | 'doc' | 'calendar';

/** A decorative icon from the sprite. Hidden from screen readers; the text next to it carries the meaning. */
export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}

export function Stars() {
  return (
    <span className="stars" aria-hidden="true">
      <Icon name="star" /><Icon name="star" /><Icon name="star" /><Icon name="star" /><Icon name="star" />
    </span>
  );
}
