import { useEffect, useMemo, useState } from 'react';
import { checklistItems } from '../data/securityContent.js';

const STORAGE_KEY = 'cybersafe-checklist';

const getInitialCompletedItems = () => {
  try {
    const storedValue = localStorage.getItem(STORAGE_KEY);
    return storedValue ? JSON.parse(storedValue) : [];
  } catch (error) {
    return [];
  }
};

export default function ChecklistSection() {
  const [completedItems, setCompletedItems] = useState(getInitialCompletedItems);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedItems));
  }, [completedItems]);

  const progress = useMemo(
    () => Math.round((completedItems.length / checklistItems.length) * 100),
    [completedItems.length],
  );

  const toggleItem = (itemId) => {
    setCompletedItems((currentItems) => (
      currentItems.includes(itemId)
        ? currentItems.filter((id) => id !== itemId)
        : [...currentItems, itemId]
    ));
  };

  const resetChecklist = () => setCompletedItems([]);

  return (
    <section className="section section--compact">
      <div className="container checklist-layout">
        <div>
          <p className="eyebrow">Autoevaluación</p>
          <h2>Checklist de hábitos seguros</h2>
          <p>
            Marca las acciones que ya aplicas. El avance se guarda en LocalStorage para conservar el progreso
            aunque cierres el navegador.
          </p>
        </div>

        <article className="checklist-card">
          <div className="progress-box">
            <div>
              <span>Progreso de seguridad</span>
              <strong>{progress}%</strong>
            </div>
            <div className="progress-box__bar" aria-hidden="true">
              <span style={{ width: `${progress}%` }} />
            </div>
          </div>

          <ul className="habit-list">
            {checklistItems.map((item) => (
              <li key={item.id}>
                <label className="habit-item">
                  <input
                    type="checkbox"
                    checked={completedItems.includes(item.id)}
                    onChange={() => toggleItem(item.id)}
                  />
                  <span>{item.title}</span>
                </label>
              </li>
            ))}
          </ul>

          <button className="button button--secondary button--full" type="button" onClick={resetChecklist}>
            Reiniciar checklist
          </button>
        </article>
      </div>
    </section>
  );
}
