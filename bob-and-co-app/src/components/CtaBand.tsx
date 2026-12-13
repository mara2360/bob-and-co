import { SITE } from '../data/site';
import { Link } from '../router';
import { Icon } from './Icon';

/** The closing call-to-action band. `service` pre-selects that service on the contact form. */
export function CtaBand({ service }: { service?: string }) {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="wrap cta-inner">
        <div>
          <h2 id="cta-title">Ready to talk about your project?</h2>
          <p>Tell us what you'd like to change and we'll set up a time to walk through the space.</p>
        </div>
        <div className="cta-actions">
          <a className="call-link" href={`tel:${SITE.tel}`}><Icon name="phone" />{SITE.phone}</a>
          <Link to={service ? `/contact#${service}` : '/contact'} className="btn btn-primary">
            Tell Us About Your Project <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
