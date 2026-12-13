import type { Faq } from '../data/services';
import { Icon } from './Icon';

/** Native <details> disclosure: keyboard and screen-reader friendly with no script. The first one starts open. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="faq reveal">
      {faqs.map((f, i) => (
        <details key={f.q} open={i === 0}>
          <summary>
            {f.q}
            <span className="pm"><Icon name="plus" /></span>
          </summary>
          <div className="answer"><p>{f.a}</p></div>
        </details>
      ))}
    </div>
  );
}
