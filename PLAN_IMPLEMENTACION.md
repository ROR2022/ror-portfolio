# Plan de Implementación — Rediseño ror-portfolio

**Basado en:** `PROPUESTA_REDISENO.md`
**Fecha:** Diciembre 2026
**Estado:** Listo para ejecución (pendiente confirmación de preguntas abiertas de la propuesta)

> Este documento desglosa la propuesta en tareas técnicas concretas, por archivo, con orden de ejecución,
> comandos exactos, criterios de aceptación y rollback por fase. Cada fase se cierra con un commit
> independiente y validación de `npm run build` + `npm run lint` antes de pasar a la siguiente.

---

## Fase 0 — Preparación

### 0.1 Rama de trabajo
```powershell
git checkout -b redesign/dark-glass-portfolio
```

### 0.2 Baseline de verificación
```powershell
npm run lint
npm run build
```
Guardar output como referencia de "estado sano" antes de tocar nada.

### 0.3 Inventario de assets necesarios
- Confirmar que existen en `public/`: `rorProfile1.jpg`, logos de proyectos (`carMarketLogo.png`, `logoMinisoIco.webp`, etc.), `rorHackerRank1.png`, `rorAWS.jpg`, `rorEnglish.png`, `rorScrum.jpg`, `rorProdigy.jpeg`.
- Si se agregan nuevos proyectos (orbitdesk, kpital-dance, estetica-pink, nextplate), solicitar al usuario capturas/screenshots reales (1200x800 aprox.) antes de Fase 5.

**Criterio de aceptación:** rama creada, build/lint base documentados, assets localizados o solicitados.

---

## Fase 1 — Actualización de dependencias

### 1.1 Next.js codemods (antes de bump de versión)
```powershell
npx @next/codemod@latest upgrade latest
```
Esto actualiza `next` y aplica transformaciones automáticas de código (async request APIs, etc.). Revisar diff generado.

### 1.2 Bump manual de paquetes restantes
```powershell
npm install react@19 react-dom@19
npm install @headlessui/react@latest @heroicons/react@latest @tailwindcss/forms@latest react-icons@latest
npm install @types/react@latest @types/react-dom@latest --save-dev
```

### 1.3 Puntos de atención conocidos (Next 14→16 / React 18→19)
| Área | Riesgo | Acción |
|---|---|---|
| `next/font` | Bajo, API estable | Verificar import sigue igual |
| Params/searchParams en Server Components | Medio — en Next 15+ son `Promise` | Revisar `src/app/**/page.tsx` por uso de `params`/`searchParams` y añadir `await` si aplica |
| `@headlessui/react` con React 19 | Medio | Verificar `Disclosure`, `Menu` (usados en `RorNavbar.tsx`) renderizan sin warnings |
| `ssr: false` en `dynamic()` (layout.tsx) | Bajo | Sigue soportado, pero validar que no rompe RSC boundaries |
| ESLint config (`.eslintrc.json` → flat config) | Medio | Next 16 puede requerir `eslint.config.mjs`; correr `next lint` y seguir prompt de migración si aparece |

### 1.4 Validación
```powershell
npm run build
npm run lint
npm run dev   # smoke test manual de las 5 rutas: /, /projects, /certs, /solution, /contact
```

### 1.5 Rollback
Si el build falla de forma no resoluble en tiempo razonable: `git checkout -- package.json package-lock.json && npm install`, y documentar el bloqueo para decidir si se aplica la Opción A (conservadora) de la propuesta.

**Commit:** `chore: upgrade Next.js to 16, React to 19 and minor deps to latest`

**Criterio de aceptación:** `npm run build` y `npm run lint` sin errores; las 5 rutas cargan en `npm run dev`.

---

## Fase 2 — Fundaciones del sistema de diseño

### 2.1 Nueva librería de animación
```powershell
npm install framer-motion
```

### 2.2 Fuentes (`src/app/layout.tsx`)
Reemplazar import único de `Inter` por:
```ts
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
```
Aplicar las tres variables en `className` del `<body>`.

### 2.3 `tailwind.config.ts`
Extender `theme.extend` con:
```ts
colors: {
  bg: { base: "#09090b", surface: "#18181b" },
  accent: { from: "#6366f1", to: "#22d3ee" },
},
fontFamily: {
  sans: ["var(--font-body)"],
  display: ["var(--font-display)"],
  mono: ["var(--font-mono)"],
},
```
Agregar utilidades de animación (`keyframes`/`animation` para fade-in-up) por si no se usa Framer Motion en todos los casos.

