import { quickStats } from '../data/securityContent.js';

export default function Hero() {
  return (
    <section className="hero section" id="inicio">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="eyebrow">Educación digital para usuarios responsables</p>
          <h1>Protege tu identidad y navega con seguridad en internet.</h1>
          <p className="hero__description">
            CyberSafe Perú es una página educativa que explica amenazas digitales comunes y ofrece
            herramientas interactivas para mejorar hábitos de ciberseguridad.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="#herramientas">
              Probar herramientas
            </a>
            <a className="button button--secondary" href="#consejos">
              Ver consejos
            </a>
          </div>
        </div>

        <article className="hero-card" aria-label="Resumen de seguridad digital">
          <div className="hero-card__shield" aria-hidden="true">🔒</div>
          <h2>Diagnóstico rápido</h2>
          <p>
            Revisa la fortaleza de tus contraseñas, genera claves más seguras y evalúa tus conocimientos
            con un quiz interactivo.
          </p>
          <div className="stat-grid">
            {quickStats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
