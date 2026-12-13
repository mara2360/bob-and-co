import { useEffect, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from 'react';
import { Icon } from '../components/Icon';
import { PageHero } from '../components/PageHero';
import { CONTACT_EMAIL, FORM_ENDPOINT, SITE } from '../data/site';
import { useDocumentMeta, useInView } from '../hooks';
import { useLocation } from '../router';

/** Links like /contact#kitchens pre-select that service. */
const SERVICE_FROM_HASH: Record<string, string> = {
  kitchens: 'Kitchens', bathrooms: 'Bathrooms', basements: 'Basements', flooring: 'Flooring',
  'garage-builds': 'Garage build', other: 'Something else',
};
const SERVICE_OPTIONS = ['Kitchens', 'Bathrooms', 'Basements', 'Garage build', 'Flooring', 'Several of these', 'Something else'];

type FieldName = 'name' | 'phone' | 'email' | 'address' | 'service' | 'description';
type Outcome = 'sent' | 'mailto' | 'error' | 'preview';

function check(name: FieldName, value: string) {
  const v = value.trim();
  if (!v) return false;
  if (name === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  if (name === 'phone') return v.replace(/\D/g, '').length >= 10;
  return true;
}

const HOURS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export function ContactPage() {
  useDocumentMeta('Contact | Bob & Co.', `Contact Bob & Co., serving Minnesota. Call ${SITE.phone} or send your project details.`);
  const { hash } = useLocation();
  const formRef = useRef<HTMLFormElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const cardInView = useInView(cardRef);
  const [invalid, setInvalid] = useState<Set<FieldName>>(new Set());
  const [files, setFiles] = useState<string[]>([]);
  const [dragging, setDragging] = useState(false);
  const [sending, setSending] = useState(false);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [firstName, setFirstName] = useState('');

  useEffect(() => {
    const service = SERVICE_FROM_HASH[hash];
    const select = formRef.current?.elements.namedItem('service') as HTMLSelectElement | null;
    if (service && select) select.value = service;
  }, [hash]);

  const field = (name: FieldName) => ({
    'aria-invalid': invalid.has(name) || undefined,
    onInput: () => setInvalid((prev) => { const next = new Set(prev); next.delete(name); return next; }),
  });
  const fieldClass = (name: FieldName, full = false) => `field${full ? ' full' : ''}${invalid.has(name) ? ' invalid' : ''}`;

  const finish = (mode: Outcome, form: HTMLFormElement) => {
    setFirstName(String(new FormData(form).get('name') ?? '').trim().split(' ')[0]);
    setOutcome(mode);
    requestAnimationFrame(() => cardRef.current?.scrollIntoView({ block: 'start' }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const bad = (['name', 'phone', 'email', 'address', 'service', 'description'] as FieldName[])
      .filter((n) => !check(n, String(data.get(n) ?? '')));
    setInvalid(new Set(bad));
    if (bad.length) {
      (form.elements.namedItem(bad[0]) as HTMLElement | null)?.focus();
      return;
    }

    if (FORM_ENDPOINT) {
      setSending(true);
      try {
        const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        finish(res.ok ? 'sent' : 'error', form);
      } catch {
        finish('error', form);
      } finally {
        setSending(false);
      }
      return;
    }

    if (CONTACT_EMAIL) {
      const v = (k: string) => String(data.get(k) ?? '');
      const body = `Name: ${v('name')}\nEmail: ${v('email')}\nPhone: ${v('phone')}\nProject address: ${v('address')}\nService: ${v('service')}\nBest way to reach me: ${v('contact_pref')}\n\nProject description:\n${v('description')}`;
      const subject = `Project inquiry — ${v('service')} — ${v('name')}`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      finish('mailto', form);
      return;
    }

    finish('preview', form);
  };

  const reset = () => {
    formRef.current?.reset();
    setFiles([]);
    setInvalid(new Set());
    setOutcome(null);
  };

  const dragProps = {
    onDragEnter: () => setDragging(true),
    onDragOver: () => setDragging(true),
    onDragLeave: () => setDragging(false),
    onDrop: (_: DragEvent) => setDragging(false),
  };

  return (
    <>
      <PageHero
        image={{ src: '/assets/projects/bc-living-after.jpg', alt: 'Restored living room with fresh gray walls, white crown molding, recessed lights and a painted brick fireplace' }}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        title="Tell us about your project"
        lede="Send us a few details and we’ll get back to you to set up a time to talk through your project. Prefer to talk now? Give us a call."
        pills={[{ icon: 'clock', label: SITE.hoursShort }, { icon: 'pin', label: SITE.state }]}
      />

      <section className="section" aria-label="Contact form and details">
        <div className="wrap contact-grid">
          <div className={`quote-card reveal${cardInView ? ' in' : ''}${outcome ? ' sent' : ''}`} id="inquiry" ref={cardRef}>
            <div className="quote-head"><h2>Project details</h2><p>Takes about two minutes. Fields marked * are required.</p></div>
            <div className="quote-body">
              <form id="inquiry-form" noValidate ref={formRef} onSubmit={onSubmit}>
                <input type="hidden" name="_subject" value="New project inquiry from the website" />
                <div className="form-grid">
                  <div className={fieldClass('name')}><label htmlFor="f-name">Name *</label><input id="f-name" aria-describedby="f-name-err" name="name" type="text" autoComplete="name" required {...field('name')} /><span className="err" id="f-name-err">Please add your name.</span></div>
                  <div className={fieldClass('phone')}><label htmlFor="f-phone">Phone *</label><input id="f-phone" aria-describedby="f-phone-err" name="phone" type="tel" autoComplete="tel" inputMode="tel" required {...field('phone')} /><span className="err" id="f-phone-err">Please add a phone number.</span></div>
                  <div className={fieldClass('email', true)}><label htmlFor="f-email">Email *</label><input id="f-email" aria-describedby="f-email-err" name="email" type="email" autoComplete="email" inputMode="email" required {...field('email')} /><span className="err" id="f-email-err">Please add a valid email.</span></div>
                  <div className={fieldClass('address', true)}><label htmlFor="f-address">Project address *</label><input id="f-address" aria-describedby="f-address-err" name="address" type="text" autoComplete="street-address" placeholder="Street address, city, ZIP" required {...field('address')} /><span className="err" id="f-address-err">Where is the project?</span></div>
                  <div className={fieldClass('service')}>
                    <label htmlFor="f-service">Service *</label>
                    <select id="f-service" aria-describedby="f-service-err" name="service" required defaultValue="" {...field('service')} onChange={field('service').onInput}>
                      <option value="">Choose one</option>
                      {SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                    </select>
                    <span className="err" id="f-service-err">Please choose a service.</span>
                  </div>
                  <div className="field"><label htmlFor="f-pref">Best way to reach you</label><select id="f-pref" name="contact_pref"><option>Phone call</option><option>Text message</option><option>Email</option></select></div>
                  <div className={fieldClass('description', true)}><label htmlFor="f-desc">Description of the job *</label><textarea id="f-desc" aria-describedby="f-desc-err" name="description" placeholder="What would you like done? Include room sizes, what you'd like to change, and when you're hoping to start." required {...field('description')} /><span className="err" id="f-desc-err">A few sentences is plenty.</span></div>
                  <div className="field full">
                    <span className="label">Photos of the space <span className="opt">(optional)</span></span>
                    <label className={`upload${dragging ? ' drag' : ''}`} {...dragProps}>
                      <Icon name="upload" /><span><strong>Add photos</strong> or drag them here</span>
                      <input
                        type="file" name="photos" accept="image/*" multiple aria-label="Upload photos of the space (optional)"
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setFiles(Array.from(e.currentTarget.files ?? []).slice(0, 10).map((f) => f.name))}
                      />
                    </label>
                    <ul className="file-list" aria-live="polite">{files.map((f) => <li key={f}>{f}</li>)}</ul>
                  </div>
                </div>
                <button className="btn btn-primary" type="submit" disabled={sending}>
                  {sending ? 'Sending…' : <>Send My Project Details <Icon name="arrow" /></>}
                </button>
                <p className="form-note"><Icon name="lock" />We only use your details to respond to your inquiry.</p>
              </form>
              <div className="form-success" role="status" aria-live="polite">
                <Icon name="check-circle" />
                <h3>Thank you{firstName ? `, ${firstName}` : ''}.</h3>
                <p hidden={outcome !== 'sent'}>Your project details were sent. We'll be in touch soon to talk through your project.</p>
                <p hidden={outcome !== 'mailto'}>Your email app should open with your message ready. Press send to finish. If it didn't open, call us at <a href={`tel:${SITE.tel}`}>{SITE.phone}</a>.</p>
                <p hidden={outcome !== 'error'}>Something went wrong sending your message. Please call us at <a href={`tel:${SITE.tel}`}>{SITE.phone}</a>.</p>
                <p hidden={outcome !== 'preview'}>This is a preview: the form isn't connected to an inbox yet, so nothing was sent.</p>
                <p><button type="button" className="arrow-link link-btn" onClick={reset}>Send another inquiry</button></p>
              </div>
            </div>
          </div>

          <aside className="contact-side">
            <div className="side-card dark reveal">
              <h3>Call or text</h3>
              <a className="big-phone" href={`tel:${SITE.tel}`} style={{ background: 'rgba(255,255,255,.08)' }}>
                <span className="ic" style={{ background: 'var(--accent)', color: '#FFFFFF' }}><Icon name="phone" /></span>
                <span><small style={{ color: 'rgba(255,255,255,.7)' }}>Talk to Bob</small><strong style={{ color: 'var(--bg)' }}>{SITE.phone}</strong></span>
              </a>
              <ul className="info-rows" style={{ marginTop: '18px' }}>
                <li><Icon name="pin" /><span>Serving {SITE.state}</span></li>
                <li><Icon name="ig" /><span><a href={SITE.instagramUrl} target="_blank" rel="noopener">{SITE.instagramHandle}</a></span></li>
              </ul>
            </div>
            <div className="side-card reveal">
              <h3>Hours</h3>
              <ul className="hours">
                {HOURS.map((d) => <li key={d}><span>{d}</span><span>9:00 AM – 6:00 PM</span></li>)}
                <li><span>Saturday</span><span>Closed</span></li>
                <li><span>Sunday</span><span>Closed</span></li>
              </ul>
            </div>
            <div className="side-card reveal">
              <h3>Good to know</h3>
              <ul className="checks" style={{ margin: '0' }}>
                <li><Icon name="check" />You'll work directly with Bob</li>
                <li><Icon name="check" />1-year warranty on labor</li>
                <li><Icon name="check" />We focus on planned projects and don't offer emergency service</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