### 2.4 `globals.css`
- Reemplazar variables `--foreground-rgb`/`--background-*` actuales (pensadas para light/dark automático) por un esquema fijo dark:
```css
:root {
  --bg-base: #09090b;
  --bg-surface: rgba(255,255,255,0.05);
  --border-glass: rgba(255,255,255,0.10);
}
body {
  background-color: var(--bg-base);
  color: #fafafa;
}
```
- Agregar clase utilitaria reusable:
```css
@layer components {
  .glass-card {
    @apply bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl
           transition-all duration-300 hover:border-white/20 hover:-translate-y-1;
  }
  .gradient-text {
    @apply bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400;
  }
}
```

### 2.5 Componente reutilizable `ScrollReveal`
Nuevo archivo `src/components/ScrollReveal/ScrollReveal.tsx` (client component) que envuelve `children` con `framer-motion` (`whileInView`, `viewport={{ once: true }}`) para usarse en todas las secciones nuevas/restyled.

**Commit:** `feat: add dark-glass design system foundations (fonts, tailwind theme, glass utilities, ScrollReveal)`

**Criterio de aceptación:** `npm run build` sin errores; página en blanco (sin contenido aún migrado) ya muestra fondo oscuro y fuentes nuevas cargando (verificar en devtools → Network/Fonts).

---

## Fase 3 — Navbar, Footer y Hero

### 3.1 `RorNavbar.tsx`
- Fondo: `bg-zinc-950/70 backdrop-blur-lg border-b border-white/10` (sticky: `sticky top-0 z-50`).
- Logo/nombre con `font-display` + hover gradiente.
- Links de navegación actuales se mantienen (Problem Solution, Projects, Certifications) + **agregar "Experience"** apuntando a `/#experience` o ruta `/experience` (decidir si Experience vive en Home o en ruta propia — recomendado: sección dentro de Home para mejor storytelling del hero, ver 3.3).
- Dropdown de perfil: mantener íconos (GitHub, LinkedIn, CV, HackerRank) con estilo glass en el menú (`bg-zinc-900/95 backdrop-blur border border-white/10`).

### 3.2 `RorFooter.tsx`
- Rediseño con 3 columnas (desktop) / stack (mobile): "Ramiro Ocampo" + tagline corta, links rápidos (mismas rutas del navbar), redes sociales (GitHub/LinkedIn/CV/HackerRank) + TikTok/Instagram/Facebook de proyectos propios si aplica.
- Línea inferior: `© {año} Ramiro Ocampo — Built with Next.js & Tailwind CSS`.

### 3.3 `Home.tsx` → Hero rediseñado
Estructura propuesta (reemplaza contenido actual completo):
```
<section id="hero" className="min-h-[90vh] flex flex-col justify-center ...">
  - Badge pequeño: "Disponible para proyectos remotos" (glass pill, opcional según disponibilidad real)
  - H1 con gradient-text: "Full-Stack Developer"
  - Párrafo subtítulo (2-3 líneas) con propuesta de valor real:
    "9+ años construyendo portales B2B enterprise, APIs e integraciones complejas
     con React, Next.js, Node.js, Java/Spring Boot y arquitecturas cloud (AWS/Azure)."
  - Fila de badges de stack principal (componente <TechBadge /> reutilizable, mono font + ícono)
  - CTAs: botón primario "Ver Proyectos" (→ /projects), botón secundario outline "Contactar" (→ /contact),
    ícono-link "Descargar CV" (link directo al PDF/Google Doc de dataLinks)
  - Foto de perfil con marco glass + gradiente de borde (reemplaza <Image> actual con mismo src)
</section>
```
Eliminar la lista plana `<ul>` de skills (se reemplaza por badges) y el botón "Contact Me" duplicado al final.

**Commit:** `feat: redesign navbar, footer and hero with dark-glass identity`

**Criterio de aceptación:** Home visualmente coherente con el sistema de diseño; navbar sticky funcional en scroll; footer responsive en mobile.

---

## Fase 4 — Sección Experience (nueva)

