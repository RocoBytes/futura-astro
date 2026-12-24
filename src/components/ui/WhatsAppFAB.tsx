import { useEffect, useState } from 'react';
import { COMPANY } from '../../data/company.ts';

export default function WhatsAppFAB() {
  const [hintOpen, setHintOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('fx-wa-hint')) return;
    let timer = 0;
    let watching: IntersectionObserver | undefined;

    const open = () => {
      setHintOpen(true);
      sessionStorage.setItem('fx-wa-hint', '1');
      timer = window.setTimeout(() => setHintOpen(false), 5700);
    };

    timer = window.setTimeout(() => {
      // On the home the hint would cover the service selector, so it only shows while that is off screen
      const selector = document.querySelector('.fx-pick');
      if (!selector) return open();
      let opened = false;
      watching = new IntersectionObserver((entries) => {
        const covers = entries[entries.length - 1].isIntersecting;
        if (covers && opened) {
          setHintOpen(false);
          watching?.disconnect();
        } else if (!covers && !opened) {
          opened = true;
          open();
        }
      });
      watching.observe(selector);
    }, 1800);

    return () => {
      clearTimeout(timer);
      watching?.disconnect();
    };
  }, []);

  return (
    <>
      <div className="fx-wa-root">
        {hintOpen && (
          <div className="fx-wa-hint" role="status">
            <button
              className="fx-wa-hint-x"
              onClick={() => setHintOpen(false)}
              aria-label="Cerrar"
            >
              ×
            </button>
            <div className="fx-wa-hint-t">¿Conversamos?</div>
            <div className="fx-wa-hint-d">Respondemos en minutos por WhatsApp.</div>
          </div>
        )}
        <a
          href={COMPANY.whatsappHref}
          className="fx-wa-fab"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
          onMouseEnter={() => setHintOpen(true)}
        >
          <span className="fx-wa-ring" aria-hidden />
          <svg viewBox="0 0 32 32" fill="currentColor" width="26" height="26" aria-hidden>
            <path d="M16.003 3C9.376 3 4 8.377 4 15.003c0 2.116.554 4.179 1.605 6L4 27l6.18-1.587a12.014 12.014 0 0 0 5.823 1.494h.005C22.633 26.907 28 21.535 28 14.91 28 11.696 26.745 8.673 24.466 6.4A11.928 11.928 0 0 0 16.003 3zm0 21.83a9.98 9.98 0 0 1-5.07-1.388l-.363-.215-3.668.942.978-3.577-.236-.367a9.928 9.928 0 0 1-1.526-5.292c0-5.51 4.484-9.99 9.997-9.99 2.668 0 5.176 1.04 7.062 2.927a9.927 9.927 0 0 1 2.927 7.062c0 5.51-4.484 9.898-9.997 9.898zm5.476-7.473c-.299-.149-1.77-.873-2.045-.972-.273-.099-.473-.149-.673.149-.198.297-.77.972-.946 1.171-.174.198-.348.223-.647.074-.299-.15-1.262-.464-2.405-1.482-.889-.793-1.49-1.771-1.664-2.069-.174-.297-.018-.458.13-.606.134-.133.297-.348.446-.521.149-.174.198-.297.298-.495.099-.198.05-.372-.025-.521-.075-.149-.673-1.621-.922-2.221-.243-.583-.49-.504-.673-.514l-.572-.01a1.097 1.097 0 0 0-.796.372c-.273.298-1.041 1.018-1.041 2.482 0 1.466 1.066 2.879 1.215 3.077.149.198 2.097 3.202 5.082 4.49.71.306 1.265.489 1.697.626.713.226 1.36.194 1.873.118.572-.085 1.77-.722 2.021-1.42.249-.696.249-1.292.174-1.42-.074-.123-.273-.198-.572-.347z"/>
          </svg>
        </a>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .fx-wa-root {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 80;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 10px;
          pointer-events: none;
        }
        .fx-wa-root > * { pointer-events: auto; }
        @media (max-width: 600px) {
          .fx-wa-root { bottom: 16px; right: 16px; }
        }
        .fx-wa-hint {
          position: relative;
          background: rgba(15, 20, 36, 0.92);
          backdrop-filter: blur(24px);
          border: 1px solid var(--border, rgba(255,255,255,.1));
          border-radius: 12px;
          padding: 14px 38px 14px 16px;
          max-width: 240px;
          box-shadow: 0 12px 40px rgba(0,0,0,.4);
          color: #fff;
          animation: fx-wa-pop .4s cubic-bezier(0.2,0.7,0.3,1);
        }
        @keyframes fx-wa-pop {
          from { opacity: 0; transform: translateY(8px) scale(0.94); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .fx-wa-hint::after {
          content: '';
          position: absolute;
          bottom: -7px;
          right: 22px;
          width: 14px;
          height: 14px;
          background: rgba(15, 20, 36, 0.92);
          border-right: 1px solid var(--border, rgba(255,255,255,.1));
          border-bottom: 1px solid var(--border, rgba(255,255,255,.1));
          transform: rotate(45deg);
        }
        .fx-wa-hint-x {
          position: absolute;
          top: 6px;
          right: 8px;
          width: 22px;
          height: 22px;
          background: transparent;
          border: none;
          color: rgba(255,255,255,.5);
          font-size: 18px;
          line-height: 1;
          cursor: pointer;
          padding: 0;
          border-radius: 4px;
          transition: color .15s, background .15s;
        }
        .fx-wa-hint-x:hover { color: #fff; background: rgba(255,255,255,.08); }
        .fx-wa-hint-t { font-size: 14px; font-weight: 600; margin-bottom: 2px; }
        .fx-wa-hint-d { font-size: 12px; color: rgba(255,255,255,.7); line-height: 1.4; }
        .fx-wa-fab {
          position: relative;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 0 1px rgba(255,255,255,.08), 0 12px 32px rgba(37,211,102,.4), 0 4px 12px rgba(0,0,0,.25);
          text-decoration: none;
          transition: transform .25s, box-shadow .25s;
        }
        .fx-wa-fab:hover {
          transform: translateY(-2px) scale(1.04);
          box-shadow: 0 0 0 1px rgba(255,255,255,.12), 0 16px 40px rgba(37,211,102,.5), 0 6px 16px rgba(0,0,0,.3);
        }
        .fx-wa-fab:active { transform: translateY(0) scale(0.98); }
        .fx-wa-ring {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 2px solid #25D366;
          opacity: 0.5;
          animation: fx-wa-ring 2.4s ease-out infinite;
          pointer-events: none;
        }
        @keyframes fx-wa-ring {
          0% { transform: scale(1); opacity: 0.6; }
          80%, 100% { transform: scale(1.7); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .fx-wa-ring { animation: none; opacity: 0; }
        }
      `}} />
    </>
  );
}
