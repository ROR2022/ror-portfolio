# Propuesta de Rediseño — ror-portfolio

**Fecha:** Diciembre 2026
**Autor:** Ramiro Ocampo (con asistencia de GitHub Copilot CLI)
**Estado:** Propuesta para revisión — pendiente de aprobación

---

## 1. Objetivo

Modernizar el portafolio (`ror-portfolio`, Next.js 14 + TypeScript + Tailwind) en tres frentes:

1. **Diseño**: pasar de un layout funcional/básico a una experiencia visual moderna e impactante, inspirada en tendencias actuales de portafolios de desarrolladores (Awwwards, SaaS dark-mode, glassmorphism).
2. **Dependencias**: actualizar el stack técnico a versiones vigentes, evaluando el costo/beneficio de saltos mayores (Next 14→16, React 18→19).
3. **Contenido**: reflejar la experiencia profesional **real** (extraída del CV actual), incluyendo una sección de trayectoria laboral que hoy **no existe** en el sitio.

---

## 2. Diagnóstico del estado actual

### 2.1 Stack técnico

| Paquete | Versión actual | Última disponible |
|---|---|---|
| next | 14.2.5 | 16.5.1 |
| react / react-dom | 18.x | 19.3.1 |
| @headlessui/react | 2.1.2 | 2.2.10 |
| @heroicons/react | 2.1.8 | 2.2.0 |
| @tailwindcss/forms | 0.5.7 | 0.5.11 |
| react-icons | 5.2.1 | 5.7.0 |
| tailwindcss | 3.4.1 | (v3 vigente; v4 implica reescritura de config) |

### 2.2 Estructura actual del sitio

- **Navbar** (`RorNavbar`): fondo gris sólido (`bg-gray-800`), menú simple con links a Problem Solution / Projects / Certifications, dropdown de perfil con íconos (GitHub, LinkedIn, CV, HackerRank).
- **Home** (`/`): hero muy básico — párrafo de texto + foto circular + lista plana de skills + botón "Contact Me". Sin jerarquía visual, sin animaciones, sin storytelling.
- **Projects** (`/projects`): grid de `BasicCard` con proyectos (CarMarket, Register Minisolove MX, etc.) basados en `dataProjects.js`.
- **Certifications** (`/certs`): mismo patrón de cards para certificaciones.
- **Solution** (`/solution`): cards de retos de código (HackerRank, Project Euler).
- **Contact** (`/contact`): formulario de contacto.
- **Footer** (`RorFooter`): básico.
- **No existe** ninguna sección de **experiencia laboral / trayectoria profesional**, pese a que el usuario tiene ~9 años de experiencia documentada en su CV.

### 2.3 Limitaciones de diseño detectadas

- Paleta de colores por defecto de Tailwind, sin sistema de diseño propio (sin paleta de marca, sin tipografía diferenciada).
- Sin modo oscuro intencional (solo `prefers-color-scheme` genérico en `globals.css`, no aplicado consistentemente).
- Sin animaciones ni transiciones (first impression plana).
- Jerarquía tipográfica débil (tamaños de texto ad-hoc: `text-2xl`, `text-sm`, `text-4xl` sin escala consistente).
- No hay "social proof" visual (logos de empresas, métricas de impacto, etc.).
- Mobile-first poco cuidado (hero usa `width: 30vw` fijo en imagen, poco responsivo en breakpoints intermedios).

---

## 3. Investigación de referencia (portafolios modernos)

Basado en tendencias actuales de Awwwards y portafolios de desarrolladores senior (2025-2026):

- **Dark-mode por defecto** con acentos de color vibrantes (gradientes indigo/violet/cyan o verde neón sobre negro/zinc).
- **Glassmorphism**: tarjetas con `backdrop-blur`, bordes translúcidos (`border-white/10`), fondos semitransparentes (`bg-white/5`).
- **Microinteracciones**: hover states con transformación sutil (scale, glow), scroll-reveal animations (fade-in + slide-up al entrar en viewport).
- **Hero impactante**: título grande con gradiente de texto, subtítulo claro de propuesta de valor, CTA primario/secundario, badges de stack tecnológico visibles de inmediato.
- **Timeline de experiencia**: línea vertical con nodos por cada posición, logros cuantificables, stack tecnológico por rol (en lugar de solo texto plano).
- **Tipografía**: combinación de una sans-serif moderna (Inter, Geist, o Space Grotesk) para texto, y una monoespaciada (JetBrains Mono, Fira Code) para tags de tecnologías/código — refuerza identidad "dev".
- **Proyectos destacados con preview visual real** (screenshot o mockup del proyecto, no solo logo/ícono).

