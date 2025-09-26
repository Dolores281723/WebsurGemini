
export async function onRequestPost({ request, env }) {
  // Comprobamos que la petición sea de tipo JSON
  const contentType = request.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return new Response(JSON.stringify({ error: 'Petición inválida. Se esperaba JSON.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const { name, email, subject, message } = await request.json();

    // Validación básica en el servidor
    if (!name || !email || !message) {
      return new Response(JSON.stringify({ error: 'Faltan campos requeridos.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Obtenemos la clave de API de las variables de entorno de Cloudflare
    const resendApiKey = env.RESEND_API_KEY;
    if (!resendApiKey) {
      console.error('Error: La variable de entorno RESEND_API_KEY no está configurada.');
      return new Response(JSON.stringify({ error: 'Error de configuración en el servidor.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Preparamos el correo a enviar
    const emailPayload = {
      from: 'WebSur Form <onboarding@resend.dev>',
      to: ['aguileradolores281723@gmail.com'],
      subject: `Nuevo Mensaje de WebSur: ${subject || 'Sin Asunto'}`,
      html: `
        <h1>Nuevo mensaje desde el formulario de contacto</h1>
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
        <p><strong>Asunto:</strong> ${subject || 'No proporcionado'}</p>
        <hr>
        <p><strong>Mensaje:</strong></p>
        <p style="white-space: pre-wrap;">${message}</p>
      `,
    };

    // Hacemos la petición a la API de Resend
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify(emailPayload),
    });

    // Comprobamos si Resend procesó el envío correctamente
    if (resendResponse.ok) {
      return new Response(JSON.stringify({ message: 'Correo enviado con éxito.' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    } else {
      const errorData = await resendResponse.json();
      console.error('Error de la API de Resend:', errorData);
      return new Response(JSON.stringify({ error: 'Fallo al enviar el correo.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  } catch (error) {
    console.error('Error en la Cloudflare Worker:', error);
    return new Response(JSON.stringify({ error: 'Ha ocurrido un error inesperado.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

// Función principal que solo admite peticiones POST
export async function onRequest(context) {
    if (context.request.method === 'POST') {
        return await onRequestPost(context);
    }
    return new Response(JSON.stringify({ error: 'Método no permitido.' }), {
        status: 405,
        headers: { 'Content-Type': 'application/json' },
    });
}
