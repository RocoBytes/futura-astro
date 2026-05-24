import { useState } from 'react';
import { SERVICE_OPTIONS } from '../../data/contact';

interface FormState {
  nombre: string;
  email: string;
  empresa: string;
  telefono: string;
  servicio: string;
  mensaje: string;
}

type Status = 'idle' | 'sending' | 'success' | 'error';

function ContactField({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="ct-field">
      <span className="ct-field-l">
        {label}
        {required && <span className="ct-field-req">*</span>}
      </span>
      {children}
    </label>
  );
}

const ctFormStyles = `
  .ct-formsec {
    position: relative;
    padding: 0 var(--pad-x) clamp(56px, 8vw, 96px);
  }
  .ct-formsec-inner {
    max-width: var(--max-w);
    margin: 0 auto;
  }
  .ct-formsec-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 24px;
  }
  @media (min-width: 980px) {
    .ct-formsec-grid {
      grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
      gap: 32px;
    }
  }

  /* FORM */
  .ct-form {
    background: linear-gradient(180deg, rgba(255,255,255,.035), rgba(255,255,255,.015));
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: clamp(24px, 4vw, 40px);
    backdrop-filter: blur(20px);
    display: flex; flex-direction: column;
    gap: 22px;
  }
  .ct-form-head { margin-bottom: 4px; }
  .ct-form-t {
    font-size: clamp(22px, 2.6vw, 28px);
    font-weight: 600;
    letter-spacing: -0.02em;
    margin: 0 0 6px;
  }
  .ct-form-d {
    font-size: 14px;
    line-height: 1.55;
    color: var(--ink-2);
    margin: 0;
  }

  .ct-form-row {
    display: grid;
    grid-template-columns: 1fr;
    gap: 14px;
  }
  @media (min-width: 600px) {
    .ct-form-row { grid-template-columns: 1fr 1fr; gap: 16px; }
  }

  .ct-field {
    display: flex; flex-direction: column;
    gap: 8px;
  }
  .ct-field-l {
    font-size: 12px;
    color: var(--ink-2);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    font-weight: 600;
    display: inline-flex; align-items: center; gap: 4px;
  }
  .ct-field-req { color: var(--accent); }

  .ct-field input,
  .ct-field textarea {
    width: 100%;
    background: rgba(0,0,0,.25);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 12px 14px;
    color: var(--ink);
    font: inherit;
    font-size: 14px;
    transition: background .2s, border-color .2s, box-shadow .2s;
  }
  .ct-field textarea {
    resize: vertical;
    min-height: 110px;
    font-family: inherit;
  }
  .ct-field input::placeholder,
  .ct-field textarea::placeholder {
    color: var(--ink-3);
  }
  .ct-field input:focus,
  .ct-field textarea:focus {
    outline: none;
    background: rgba(0,0,0,.4);
    border-color: rgba(122,161,255,.5);
    box-shadow: 0 0 0 3px rgba(122,161,255,.12);
  }

  /* Chips de servicio */
  .ct-chips {
    display: flex; flex-wrap: wrap;
    gap: 8px;
  }
  .ct-chip {
    display: inline-flex; align-items: center;
    gap: 8px;
    padding: 8px 14px;
    border-radius: 999px;
    background: rgba(255,255,255,.03);
    border: 1px solid var(--border);
    color: var(--ink-2);
    font-size: 13px;
    font-weight: 500;
    transition: all .2s;
    cursor: pointer;
  }
  .ct-chip:hover {
    background: rgba(255,255,255,.06);
    border-color: rgba(255,255,255,.15);
    color: var(--ink);
  }
  .ct-chip--active {
    background: rgba(122,161,255,.15);
    border-color: rgba(122,161,255,.45);
    color: var(--ink);
    box-shadow: 0 0 0 1px rgba(122,161,255,.2);
  }
  .ct-chip-ico {
    font-size: 14px;
    color: var(--accent);
    line-height: 1;
  }
  .ct-chip--active .ct-chip-ico {
    color: var(--accent);
  }

  .ct-form-error {
    padding: 12px 14px;
    background: rgba(255,154,122,.1);
    border: 1px solid rgba(255,154,122,.3);
    border-radius: 10px;
    font-size: 13px;
    color: #ffb89e;
  }

  .ct-form-foot {
    display: flex; align-items: center;
    gap: 16px;
    flex-wrap: wrap;
    padding-top: 8px;
  }
  .ct-form-foot .fx-btn-primary[disabled] {
    opacity: 0.7;
    cursor: not-allowed;
  }
  .ct-form-meta {
    font-size: 12px;
    color: var(--ink-3);
  }
  .ct-form-meta a {
    color: var(--ink-2);
    text-decoration: underline;
    text-underline-offset: 2px;
  }
  .ct-form-meta a:hover { color: var(--ink); }

  .ct-spinner {
    width: 14px; height: 14px;
    border-radius: 50%;
    border: 2px solid rgba(0,0,0,.2);
    border-top-color: rgba(0,0,0,.7);
    animation: ct-spin .8s linear infinite;
  }
  @keyframes ct-spin {
    to { transform: rotate(360deg); }
  }

  /* SUCCESS STATE */
  .ct-success {
    text-align: center;
    padding: clamp(40px, 6vw, 80px) clamp(24px, 4vw, 60px);
    background: linear-gradient(135deg, rgba(122,255,155,.08), rgba(122,161,255,.04));
    border: 1px solid rgba(122,255,155,.25);
    border-radius: 24px;
    max-width: 640px;
    margin: 0 auto;
  }
  .ct-success-ico {
    width: 64px; height: 64px;
    border-radius: 50%;
    background: rgba(122,255,155,.15);
    border: 1px solid rgba(122,255,155,.4);
    color: #7aff9b;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 20px;
  }
  .ct-success-t {
    font-size: clamp(28px, 4vw, 40px);
    font-weight: 700;
    letter-spacing: -0.025em;
    margin: 0 0 12px;
  }
  .ct-success-d {
    font-size: 16px;
    line-height: 1.55;
    color: var(--ink-2);
    margin: 0 0 18px;
  }
  .ct-success-d strong { color: var(--ink); }
  .ct-success-meta {
    font-size: 13px;
    color: var(--ink-3);
    padding: 12px 18px;
    background: rgba(255,255,255,.03);
    border: 1px solid var(--border);
    border-radius: 999px;
    display: inline-block;
    margin-bottom: 28px;
  }
  .ct-success-meta a {
    color: var(--accent);
    font-weight: 600;
  }
  .ct-success-actions {
    display: flex; gap: 12px; justify-content: center;
    flex-wrap: wrap;
  }

  /* METHODS PANEL */
  .ct-methods {
    display: flex; flex-direction: column;
    gap: 10px;
  }
  .ct-methods-t {
    font-size: 14px;
    font-weight: 600;
    color: var(--ink-2);
    text-transform: uppercase;
    letter-spacing: 0.12em;
    margin: 0 0 8px;
  }

  .ct-method-card {
    display: flex; align-items: center;
    gap: 14px;
    padding: 16px 18px;
    background: rgba(255,255,255,.03);
    border: 1px solid var(--border);
    border-radius: 14px;
    transition: background .2s, border-color .2s, transform .2s;
  }
  .ct-method-card:hover {
    background: rgba(255,255,255,.05);
    border-color: rgba(122,161,255,.3);
    transform: translateX(4px);
  }
  .ct-method-ico {
    flex-shrink: 0;
    width: 42px; height: 42px;
    border-radius: 11px;
    display: flex; align-items: center; justify-content: center;
  }
  .ct-method-ico--g {
    background: rgba(122,255,155,.15);
    border: 1px solid rgba(122,255,155,.3);
    color: #7aff9b;
  }
  .ct-method-ico--p {
    background: rgba(198,154,255,.18);
    border: 1px solid rgba(198,154,255,.3);
    color: #c69aff;
  }
  .ct-method-body { flex: 1; min-width: 0; }
  .ct-method-l {
    font-size: 11px;
    color: var(--ink-3);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: 4px;
  }
  .ct-method-v {
    font-size: 15px;
    font-weight: 600;
    color: var(--ink);
    margin-bottom: 2px;
  }
  .ct-method-sub {
    font-size: 12px;
    color: var(--ink-3);
  }
  .ct-method-arrow {
    flex-shrink: 0;
    color: var(--ink-3);
    transition: color .2s, transform .2s;
  }
  .ct-method-card:hover .ct-method-arrow {
    color: var(--ink);
    transform: translateX(2px);
  }

  .ct-office {
    margin-top: 8px;
    padding: 18px 20px;
    background: linear-gradient(135deg, rgba(122,161,255,.06), rgba(198,154,255,.03));
    border: 1px solid rgba(122,161,255,.2);
    border-radius: 14px;
  }
  .ct-office-h {
    display: flex; align-items: center; gap: 6px;
    font-size: 11px;
    color: var(--ink-3);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 10px;
  }
  .ct-office-h svg { color: var(--accent); }
  .ct-office-v {
    font-size: 15px;
    font-weight: 600;
    margin-bottom: 4px;
  }
  .ct-office-sub {
    font-size: 13px;
    color: var(--ink-2);
    margin-bottom: 12px;
  }
  .ct-office-hours {
    display: flex; align-items: center; gap: 8px;
    font-size: 12px;
    color: var(--ink-3);
    padding-top: 12px;
    border-top: 1px solid var(--border);
  }
  .ct-office-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: #7aff9b;
    box-shadow: 0 0 6px #7aff9b;
  }

  .ct-social {
    display: flex; gap: 8px;
    margin-top: 6px;
  }
  .ct-social-l {
    width: 38px; height: 38px;
    border-radius: 10px;
    background: rgba(255,255,255,.03);
    border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    color: var(--ink-2);
    transition: all .2s;
  }
  .ct-social-l:hover {
    background: rgba(122,161,255,.12);
    border-color: rgba(122,161,255,.3);
    color: var(--ink);
    transform: translateY(-2px);
  }
`;

