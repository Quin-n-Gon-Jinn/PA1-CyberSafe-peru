export const threatCards = [
  {
    id: 'phishing',
    icon: '🎣',
    title: 'Phishing',
    label: 'Correos y enlaces falsos',
    description:
      'Mensajes que aparentan ser de bancos, redes sociales o servicios conocidos para robar contraseñas, códigos o datos personales.',
    action: 'Verifica el remitente, evita enlaces sospechosos y nunca compartas códigos de seguridad.',
  },
  {
    id: 'malware',
    icon: '🦠',
    title: 'Malware',
    label: 'Archivos peligrosos',
    description:
      'Programas maliciosos que pueden instalarse al descargar archivos desconocidos, cracks, supuestas actualizaciones o adjuntos infectados.',
    action: 'Descarga software desde fuentes oficiales y mantén activo el antivirus del equipo.',
  },
  {
    id: 'passwords',
    icon: '🔐',
    title: 'Contraseñas débiles',
    label: 'Accesos fáciles de adivinar',
    description:
      'Contraseñas cortas, repetidas o relacionadas con datos personales facilitan el acceso no autorizado a cuentas importantes.',
    action: 'Usa contraseñas largas, únicas y activa la autenticación de dos factores cuando sea posible.',
  },
  {
    id: 'wifi',
    icon: '📡',
    title: 'Redes Wi-Fi inseguras',
    label: 'Conexiones públicas',
    description:
      'Las redes abiertas pueden exponer información si se usan para iniciar sesión en cuentas sensibles o realizar operaciones privadas.',
    action: 'Evita trámites sensibles en redes públicas y utiliza conexiones confiables.',
  },
];

export const securityTips = [
  {
    id: 1,
    category: 'Contraseñas',
    title: 'Crea claves únicas para cada cuenta',
    text: 'Reutilizar una contraseña aumenta el riesgo: si una cuenta cae, las demás quedan expuestas.',
  },
  {
    id: 2,
    category: 'Contraseñas',
    title: 'Activa la autenticación de dos factores',
    text: 'Un segundo factor agrega una barrera extra incluso si alguien descubre tu contraseña.',
  },
  {
    id: 3,
    category: 'Phishing',
    title: 'Revisa el enlace antes de hacer clic',
    text: 'Los atacantes suelen usar dominios parecidos a los reales. Lee con calma la dirección web.',
  },
  {
    id: 4,
    category: 'Phishing',
    title: 'Desconfía de mensajes urgentes',
    text: 'Frases como “tu cuenta será bloqueada” buscan que actúes rápido y sin verificar.',
  },
  {
    id: 5,
    category: 'Dispositivos',
    title: 'Mantén el sistema actualizado',
    text: 'Las actualizaciones corrigen fallos de seguridad y reducen el riesgo de ataques conocidos.',
  },
  {
    id: 6,
    category: 'Dispositivos',
    title: 'Bloquea tu equipo al alejarte',
    text: 'Una sesión abierta puede permitir que otra persona acceda a información privada.',
  },
  {
    id: 7,
    category: 'Privacidad',
    title: 'Comparte menos datos personales',
    text: 'Publicar ubicación, fechas o información familiar puede facilitar engaños personalizados.',
  },
  {
    id: 8,
    category: 'Privacidad',
    title: 'Revisa permisos de aplicaciones',
    text: 'Una app no siempre necesita acceso a contactos, cámara, micrófono o ubicación.',
  },
];

export const checklistItems = [
  {
    id: 'two-factor',
    title: 'Activé la verificación en dos pasos en mis cuentas principales.',
  },
  {
    id: 'unique-passwords',
    title: 'Uso contraseñas diferentes para correo, banco, universidad y redes sociales.',
  },
  {
    id: 'updates',
    title: 'Actualizo mi sistema operativo, navegador y aplicaciones.',
  },
  {
    id: 'backups',
    title: 'Tengo una copia de seguridad de archivos importantes.',
  },
  {
    id: 'suspicious-links',
    title: 'Verifico enlaces y remitentes antes de ingresar datos personales.',
  },
];

export const quizQuestions = [
  {
    id: 1,
    question: 'Recibes un correo que dice que tu cuenta bancaria será bloqueada y trae un enlace. ¿Qué haces primero?',
    options: [
      'Ingresar rápido al enlace para evitar el bloqueo.',
      'Verificar el remitente y entrar desde la página oficial del banco.',
      'Reenviar el correo a mis contactos para avisarles.',
    ],
    correctOption: 1,
    explanation: 'La opción segura es verificar el remitente y acceder desde canales oficiales, no desde enlaces sospechosos.',
  },
  {
    id: 2,
    question: '¿Cuál de estas contraseñas es más segura?',
    options: ['12345678', 'Quinn2026', 'Piedra!Rio#Nube72'],
    correctOption: 2,
    explanation: 'Una contraseña larga, con palabras no obvias, números y símbolos, es más difícil de adivinar.',
  },
  {
    id: 3,
    question: '¿Qué ventaja tiene activar la autenticación de dos factores?',
    options: [
      'Permite usar la misma clave en todas las cuentas.',
      'Agrega una verificación adicional además de la contraseña.',
      'Evita la necesidad de actualizar el navegador.',
    ],
    correctOption: 1,
    explanation: 'El segundo factor reduce el riesgo si la contraseña principal se filtra o es descubierta.',
  },
  {
    id: 4,
    question: '¿Qué deberías hacer antes de instalar una aplicación desconocida?',
    options: [
      'Revisar su origen, permisos y reputación.',
      'Instalarla si tiene un ícono llamativo.',
      'Desactivar el antivirus para que funcione mejor.',
    ],
    correctOption: 0,
    explanation: 'Verificar el origen y los permisos ayuda a evitar malware o apps que recopilan datos innecesarios.',
  },
];

export const quickStats = [
  { value: '4', label: 'amenazas explicadas' },
  { value: '8', label: 'consejos prácticos' },
  { value: '3', label: 'herramientas interactivas' },
];
