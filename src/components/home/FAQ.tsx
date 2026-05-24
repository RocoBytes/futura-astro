import { useState } from 'react';
import { FAQS } from '../../data/faq.ts';
import Reveal from '../ui/Reveal.tsx';

export default function FAQSection() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section className="fx-sec fx-faq" id="faq" aria-labelledby="faq-title">
      <div className="fx-sec-inner">
        <div className="fx-faq-wrap">
          <Reveal className="fx-faq-side">
            <div className="fx-sec-eyebrow">
              <span className="fx-sec-eyebrow-dot" />
              FAQ
            </div>
            <h2 id="faq-title" className="fx-sec-title" style={{ textAlign: 'left' }}>
              Preguntas <em>frecuentes</em>.
            </h2>
            <p className="fx-sec-sub" style={{ textAlign: 'left', margin: '0 0 24px' }}>
              ¿No encuentra la respuesta? Escríbanos directamente.
            </p>
            <a href="/#contacto" className="fx-btn">
              Hablar con el equipo
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </Reveal>

          <Reveal className="fx-faq-list" delay={80}>
            {FAQS.map((f, i) => (
              <div
                key={i}
                className={`fx-faq-item${open === i ? ' fx-faq-item--open' : ''}`}
              >
                <button
                  className="fx-faq-head"
                  onClick={() => setOpen(open === i ? -1 : i)}
                  aria-expanded={open === i}
                  aria-controls={`faq-body-${i}`}
                  id={`faq-btn-${i}`}
                >
                  <span className="fx-faq-q">{f.question}</span>
                  <span className="fx-faq-icon" aria-hidden>
                    <span className="fx-faq-icon-h" />
                    <span className="fx-faq-icon-v" />
                  </span>
                </button>
                <div
                  className="fx-faq-body"
                  id={`faq-body-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                >
                  <div className="fx-faq-a">{f.answer}</div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      <style>{`
        .fx-faq-wrap {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(32px, 5vw, 64px);
        }
        @media (min-width: 980px) {
          .fx-faq-wrap { grid-template-columns: 1fr 1.6fr; }
        }
        .fx-faq-side .fx-sec-eyebrow { display: inline-flex; }
        .fx-faq-list { display: flex; flex-direction: column; gap: 8px; }
        .fx-faq-item {
          background: rgba(255,255,255,.02);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          transition: background .2s, border-color .2s;
        }
        .fx-faq-item:hover { background: rgba(255,255,255,.04); }
        .fx-faq-item--open {
          background: rgba(122,161,255,.06);
          border-color: rgba(122,161,255,.3);
        }
        .fx-faq-head {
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
        .fx-faq-q {
          font-size: 16px;
          font-weight: 500;
          letter-spacing: -0.01em;
        }
        .fx-faq-icon {
          flex-shrink: 0;
          width: 22px; height: 22px;
          position: relative;
        }
        .fx-faq-icon-h, .fx-faq-icon-v {
          position: absolute;
          background: var(--ink);
          border-radius: 1px;
          transition: transform .3s, background .3s, opacity .3s;
        }
        .fx-faq-icon-h {
          top: 50%; left: 0; right: 0; height: 1.5px;
          transform: translateY(-50%);
        }
        .fx-faq-icon-v {
          top: 0; bottom: 0; left: 50%; width: 1.5px;
          transform: translateX(-50%);
        }
        .fx-faq-item--open .fx-faq-icon-v { transform: translateX(-50%) rotate(90deg); opacity: 0; }
        .fx-faq-item--open .fx-faq-icon-h { background: var(--accent); }
        .fx-faq-body {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows .3s ease;
        }
        .fx-faq-item--open .fx-faq-body { grid-template-rows: 1fr; }
        .fx-faq-a {
          overflow: hidden;
          font-size: 14px;
          line-height: 1.6;
          color: var(--ink-2);
        }
        .fx-faq-item--open .fx-faq-a { padding: 0 22px 22px; }
      `}</style>
    </section>
  );
}