---

## 4. Propuesta de diseño — Sistema "Dark-Glass"

### 4.1 Paleta de colores

```
Fondo base:        zinc-950 / slate-950 (#09090b / #020617)
Fondo secundario:  zinc-900 con transparencia (glassmorphism)
Texto principal:   zinc-50 / white
Texto secundario:  zinc-400
Acento primario:   gradiente indigo-500 → violet-500 (#6366f1 → #8b5cf6)
Acento secundario: cyan-400 (detalles, hover, links)
Bordes:            white/10 (glass), white/20 (hover)
```

### 4.2 Tipografía

- **Display/Headings**: Geist Sans o Space Grotesk (vía `next/font/google`)
- **Body**: Inter (se mantiene, ya está integrado)
- **Mono (tags de stack, código)**: JetBrains Mono

### 4.3 Componentes visuales clave

- **Glass cards**: `bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl` con hover `border-white/20` y leve `translate-y`.
- **Gradient text**: títulos principales con `bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400`.
- **Botones**: primario con gradiente + glow en hover; secundario outline glass.
- **Scroll-reveal**: animaciones de entrada con Framer Motion (`opacity: 0 → 1`, `y: 20 → 0`) al entrar en viewport.
- **Badges de stack**: píldoras pequeñas con ícono + texto mono, usadas en Hero, Experience y Projects.

---

## 5. Nueva arquitectura de contenido

### 5.1 Secciones propuestas (en orden)

1. **Hero** (rediseño de `Home`)
   - Tagline real: *"Full-Stack Developer — construyendo portales B2B enterprise, APIs e integraciones complejas"*
   - Subtítulo con propuesta de valor basada en experiencia real (AEM, Adobe Commerce, Spring Boot, React/Next.js)
   - Badges de stack principal (React, TypeScript, Next.js, Node.js, Java/Spring Boot, AWS/Azure)
   - CTAs: "Ver Proyectos", "Contactar", "Descargar CV", íconos GitHub/LinkedIn
   - Foto de perfil con marco glass/gradiente

2. **Experience / Trayectoria Profesional** (sección **nueva**, no existe hoy)
   Timeline vertical con los 5 roles reales extraídos del CV:

   | Empresa | Puesto | Periodo | Resumen |
   |---|---|---|---|
   | Apex Systems | Sr. Consultant (UI React Developer) | May 2025 – Presente | Portales B2B enterprise (AEM + Adobe Commerce), React/TS, GraphQL vía Adobe API Mesh, Spring Boot, OAuth2/Azure AD, OPA |
   | MarSystems | Full-Stack Developer | Dic 2022 – Abr 2025 | Portal de registro Miniso México, integración SAP HANA↔Napse (NestJS + Angular), migración Angular 7→17 La Comer |
   | Kodemia | Full-Stack Developer | Sep 2022 – Oct 2023 | Plataforma de búsqueda de empleo IT (React, Node.js, Spring Boot) |
   | Freelance | Full-Stack Developer | Ene 2020 – Ago 2022 | Apps web/PWA para clientes (Dental Las Palmas, Barbacoa Mena), pagos, reservas |
   | DICARI S.C. de R.L. de C.V. | Head of Systems | Ene 2017 – Dic 2019 | Gestión de IT, infraestructura, herramientas internas (Java/SQL) |

   Cada nodo del timeline incluirá: logros clave (3-4 bullets), y badges de stack tecnológico usado en ese rol.

3. **Projects** (rediseño visual, mismos datos de `dataProjects.js`)
   - Cards glass con imagen/preview más grande, overlay con título + badges de stack + links (demo/código)
   - Destacar: CarMarket, Register Minisolove MX, y sugerir agregar más proyectos personales recientes (orbitdesk, kpital-dance, estetica-pink, nextplate, carmarket2, sysdiagram — a confirmar cuáles se desean mostrar públicamente)