### 4.1 Nuevo archivo de datos: `src/assets/dataExperience.ts`
```ts
export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;       // ej. "May 2025 – Presente"
  location: string;     // ej. "Remoto (México)"
  current: boolean;
  achievements: string[];
  stack: string[];
}

export const dataExperience: ExperienceItem[] = [
  {
    id: "apex-systems",
    company: "Apex Systems",
    role: "Sr. Consultant (UI React Developer)",
    period: "May 2025 – Presente",
    location: "Remoto (México)",
    current: true,
    achievements: [
      "Desarrollo de features UI con React + TypeScript para dos portales B2B enterprise multi-marca (AEM + Adobe Commerce).",
      "Trabajo full-stack: AEM Java (Sling Models, OSGi, servlets), GraphQL vía Adobe API Mesh, módulos Magento B2B (PHP), microservicios Spring Boot.",
      "Integración de OAuth2/Azure AD, permisos basados en roles con motor de políticas OPA (Styra), catálogo/pricing CIF.",
      "Operación 100% en inglés bajo SCRUM con equipos distribuidos para cliente de EE.UU.",
    ],
    stack: ["React", "TypeScript", "Node.js", "AEM", "Java", "GraphQL", "Spring Boot", "OAuth2/Azure AD", "OPA", "Docker", "Azure DevOps"],
  },
  {
    id: "marsystems",
    company: "MarSystems",
    role: "Full-Stack Developer",
    period: "Dic 2022 – Abr 2025",
    location: "CDMX",
    current: false,
    achievements: [
      "Portal de registro de Miniso México (React.js + Node.js) con validaciones e integración a VTEX/Aptos.",
      "Plataforma de integración SAP HANA → Napse (POS) para Miniso Argentina: backend modular NestJS + consola Angular/Tailwind.",
      "Sincronización batch/async vía SOAP y RabbitMQ con jobs programados, auditoría y reconciliación de transacciones.",
      "Migración del frontend de La Comer de Angular 7 a 17, optimizando performance y seguridad.",
    ],
    stack: ["React", "Angular", "Node.js", "NestJS", "TypeORM", "SQL Server", "RabbitMQ", "MongoDB", "PostgreSQL", "AWS", "Azure", "GCP"],
  },
  {
    id: "kodemia",
    company: "Kodemia",
    role: "Full-Stack Developer",
    period: "Sep 2022 – Oct 2023",
    location: "CDMX",
    current: false,
    achievements: [
      "Aplicación web de búsqueda de empleo IT con React.js, Node.js y Spring Boot.",
      "Diseño de interfaz para matching de vacantes con candidatos.",
      "APIs RESTful seguras y eficientes con Spring Boot/Java.",
    ],
    stack: ["React", "Node.js", "Spring Boot", "Java", "MongoDB", "PostgreSQL", "AWS", "Azure"],
  },
  {
    id: "freelance",
    company: "Freelance",
    role: "Full-Stack Developer",
    period: "Ene 2020 – Ago 2022",
    location: "CDMX",
    current: false,
    achievements: [
      "Apps web y PWA a medida para clientes (Dental Las Palmas, Barbacoa Mena).",
      "Interfaces responsivas con React.js y Angular.",
      "APIs RESTful seguras con Node.js, Express.js, Java y Spring Boot; integración de pagos y reservas.",
    ],
    stack: ["React", "Angular", "Node.js", "Express.js", "Java", "Spring Boot", "MongoDB"],
  },
  {
    id: "dicari",
    company: "DICARI S.C. de R.L. de C.V.",
    role: "Head of Systems",
    period: "Ene 2017 – Dic 2019",
    location: "CDMX",
    current: false,
    achievements: [
      "Gestión de operaciones de TI e infraestructura organizacional.",
      "Planeación e implementación de políticas de TI, mejorando seguridad y eficiencia.",
      "Desarrollo de herramientas internas con Java y SQL; soporte técnico al sitio web (JS/TS).",
    ],
    stack: ["Java", "SQL", "JavaScript", "TypeScript", "Linux", "Bash"],
  },
];
```

### 4.2 Nuevo componente: `src/components/Experience/Experience.tsx`
- Timeline vertical: línea central (`border-l border-white/10` en desktop, oculta en mobile stack).
- Por cada `ExperienceItem`: nodo circular (gradiente si `current: true`, gris si no), card glass con rol/empresa/periodo, lista de `achievements`, fila de `TechBadge` con `stack`.
- Envolver cada nodo en `<ScrollReveal>` con delay incremental (`index * 0.1s`).

### 4.3 Componente reutilizable: `src/components/TechBadge/TechBadge.tsx`
Píldora pequeña: `<span className="font-mono text-xs px-2 py-1 rounded-full bg-white/5 border border-white/10">{label}</span>`. Usado en Hero, Experience y Projects.

### 4.4 Integración
- Insertar `<Experience />` en `src/app/page.tsx` justo después de `<RorHome />` (mismo flujo de scroll en Home), con `id="experience"` para anclar desde el navbar.
- Actualizar `RorNavbar.tsx` navigationInit para incluir `{ name: "Experience", href: "/#experience" }`.

**Commit:** `feat: add Experience timeline section with real CV data`

**Criterio de aceptación:** sección visible en Home con los 5 roles reales, datos verificables contra el CV, link del navbar funcional (scroll a ancla).

---

## Fase 5 — Projects, Certifications, Solution, Contact

