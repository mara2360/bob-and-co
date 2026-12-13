import { CtaBand } from '../components/CtaBand';
import { Icon } from '../components/Icon';
import { HeroActions, PageHero } from '../components/PageHero';
import { ServiceCard } from '../components/ServiceCard';
import { getService, SERVICES } from '../data/services';
import { useDocumentMeta } from '../hooks';
import { Link } from '../router';

const ALSO_AVAILABLE = ['Handyman services', 'Wood fence installation', 'Decks & porches', 'Interior door installation'];

export function ServicesPage() {
  useDocumentMeta('Services | Bob & Co.', 'Kitchens, bathrooms, basements, garage builds and flooring across Minnesota.');
  return (
    <>
      <PageHero
        image={getService('kitchens')!.heroImage}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        title="Services"
        lede="From a full kitchen remodel to a single run of new trim, our crew handles the work itself. That means fewer handoffs, steadier schedules and one person to call with questions."
      >
        <HeroActions />
      </PageHero>

      <section className="section" aria-labelledby="svc-tabs-title">
        <div className="wrap">
          <div className="section-head center reveal">
            <h2 id="svc-tabs-title">What we do</h2>
            <p className="lede">Kitchens, bathrooms, basements, garage builds and flooring, all handled by our own crew.</p>
          </div>
          <div className="svc-grid five">
            {SERVICES.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
          <div className="also-list reveal">
            <b>Also available:</b>
            {ALSO_AVAILABLE.map((a) => <span className="chip" key={a}>{a}</span>)}
            <Link to="/contact#other" className="arrow-link" style={{ marginLeft: 'auto' }}>Ask about it <Icon name="arrow" /></Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
