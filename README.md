# Probin Real Estate CMS (Casa Charm)

**Plataforma inmersiva para exhibición de desarrollos inmobiliarios y gestión integral de CRM.**

Este proyecto es una solución frontend robusta y ultrarrápida que combina un portal de exhibición de proyectos con un panel administrativo completo (Dashboard) para gestionar leads, citas, visitas y cierres.

Actualmente, el proyecto funciona como una **Demo Frontend Independiente**, donde todas las interacciones de base de datos se manejan mediante una capa de MockDB utilizando la API de `localStorage` del navegador. Esto garantiza demostraciones de ventas fluidas y persistencia temporal sin necesidad de un backend desplegado.

## Características Principales

- **Portal Inmersivo:** Landing pages interactivas para diferentes desarrollos (Niua, Unico Privee, Belgica, etc.) con transiciones dinámicas y diseño adaptativo.
- **CRM Integrado (Dashboard):** Gestión administrativa de leads provenientes de formularios, organización de citas, visitas y una lista de verificación de cierres operativos.
- **Arquitectura Sin Servidor (Demo Mode):** Sustitución completa de las llamadas a Supabase por un servicio customizado `mockDb.ts` que simula latencia de red y guarda datos localmente.
- **Diseño Premium:** Interfaz de usuario sofisticada construida con colores institucionales (navy blue, azul claro) e interacciones premium diseñadas para el sector inmobiliario de alto valor.

## Stack Tecnológico

- **Framework:** React 18 con TypeScript + Vite
- **Estilos:** Tailwind CSS con directivas base para temas oscuros/claros
- **Componentes de UI:** Shadcn UI (Radix primitives)
- **Animaciones:** Framer Motion
- **Manejo de Estado/Datos:** TanStack Query & LocalStorage API
- **Iconografía:** Lucide React
- **Enrutamiento:** React Router DOM

## Requisitos Previos

- Node.js (v16+)
- npm o yarn

## Instalación y Uso

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/casa-charm-89.git
   cd probinrealstate
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar servidor de desarrollo**
   ```bash
   npm run dev
   ```
   *La aplicación estará disponible usualmente en `http://localhost:8080/`.*

## Acceso al Dashboard (Modo Demo)

Para acceder al área del administrador (Dashboard):

1. Navega a `http://localhost:8080/login`.
2. Haz clic en el botón simulado **"Ingresar a la Demo"**.
3. El sistema verificará tu "sesión" localmente y te redirigirá a `/dashboard`. Podrás ver, modificar y registrar información que será persistente en tu navegador mientras no se limpie la cache.

---
*Desarrollado para proporcionar una experiencia de ventas inmobiliaria estelar sin fricciones técnicas.*
