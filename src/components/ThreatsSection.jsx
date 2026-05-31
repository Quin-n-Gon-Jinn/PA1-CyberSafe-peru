import { threatCards } from '../data/securityContent.js';

export default function ThreatsSection() {
  return (
    <section className="section" id="amenazas">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Riesgos frecuentes</p>
          <h2>Amenazas digitales que todos debemos reconocer</h2>
          <p>
            La prevención empieza identificando señales de alerta. Estas tarjetas resumen amenazas comunes
            y una acción concreta para reducir el riesgo.
          </p>
        </div>

        <div className="cards-grid">
          {threatCards.map((threat) => (
            <article className="info-card" key={threat.id}>
              <div className="info-card__icon" aria-hidden="true">{threat.icon}</div>
              <span className="tag">{threat.label}</span>
              <h3>{threat.title}</h3>
              <p>{threat.description}</p>
              <div className="callout">
                <strong>Acción segura:</strong> {threat.action}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
