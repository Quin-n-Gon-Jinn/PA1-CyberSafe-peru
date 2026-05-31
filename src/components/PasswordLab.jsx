import { useMemo, useState } from 'react';
import { calculatePasswordStrength, generatePassword } from '../utils/passwordUtils.js';

const generatorOptions = [
  { key: 'lowercase', label: 'Minúsculas' },
  { key: 'uppercase', label: 'Mayúsculas' },
  { key: 'numbers', label: 'Números' },
  { key: 'symbols', label: 'Símbolos' },
];

export default function PasswordLab() {
  const [password, setPassword] = useState('');
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [length, setLength] = useState(14);
  const [copied, setCopied] = useState(false);
  const [options, setOptions] = useState({
    lowercase: true,
    uppercase: true,
    numbers: true,
    symbols: true,
  });

  const strength = useMemo(() => calculatePasswordStrength(password), [password]);

  const toggleOption = (key) => {
    setOptions((current) => {
      const activeOptions = Object.values(current).filter(Boolean).length;

      if (current[key] && activeOptions === 1) {
        return current;
      }

      return { ...current, [key]: !current[key] };
    });
  };

  const handleGeneratePassword = () => {
    const nextPassword = generatePassword({ length, ...options });
    setGeneratedPassword(nextPassword);
    setPassword(nextPassword);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!generatedPassword) return;

    try {
      await navigator.clipboard.writeText(generatedPassword);
      setCopied(true);
    } catch (error) {
      setCopied(false);
    }
  };

  return (
    <section className="section section--surface" id="herramientas">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Herramientas interactivas</p>
          <h2>Laboratorio de contraseñas seguras</h2>
          <p>
            Analiza una contraseña, revisa recomendaciones y genera una clave más fuerte. Toda la lógica
            se ejecuta en el navegador, sin enviar información a servidores externos.
          </p>
        </div>

        <div className="tools-grid">
          <article className="tool-card">
            <h3>Medidor de fortaleza</h3>
            <label className="form-label" htmlFor="password-checker">
              Escribe una contraseña de prueba
            </label>
            <input
              id="password-checker"
              className="input"
              type="password"
              value={password}
              placeholder="Ejemplo: Piedra!Rio#Nube72"
              onChange={(event) => setPassword(event.target.value)}
            />

            <div className="strength-meter" aria-live="polite">
              <div className="strength-meter__top">
                <span>Nivel: {strength.level}</span>
                <strong>{strength.percentage}%</strong>
              </div>
              <div className="strength-meter__bar" aria-hidden="true">
                <span className={`strength-meter__fill strength-meter__fill--${strength.className}`} style={{ width: `${strength.percentage}%` }} />
              </div>
              <p>{strength.recommendation}</p>
            </div>

            <ul className="check-list" aria-label="Criterios de evaluación de contraseña">
              {strength.checks.map((check) => (
                <li className={check.passed ? 'check-list__item check-list__item--ok' : 'check-list__item'} key={check.label}>
                  <span aria-hidden="true">{check.passed ? '✓' : '•'}</span>
                  {check.label}
                </li>
              ))}
            </ul>
          </article>

          <article className="tool-card">
            <h3>Generador de contraseña</h3>
            <label className="form-label" htmlFor="password-length">
              Longitud: {length} caracteres
            </label>
            <input
              id="password-length"
              className="range"
              type="range"
              min="8"
              max="24"
              value={length}
              onChange={(event) => setLength(Number(event.target.value))}
            />

            <div className="option-grid">
              {generatorOptions.map((option) => (
                <label className="checkbox" key={option.key}>
                  <input
                    type="checkbox"
                    checked={options[option.key]}
                    onChange={() => toggleOption(option.key)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>

            <button className="button button--primary button--full" type="button" onClick={handleGeneratePassword}>
              Generar contraseña segura
            </button>

            <div className="generated-box" aria-live="polite">
              <code>{generatedPassword || 'Aquí aparecerá la contraseña generada'}</code>
              <button className="button button--ghost" type="button" onClick={handleCopy} disabled={!generatedPassword}>
                {copied ? 'Copiado' : 'Copiar'}
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
