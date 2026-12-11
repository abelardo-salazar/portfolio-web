---
_id: project-core-ui-design-system
_type: project
slug: core-ui-design-system
year: "2026"
startDate: "2026-01-04"
featured: true
link: "https://abelardo-salazar.github.io/core-ui-design-system/"
github: "https://github.com/abelardo-salazar/core-ui-design-system"
images:
  - "content/assets/core-ui/01-storybook-overview.png"
  - "content/assets/core-ui/02-form-components.png"
  - "content/assets/core-ui/03-data-visualization.png"
  - "content/assets/core-ui/04-dark-mode-components.png"
tags:
  - React 19
  - TypeScript
  - Tailwind CSS v4
  - Radix UI
  - Vite
  - Storybook
  - Vitest
  - Playwright
title_es: "Core UI: Sistema de Diseño y Librería de Componentes"
title_en: "Core UI: Design System and Component Library"
features_es:
  - "Más de 45 componentes accesibles (WCAG AA, objetivos táctiles de 44px) sobre Radix UI, cmdk, TanStack Table, DayPicker, Recharts y Sonner (`Button`, `Input`, `Dialog`, `Sheet`, `Combobox`, `DataTable`, `DateRangePicker`, `ImageUploader`, `NavigationBar`, `Chart`, etc.)."
  - "Paquete público en npm bajo licencia MIT compilado con Vite Library Mode (ESM, `preserveModules`), subpaths dedicados (`/charts`, `/locale`) y entradas CSS flexibles (`./tailwind.css` para Tailwind v4, `./style.css` standalone y `./fonts.css` con Ubuntu autoalojada)."
  - "Preparado para móvil y WebView (Capacitor): campos de formulario en 16px para evitar el zoom en iOS, respuesta táctil `active:` sin destello del navegador y soporte de safe area (`env(safe-area-inset-*)`) en `Sheet`, `NavigationBar` y `Toast`."
  - "Internacionalización y accesibilidad integradas: textos configurables por prop, subpath `/locale`, utilidades para lectores de pantalla (`announce`, `VisuallyHidden`) y contratos accesibles exigidos por tipos en TypeScript."
  - "Theming semántico con CSS Custom Properties (modos claro y oscuro) compatible con overrides sin capa (`@layer`) y verificación automática de límites de React Server Components en build."
  - "Documentación interactiva con Storybook 10 en GitHub Pages y CI con Vitest + Playwright en navegador real, validación de consumidor Tailwind, fuentes y avisos de licencias de terceros."
features_en:
  - "45+ accessible components (WCAG AA, 44px touch targets) built on Radix UI, cmdk, TanStack Table, DayPicker, Recharts, and Sonner (`Button`, `Input`, `Dialog`, `Sheet`, `Combobox`, `DataTable`, `DateRangePicker`, `ImageUploader`, `NavigationBar`, `Chart`, etc.)."
  - "Public npm package under the MIT license built with Vite Library Mode (ESM, `preserveModules`), dedicated subpaths (`/charts`, `/locale`), and flexible CSS entry points (`./tailwind.css` for Tailwind v4, `./style.css` standalone, `./fonts.css` with self-hosted Ubuntu)."
  - "Mobile and WebView (Capacitor) ready: 16px form inputs to prevent iOS focus zoom, tactile `active:` feedback without browser tap flash, and safe-area support (`env(safe-area-inset-*)`) in `Sheet`, `NavigationBar`, and `Toast`."
  - "Built-in i18n and accessibility: prop-configurable labels, `/locale` subpath, screen-reader helpers (`announce`, `VisuallyHidden`), and accessible contracts enforced by TypeScript types."
  - "Semantic CSS Custom Properties theming (light and dark modes) supporting unlayered overrides and automated build-time React Server Components boundary checks."
  - "Interactive Storybook 10 documentation on GitHub Pages plus CI verification with Vitest + Playwright in a real browser, Tailwind consumer validation, font checks, and third-party license notices."
challenges_es:
  - "Tree-shaking (`sideEffects`): importar solo `Button` sumaba ~270 kB hasta declarar `sideEffects` correctamente (preservando CSS y locales), bajándolo a ~33 kB."
  - "Límites de serialización en RSC: una página de Next.js compilaba pero respondía 500 al pasar un locale con funciones desde un Server Component; lo resolví aislando `/charts`, agregando guardas `'use client'` verificadas pre y post-build y documentando la matriz RSC."
  - "Conflicto de doble compilación en Tailwind v4: importar `style.css` precompilado junto al Tailwind del consumidor hacía que sus utilidades pisaran variantes responsive del DS (`Container`, `Heading`, `SheetHeader`); se resolvió publicando `./tailwind.css` sin compilar y validándolo en CI contra un consumidor real."
  - "Casos borde reales de accesibilidad y móvil/WebView: audité el código de `cmdk` y Radix para corregir ARIA en `Combobox` y `ToggleGroup`, y resolví el zoom en iOS (<16px), estados `active:` táctiles, safe areas y el recorte de `Tabs` tras `font-display: swap`."
  - "Migración a npm público y gobernanza de calidad: migración desde GitHub Packages a npm público (v0.9.0) bajo licencia MIT con verificación automática de `THIRD-PARTY-NOTICES.txt`, flujo de PRs chicos, tests en navegador real con Playwright y reglas en `ARCHITECTURE.md`."
challenges_en:
  - "Tree-shaking (`sideEffects`): importing only `Button` added ~270 kB until `sideEffects` was properly declared (preserving CSS and locales), bringing it down to ~33 kB."
  - "RSC serialization boundaries: a Next.js page built cleanly but returned 500 when passing a locale with functions across RSC; fixed by isolating `/charts`, adding `'use client'` guards verified pre- and post-build, and documenting the RSC matrix."
  - "Dual Tailwind v4 compilation conflict: importing precompiled `style.css` alongside a consumer's Tailwind caused consumer utilities to override DS responsive variants (`Container`, `Heading`, `SheetHeader`); solved by shipping uncompiled `./tailwind.css` and validating it in CI against a real consumer."
  - "Real accessibility and mobile/WebView edge cases: audited `cmdk` and Radix internals to fix ARIA in `Combobox` and `ToggleGroup`, and resolved iOS input zoom (<16px), touch `active:` states, safe areas, and `Tabs` clipping after `font-display: swap`."
  - "Migration to public npm and quality governance: migrated from GitHub Packages to public npm (v0.9.0) under MIT with automated `THIRD-PARTY-NOTICES.txt` checks, small PR workflow, real-browser Playwright tests, and architectural rules in `ARCHITECTURE.md`."
---

## es

Core UI (`@abelardo-salazar/core-ui-design-system`, v0.15.1) es mi librería de componentes en React 19, TypeScript y Tailwind CSS v4, publicada como paquete público en npm bajo licencia MIT y consumida por este portfolio. Reúne más de 45 componentes accesibles sobre primitivas de Radix UI, `cmdk`, TanStack Table, DayPicker y Recharts, documentados en Storybook 10 y probados en navegador real con Vitest y Playwright, listos para aplicaciones web y WebViews en Capacitor.

## en

Core UI (`@abelardo-salazar/core-ui-design-system`, v0.15.1) is my component library in React 19, TypeScript, and Tailwind CSS v4, published as a public npm package under the MIT license and consumed by this portfolio. It provides 45+ accessible components built on Radix UI, `cmdk`, TanStack Table, DayPicker, and Recharts, documented in Storybook 10 and tested in a real browser with Vitest and Playwright, ready for web apps and Capacitor WebViews.
