import { CtaBand } from '../components/CtaBand';
import { FaqList } from '../components/FaqList';
import { Icon, type IconName } from '../components/Icon';
import { HeroActions, PageHero } from '../components/PageHero';
import { Photo } from '../components/Photo';
import { COMMON_FAQS } from '../data/faqs';
import { useDocumentMeta } from '../hooks';

const VALUES: { icon: IconName; title: string; text: string }[] = [
  { icon: 'chat', title: 'Clear communication', text: 'Bob on the phone, regular updates, and straight answers about schedule and budget.' },
  { icon: 'ruler', title: 'Careful craftsmanship', text: "Tight joints, straight lines and finishes that hold up, because we'd rather do it right than do it twice." },
  { icon: 'shield', title: 'Work we stand behind', text: 'A clear estimate up front and a 1-year warranty on labor after the project is done.' },
];

const QUALIFICATIONS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'chat', title: 'Direct contact', text: 'You’ll talk directly with Bob, from the first walkthrough to the final one.' },
  { icon: 'shield', title: '1-year labor warranty', text: 'Our labor is covered by a 1-year warranty.' },
  { icon: 'star', title: '5.0 overall rating', text: 'Five-star feedback from the homeowners we work with.' },
  { icon: 'crew', title: 'In-house crew', text: 'Framing, carpentry, flooring and painting are handled by our own team.' },
  { icon: 'badge', title: 'Licensed', text: 'Licensed residential building contractor in the state of Minnesota. License details are available on request.' },
  { icon: 'doc', title: 'Insured', text: 'Covered by general liability and workers’ compensation insurance. We’re happy to send a certificate of insurance before work starts.' },
  { icon: 'award', title: 'Certifications & training', text: 'EPA Lead-Safe Certified for work in older homes, plus manufacturer training on the flooring and epoxy systems we install.' },
  { icon: 'calendar', title: 'Experience', text: 'Running Bob & Co. since 2012, after 15 years in the trades before that.' },
];

export function AboutPage() {
  useDocumentMeta('About Us | Bob & Co.', 'About Bob & Co., a renovation and construction company serving Minnesota. 1-year labor warranty, 5.0 rating.');
  return (
    <>
      <PageHero
        image={{ src: '/assets/projects/bc-living-after.jpg', alt: 'Restored living room with fresh gray walls, white crown molding, recessed lights and a painted brick fireplace' }}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
        title="Hands-on builders. Straight answers."
        lede="Bob & Co. is a renovation and construction company serving Minnesota. We do the work ourselves and keep you in the loop from first walkthrough to final walkthrough."
      >
        <HeroActions />
      </PageHero>

      <section className="section" aria-labelledby="story-title">
        <div className="wrap story-grid">
          <div className="reveal">
            <Photo
              className="crew-work"
              photo={{ src: '/assets/projects/bc-crew-flooring.jpg', alt: 'The Bob & Co. crew installing dark plank flooring, with two installers kneeling on the floor while teammates bring planks and check plans' }}
            />
          </div>
          <div className="reveal">
            <h2 id="story-title">Built on doing the work ourselves</h2>
            <p className="lede" style={{ marginTop: '18px' }}>
              I started Bob &amp; Co. <span className="ph">in 2012, after 15 years in the trades framing houses and running finish crews around the Twin Cities. I wanted a company where the people who plan a project are the same people who build it, and where homeowners always know who to call. My favorite jobs are the ones that change how a family uses their home, like a dark basement that becomes the room everyone wants to be in.</span>
            </p>
            <p>Today we handle most of our work in-house: framing, carpentry, flooring and painting. Quality doesn't change hands halfway through, and your schedule doesn't depend on someone else's calendar.</p>
            <p>On every project you’ll talk directly with Bob, get a clear estimate before work begins, and hear from us regularly while we build.</p>
          </div>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="values-title">
        <div className="wrap">
          <div className="section-head center reveal"><h2 id="values-title">What you can expect</h2></div>
          <div className="values">
            {VALUES.map((v) => (
              <div className="p-step reveal" key={v.title}><span className="p-num"><Icon name={v.icon} /></span><h3>{v.title}</h3><p>{v.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-dark" id="qualifications" aria-labelledby="qual-title">
        <div className="wrap">
          <div className="section-head center reveal">
            <h2 id="qual-title">Licensed, insured and backed by our work</h2>
            <p className="lede">The credentials behind every Bob &amp; Co. project.</p>
          </div>
          <div className="qual-grid">
            {QUALIFICATIONS.map((q) => (
              <div className="qual reveal" key={q.title}><span className="ic"><Icon name={q.icon} /></span><h3>{q.title}</h3><p>{q.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="section-head center reveal"><h2 id="faq-title">Common questions</h2></div>
          <FaqList faqs={COMMON_FAQS} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
