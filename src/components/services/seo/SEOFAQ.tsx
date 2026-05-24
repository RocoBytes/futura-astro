import { useState } from 'react';
import { SM_FAQS } from '../../../data/seo.ts';
import Reveal from '../../ui/Reveal.tsx';

export default function SEOFAQ() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section className="fx-sec sm-faq" id="faq" aria-labelledby="smfaq-title">
      <div className="fx-sec-inner">
        <div className="sm-faq-wrap">
          <Reveal className="sm-faq-side">
            <div className="fx-sec-eyebrow">
              <span className="fx-sec-eyebrow-dot" />
              FAQ
            </div>
            <h2 id="smfaq-title" className="fx-sec-title" style={{ textAlign: 'left' }}>
              Lo que toda gerencia <em>pregunta</em> antes de invertir.
            </h2>
            <p className="fx-sec-sub" style={{ textAlign: 'left', margin: '0 0 24px' }}>
              Respuestas directas — sin promesas mágicas — a las dudas reales
              cuando se evalúa una estrategia de SEO y marketing digital.
            </p>
            <a href="/contacto" className="fx-btn" data-contact>
              Agendar diagnóstico
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </Reveal>

          <Reveal className="sm-faq-list" delay={80}>
            {SM_FAQS.map((f, i) => (
              <div
                key={i}
                className={`sm-faq-item${open === i ? ' sm-faq-item--open' : ''}`}
              >
                <button
                  className="sm-faq-head"
                  onClick={() => setOpen(open === i ? -1 : i)}
                  aria-expanded={open === i}
                  aria-controls={`smfaq-body-${i}`}
                  id={`smfaq-btn-${i}`}
                >
                  <span className="sm-faq-q">{f.q}</span>
                  <span className="sm-faq-icon" aria-hidden>
                    <span className="sm-faq-icon-h" />
                    <span className="sm-faq-icon-v" />
                  </span>
                </button>
                <div
                  className="sm-faq-body"
                  id={`smfaq-body-${i}`}
                  role="region"
                  aria-labelledby={`smfaq-btn-${i}`}
                >
                  <div className="sm-faq-a">{f.a}</div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      <style>{`
        .sm-faq-wrap {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(32px, 5vw, 64px);
        }
        @media (min-width: 980px) {
          .sm-faq-wrap { grid-template-columns: 1fr 1.6fr; }
        }
        .sm-faq-side .fx-sec-eyebrow { display: inline-flex; }
        .sm-faq-list { display: flex; flex-direction: column; gap: 8px; }
        .sm-faq-item {
          background: rgba(255,255,255,.02);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          transition: background .2s, border-color .2s;
        }
        .sm-faq-item:hover { background: rgba(255,255,255,.04); }
        .sm-faq-item--open {
          background: rgba(163,255,94,.06);
          border-color: rgba(163,255,94,.3);
        }
        .sm-faq-head {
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
        .sm-faq-q {
          font-size: 15px;
          font-weight: 500;
          letter-spacing: -0.01em;
        }
        .sm-faq-icon {
          flex-shrink: 0;
          width: 22px; height: 22px;
          position: relative;
        }
        .sm-faq-icon-h, .sm-faq-icon-v {
          position: absolute;
          background: var(--ink);
          border-radius: 1px;
          transition: transform .3s, background .3s, opacity .3s;
        }
        .sm-faq-icon-h {
          top: 50%; left: 0; right: 0; height: 1.5px;
          transform: translateY(-50%);
        }
        .sm-faq-icon-v {
          top: 0; bottom: 0; left: 50%; width: 1.5px;
          transform: translateX(-50%);
        }
        .sm-faq-item--open .sm-faq-icon-v { transform: translateX(-50%) rotate(90deg); opacity: 0; }
        .sm-faq-item--open .sm-faq-icon-h { background: #a3ff5e; }
        .sm-faq-body {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows .3s ease;
        }
        .sm-faq-item--open .sm-faq-body { grid-template-rows: 1fr; }
        .sm-faq-a {
          overflow: hidden;
          font-size: 14px;
          line-height: 1.6;
          color: var(--ink-2);
        }
        .sm-faq-item--open .sm-faq-a { padding: 0 22px 22px; }
      `}</style>
    </section>
  );
}
