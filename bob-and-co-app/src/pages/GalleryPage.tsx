import { useState } from 'react';
import { CtaBand } from '../components/CtaBand';
import { Icon } from '../components/Icon';
import { PageHero } from '../components/PageHero';
import { Photo } from '../components/Photo';
import { GALLERY } from '../data/gallery';
import { getService, SERVICES } from '../data/services';
import { SITE, type ServiceSlug } from '../data/site';
import { useDocumentMeta } from '../hooks';

type Filter = 'all' | ServiceSlug;

export function GalleryPage() {
  useDocumentMeta('Gallery | Bob & Co.', 'Photos of kitchen, bathroom, basement, garage and flooring projects by Bob & Co. across Minnesota.');
  const [filter, setFilter] = useState<Filter>('all');
  const filters: { id: Filter; label: string }[] = [{ id: 'all', label: 'All' }, ...SERVICES.map((s) => ({ id: s.slug, label: s.name }))];

  return (
    <>
      <PageHero
        image={getService('kitchens')!.heroImage}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
        title="Our work"
        lede="A look at our kitchens, bathrooms, basements, garages and flooring. Filter by service to see similar projects."
        pills={[]}
      />

      <section className="section" aria-label="Project photos">
        <div className="wrap">
          <div className="filters reveal" role="group" aria-label="Filter by service">
            {filters.map((f) => (
              <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</button>
            ))}
          </div>
          <div className="gallery">
            {GALLERY.map((item) => (
              <figure
                key={item.photo.src}
                className={`g-item${item.tall ? ' tall' : ''}`}
                hidden={filter !== 'all' && filter !== item.service}
              >
                <Photo photo={item.photo} />
                <figcaption><b>{getService(item.service)!.name}</b></figcaption>
              </figure>
            ))}
          </div>
          <div className="insta-band reveal">
            <div>
              <h2 className="insta-h">See our latest projects on Instagram</h2>
              <p>Progress shots and finished rooms, posted as we build.</p>
            </div>
            <a className="btn btn-accent" href={SITE.instagramUrl} target="_blank" rel="noopener"><Icon name="ig" />{SITE.instagramHandle}</a>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
