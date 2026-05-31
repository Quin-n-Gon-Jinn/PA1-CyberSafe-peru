# CyberSafe Perú

Proyecto académico para el Producto Académico 1 del curso **Programación Web**.

CyberSafe Perú es una página web educativa sobre ciberseguridad. Presenta amenazas digitales frecuentes, consejos filtrables y herramientas interactivas para fortalecer hábitos de seguridad digital.

## Tecnologías utilizadas

- HTML5: estructura base en `index.html` y estructura semántica mediante componentes JSX.
- CSS3: diseño responsive, variables CSS, tarjetas, gradientes, modo oscuro, animaciones y media queries.
- JavaScript: validaciones, eventos, cálculo de fortaleza de contraseña, generador de contraseñas, quiz y LocalStorage.
- React + Vite: framework y entorno de desarrollo para crear componentes reutilizables y una interfaz dinámica.

## Funcionalidades principales

- Diseño responsive para escritorio, tablet y móvil.
- Navegación con menú adaptable.
- Modo claro/oscuro con guardado en LocalStorage.
- Sección de amenazas digitales.
- Medidor de fortaleza de contraseña.
- Generador de contraseñas seguras.
- Consejos filtrables por categoría.
- Checklist de hábitos seguros con persistencia local.
- Quiz interactivo con puntuación y retroalimentación.
- Formulario de contacto con validación de campos.
- Footer con copyright y firma Quinn~.

## Requisitos para ejecutar

Instalar Node.js versión 18 o superior.

## Comandos de instalación y ejecución

Abre el proyecto en Visual Studio Code y ejecuta en la terminal:

```bash
npm install
npm run dev
```

Luego abre la URL que Vite muestre en consola, normalmente:

```bash
http://localhost:5173
```

## Crear versión final para producción

```bash
npm run build
npm run preview
```

## Estructura del proyecto

```text
cybersafe-peru/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── docs/
│   └── informe-diseno-web.md
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    ├── components/
    │   ├── Header.jsx
    │   ├── Hero.jsx
    │   ├── ThreatsSection.jsx
    │   ├── PasswordLab.jsx
    │   ├── TipsSection.jsx
    │   ├── ChecklistSection.jsx
    │   ├── QuizSection.jsx
    │   ├── ContactSection.jsx
    │   └── Footer.jsx
    ├── data/
    │   └── securityContent.js
    └── utils/
        └── passwordUtils.js
```

## Nota para entrega

Antes de entregar, reemplaza los datos del estudiante, docente y sección en el informe Word incluido en el archivo ZIP.
