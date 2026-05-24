import { useState } from 'react';
import { CONTACT_FAQS } from '../../data/contact';

const cfFaqStyles = `
  .cf-faq-list {
    display: flex; flex-direction: column;
    gap: 8px;
    max-width: 820px;
    margin: 0 auto;
  }
  .cf-faq-item {
    width: 100%;
    background: rgba(255,255,255,.02);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 0;
    color: var(--ink);
    text-align: left;
    overflow: hidden;
    font: inherit;
    transition: background .2s, border-color .2s;
    cursor: pointer;
  }
  .cf-faq-item:hover { background: rgba(255,255,255,.04); }
  .cf-faq-item--open {
    background: rgba(122,161,255,.06);
    border-color: rgba(122,161,255,.3);
  }
  .cf-faq-head {
    display: flex; justify-content: space-between; align-items: center;
    gap: 16px;
    padding: 18px 22px;
  }
  .cf-faq-q {
    font-size: 16px; font-weight: 500;
    letter-spacing: -0.01em;
  }
  .cf-faq-icon {
    flex-shrink: 0;
    width: 22px; height: 22px;
    position: relative;
  }
  .cf-faq-icon-h, .cf-faq-icon-v {
    position: absolute;
    background: var(--ink);
    border-radius: 1px;
    transition: transform .3s, background .3s;
  }
  .cf-faq-icon-h {
    top: 50%; left: 0; right: 0; height: 1.5px;
    transform: translateY(-50%);
  }
  .cf-faq-icon-v {
    top: 0; bottom: 0; left: 50%; width: 1.5px;
    transform: translateX(-50%);
  }
  .cf-faq-item--open .cf-faq-icon-v { transform: translateX(-50%) rotate(90deg); opacity: 0; }
  .cf-faq-item--open .cf-faq-icon-h { background: var(--accent); }
  .cf-faq-body {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows .3s ease;
  }
  .cf-faq-item--open .cf-faq-body { grid-template-rows: 1fr; }
  .cf-faq-a {
    overflow: hidden;
    font-size: 14px;
    line-height: 1.6;
    color: var(--ink-2);
  }
  .cf-faq-item--open .cf-faq-a {
    padding: 0 22px 22px;
  }
`;

export default function ContactFAQ() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section className="fx-sec cf-faq" id="faq">
      <div className="fx-sec-inner">
        <div className="fx-sec-head">
          <div className="fx-sec-eyebrow">
            <span className="fx-sec-eyebrow-dot" />
            FAQ
          </div>
          <h2 className="fx-sec-title">
            Antes de <em>escribirnos</em>.
          </h2>
          <p className="fx-sec-sub">
            Las preguntas que suelen aparecer antes de la primera conversación.
          </p>
        </div>

        <div className="cf-faq-list">
          {CONTACT_FAQS.map((f, i) => (
            <button
              key={i}
              className={`cf-faq-item${open === i ? ' cf-faq-item--open' : ''}`}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              <div className="cf-faq-head">
                <span className="cf-faq-q">{f.q}</span>
                <span className="cf-faq-icon">
                  <span className="cf-faq-icon-h" />
                  <span className="cf-faq-icon-v" />
                </span>
              </div>
              <div className="cf-faq-body">
                <div className="cf-faq-a">{f.a}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <style>{cfFaqStyles}</style>
    </section>
  );
}
