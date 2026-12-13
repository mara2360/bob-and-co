import { useState } from 'react';
import { CtaBand } from '../components/CtaBand';
import { FaqList } from '../components/FaqList';
import { Icon, Stars } from '../components/Icon';
import { Photo } from '../components/Photo';
import { ServiceCard } from '../components/ServiceCard';
import { COMMON_FAQS } from '../data/faqs';
import { REVIEWS, VISIBLE_REVIEWS, type Review } from '../data/reviews';
import { getService } from '../data/services';
import { SITE } from '../data/site';
import { useDocumentMeta } from '../hooks';
import { Link } from '../router';

const HOME_SERVICES = ['kitchens', 'bathrooms', 'basements'] as const;

function ReviewCard({ review, reveal }: { review: Review; reveal: boolean }) {
  const meta = [review.project, review.town, review.note].filter(Boolean).join(' · ');
  return (
    <article className={`review${reveal ? ' reveal' : ''}`}>
      <Stars />
      <span className="sr-only">Rated 5 out of 5 stars.</span>
      <blockquote>“{review.quote}”</blockquote>
      <footer>
        <span className="avatar">{review.name.charAt(0)}</span>
        <span><strong>{review.name}</strong><span>{meta}</span></span>
      </footer>
    </article>
  );
}

function Reviews() {
  const [showAll, setShowAll] = useState(false);
  const toggle = () => {
    setShowAll((s) => !s);
    // Collapsing jumps back to the top of the section so the reader isn't left in empty space.
    if (showAll) document.getElementById('reviews')?.scrollIntoView({ block: 'start' });
  };
  return (
    <section className="section bg-dark" id="reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="section-head center reveal"><h2 id="reviews-title">What homeowners say</h2></div>
        <div className="reviews-top stacked reveal"><span className="score">5 Star Rating</span><Stars /></div>
        <div className="review-grid">
          {REVIEWS.slice(0, VISIBLE_REVIEWS).map((r) => <ReviewCard key={r.name} review={r} reveal />)}
          <div className="review-more" id="more-reviews" hidden={!showAll}>
            {REVIEWS.slice(VISIBLE_REVIEWS).map((r) => <ReviewCard key={r.name} review={r} reveal={false} />)}
          </div>
        </div>
        <div className="reviews-more-btn reveal">
          <button type="button" className="btn btn-outline" aria-expanded={showAll} aria-controls="more-reviews" onClick={toggle}>
            {showAll ? 'Show less' : 'Show all'}
          </button>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  useDocumentMeta(
    'Bob & Co. | Renovations in Minnesota',
    `Bob & Co. handles kitchens, bathrooms, basements, garage builds and flooring across Minnesota. Call ${SITE.phone}.`,
  );
  const kitchen = getService('kitchens')!;

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <Photo photo={kitchen.heroImage} lazy={false} showBadge={false} />
        <div className="hero-shade" />
        <div className="wrap hero-grid">
          <div>
            <h1 id="hero-title">Built around the way you live.</h1>
            <p className="hero-sub">Skilled craftsmanship from a crew that does the work itself, and a direct line to the people building your project.</p>
            <div className="btn-row">
              <Link to="/gallery" className="btn btn-outline-light">View Our Work</Link>
            </div>
          </div>
          <div className="estimate-card reveal">
            <div className="quote-head"><h2>Start Your Project</h2><p>Call us or send your project details online.</p></div>
            <div className="estimate-body">
              <ul className="info-rows">
                <li><Icon name="clock" /><span>{SITE.hoursLong}</span></li>
                <li><Icon name="pin" /><span>Serving {SITE.state}</span></li>
                <li><Icon name="chat" /><span>Talk directly with Bob</span></li>
              </ul>
              <Link to="/contact" className="btn btn-primary">Tell Us About Your Project <Icon name="arrow" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="At a glance">
        <div className="wrap stats">
          <div className="stat"><span className="stat-num">5.0★</span><span className="stat-label">Overall rating</span></div>
          <div className="stat"><span className="stat-num">1-Year</span><span className="stat-label">Labor warranty</span></div>
          <div className="stat"><span className="stat-num">In-House</span><span className="stat-label">Crew</span></div>
          <div className="stat"><span className="stat-num">Direct</span><span className="stat-label">Talk to Bob (Me!)</span></div>
        </div>
      </section>

      <section className="section" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section-head stack reveal">
            <div><h2 id="services-title">Renovation and construction</h2></div>
            <p className="lede">From kitchens, bathrooms and basements to garage builds and flooring.</p>
          </div>
          <div className="svc-grid home-three">
            {HOME_SERVICES.map((slug) => <ServiceCard key={slug} service={getService(slug)!} />)}
          </div>
          <div className="view-all reveal"><Link to="/services" className="btn btn-primary">View all services <Icon name="arrow" /></Link></div>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="about-title">
        <div className="wrap why-grid">
          <div className="why-media reveal">
            <Photo
              className="crew-photo"
              photo={{ src: '/assets/projects/bc-crew.jpg', alt: 'The Bob & Co. crew, nine people in work jackets and hoodies, standing in front of a house under construction' }}
            />
            <div className="why-badge"><strong style={{ textTransform: 'uppercase' }}>Our in-house crew</strong><span>No third parties</span></div>
          </div>
          <div className="reveal">
            <h2 id="about-title">One crew, start to finish</h2>
            <p className="lede" style={{ marginTop: '18px' }}>We handle most of our work in-house, so quality doesn't change hands halfway through and your schedule doesn't depend on someone else's calendar.</p>
            <ul className="feature-list">
              <li><span className="ic"><Icon name="chat" /></span><div><h3>Talk directly with Bob</h3><p>The people you call are the people running your project.</p></div></li>
              <li><span className="ic"><Icon name="shield" /></span><div><h3>1-year labor warranty</h3><p>We stand behind our work after the project is done.</p></div></li>
              <li><span className="ic"><Icon name="ruler" /></span><div><h3>Craftsmanship up close</h3><p>Tight joints, straight lines and finishes that hold up.</p></div></li>
            </ul>
            <div className="btn-row">
              <Link to="/about" className="btn btn-primary">About us <Icon name="arrow" /></Link>
              <Link to="/about#qualifications" className="btn btn-outline">Our qualifications</Link>
            </div>
          </div>
        </div>
      </section>

      <Reviews />

      <section className="section bg-white" aria-labelledby="area-title">
        <div className="wrap">
          <div className="reveal area-solo">
            <h2 id="area-title">Serving the {SITE.area}</h2>
            <p className="lede" style={{ marginTop: '16px' }}>We work with homeowners across the Twin Cities metro. Not sure if we come out your way? Call us or send your project details and ask.</p>
            <ul className="info-rows" style={{ margin: '24px 0 0' }}>
              <li><Icon name="pin" /><span>Minneapolis, St. Paul and the surrounding {SITE.area}</span></li>
              <li><Icon name="clock" /><span>{SITE.hoursLong}</span></li>
              <li><Icon name="phone" /><span><a href={`tel:${SITE.tel}`}>{SITE.phone}</a></span></li>
            </ul>
            <Link to="/contact" className="btn btn-primary" style={{ marginTop: '30px' }}>Tell Us About Your Project</Link>
          </div>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="section-head center reveal"><h2 id="faq-title">Common questions</h2></div>
          <FaqList faqs={COMMON_FAQS} />
          <div className="view-all reveal"><Link to="/gallery" className="btn btn-primary">View Gallery</Link></div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
