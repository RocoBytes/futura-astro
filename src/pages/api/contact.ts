import type { APIRoute } from 'astro';
import { Resend } from 'resend';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const headers = { 'Content-Type': 'application/json' };

  try {
    const body = await request.json();
    const { nombre, email, empresa, telefono, servicio, mensaje, website } = body;

    if (website) {
      return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
    }

    if (!nombre?.trim() || !email?.trim() || !mensaje?.trim()) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Campos requeridos incompletos.' }),
        { status: 400, headers }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Email inválido.' }),
        { status: 400, headers }
      );
    }

    const resend = new Resend(import.meta.env.RESEND_API_KEY);
    const toEmail = import.meta.env.CONTACT_TO_EMAIL || 'contacto@futura.cl';

    await resend.emails.send({
      from: 'Futura Web <contacto@futura.cl>',
      to: [toEmail],
      replyTo: email,
      subject: `Nuevo lead · ${servicio || 'Consulta general'} · ${nombre}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;">
          <h2 style="color:#7aa1ff;margin:0 0 24px;">Nuevo mensaje desde futura.cl</h2>
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <tr><td style="padding:10px 8px;border-bottom:1px solid #eee;color:#666;width:120px;">Nombre</td><td style="padding:10px 8px;border-bottom:1px solid #eee;"><strong>${nombre}</strong></td></tr>
            <tr><td style="padding:10px 8px;border-bottom:1px solid #eee;color:#666;">Email</td><td style="padding:10px 8px;border-bottom:1px solid #eee;"><a href="mailto:${email}" style="color:#7aa1ff;">${email}</a></td></tr>
            <tr><td style="padding:10px 8px;border-bottom:1px solid #eee;color:#666;">Empresa</td><td style="padding:10px 8px;border-bottom:1px solid #eee;">${empresa || '—'}</td></tr>
            <tr><td style="padding:10px 8px;border-bottom:1px solid #eee;color:#666;">Teléfono</td><td style="padding:10px 8px;border-bottom:1px solid #eee;">${telefono || '—'}</td></tr>
            <tr><td style="padding:10px 8px;border-bottom:1px solid #eee;color:#666;">Servicio</td><td style="padding:10px 8px;border-bottom:1px solid #eee;">${servicio || '—'}</td></tr>
            <tr><td style="padding:10px 8px;color:#666;vertical-align:top;">Mensaje</td><td style="padding:10px 8px;">${mensaje.replace(/\n/g, '<br>')}</td></tr>
          </table>
        </div>
      `,
    });

    await resend.emails.send({
      from: 'Futura <contacto@futura.cl>',
      to: [email],
      subject: 'Recibimos tu mensaje · Futura',
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;">
          <h2 style="color:#7aa1ff;">Hola ${nombre},</h2>
          <p style="color:#444;line-height:1.6;">Recibimos tu mensaje y te responderemos en menos de 24 horas hábiles.</p>
          <p style="color:#888;font-size:13px;">Puedes responder directamente a este correo si necesitas agregar información.</p>
          <hr style="border:none;border-top:1px solid #eee;margin:24px 0;">
          <p style="font-size:12px;color:#aaa;">Futura SpA · Antonio Bellet 193, Of. 1210 · Providencia, Santiago</p>
        </div>
      `,
    });

    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });

  } catch (err) {
    console.error('[contact] error:', err);
    return new Response(
      JSON.stringify({ ok: false, error: 'Error interno. Intente nuevamente.' }),
      { status: 500, headers }
    );
  }
};
