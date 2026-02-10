# 🌱 EcoManager Pro - Landing Page

Sistema de monitoreo inteligente de calidad del aire en San Juan del Río, Querétaro.

## 📋 Descripción

Landing page informativa del proyecto EcoManager Pro, desarrollada con React + Vite y diseñada siguiendo los principios de Arquitectura de Información y UX/UI.

## ✨ Características

- ✅ **Diseño Responsive** - Optimizado para móviles, tablets y desktop
- ✅ **Animaciones Suaves** - Implementadas con Framer Motion
- ✅ **Arquitectura Escalable** - Preparada para crecer con el proyecto
- ✅ **Accesibilidad WCAG AA** - Contraste de colores y semántica HTML5
- ✅ **Performance Optimizado** - Carga rápida y eficiente
- ✅ **Sistema de Diseño** - Componentes reutilizables con Tailwind CSS

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js 18+ instalado
- npm o yarn

### Instalación

```bash
# 1. Clonar el repositorio (o descomprimir el ZIP)
cd ecomanager-pro

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev

# 4. Abrir en el navegador
# http://localhost:3000
```

## 📁 Estructura del Proyecto

```
ecomanager-pro/
├── public/                 # Archivos estáticos
├── src/
│   ├── components/         # Componentes reutilizables
│   │   ├── Button.jsx     # Componente de botón
│   │   ├── Card.jsx       # Componente de tarjeta
│   │   └── sections/      # Secciones de la landing
│   │       ├── Header.jsx
│   │       ├── Hero.jsx
│   │       ├── Problema.jsx
│   │       ├── Solucion.jsx
│   │       ├── Beneficios.jsx
│   │       ├── Indicadores.jsx
│   │       ├── CTA.jsx
│   │       └── Footer.jsx
│   ├── pages/             # Páginas principales
│   │   └── LandingPage.jsx
│   ├── styles/            # (Futuro) Estilos adicionales
│   ├── utils/             # (Futuro) Funciones auxiliares
│   ├── hooks/             # (Futuro) Custom hooks
│   ├── App.jsx            # Componente raíz
│   ├── main.jsx           # Punto de entrada
│   └── index.css          # Estilos globales
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎨 Sistema de Diseño

### Paleta de Colores

```js
Primary:  #009985  // Verde principal
Dark:     #005357  // Verde oscuro
Light:    #8CEA79  // Verde claro
Accent:   #00DD7B  // Verde acento
```

### Tipografía

- **Familia:** Montserrat (Google Fonts)
- **Pesos:** 300 (Light), 400 (Regular), 600 (SemiBold), 700 (Bold), 800 (ExtraBold)

### Componentes Base

- `<Button variant="primary|secondary|accent" />` - Botones con variantes
- `<Card />` - Contenedor de contenido con sombra
- Más componentes en desarrollo...

## 🛠️ Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo (puerto 3000)
npm run build    # Build de producción
npm run preview  # Preview del build
npm run lint     # Ejecutar ESLint
```

## 📦 Tecnologías Utilizadas

- **React 18** - Librería UI
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework CSS utility-first
- **Framer Motion** - Animaciones
- **React Router DOM** - Routing (preparado para futuro)

## 🗺️ Roadmap - Próximos Sprints

### ✅ Sprint 1 - Landing Page (ACTUAL)
- [x] Estructura base del proyecto
- [x] Sistema de diseño
- [x] Todas las secciones de la landing
- [x] Responsive design
- [x] Deploy

### 🔄 Sprint 2 - Sistema de Componentes
- [ ] Librería completa de componentes
- [ ] Storybook
- [ ] Documentación de componentes

### 🔄 Sprint 3 - Gráficos y Visualización
- [ ] Integración Recharts
- [ ] Componentes de gráficos
- [ ] Mapa interactivo (Leaflet)

### 🔄 Sprint 4 - Dashboard Layout
- [ ] Sistema de autenticación mock
- [ ] Layouts por rol
- [ ] Routing completo

## 🎯 Arquitectura de Información

El diseño sigue principios de:
- **Modelo Jerárquico** - Información de general a específica
- **Pirámide Invertida** - Lo más importante primero
- **Patrón F/Z** - Optimizado para lectura natural
- **MoSCoW** - Priorización de contenido

## 🔗 Deploy

### Vercel (Recomendado)

```bash
# 1. Instalar Vercel CLI
npm install -g vercel

# 2. Deploy
vercel

# 3. Deploy a producción
vercel --prod
```

### Netlify

```bash
# 1. Build
npm run build

# 2. Subir carpeta dist/ a Netlify
```

## 👥 Equipo

- **Frontend:** [Tu Nombre]
- **Backend:** [Nombre compañero]
- **Diseño:** [Nombre compañero]

## 📄 Licencia

Proyecto Académico - Universidad Tecnológica de Querétaro © 2026

## 📞 Contacto

Para más información sobre el proyecto EcoManager Pro:
- Email: equipo@ecomanagerpro.edu.mx
- Universidad: UTQ San Juan del Río

---

**Nota:** Este es el Sprint 1. El proyecto continuará evolucionando en los próximos sprints.
# EcoManagerPro