const emptyForm: FormState = {
  nombre: '',
  email: '',
  empresa: '',
  telefono: '',
  servicio: '',
  mensaje: '',
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  const update = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const setServ = (v: string) => setForm({ ...form, servicio: v });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nombre || !form.email || !form.mensaje) {
      setError('Por favor complete nombre, email y mensaje.');
      return;
    }
    setStatus('sending');
    setError(null);

    try {
      // ─────────────────────────────────────────────────────────────
      // INTEGRACIÓN CON RESEND
      // ─────────────────────────────────────────────────────────────
      // En producción, este fetch debe apuntar a un endpoint server-side
      // (Vercel/Netlify/Cloudflare Function) que llame a Resend con la
      // API key guardada en variables de entorno. Estructura ejemplo:
      //
      //   // /api/contact.js (Vercel)
      //   import { Resend } from 'resend';
      //   const resend = new Resend(process.env.RESEND_API_KEY);
      //
      //   export default async function handler(req, res) {
      //     const { nombre, email, empresa, telefono, servicio,
      //             mensaje } = req.body;
      //
      //     await resend.emails.send({
      //       from: 'Futura Contacto <contacto@futura.cl>',
      //       to:   ['contacto@futura.cl'],
      //       replyTo: email,
      //       subject: `Nuevo lead · ${servicio || 'Consulta general'} · ${nombre}`,
      //       html: `<h2>Nuevo contacto desde futura.cl</h2>
      //              <p><b>Nombre:</b> ${nombre}</p>
      //              <p><b>Email:</b> ${email}</p>
      //              <p><b>Empresa:</b> ${empresa || '—'}</p>
      //              <p><b>Teléfono:</b> ${telefono || '—'}</p>
      //              <p><b>Servicio:</b> ${servicio || '—'}</p>
      //              <p><b>Mensaje:</b><br>${mensaje.replace(/\n/g,'<br>')}</p>`,
      //     });
      //
      //     // (opcional) email de confirmación al cliente
      //     await resend.emails.send({
      //       from: 'Futura <hola@futura.cl>',
      //       to:   [email],
      //       subject: 'Recibimos tu mensaje · Futura',
      //       html: `Hola ${nombre}, gracias por escribir. Te respondemos en menos de 24h hábiles.`,
      //     });
      //
      //     res.status(200).json({ ok: true });
      //   }
      //
      // const r = await fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(form),
      // });
      // if (!r.ok) throw new Error('Falló envío');
      // ─────────────────────────────────────────────────────────────

      // Demo: simulamos 1.2s de envío y respondemos OK.
      await new Promise<void>(res => setTimeout(res, 1200));
      setStatus('success');
    } catch {
      setStatus('error');
      setError('No pudimos enviar el mensaje. Inténtelo más tarde o escríbanos por WhatsApp al +56 9 6418 9977.');
    }
  };

  if (status === 'success') {
    return (
      <section className="ct-formsec" id="formulario">
        <div className="ct-formsec-inner">
          <div className="ct-success">
            <div className="ct-success-ico">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12l5 5L20 7" />
              </svg>
            </div>
            <h2 className="ct-success-t">¡Mensaje enviado!</h2>
            <p className="ct-success-d">
              Gracias por escribirnos, <strong>{form.nombre.split(' ')[0]}</strong>.
              Le respondemos en menos de 24 horas hábiles al correo{' '}
              <strong>{form.email}</strong>.
            </p>
            <div className="ct-success-meta">
              ¿Algo urgente? Escríbanos por WhatsApp al{' '}
              <a href="https://wa.me/56964189977" target="_blank" rel="noopener noreferrer">+56 9 6418 9977</a>
            </div>
            <div className="ct-success-actions">
              <a href="#calendly" className="fx-btn fx-btn-primary">
                Agendar reunión ahora
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
              <button
                className="fx-btn"
                onClick={() => { setForm(emptyForm); setStatus('idle'); }}
              >
                Enviar otro mensaje
              </button>
            </div>
          </div>
        </div>
        <style>{ctFormStyles}</style>
      </section>
    );
  }

  return (
    <section className="ct-formsec" id="formulario">
      <div className="ct-formsec-inner">
        <div className="ct-formsec-grid">
          <form className="ct-form" onSubmit={submit} noValidate>
            <div className="ct-form-head">
              <h2 className="ct-form-t">Envíenos un mensaje</h2>
              <p className="ct-form-d">
                Mientras más detalle nos dé, más precisa será la propuesta.
                Todo es confidencial.
              </p>
            </div>

            <div className="ct-form-row">
              <ContactField label="Nombre completo" required>
                <input type="text" required value={form.nombre} onChange={update('nombre')} placeholder="Juan Pérez" />
              </ContactField>
              <ContactField label="Email corporativo" required>
                <input type="email" required value={form.email} onChange={update('email')} placeholder="juan@empresa.cl" />
              </ContactField>
            </div>

            <div className="ct-form-row">
              <ContactField label="Empresa">
                <input type="text" value={form.empresa} onChange={update('empresa')} placeholder="Distribuidora SpA" />
              </ContactField>
              <ContactField label="Teléfono">
                <input type="tel" value={form.telefono} onChange={update('telefono')} placeholder="+56 9 1234 5678" />
              </ContactField>
            </div>

            <ContactField label="¿En qué le podemos ayudar?">
              <div className="ct-chips">
                {SERVICE_OPTIONS.map(o => (
                  <button
                    type="button"
                    key={o.v}
                    className={`ct-chip${form.servicio === o.v ? ' ct-chip--active' : ''}`}
                    onClick={() => setServ(o.v)}
                  >
                    <span className="ct-chip-ico">{o.icon}</span>
                    {o.l}
                  </button>
                ))}
              </div>
            </ContactField>

            <ContactField label="Cuéntenos su proyecto" required>
              <textarea
                rows={5}
                required
                value={form.mensaje}
                onChange={update('mensaje')}
                placeholder="¿Qué quieren lograr? ¿Qué tienen hoy? ¿Plazos en mente?"
              />
            </ContactField>

            {error && <div className="ct-form-error">{error}</div>}

            <div className="ct-form-foot">
              <button type="submit" className="fx-btn fx-btn-primary" disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <>
                    <span className="ct-spinner" />
                    Enviando...
                  </>
                ) : (
                  <>
                    Enviar mensaje
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                  </>
                )}
              </button>
              <span className="ct-form-meta">
                Al enviar acepta nuestra <a href="/privacidad">política de privacidad</a>.
              </span>
            </div>
          </form>

          <aside className="ct-methods">
            <h3 className="ct-methods-t">O contáctenos directamente</h3>

            <a
              href="https://wa.me/56964189977?text=Hola%20Futura,%20estoy%20interesado/a%20en%20sus%20servicios"
              target="_blank"
              rel="noopener noreferrer"
              className="ct-method-card"
            >
              <div className="ct-method-ico ct-method-ico--g">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.4c1.4.8 3 1.2 4.8 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2zm5.5 14.2c-.2.6-1.2 1.1-1.6 1.2-.4.1-1 .1-1.5-.1-.4-.1-.9-.3-1.6-.6-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 .9-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4-.1.6.5l.8 2c.1.1.1.3 0 .4l-.3.4-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.3 1.3 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.3.7-.2.3.1 1.8.9 2.1 1 .3.2.5.2.6.4.1.1.1.7-.1 1.3z" />
                </svg>
              </div>
              <div className="ct-method-body">
                <div className="ct-method-l">WhatsApp</div>
                <div className="ct-method-v">+56 9 6418 9977</div>
                <div className="ct-method-sub">Lun a vie · 09:00 a 17:45h</div>
              </div>
              <svg className="ct-method-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>

            <a href="#calendly" className="ct-method-card">
              <div className="ct-method-ico ct-method-ico--p">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18M8 14h2M14 14h2M8 18h2M14 18h2" />
                </svg>
              </div>
              <div className="ct-method-body">
                <div className="ct-method-l">Calendly</div>
                <div className="ct-method-v">Agendar reunión 30min</div>
                <div className="ct-method-sub">Sin costo · diagnóstico inicial</div>
              </div>
              <svg className="ct-method-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>

            <div className="ct-office">
              <div className="ct-office-h">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-12a8 8 0 0 0-16 0c0 8 8 12 8 12z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Oficina</span>
              </div>
              <div className="ct-office-v">Antonio Bellet 193, Of. 1210</div>
              <div className="ct-office-sub">Providencia, Santiago · Chile</div>
              <div className="ct-office-hours">
                <span className="ct-office-dot" />
                Atención presencial con cita previa
              </div>
            </div>

            <div className="ct-social">
              <a href="https://www.instagram.com/agencia.digital.futura/" className="ct-social-l" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              <a href="https://www.linkedin.com/company/agencia-digital-futura" className="ct-social-l" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM8.3 18.3H5.7v-8.6h2.6v8.6zM7 8.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm11.3 9.8h-2.6v-4.2c0-1-.4-1.7-1.3-1.7s-1.4.6-1.6 1.2v4.7h-2.6v-8.6h2.6v1.1c.4-.6 1.1-1.4 2.6-1.4 1.9 0 2.9 1.2 2.9 3.7v5.2z" />
                </svg>
              </a>
              <a href="https://www.facebook.com/profile.php?id=61576535625777" className="ct-social-l" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H8v-3h2.4V9.5c0-2.4 1.4-3.7 3.6-3.7 1 0 2.1.2 2.1.2v2.3h-1.2c-1.2 0-1.5.7-1.5 1.5V12h2.6l-.4 3h-2.2v7A10 10 0 0 0 22 12z" />
                </svg>
              </a>
            </div>
          </aside>
        </div>
      </div>

      <style>{ctFormStyles}</style>
    </section>
  );
}
