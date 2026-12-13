import { CtaBand } from '../components/CtaBand';
import { FaqList } from '../components/FaqList';
import { Icon } from '../components/Icon';
import { PageHero } from '../components/PageHero';
import { Photo } from '../components/Photo';
import { getService, type Service } from '../data/services';
import { SITE } from '../data/site';
import { useDocumentMeta } from '../hooks';
import { Link } from '../router';

/** One template for every service page; the content comes from src/data/services.ts. */
export function ServicePage({ service }: { service: Service }) {
  useDocumentMeta(service.title, service.description);
  const contactLink = `/contact#${service.slug}`;

  return (
    <>
      <PageHero
        image={service.heroImage}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: service.name }]}
        title={service.name}
        lede={service.lede}
      />

      <section className="section" aria-labelledby="svc-title">
        <div className="wrap svc-intro">
          <div className="reveal">
            <h2 id="svc-title">{service.introTitle}</h2>
            <p className="lede" style={{ marginTop: '18px' }}>{service.introText}</p>
            <ul className="included">
              {service.included.map((item) => <li key={item}><Icon name="check" />{item}</li>)}
            </ul>
            <div className="btn-row" style={{ alignItems: 'center', gap: '14px 22px' }}>
              <Link to={contactLink} className="btn btn-primary">{service.startLabel} <Icon name="arrow" /></Link>
              <a className="call-link" style={{ color: 'var(--primary)' }} href={`tel:${SITE.tel}`}><Icon name="phone" />{SITE.phone}</a>
            </div>
          </div>
          <div className="room-media reveal">
            {service.media.map((p) => <Photo key={p.src} photo={p} />)}
          </div>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="work-title">
        <div className="wrap">
          <div className={`section-head ${service.workNote ? 'split' : 'stack'} reveal`}>
            <div><h2 id="work-title">{service.workTitle}</h2></div>
            <p className={service.workNote ? 'lede' : undefined}>
              {service.workNote && `${service.workNote} `}
              <Link to="/gallery" className="arrow-link">Full gallery <Icon name="arrow" /></Link>
            </p>
          </div>
          <div className={`strip${service.stripFour ? ' four' : ''} reveal`}>
            {service.work.map((p, i) => <Photo key={`${p.src}-${i}`} photo={p} />)}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="section-head center reveal"><h2 id="faq-title">{service.faqTitle}</h2></div>
          <FaqList faqs={service.faqs} />
        </div>
      </section>

      <section className="section bg-white" style={{ paddingTop: 'clamp(56px,6vw,80px)', paddingBottom: 'clamp(56px,6vw,80px)' }} aria-labelledby="rel-title">
        <div className="wrap">
          <div className="section-head reveal" style={{ marginBottom: '24px' }}>
            <h2 id="rel-title" style={{ fontSize: 'clamp(1.8rem,3vw,2.4rem)' }}>{service.relatedTitle}</h2>
          </div>
          <div className="related reveal">
            {service.related.map((slug) => {
              const r = getService(slug)!;
              return <Link key={slug} to={`/${slug}`}>{r.name}<Icon name="arrow" /></Link>;
            })}
          </div>
        </div>
      </section>

      <CtaBand service={service.slug} />
    </>
  );
}
