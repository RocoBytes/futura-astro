import { useState } from 'react';
import { WEB_FAQS } from '../../../data/webdev.ts';
import Reveal from '../../ui/Reveal.tsx';

export default function WebFAQ() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section className="fx-sec sw-faq" id="faq" aria-labelledby="webfaq-title">
      <div className="fx-sec-inner">
        <div className="sw-faq-wrap">
          <Reveal className="sw-faq-side">
            <div className="fx-sec-eyebrow">
              <span className="fx-sec-eyebrow-dot" />
              FAQ
            </div>
            <h2 id="webfaq-title" className="fx-sec-title" style={{ textAlign: 'left' }}>
              Lo que más nos <em>preguntan</em>.
            </h2>
            <p className="fx-sec-sub" style={{ textAlign: 'left', margin: '0 0 24px' }}>
              Respuestas directas a las dudas que aparecen en cada primera
              reunión. ¿No está la suya?
            </p>
            <a href="/contacto" className="fx-btn" data-contact>
              Hablar con el equipo
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </Reveal>

          <Reveal className="sw-faq-list" delay={80}>
            {WEB_FAQS.map((f, i) => (
              <div
                key={i}
                className={`sw-faq-item${open === i ? ' sw-faq-item--open' : ''}`}
              >
                <button
                  className="sw-faq-head"
                  onClick={() => setOpen(open === i ? -1 : i)}
                  aria-expanded={open === i}
                  aria-controls={`webfaq-body-${i}`}
                  id={`webfaq-btn-${i}`}
                >
                  <span className="sw-faq-q">{f.q}</span>
                  <span className="sw-faq-icon" aria-hidden>
                    <span className="sw-faq-icon-h" />
                    <span className="sw-faq-icon-v" />
                  </span>
                </button>
                <div
                  className="sw-faq-body"
                  id={`webfaq-body-${i}`}
                  role="region"
                  aria-labelledby={`webfaq-btn-${i}`}
                >
                  <div className="sw-faq-a">{f.a}</div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      <style>{`
        .sw-faq-wrap {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(32px, 5vw, 64px);
        }
        @media (min-width: 980px) {
          .sw-faq-wrap { grid-template-columns: 1fr 1.6fr; }
        }
        .sw-faq-side .fx-sec-eyebrow { display: inline-flex; }
        .sw-faq-list { display: flex; flex-direction: column; gap: 8px; }
        .sw-faq-item {
          background: rgba(255,255,255,.02);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          transition: background .2s, border-color .2s;
        }
        .sw-faq-item:hover { background: rgba(255,255,255,.04); }
        .sw-faq-item--open {
          background: rgba(122,161,255,.06);
          border-color: rgba(122,161,255,.3);
        }
        .sw-faq-head {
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
        .sw-faq-q {
          font-size: 16px;
          font-weight: 500;
          letter-spacing: -0.01em;
        }
        .sw-faq-icon {
          flex-shrink: 0;
          width: 22px; height: 22px;
          position: relative;
        }
        .sw-faq-icon-h, .sw-faq-icon-v {
          position: absolute;
          background: var(--ink);
          border-radius: 1px;
          transition: transform .3s, background .3s, opacity .3s;
        }
        .sw-faq-icon-h {
          top: 50%; left: 0; right: 0; height: 1.5px;
          transform: translateY(-50%);
        }
        .sw-faq-icon-v {
          top: 0; bottom: 0; left: 50%; width: 1.5px;
          transform: translateX(-50%);
        }
        .sw-faq-item--open .sw-faq-icon-v { transform: translateX(-50%) rotate(90deg); opacity: 0; }
        .sw-faq-item--open .sw-faq-icon-h { background: var(--accent); }
        .sw-faq-body {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows .3s ease;
        }
        .sw-faq-item--open .sw-faq-body { grid-template-rows: 1fr; }
        .sw-faq-a {
          overflow: hidden;
          font-size: 14px;
          line-height: 1.6;
          color: var(--ink-2);
        }
        .sw-faq-item--open .sw-faq-a { padding: 0 22px 22px; }
      `}</style>
    </section>
  );
}
