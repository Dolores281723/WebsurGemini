document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contactForm');
  // Asegurarse de que el formulario exista en la página actual
  if (!form) {
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  const formResponse = document.getElementById('formResponse');

  form.addEventListener('submit', function (event) {
    event.preventDefault(); // Detener el envío tradicional del formulario

    // --- Validación de campos ---
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const privacyCheck = document.getElementById('privacyCheck').checked;
    let isValid = true;

    // Limpiar mensajes de error/éxito previos
    formResponse.textContent = '';
    formResponse.className = '';

    if (!name || !email || !message) {
      isValid = false;
      formResponse.textContent = 'Por favor, rellena los campos de nombre, email y mensaje.';
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      isValid = false;
      formResponse.textContent = 'Por favor, introduce una dirección de correo electrónico válida.';
    } else if (!privacyCheck) {
      isValid = false;
      formResponse.textContent = 'Debes aceptar la política de privacidad para poder enviar el mensaje.';
    }

    if (!isValid) {
      formResponse.className = 'alert alert-danger mt-3';
      return; // Detener si la validación falla
    }

    // --- Envío de datos al Backend (Cloudflare Worker) ---
    submitButton.disabled = true;
    submitButton.textContent = 'Enviando...';

    const formData = {
      name: name,
      email: email,
      subject: document.getElementById('subject').value.trim(),
      message: message,
    };

    fetch('/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    })
    .then(response => {
        if (!response.ok) {
            // Si la respuesta del servidor no es OK, capturamos el error
            return response.json().then(err => { throw new Error(err.error || 'Error en el servidor.') });
        }
        return response.json();
    })
    .then(data => {
      formResponse.textContent = '¡Gracias! Tu mensaje ha sido enviado correctamente.';
      formResponse.className = 'alert alert-success mt-3';
      form.reset(); // Limpiar el formulario
    })
    .catch(error => {
      formResponse.textContent = `Hubo un error al enviar el mensaje: ${error.message}`;
      formResponse.className = 'alert alert-danger mt-3';
      console.error('Error en el envío del formulario:', error);
    })
    .finally(() => {
      // Reactivar el botón de envío
      submitButton.disabled = false;
      submitButton.textContent = 'Enviar Mensaje';
    });
  });
});
