export default function CtaDropdown() {
  const handleClick = () => {
    document.dispatchEvent(new CustomEvent('futura:contact'));
  };

  return (
    <>
      <button className="fx-nav-cta" onClick={handleClick}>
        Solicitar cotización
      </button>

      <style>{`
        .fx-nav-cta {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 10px 18px;
          border-radius: var(--r-full);
          background: var(--ink);
          color: var(--bg);
          font-weight: 600;
          font-size: 14px;
          border: none;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          white-space: nowrap;
          font-family: inherit;
          flex-shrink: 0;
        }

        .fx-nav-cta:hover {
          transform: translateY(-1px);
          box-shadow: 0 12px 32px rgba(255, 255, 255, 0.15);
        }

        @media (max-width: 800px) {
          .fx-nav-cta { display: none; }
        }
      `}</style>
    </>
  );
}