### 5.1 `BasicCard.tsx`
Rediseñar a card glass: imagen con `aspect-video object-cover rounded-t-2xl`, overlay gradiente en hover, título + shortDescription, fila de `TechBadge` (si se agrega campo `stack` opcional a `dataProjects.js`), botones "Ver demo" / "Código" con íconos.

### 5.2 `dataProjects.js`
- Revisar con el usuario qué proyectos adicionales agregar (orbitdesk, kpital-dance, estetica-pink, nextplate, carmarket2, sysdiagram) — **pendiente de confirmación** (pregunta abierta #2 de la propuesta).
- Agregar campo opcional `stack: string[]` a cada entrada para alimentar `TechBadge` en las cards.

### 5.3 `Projects.tsx` / `Certifications.tsx` / `Solution.tsx`
- Mismo patrón: header con `gradient-text` en el `<h3>`, grid con `ScrollReveal` por card, texto introductorio reescrito más breve (el actual es denso).

### 5.4 `Contacto.tsx`
- Restyle de inputs a `bg-white/5 border border-white/10 focus:border-indigo-400 rounded-lg` (clases glass + `@tailwindcss/forms`).
- Revisar `src/app/api` (endpoint de envío) para confirmar que la lógica de backend no requiere cambios — solo UI.

**Commit:** `style: apply dark-glass design system to Projects, Certifications, Solution and Contact`

**Criterio de aceptación:** las 4 rutas usan el mismo lenguaje visual que Home/Experience; formulario de contacto sigue funcionando (probar envío real o mock).

---

## Fase 6 — QA y cierre

### 6.1 Checklist responsive
- [ ] Mobile (375px): navbar colapsa a menú hamburguesa, hero stack vertical, timeline de Experience en una columna.
- [ ] Tablet (768px): grids de 2 columnas en Projects/Certifications.
- [ ] Desktop (1280px+): layout completo, timeline con línea central.

### 6.2 Accesibilidad básica
- [ ] Contraste de texto sobre `zinc-950` ≥ 4.5:1 (verificar `zinc-400` para texto secundario).
- [ ] Focus states visibles en links/botones (`focus-visible:ring-2 ring-indigo-400`).
- [ ] Imágenes con `alt` descriptivo (ya existe parcialmente, revisar `rorProfile1.jpg`).

### 6.3 Performance
```powershell
npm run build
npm run start
```
Correr Lighthouse (Chrome DevTools) sobre `/` en modo producción local; objetivo orientativo: Performance ≥ 85, Accessibility ≥ 90.

### 6.4 Validación final
```powershell
npm run lint
npm run build
```

**Commit final:** `chore: QA pass — responsive, accessibility and performance checks`

### 6.5 Merge
```powershell
git checkout main
git merge --no-ff redesign/dark-glass-portfolio
git push origin main
```

---

## 7. Resumen de commits esperados (orden)

1. `chore: upgrade Next.js to 16, React to 19 and minor deps to latest`
2. `feat: add dark-glass design system foundations (fonts, tailwind theme, glass utilities, ScrollReveal)`
3. `feat: redesign navbar, footer and hero with dark-glass identity`
4. `feat: add Experience timeline section with real CV data`
5. `style: apply dark-glass design system to Projects, Certifications, Solution and Contact`
6. `chore: QA pass — responsive, accessibility and performance checks`

---

## 8. Dependencias entre fases

```
Fase 0 (prep) → Fase 1 (deps) → Fase 2 (design system) → Fase 3 (navbar/footer/hero)
                                                         → Fase 4 (experience, requiere Fase 2 y 3)
                                                         → Fase 5 (requiere Fase 2)
                                                         → Fase 6 (requiere todas las anteriores)
```
Fases 3, 4 y 5 comparten la Fase 2 como prerequisito pero pueden ejecutarse en commits secuenciales sin bloquearse entre sí (no hay dependencia directa Fase 4 ↔ Fase 5).

---

## 9. Antes de empezar — confirmaciones pendientes

Este plan asume respuestas afirmativas/por defecto a las preguntas abiertas de `PROPUESTA_REDISENO.md`. Si el usuario responde distinto, ajustar:

- Si se elige **Opción A** (conservadora) en vez de B: omitir pasos 1.1–1.3 de Next 16/React 19, solo aplicar 1.2 con versiones minor.
- Si no se agregan proyectos nuevos: omitir 5.2, usar `dataProjects.js` tal cual.
- Si el formulario de contacto requiere cambios de backend: agregar sub-fase 5.4b no contemplada aquí.
- Idioma del sitio (español/inglés/bilingüe): definir antes de Fase 3, ya que el texto del Hero y Experience se redacta en el idioma elegido (este plan asume **español**, igual que el CV fue mapeado en inglés pero el usuario se comunica en español).
