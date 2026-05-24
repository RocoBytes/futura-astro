import { useState } from 'react';
import { CIBER_FAQS } from '../../../data/ciber.ts';
import Reveal from '../../ui/Reveal.tsx';

export default function CiberFAQ() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section className="fx-sec cs-faq" id="faq" aria-labelledby="csfaq-title">
      <div className="fx-sec-inner">
        <div className="cs-faq-wrap">
          <Reveal className="cs-faq-side">
            <div className="fx-sec-eyebrow">
              <span className="fx-sec-eyebrow-dot" />
              FAQ
            </div>
            <h2 id="csfaq-title" className="fx-sec-title" style={{ textAlign: 'left' }}>
              Lo que más nos <em>preguntan</em>.
            </h2>
            <p className="fx-sec-sub" style={{ textAlign: 'left', margin: '0 0 24px' }}>
              Respuestas directas a las dudas que aparecen en cada primera
              reunión de ciberseguridad.
            </p>
            <a href="/contacto" className="fx-btn" data-contact>
              Agendar diagnóstico
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </Reveal>

          <Reveal className="cs-faq-list" delay={80}>
            {CIBER_FAQS.map((f, i) => (
              <div
                key={i}
                className={`cs-faq-item${open === i ? ' cs-faq-item--open' : ''}`}
              >
                <button
                  className="cs-faq-head"
                  onClick={() => setOpen(open === i ? -1 : i)}
                  aria-expanded={open === i}
                  aria-controls={`csfaq-body-${i}`}
                  id={`csfaq-btn-${i}`}
                >
                  <span className="cs-faq-q">{f.q}</span>
                  <span className="cs-faq-icon" aria-hidden>
                    <span className="cs-faq-icon-h" />
                    <span className="cs-faq-icon-v" />
                  </span>
                </button>
                <div
                  className="cs-faq-body"
                  id={`csfaq-body-${i}`}
                  role="region"
                  aria-labelledby={`csfaq-btn-${i}`}
                >
                  <div className="cs-faq-a">{f.a}</div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      <style>{`
        .cs-faq-wrap {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(32px, 5vw, 64px);
        }
        @media (min-width: 980px) {
          .cs-faq-wrap { grid-template-columns: 1fr 1.6fr; }
        }
        .cs-faq-side .fx-sec-eyebrow { display: inline-flex; }
        .cs-faq-list { display: flex; flex-direction: column; gap: 8px; }
        .cs-faq-item {
          background: rgba(255,255,255,.02);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          transition: background .2s, border-color .2s;
        }
        .cs-faq-item:hover { background: rgba(255,255,255,.04); }
        .cs-faq-item--open {
          background: rgba(122,255,155,.05);
          border-color: rgba(122,255,155,.28);
        }
        .cs-faq-head {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          padding: 18px 22px;
          background: transparent;
          border: none;
          color: var(--ink);
          text-align: left;
          cursor: pointer;
          font: inherit;
        }
        .cs-faq-q {
          font-size: 16px;
          font-weight: 500;
          letter-spacing: -0.01em;
        }
        .cs-faq-icon {
          flex-shrink: 0;
          width: 22px; height: 22px;
          position: relative;
        }
        .cs-faq-icon-h, .cs-faq-icon-v {
          position: absolute;
          background: var(--ink);
          border-radius: 1px;
          transition: transform .3s, background .3s, opacity .3s;
        }
        .cs-faq-icon-h {
          top: 50%; left: 0; right: 0; height: 1.5px;
          transform: translateY(-50%);
        }
        .cs-faq-icon-v {
          top: 0; bottom: 0; left: 50%; width: 1.5px;
          transform: translateX(-50%);
        }
        .cs-faq-item--open .cs-faq-icon-v { transform: translateX(-50%) rotate(90deg); opacity: 0; }
        .cs-faq-item--open .cs-faq-icon-h { background: #7aff9b; }
        .cs-faq-body {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows .3s ease;
        }
        .cs-faq-item--open .cs-faq-body { grid-template-rows: 1fr; }
        .cs-faq-a {
          overflow: hidden;
          font-size: 14px;
          line-height: 1.6;
          color: var(--ink-2);
        }
        .cs-faq-item--open .cs-faq-a { padding: 0 22px 22px; }
      `}</style>
    </section>
  );
}
