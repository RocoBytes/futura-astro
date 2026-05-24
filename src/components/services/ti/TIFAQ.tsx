import { useState } from 'react';
import { TI_FAQS } from '../../../data/ti.ts';
import Reveal from '../../ui/Reveal.tsx';

export default function TIFAQ() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section className="fx-sec ti-faq" id="faq" aria-labelledby="tifaq-title">
      <div className="fx-sec-inner">
        <div className="ti-faq-wrap">
          <Reveal className="ti-faq-side">
            <div className="fx-sec-eyebrow">
              <span className="fx-sec-eyebrow-dot" />
              FAQ
            </div>
            <h2 id="tifaq-title" className="fx-sec-title" style={{ textAlign: 'left' }}>
              Lo que más nos <em>preguntan</em>.
            </h2>
            <p className="fx-sec-sub" style={{ textAlign: 'left', margin: '0 0 24px' }}>
              Respuestas directas a las dudas que aparecen al evaluar
              externalizar TI o cambiar de proveedor.
            </p>
            <a href="/contacto" className="fx-btn" data-contact>
              Agendar diagnóstico
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </Reveal>

          <Reveal className="ti-faq-list" delay={80}>
            {TI_FAQS.map((f, i) => (
              <div
                key={i}
                className={`ti-faq-item${open === i ? ' ti-faq-item--open' : ''}`}
              >
                <button
                  className="ti-faq-head"
                  onClick={() => setOpen(open === i ? -1 : i)}
                  aria-expanded={open === i}
                  aria-controls={`tifaq-body-${i}`}
                  id={`tifaq-btn-${i}`}
                >
                  <span className="ti-faq-q">{f.q}</span>
                  <span className="ti-faq-icon" aria-hidden>
                    <span className="ti-faq-icon-h" />
                    <span className="ti-faq-icon-v" />
                  </span>
                </button>
                <div
                  className="ti-faq-body"
                  id={`tifaq-body-${i}`}
                  role="region"
                  aria-labelledby={`tifaq-btn-${i}`}
                >
                  <div className="ti-faq-a">{f.a}</div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      <style>{`
        .ti-faq-wrap {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(32px, 5vw, 64px);
        }
        @media (min-width: 980px) {
          .ti-faq-wrap { grid-template-columns: 1fr 1.6fr; }
        }
        .ti-faq-side .fx-sec-eyebrow { display: inline-flex; }
        .ti-faq-list { display: flex; flex-direction: column; gap: 8px; }
        .ti-faq-item {
          background: rgba(255,255,255,.02);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          transition: background .2s, border-color .2s;
        }
        .ti-faq-item:hover { background: rgba(255,255,255,.04); }
        .ti-faq-item--open {
          background: rgba(198,154,255,.06);
          border-color: rgba(198,154,255,.3);
        }
        .ti-faq-head {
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
        .ti-faq-q {
          font-size: 16px;
          font-weight: 500;
          letter-spacing: -0.01em;
        }
        .ti-faq-icon {
          flex-shrink: 0;
          width: 22px; height: 22px;
          position: relative;
        }
        .ti-faq-icon-h, .ti-faq-icon-v {
          position: absolute;
          background: var(--ink);
          border-radius: 1px;
          transition: transform .3s, background .3s, opacity .3s;
        }
        .ti-faq-icon-h {
          top: 50%; left: 0; right: 0; height: 1.5px;
          transform: translateY(-50%);
        }
        .ti-faq-icon-v {
          top: 0; bottom: 0; left: 50%; width: 1.5px;
          transform: translateX(-50%);
        }
        .ti-faq-item--open .ti-faq-icon-v { transform: translateX(-50%) rotate(90deg); opacity: 0; }
        .ti-faq-item--open .ti-faq-icon-h { background: #c69aff; }
        .ti-faq-body {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows .3s ease;
        }
        .ti-faq-item--open .ti-faq-body { grid-template-rows: 1fr; }
        .ti-faq-a {
          overflow: hidden;
          font-size: 14px;
          line-height: 1.6;
          color: var(--ink-2);
        }
        .ti-faq-item--open .ti-faq-a { padding: 0 22px 22px; }
      `}</style>
    </section>
  );
}