4. **Certifications** (rediseño visual, mismos datos)
   - Grid de badges con ícono de certificación + emisor + año (AWS Practitioner, Scrum Study, EF SET English, etc.)

5. **Problem Solving** (rediseño visual, mismos datos de `dataProblemSolution`)
   - Cards para HackerRank/Project Euler, con mono-font para snippets

6. **Contact** (mismo formulario, restilizado con inputs glass)

7. **Footer** rediseñado con links sociales + copyright + "Built with Next.js & Tailwind"

### 5.2 Educación y certificaciones (del CV)

- **Educación**: ESCOM IPN — Ingeniería en Sistemas Computacionales (Jul 1998 – Sep 2002, CDMX)
- **Certificaciones**: Commercial Software Development (JavaScript), Frontend Developer (React) – Prodigy, AWS Practitioner, EF SET English, Full Stack JS, Scrum Study

---

## 6. Plan de actualización de dependencias

### Opción A — Conservadora (recomendada para minimizar riesgo)
Actualizar solo versiones **menores/patch**, mantener Next 14 y React 18:
- `@headlessui/react` → 2.2.10
- `@heroicons/react` → 2.2.0
- `@tailwindcss/forms` → 0.5.11
- `react-icons` → 5.7.0
- `next` → última 14.x (parches de seguridad)

**Riesgo:** bajo. **Esfuerzo:** bajo. No requiere cambios de código.

### Opción B — Mayor (moderniza stack, mayor riesgo)
Saltar a versiones mayores:
- `next` 14 → 16.x
- `react` / `react-dom` 18 → 19.x
- Resto de paquetes a su última versión

**Riesgo:** medio-alto — Next 16 y React 19 pueden requerir ajustes en:
- APIs de `next/font`, posibles cambios en App Router
- Compatibilidad de `@headlessui/react` 2.x con React 19 (debe verificarse)
- Codemods oficiales de Next.js (`npx @next/codemod@latest`) para automatizar migración

**Mitigación propuesta:** ejecutar en una rama separada, correr `npm run build` y `npm run lint` tras cada paso, y hacer rollback si algo rompe antes de fusionar.

### Recomendación
Proceder con **Opción B** (mayor) pero de forma incremental y aislada (commit propio, validación de build antes de continuar con el rediseño visual), dado que el usuario ya mostró preferencia por mantener el stack actualizado en otros proyectos.

---

## 7. Plan de implementación (fases)

1. **Fase 1 — Dependencias**: actualizar paquetes (Opción B), correr codemods de Next si aplica, validar `npm run build` + `npm run lint`. Commit aislado.
2. **Fase 2 — Fundaciones de diseño**: nuevo `tailwind.config.ts` (paleta, fuentes), `globals.css` con variables del sistema "dark-glass", instalación de Framer Motion.
3. **Fase 3 — Hero + Navbar + Footer**: rediseño con nueva identidad visual.
4. **Fase 4 — Experience (sección nueva)**: componente `Experience` con timeline, datos reales del CV en `dataExperience.ts`.
5. **Fase 5 — Projects / Certifications / Solution / Contact**: restyling manteniendo datos existentes.
6. **Fase 6 — QA**: revisión responsive (mobile/tablet/desktop), accesibilidad básica (contraste, focus states), build de producción, Lighthouse rápido.

---

## 8. Preguntas abiertas para el usuario

1. ¿Confirmar **Opción B** (Next 16 / React 19) o preferir **Opción A** (conservadora)?
2. ¿Qué proyectos personales adicionales (orbitdesk, kpital-dance, estetica-pink, nextplate, carmarket2, sysdiagram) deben añadirse a la sección Projects, y con qué nivel de detalle/demo público?
3. ¿Mantener el formulario de contacto actual (revisar backend/API en `src/app/api`) o rediseñar también su lógica?
4. ¿Se desea una landing en español, inglés, o bilingüe (dado que el CV y la experiencia documentada están en inglés pero el usuario se comunica en español)?

---

*Este documento es una propuesta de trabajo; no se ha modificado ningún archivo de código fuente del proyecto hasta su aprobación.*
