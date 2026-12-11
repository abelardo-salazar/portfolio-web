# Contexto del Proyecto — Portafolio Web (`portfolio-web`)

> Contexto y restricciones exclusivas del portafolio personal de Abelardo Salazar. Las convenciones generales viven en `base-conventions.md` y en las *skills* compartidas.

## Producto y objetivo
- **Qué construimos:** Sitio web personal y portafolio profesional bilingüe (**ES / EN**) de Abelardo Salazar (`Frontend Developer`) con casos de estudio, experiencia, certificaciones, descarga de CV y formulario de contacto.
- **Stack específico:** Next.js 16.4 (App Router), React 19, Tailwind CSS v4, `@abelardo-salazar/core-ui-design-system`, `next-intl`, Sanity CMS + fuente local en `content/` (`npm run sync`), `react-hook-form` + `zod` + `resend`, `framer-motion` y Lighthouse CI.

## Fuentes de verdad (orden de autoridad)
1. `CONTEXT.md` y `SPEC.md` — Arquitectura de rutas, Sanity y sincronización de contenido.
2. `00-brand-core/BRAND.md` — Identidad visual, rol (`Frontend Developer`), tono de comunicación y paleta de marca.

## Restricciones particulares
- **Sin root layout en `src/app/`:** Cada árbol (`src/app/[locale]/` y `src/app/studio/[[...tool]]/`) define su propio `layout.tsx` con `<html>`. No añadir páginas sueltas en `src/app/` (en Next 16.4+ falla el build). `/` redirige vía `src/proxy.ts`.
- **Verificación en runtime obligatoria:** Un build verde no garantiza que Sanity fetching, routing por locale y `notFound()` funcionen por request; verificar siempre con `npm run build` + `npm run start` o `node scripts/smoke-test.mjs`.
- **No desplegar desde local:** Todo cambio entra por PR con Squash & Merge y CI (`verify`) en verde.
- **Idioma:** Comentarios mínimos en código (explicar el *por qué*, no el *qué*); código/docs en inglés; textos de usuario siempre en ambos locales (`messages/es.json` y `messages/en.json` vía `next-intl`).
- **Verificación local:** `npm run lint`, `npx tsc --noEmit`, `npm run build`, `node scripts/smoke-test.mjs`.
