import { useState } from 'react';
import { AI_FAQS } from '../../../data/ai.ts';
import Reveal from '../../ui/Reveal.tsx';

export default function AIFAQ() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section className="fx-sec ai-faq" id="faq" aria-labelledby="aifaq-title">
      <div className="fx-sec-inner">
        <div className="ai-faq-wrap">
          <Reveal className="ai-faq-side">
            <div className="fx-sec-eyebrow">
              <span className="fx-sec-eyebrow-dot" />
              FAQ
            </div>
            <h2 id="aifaq-title" className="fx-sec-title" style={{ textAlign: 'left' }}>
              Lo que más nos <em>preguntan</em>.
            </h2>
            <p className="fx-sec-sub" style={{ textAlign: 'left', margin: '0 0 24px' }}>
              Respuestas directas a las dudas que aparecen al evaluar
              implementar IA en una empresa por primera vez.
            </p>
            <a href="/contacto" className="fx-btn" data-contact>
              Agendar diagnóstico IA
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </Reveal>

          <Reveal className="ai-faq-list" delay={80}>
            {AI_FAQS.map((f, i) => (
              <div
                key={i}
                className={`ai-faq-item${open === i ? ' ai-faq-item--open' : ''}`}
              >
                <button
                  className="ai-faq-head"
                  onClick={() => setOpen(open === i ? -1 : i)}
                  aria-expanded={open === i}
                  aria-controls={`aifaq-body-${i}`}
                  id={`aifaq-btn-${i}`}
                >
                  <span className="ai-faq-q">{f.q}</span>
                  <span className="ai-faq-icon" aria-hidden>
                    <span className="ai-faq-icon-h" />
                    <span className="ai-faq-icon-v" />
                  </span>
                </button>
                <div
                  className="ai-faq-body"
                  id={`aifaq-body-${i}`}
                  role="region"
                  aria-labelledby={`aifaq-btn-${i}`}
                >
                  <div className="ai-faq-a">{f.a}</div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      <style>{`
        .ai-faq-wrap {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(32px, 5vw, 64px);
        }
        @media (min-width: 980px) {
          .ai-faq-wrap { grid-template-columns: 1fr 1.6fr; }
        }
        .ai-faq-side .fx-sec-eyebrow { display: inline-flex; }
        .ai-faq-list { display: flex; flex-direction: column; gap: 8px; }
        .ai-faq-item {
          background: rgba(255,255,255,.02);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          transition: background .2s, border-color .2s;
        }
        .ai-faq-item:hover { background: rgba(255,255,255,.04); }
        .ai-faq-item--open {
          background: rgba(94,229,255,.06);
          border-color: rgba(94,229,255,.28);
        }
        .ai-faq-head {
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
        .ai-faq-q {
          font-size: 15px;
          font-weight: 500;
          letter-spacing: -0.01em;
        }
        .ai-faq-icon {
          flex-shrink: 0;
          width: 22px; height: 22px;
          position: relative;
        }
        .ai-faq-icon-h, .ai-faq-icon-v {
          position: absolute;
          background: var(--ink);
          border-radius: 1px;
          transition: transform .3s, background .3s, opacity .3s;
        }
        .ai-faq-icon-h {
          top: 50%; left: 0; right: 0; height: 1.5px;
          transform: translateY(-50%);
        }
        .ai-faq-icon-v {
          top: 0; bottom: 0; left: 50%; width: 1.5px;
          transform: translateX(-50%);
        }
        .ai-faq-item--open .ai-faq-icon-v { transform: translateX(-50%) rotate(90deg); opacity: 0; }
        .ai-faq-item--open .ai-faq-icon-h { background: #5ee5ff; }
        .ai-faq-body {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows .3s ease;
        }
        .ai-faq-item--open .ai-faq-body { grid-template-rows: 1fr; }
        .ai-faq-a {
          overflow: hidden;
          font-size: 14px;
          line-height: 1.6;
          color: var(--ink-2);
        }
        .ai-faq-item--open .ai-faq-a { padding: 0 22px 22px; }
      `}</style>
    </section>
  );
}
