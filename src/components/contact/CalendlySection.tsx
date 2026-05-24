import { useRef, useState, useEffect } from 'react';
import { CALENDLY_URL } from '../../data/contact';

const clStyles = `
  .cl-sec {
    position: relative;
    padding: clamp(56px, 8vw, 96px) var(--pad-x);
    overflow: hidden;
  }
  .cl-sec-glow {
    position: absolute;
    top: -20%; left: 50%;
    transform: translateX(-50%);
    width: 800px; height: 600px;
    background: radial-gradient(ellipse, rgba(198,154,255,.18), transparent 65%);
    filter: blur(60px);
    pointer-events: none;
    z-index: -1;
  }
  .cl-sec-inner {
    max-width: var(--max-w);
    margin: 0 auto;
  }
  .cl-head {
    text-align: center;
    margin-bottom: clamp(32px, 5vw, 56px);
    max-width: 720px;
    margin-left: auto; margin-right: auto;
  }
  .cl-eyebrow {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 6px 14px;
    border-radius: 999px;
    background: rgba(198,154,255,.08);
    border: 1px solid rgba(198,154,255,.25);
    font-size: 12px;
    color: #e5c9ff;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    margin-bottom: 18px;
  }
  .cl-eyebrow-dot {
    width: 5px; height: 5px; border-radius: 50%;
    background: #c69aff;
    box-shadow: 0 0 8px #c69aff;
  }
  .cl-title {
    font-size: clamp(30px, 4.6vw, 52px);
    font-weight: 700;
    line-height: 1.05;
    letter-spacing: -0.03em;
    margin: 0 0 16px;
    text-wrap: balance;
  }
  .cl-title em {
    font-style: italic;
    font-weight: 400;
    background: linear-gradient(120deg, #c69aff, #7aa1ff);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    display: inline-block;
    padding-right: 0.12em;
    margin-right: -0.08em;
  }
  .cl-sub {
    font-size: clamp(15px, 1.5vw, 17px);
    line-height: 1.55;
    color: var(--ink-2);
    margin: 0 auto;
    max-width: 580px;
  }

  .cl-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
  }
  @media (min-width: 980px) {
    .cl-grid { grid-template-columns: minmax(280px, 320px) 1fr; gap: 24px; }
  }

  .cl-aside {
    display: flex; flex-direction: column;
    gap: 24px;
  }
  .cl-list {
    list-style: none;
    padding: 0; margin: 0;
    display: flex; flex-direction: column;
    gap: 18px;
  }
  .cl-list li {
    display: flex; align-items: flex-start;
    gap: 14px;
  }
  .cl-check {
    flex-shrink: 0;
    width: 24px; height: 24px;
    border-radius: 50%;
    background: rgba(122,255,155,.15);
    border: 1px solid rgba(122,255,155,.35);
    display: flex; align-items: center; justify-content: center;
    color: #7aff9b;
    margin-top: 2px;
  }
  .cl-list-t {
    font-size: 14px;
    font-weight: 600;
    color: var(--ink);
    margin-bottom: 2px;
  }
  .cl-list-d {
    font-size: 12px;
    color: var(--ink-3);
  }

  .cl-meta {
    padding: 18px 20px;
    background: rgba(255,255,255,.025);
    border: 1px solid var(--border);
    border-radius: 14px;
  }
  .cl-meta-h {
    font-size: 11px;
    color: var(--ink-3);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 8px;
  }
  .cl-meta-name {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 4px;
  }
  .cl-meta-role {
    font-size: 12px;
    color: var(--ink-2);
  }

  /* CALENDLY WIDGET */
  .cl-widget-wrap {
    position: relative;
    background: linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.015));
    border: 1px solid var(--border);
    border-radius: 18px;
    padding: 6px;
    overflow: hidden;
    min-height: 680px;
  }
  .calendly-inline-widget {
    background: transparent;
    border-radius: 14px;
    overflow: hidden;
  }
  .cl-fallback {
    position: absolute;
    inset: 0;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    gap: 14px;
    padding: 40px 20px;
    text-align: center;
    background: linear-gradient(180deg, rgba(122,161,255,.06), rgba(198,154,255,.04));
    border-radius: 14px;
  }
  .cl-fallback-spinner {
    width: 36px; height: 36px;
    border-radius: 50%;
    border: 3px solid rgba(255,255,255,.08);
    border-top-color: var(--accent);
    animation: cl-spin .8s linear infinite;
  }
  @keyframes cl-spin {
    to { transform: rotate(360deg); }
  }
  .cl-fallback-t {
    font-size: 13px;
    color: var(--ink-2);
  }
`;

