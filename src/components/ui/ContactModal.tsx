import { useState, useEffect } from 'react';

const WHATSAPP_URL =
  'https://api.whatsapp.com/send/?phone=56964189977&text=Hola+Futura,+me+gustar%C3%ADa+conocer+m%C3%A1s+sobre+sus+servicios.&type=phone_number&app_absent=0';

const OPTIONS = [
  {
    label: 'WhatsApp',
    desc: 'Respuesta inmediata',
    href: WHATSAPP_URL,
    external: true,
    color: '#25D366',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.93 9.93 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 9.27 20.92 6.78 19.05 4.91 17.18 3.03 14.69 2 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23a8.26 8.26 0 0 1-4.19-1.14l-.3-.17-3.12.82.83-3.04-.2-.32A8.19 8.19 0 0 1 3.8 11.91c.01-4.54 3.71-8.24 8.25-8.24zM8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.86-.87 2.07s.89 2.39 1.01 2.56c.14.17 1.76 2.67 4.25 3.73.59.27 1.05.42 1.41.53.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.29-.25-.12-1.47-.72-1.69-.8-.23-.08-.37-.12-.56.12-.16.25-.64.81-.78.97-.15.17-.29.19-.53.07-.25-.13-1.05-.39-2-.24-.74-.66-1.23-1.47-1.38-1.72-.12-.24-.01-.39.11-.5.11-.11.27-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.11-.56-1.35-.77-1.84-.2-.48-.4-.42-.56-.43-.14 0-.3-.01-.47-.01z" />
      </svg>
    ),
  },
  {
    label: 'Formulario',
    desc: 'Respondemos en menos de 24 hrs',
    href: '/contacto#formulario',
    external: false,
    color: 'var(--accent)',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: 'Agendar hora',
    desc: 'Elegí el día y horario que prefieras',
    href: '/contacto#calendly',
    external: false,
    color: '#006BFF',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
];

export default function ContactModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    document.addEventListener('futura:contact', handleOpen);
    return () => document.removeEventListener('futura:contact', handleOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return (
    <>
      <div
        className="fx-modal-overlay"
        onClick={() => setOpen(false)}
        role="dialog"
        aria-modal="true"
        aria-label="Solicitar cotización"
      >
        <div className="fx-modal-card" onClick={e => e.stopPropagation()}>
          <div className="fx-modal-head">
            <div>
              <p className="fx-modal-eyebrow">Contáctanos</p>
              <h2 className="fx-modal-title">Solicitar cotización</h2>
            </div>
            <button
              className="fx-modal-close"
              onClick={() => setOpen(false)}
              aria-label="Cerrar"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div className="fx-modal-options">
            {OPTIONS.map((opt, i) => (
              <a
                key={opt.label}
                href={opt.href}
                target={opt.external ? '_blank' : undefined}
                rel={opt.external ? 'noopener noreferrer' : undefined}
                className="fx-modal-opt"
                style={{ animationDelay: `${i * 60}ms`, '--opt-color': opt.color } as React.CSSProperties}
                onClick={() => setOpen(false)}
              >
                <span className="fx-modal-icon">{opt.icon}</span>
                <div className="fx-modal-opt-text">
                  <span className="fx-modal-opt-label">{opt.label}</span>
                  <span className="fx-modal-opt-desc">{opt.desc}</span>
                </div>
                <svg className="fx-modal-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .fx-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 500;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          animation: fx-overlay-in 0.2s ease both;
        }

        @keyframes fx-overlay-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        .fx-modal-card {
          width: 100%;
          max-width: 420px;
          background: rgba(11, 16, 30, 0.98);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 28px;
          animation: fx-card-in 0.25s cubic-bezier(0.16, 1, 0.3, 1) both;
          box-shadow: 0 32px 80px rgba(0, 0, 0, 0.6);
        }

        @keyframes fx-card-in {
          from { opacity: 0; transform: translateY(16px) scale(0.96); }
          to   { opacity: 1; transform: translateY(0)   scale(1);    }
        }

        .fx-modal-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 24px;
        }

        .fx-modal-eyebrow {
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--accent);
          margin: 0 0 6px;
        }

        .fx-modal-title {
          font-size: 20px;
          font-weight: 700;
          color: var(--ink);
          margin: 0;
          letter-spacing: -0.02em;
        }

        .fx-modal-close {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border);
          color: var(--ink-2);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.15s, color 0.15s;
          flex-shrink: 0;
        }

        .fx-modal-close:hover {
          background: rgba(255, 255, 255, 0.1);
          color: var(--ink);
        }

        .fx-modal-options {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .fx-modal-opt {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 14px 16px;
          border-radius: 12px;
          border: 1px solid var(--border);
          background: rgba(255, 255, 255, 0.03);
          text-decoration: none;
          transition: background 0.15s, border-color 0.15s, transform 0.15s;
          animation: fx-opt-in 0.3s cubic-bezier(0.16, 1, 0.3, 1) both;
          opacity: 0;
        }

        @keyframes fx-opt-in {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0);   }
        }

        .fx-modal-opt:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: rgba(255, 255, 255, 0.15);
          transform: translateY(-1px);
        }

        .fx-modal-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.05);
          color: var(--opt-color, var(--accent));
          flex-shrink: 0;
          transition: background 0.15s;
        }

        .fx-modal-opt:hover .fx-modal-icon {
          background: rgba(255, 255, 255, 0.1);
        }

        .fx-modal-opt-text {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .fx-modal-opt-label {
          font-size: 15px;
          font-weight: 600;
          color: var(--ink);
        }

        .fx-modal-opt-desc {
          font-size: 12px;
          color: var(--ink-3);
        }

        .fx-modal-arrow {
          color: var(--ink-3);
          flex-shrink: 0;
          transition: transform 0.15s, color 0.15s;
        }

        .fx-modal-opt:hover .fx-modal-arrow {
          transform: translateX(3px);
          color: var(--opt-color, var(--accent));
        }
      `}</style>
    </>
  );
}
