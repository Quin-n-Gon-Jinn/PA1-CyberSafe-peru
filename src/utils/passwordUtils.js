const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%&*_-+=?';

const randomIndex = (max) => {
  if (globalThis.crypto?.getRandomValues) {
    const array = new Uint32Array(1);
    globalThis.crypto.getRandomValues(array);
    return array[0] % max;
  }

  return Math.floor(Math.random() * max);
};

const pickRandom = (characters) => characters[randomIndex(characters.length)];

const shuffleCharacters = (value) =>
  value
    .split('')
    .map((character) => ({ character, order: randomIndex(1000000) }))
    .sort((a, b) => a.order - b.order)
    .map((item) => item.character)
    .join('');

export const calculatePasswordStrength = (password) => {
  const checks = [
    { label: 'Mínimo 8 caracteres', passed: password.length >= 8 },
    { label: 'Mínimo 12 caracteres', passed: password.length >= 12 },
    { label: 'Incluye minúsculas', passed: /[a-z]/.test(password) },
    { label: 'Incluye mayúsculas', passed: /[A-Z]/.test(password) },
    { label: 'Incluye números', passed: /\d/.test(password) },
    { label: 'Incluye símbolos', passed: /[^A-Za-z0-9]/.test(password) },
    { label: 'Evita espacios en blanco', passed: password.length > 0 && !/\s/.test(password) },
  ];

  const score = checks.filter((check) => check.passed).length;
  const percentage = password.length === 0 ? 0 : Math.round((score / checks.length) * 100);

  if (!password) {
    return {
      score: 0,
      percentage: 0,
      level: 'Sin evaluar',
      className: 'empty',
      checks,
      recommendation: 'Escribe una contraseña para analizar su seguridad.',
    };
  }

  if (score <= 3) {
    return {
      score,
      percentage,
      level: 'Débil',
      className: 'weak',
      checks,
      recommendation: 'Aumenta la longitud y combina letras, números y símbolos.',
    };
  }

  if (score <= 5) {
    return {
      score,
      percentage,
      level: 'Aceptable',
      className: 'medium',
      checks,
      recommendation: 'Va mejorando, pero una clave de 12 o más caracteres sería más segura.',
    };
  }

  return {
    score,
    percentage,
    level: 'Fuerte',
    className: 'strong',
    checks,
    recommendation: 'Buena contraseña. Procura no reutilizarla en otros servicios.',
  };
};

export const generatePassword = ({ length, lowercase, uppercase, numbers, symbols }) => {
  const groups = [];

  if (lowercase) groups.push(LOWERCASE);
  if (uppercase) groups.push(UPPERCASE);
  if (numbers) groups.push(NUMBERS);
  if (symbols) groups.push(SYMBOLS);

  if (groups.length === 0) {
    return '';
  }

  const safeLength = Math.max(Number(length) || 12, groups.length);
  const requiredCharacters = groups.map((group) => pickRandom(group));
  const pool = groups.join('');

  while (requiredCharacters.length < safeLength) {
    requiredCharacters.push(pickRandom(pool));
  }

  return shuffleCharacters(requiredCharacters.join(''));
};
