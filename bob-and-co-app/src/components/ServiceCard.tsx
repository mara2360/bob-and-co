import type { Service } from '../data/services';
import { Link } from '../router';
import { Icon } from './Icon';
import { Photo } from './Photo';

export function ServiceCard({ service }: { service: Service }) {
  const { card } = service;
  return (
    <Link to={`/${service.slug}`} className="svc-card reveal">
      <Photo photo={{ ...card.image, badge: 'After' }} />
      <div className="tile-body">
        <h3>{card.title}</h3>
        <p>{card.text}</p>
        <span className="arrow-link">{card.linkLabel} <Icon name="arrow" /></span>
      </div>
    </Link>
  );
}
