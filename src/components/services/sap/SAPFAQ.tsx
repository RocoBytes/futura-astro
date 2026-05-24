import { useState } from 'react';
import { SAP_FAQS } from '../../../data/sap.ts';
import Reveal from '../../ui/Reveal.tsx';

export default function SAPFAQ() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section className="fx-sec sp-faq" id="faq" aria-labelledby="spfaq-title">
      <div className="fx-sec-inner">
        <div className="sp-faq-wrap">
          <Reveal className="sp-faq-side">
            <div className="fx-sec-eyebrow">
              <span className="fx-sec-eyebrow-dot" />
              FAQ
            </div>
            <h2 id="spfaq-title" className="fx-sec-title" style={{ textAlign: 'left' }}>
              Lo que más nos <em>preguntan</em>.
            </h2>
            <p className="fx-sec-sub" style={{ textAlign: 'left', margin: '0 0 24px' }}>
              Respuestas directas a las dudas habituales antes de
              externalizar soporte funcional / técnico de SAP Business One.
            </p>
            <a href="/contacto" className="fx-btn" data-contact>
              Pedir diagnóstico
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </Reveal>

          <Reveal className="sp-faq-list" delay={80}>
            {SAP_FAQS.map((f, i) => (
              <div
                key={i}
                className={`sp-faq-item${open === i ? ' sp-faq-item--open' : ''}`}
              >
                <button
                  className="sp-faq-head"
                  onClick={() => setOpen(open === i ? -1 : i)}
                  aria-expanded={open === i}
                  aria-controls={`spfaq-body-${i}`}
                  id={`spfaq-btn-${i}`}
                >
                  <span className="sp-faq-q">{f.q}</span>
                  <span className="sp-faq-icon" aria-hidden>
                    <span className="sp-faq-icon-h" />
                    <span className="sp-faq-icon-v" />
                  </span>
                </button>
                <div
                  className="sp-faq-body"
                  id={`spfaq-body-${i}`}
                  role="region"
                  aria-labelledby={`spfaq-btn-${i}`}
                >
                  <div className="sp-faq-a">{f.a}</div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      <style>{`
        .sp-faq-wrap {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(32px, 5vw, 64px);
        }
        @media (min-width: 980px) {
          .sp-faq-wrap { grid-template-columns: 1fr 1.6fr; }
        }
        .sp-faq-side .fx-sec-eyebrow { display: inline-flex; }
        .sp-faq-list { display: flex; flex-direction: column; gap: 8px; }
        .sp-faq-item {
          background: rgba(255,255,255,.02);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          transition: background .2s, border-color .2s;
        }
        .sp-faq-item:hover { background: rgba(255,255,255,.04); }
        .sp-faq-item--open {
          background: rgba(92,184,255,.06);
          border-color: rgba(92,184,255,.3);
        }
        .sp-faq-head {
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
        .sp-faq-q {
          font-size: 16px;
          font-weight: 500;
          letter-spacing: -0.01em;
        }
        .sp-faq-icon {
          flex-shrink: 0;
          width: 22px; height: 22px;
          position: relative;
        }
        .sp-faq-icon-h, .sp-faq-icon-v {
          position: absolute;
          background: var(--ink);
          border-radius: 1px;
          transition: transform .3s, background .3s, opacity .3s;
        }
        .sp-faq-icon-h {
          top: 50%; left: 0; right: 0; height: 1.5px;
          transform: translateY(-50%);
        }
        .sp-faq-icon-v {
          top: 0; bottom: 0; left: 50%; width: 1.5px;
          transform: translateX(-50%);
        }
        .sp-faq-item--open .sp-faq-icon-v { transform: translateX(-50%) rotate(90deg); opacity: 0; }
        .sp-faq-item--open .sp-faq-icon-h { background: #5cb8ff; }
        .sp-faq-body {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows .3s ease;
        }
        .sp-faq-item--open .sp-faq-body { grid-template-rows: 1fr; }
        .sp-faq-a {
          overflow: hidden;
          font-size: 14px;
          line-height: 1.6;
          color: var(--ink-2);
        }
        .sp-faq-item--open .sp-faq-a { padding: 0 22px 22px; }
      `}</style>
    </section>
  );
}
