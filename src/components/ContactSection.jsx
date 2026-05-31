import { useState } from 'react';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

const validateForm = (formData) => {
  const errors = {};

  if (formData.name.trim().length < 3) {
    errors.name = 'Ingresa un nombre válido de al menos 3 caracteres.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email)) {
    errors.email = 'Ingresa un correo electrónico válido.';
  }

  if (formData.phone && !/^9\d{8}$/.test(formData.phone)) {
    errors.phone = 'El celular debe iniciar con 9 y tener 9 dígitos.';
  }

  if (formData.message.trim().length < 15) {
    errors.message = 'El mensaje debe tener al menos 15 caracteres.';
  }

  return errors;
};

export default function ContactSection() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateForm(formData);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setFormData(initialForm);
    }
  };

  return (
    <section className="section" id="contacto">
      <div className="container contact-layout">
        <div>
          <p className="eyebrow">Contacto simulado</p>
          <h2>Solicita una charla de seguridad digital</h2>
          <p>
            Este formulario demuestra validación con JavaScript. No envía datos a un servidor real, pero
            verifica campos obligatorios y muestra mensajes de error o éxito.
          </p>
          <div className="contact-note">
            <strong>Ejemplo de uso académico:</strong> La validación evita correos mal escritos, mensajes vacíos
            y números de celular con formato incorrecto.
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="field-group">
            <label htmlFor="name">Nombre completo</label>
            <input
              id="name"
              name="name"
              className="input"
              type="text"
              value={formData.name}
              onChange={updateField}
              placeholder="Ejemplo: Quinn"
            />
            {errors.name && <small className="error-message">{errors.name}</small>}
          </div>

          <div className="field-group">
            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              name="email"
              className="input"
              type="email"
              value={formData.email}
              onChange={updateField}
              placeholder="nombre@correo.com"
            />
            {errors.email && <small className="error-message">{errors.email}</small>}
          </div>

          <div className="field-group">
            <label htmlFor="phone">Celular opcional</label>
            <input
              id="phone"
              name="phone"
              className="input"
              type="tel"
              value={formData.phone}
              onChange={updateField}
              placeholder="987654321"
              maxLength="9"
            />
            {errors.phone && <small className="error-message">{errors.phone}</small>}
          </div>

          <div className="field-group">
            <label htmlFor="message">Mensaje</label>
            <textarea
              id="message"
              name="message"
              className="input textarea"
              value={formData.message}
              onChange={updateField}
              placeholder="Cuéntanos qué tema de seguridad digital te interesa..."
            />
            {errors.message && <small className="error-message">{errors.message}</small>}
          </div>

          <button className="button button--primary button--full" type="submit">
            Enviar solicitud
          </button>

          {submitted && (
            <p className="success-message" role="status">
              Solicitud validada correctamente. Mensaje simulado enviado.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