export default function CalendlySection() {
  const ref = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const SCRIPT_ID = 'calendly-widget-script';
    if (document.getElementById(SCRIPT_ID)) {
      setLoaded(true);
      return;
    }
    const s = document.createElement('script');
    s.id = SCRIPT_ID;
    s.src = 'https://assets.calendly.com/assets/external/widget.js';
    s.async = true;
    s.onload = () => setLoaded(true);
    s.onerror = () => setLoaded(false);
    document.body.appendChild(s);

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://assets.calendly.com/assets/external/widget.css';
    document.head.appendChild(link);
  }, []);

  return (
    <section className="cl-sec" id="calendly">
      <div className="cl-sec-glow" />
      <div className="cl-sec-inner">
        <div className="cl-head">
          <div className="cl-eyebrow">
            <span className="cl-eyebrow-dot" />
            Diagnóstico sin costo
          </div>
          <h2 className="cl-title">
            Agende una <em>reunión inicial</em> de 30 minutos.
          </h2>
          <p className="cl-sub">
            Sin compromiso. Conversamos sobre su proyecto, identificamos lo
            esencial y le mostramos cómo abordarlo. Si encajamos, seguimos con
            una propuesta formal.
          </p>
        </div>

        <div className="cl-grid">
          <aside className="cl-aside">
            <ul className="cl-list">
              <li>
                <span className="cl-check">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </span>
                <div>
                  <div className="cl-list-t">30 minutos por videollamada</div>
                  <div className="cl-list-d">Google Meet · sin descargas</div>
                </div>
              </li>
              <li>
                <span className="cl-check">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </span>
                <div>
                  <div className="cl-list-t">Diagnóstico inicial</div>
                  <div className="cl-list-d">Entendemos contexto y objetivos</div>
                </div>
              </li>
              <li>
                <span className="cl-check">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </span>
                <div>
                  <div className="cl-list-t">Próximos pasos claros</div>
                  <div className="cl-list-d">Con o sin propuesta posterior</div>
                </div>
              </li>
              <li>
                <span className="cl-check">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </span>
                <div>
                  <div className="cl-list-t">Sin compromiso</div>
                  <div className="cl-list-d">No hay venta dura. Lo prometemos.</div>
                </div>
              </li>
            </ul>

            <div className="cl-meta">
              <div className="cl-meta-h">Quien le atenderá</div>
              <div className="cl-meta-name">Equipo Futura</div>
              <div className="cl-meta-role">Consultores técnicos · Providencia, Santiago</div>
            </div>
          </aside>

          <div className="cl-widget-wrap">
            <div
              ref={ref}
              className="calendly-inline-widget"
              data-url={`${CALENDLY_URL}?hide_event_type_details=1&hide_gdpr_banner=1&background_color=0a0d18&text_color=ffffff&primary_color=7aa1ff`}
              style={{ minWidth: '320px', height: '680px' }}
            />
            {!loaded && (
              <div className="cl-fallback">
                <div className="cl-fallback-spinner" />
                <div className="cl-fallback-t">Cargando calendario...</div>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fx-btn fx-btn-primary"
                  style={{ marginTop: 20 }}
                >
                  Abrir Calendly en una pestaña
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{clStyles}</style>
    </section>
  );
}
