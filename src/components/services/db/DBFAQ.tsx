import { useState } from 'react';
import { DB_FAQS } from '../../../data/db.ts';
import Reveal from '../../ui/Reveal.tsx';

export default function DBFAQ() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section className="fx-sec db-faq" id="faq" aria-labelledby="dbfaq-title">
      <div className="fx-sec-inner">
        <div className="db-faq-wrap">
          <Reveal className="db-faq-side">
            <div className="fx-sec-eyebrow">
              <span className="fx-sec-eyebrow-dot" />
              FAQ
            </div>
            <h2 id="dbfaq-title" className="fx-sec-title" style={{ textAlign: 'left' }}>
              Lo que más nos <em>preguntan</em>.
            </h2>
            <p className="fx-sec-sub" style={{ textAlign: 'left', margin: '0 0 24px' }}>
              Respuestas directas a las dudas habituales antes de
              externalizar la administración de bases de datos.
            </p>
            <a href="/contacto" className="fx-btn" data-contact>
              Revisar mi base gratis
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </Reveal>

          <Reveal className="db-faq-list" delay={80}>
            {DB_FAQS.map((f, i) => (
              <div
                key={i}
                className={`db-faq-item${open === i ? ' db-faq-item--open' : ''}`}
              >
                <button
                  className="db-faq-head"
                  onClick={() => setOpen(open === i ? -1 : i)}
                  aria-expanded={open === i}
                  aria-controls={`dbfaq-body-${i}`}
                  id={`dbfaq-btn-${i}`}
                >
                  <span className="db-faq-q">{f.q}</span>
                  <span className="db-faq-icon" aria-hidden>
                    <span className="db-faq-icon-h" />
                    <span className="db-faq-icon-v" />
                  </span>
                </button>
                <div
                  className="db-faq-body"
                  id={`dbfaq-body-${i}`}
                  role="region"
                  aria-labelledby={`dbfaq-btn-${i}`}
                >
                  <div className="db-faq-a">{f.a}</div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      <style>{`
        .db-faq-wrap {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(32px, 5vw, 64px);
        }
        @media (min-width: 980px) {
          .db-faq-wrap { grid-template-columns: 1fr 1.6fr; }
        }
        .db-faq-side .fx-sec-eyebrow { display: inline-flex; }
        .db-faq-list { display: flex; flex-direction: column; gap: 8px; }
        .db-faq-item {
          background: rgba(255,255,255,.02);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          transition: background .2s, border-color .2s;
        }
        .db-faq-item:hover { background: rgba(255,255,255,.04); }
        .db-faq-item--open {
          background: rgba(255,182,72,.06);
          border-color: rgba(255,182,72,.3);
        }
        .db-faq-head {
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
        .db-faq-q {
          font-size: 16px;
          font-weight: 500;
          letter-spacing: -0.01em;
        }
        .db-faq-icon {
          flex-shrink: 0;
          width: 22px; height: 22px;
          position: relative;
        }
        .db-faq-icon-h, .db-faq-icon-v {
          position: absolute;
          background: var(--ink);
          border-radius: 1px;
          transition: transform .3s, background .3s, opacity .3s;
        }
        .db-faq-icon-h {
          top: 50%; left: 0; right: 0; height: 1.5px;
          transform: translateY(-50%);
        }
        .db-faq-icon-v {
          top: 0; bottom: 0; left: 50%; width: 1.5px;
          transform: translateX(-50%);
        }
        .db-faq-item--open .db-faq-icon-v { transform: translateX(-50%) rotate(90deg); opacity: 0; }
        .db-faq-item--open .db-faq-icon-h { background: #ffb648; }
        .db-faq-body {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows .3s ease;
        }
        .db-faq-item--open .db-faq-body { grid-template-rows: 1fr; }
        .db-faq-a {
          overflow: hidden;
          font-size: 14px;
          line-height: 1.6;
          color: var(--ink-2);
        }
        .db-faq-item--open .db-faq-a { padding: 0 22px 22px; }
      `}</style>
    </section>
  );
}
