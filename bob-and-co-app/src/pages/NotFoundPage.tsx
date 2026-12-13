import { CtaBand } from '../components/CtaBand';
import { PageHero } from '../components/PageHero';
import { getService } from '../data/services';
import { useDocumentMeta } from '../hooks';
import { Link } from '../router';

export function NotFoundPage() {
  useDocumentMeta('Page not found | Bob & Co.');
  return (
    <>
      <PageHero
        image={getService('kitchens')!.heroImage}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Page not found' }]}
        title="We couldn't find that page"
        lede="The link may be old or mistyped. Try one of these instead."
        pills={[]}
      >
        <div className="btn-row">
          <Link to="/" className="btn btn-accent">Go to the home page</Link>
          <Link to="/services" className="btn btn-outline-light">See our services</Link>
        </div>
      </PageHero>
      <CtaBand />
    </>
  );
}
