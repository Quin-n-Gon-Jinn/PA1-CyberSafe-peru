import { useMemo, useState } from 'react';
import { securityTips } from '../data/securityContent.js';

export default function TipsSection() {
  const categories = useMemo(
    () => ['Todos', ...new Set(securityTips.map((tip) => tip.category))],
    [],
  );
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredTips = activeCategory === 'Todos'
    ? securityTips
    : securityTips.filter((tip) => tip.category === activeCategory);

  return (
    <section className="section" id="consejos">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Buenas prácticas</p>
          <h2>Consejos filtrables para mejorar tu seguridad digital</h2>
          <p>
            Selecciona una categoría y revisa recomendaciones concretas para aplicar en cuentas,
            dispositivos y redes sociales.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filtrar consejos por categoría">
          {categories.map((category) => (
            <button
              className={activeCategory === category ? 'filter-button filter-button--active' : 'filter-button'}
              type="button"
              key={category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="tips-grid">
          {filteredTips.map((tip) => (
            <article className="tip-card" key={tip.id}>
              <span>{tip.category}</span>
              <h3>{tip.title}</h3>
              <p>{tip.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
