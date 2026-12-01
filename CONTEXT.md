# CONTEXT.md — `portfolio-web`

> Contexto técnico y operativo del portafolio web de Abelardo Salazar.
> Migrado desde `CLAUDE.md` a la estructura Antigravity.

## Propósito

Sitio web personal y portafolio profesional de **Abelardo Salazar** (`Frontend Developer`), con soporte bilingüe (**ES / EN**), casos de estudio de proyectos, experiencia, certificaciones, descarga de CV y formulario de contacto.

## Stack real

- **Framework:** Next.js `16.4.6` (App Router, `src/app/`) + React `19.2.3` + TypeScript `5`
- **Estilos y Design System:** Tailwind CSS `4` (`@tailwindcss/postcss`) + `@abelardo-salazar/core-ui-design-system` (`^0.14.0`, importado en `src/app/globals.css`)
- **Tipografía:** `Ubuntu` (pesos `300`, `400`, `500`, `700`) vía `next/font/google` asignada a `--font-sans` en `src/app/[locale]/layout.tsx`
- **Internacionalización:** `next-intl` (`^4.8.2`), mensajes en `messages/es.json` y `messages/en.json`, routing en `src/i18n/routing.ts` y redirección raíz en `src/proxy.ts`
- **CMS y Contenido:** Sanity (`sanity` `^4.22.0`, `next-sanity` `^11.6.12`, `@sanity/client`, `@sanity/image-url`) + fuente local en `content/` (`singletons/` y `collections/`) sincronizable con `npm run sync`
- **Formularios y Email:** `react-hook-form` + `zod` + `resend`
- **UI / Animación / Tema:** `framer-motion`, `next-themes`, `lucide-react`, `sonner`, `cmdk`, `fslightbox-react`, `@tanstack/react-table`
- **Calidad y Performance:** ESLint `9` (`eslint-config-next`), Lighthouse (`@lhci/cli`, `lighthouse`, scripts en `scripts/`)

## Estructura clave

- `src/app/`: **Sin root layout**; cada árbol (`[locale]` y `studio`) define su propio layout con `<html>`. No añadir páginas sueltas en `src/app/` (en Next 16.4+ falla el build sin root layout). `/` redirige vía `src/proxy.ts`.
  - `src/app/[locale]/`: Páginas públicas (`page.tsx`, `projects/`, `not-found.tsx`, `layout.tsx`).
  - `src/app/studio/[[...tool]]/`: Sanity Studio embebido.
  - `src/app/api/revalidate/`: Endpoint de revalidación.
- `src/components/`: `HomeSections/`, `projects/`, `experience/`, `certifications/`, `layout/` (`Navbar`, `Footer`), `navigation/`, `preferences/`, `ui/`.
- `src/sanity/`: `env.ts`, `structure.ts`, `lib/` (`client.ts`, `queries.ts`, `image.ts`, `api.ts`), `schemaTypes/`.
- `src/config/`: `site.ts`, `navigation.ts`, `contact.server.ts`.
- `src/i18n/`: `routing.ts`, `request.ts`.
- `content/`: `singletons/` (p. ej. `profile.md`) y `collections/` para sincronización hacia Sanity.
- `messages/`: `es.json` y `en.json`.
- `public/`: `cv-en.pdf`, `cv-es.pdf`, `logo-light.png`, `logo-dark.png`, `image.png`.

## Comandos principales

```bash
npm ci                              # Instalar dependencias
npm run dev                         # Servidor de desarrollo
npm run lint                        # ESLint
npx tsc --noEmit                    # Typecheck
npm run build                       # Build de producción
npm run start                       # Servir build en puerto 3000
node scripts/smoke-test.mjs         # Smoke test contra servidor corriendo (http://localhost:3000)
npm run sync                        # Sincronizar content/ hacia Sanity (usa .env.local)
npm run lighthouse -- <url> --only=<groups>  # Lighthouse puntual (.lighthouseci/)
npm run report:lighthouse           # Reporte PDF completo local (.lighthouse-report/lighthouse-report.pdf)
```

## Flujo de trabajo (heredado de `CLAUDE.md`)

- Ramas desde `main` con prefijo: `feat/`, `fix/`, `docs/`, `chore/`. Nunca hacer commit o push directo a `main`.
- Todo cambio entra por PR con **Squash & Merge** y **Conventional Commits**.
- No desplegar desde local; nada se mergea sin CI (`verify`: `npm ci` → `lint` → `tsc` → `build` → `next start` + smoke test) en verde.
- Un build verde no garantiza que las páginas funcionen (Sanity fetching, routing por locale y `notFound()` corren por request): verificar siempre con `npm run build` + `npm run start` o `smoke-test.mjs`.
- Comentarios en código mínimos (explicar el *por qué*, no el *qué*). Código/docs en inglés; textos de usuario en ambos locales (`next-intl`).
- **Consumo de `@abelardo-salazar/core-ui-design-system`:**
  - No ajustar alturas con `className`; usar props `size` y `shape`.
  - Textos expuestos (`xxxLabel`) siempre desde `next-intl`, nunca hardcoded.
  - Los locales del DS (`/locale`) solo se pasan dentro de Client Components, nunca desde Server Components.
  - Filtros táctiles sobre conjuntos pequeños/fijos: `Chip size="lg"` (no `Badge`). Tags crecientes del catálogo: `Combobox` con `multiple`.

## Dependencias con marca y Design System

- **Marca:** `../../00-brand-core/BRAND.md` (v2 aprobada el 16/11/2026).
- **Design System:** `../core-ui-design-system/` (`@abelardo-salazar/core-ui-design-system` `^0.14.0`).

## Estado actual y observaciones frente a `BRAND.md`

El código de la aplicación funciona y no se ha modificado en esta migración. Se detectaron las siguientes desalineaciones respecto a `00-brand-core/BRAND.md` para atender al retomar el proyecto:

1. **Rol unificado ("Frontend Developer" sin nivel):**
   - `messages/en.json` (líneas 20, 83, 84, 92) y `messages/es.json` (líneas 20, 83, 84, 92) aún dicen `"Junior Frontend Developer"`.
   - `content/singletons/profile.md` (líneas 9 y 15) también menciona `"Junior Frontend Developer"`.
2. **Sistema de logos (`public/logo-light.png`, `public/logo-dark.png`, `src/app/favicon.ico`):**
   - Pendiente verificar visualmente que los assets actuales correspondan al rediseño 2026 (Navy dominante + destello Mint/Lime, tipografía Ubuntu, descriptor `Frontend Developer`) y evaluar uso de variantes (`color`, `color-dark`, `color-navy`).
3. **Tokens de color y tipografía:**
   - Alineados: `globals.css` importa `@abelardo-salazar/core-ui-design-system/tailwind.css` y `layout.tsx` carga `Ubuntu` (`300`, `400`, `500`, `700`) en `--font-sans`.
4. **Soporte bilingüe ES/EN:**
   - Alineado vía `next-intl` (`es` y `en`).
