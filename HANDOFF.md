# HANDOFF.md — `portfolio-web`

**Estado:** En pausa — contexto migrado a Antigravity, listo para definir próximo hito.

## Resumen de la migración

- Se auditó el repositorio (`package.json`, `src/`, `messages/`, `content/`, `public/`, `.gitignore`, `CLAUDE.md`) sin modificar el código de la aplicación.
- Se crearon `CONTEXT.md`, `SPEC.md` y `HANDOFF.md` conectados con `00-brand-core/BRAND.md` y `projects/core-ui-design-system/`.

## Lista breve de mejoras y alineaciones para cuando se retome

1. **Actualizar rol a "Frontend Developer" (sin nivel):**
   - Corregir `"Junior Frontend Developer"` en `messages/en.json`, `messages/es.json` y `content/singletons/profile.md` (y ejecutar `npm run sync` si aplica para Sanity).
2. **Revisar assets de marca (`public/`):**
   - Verificar que `logo-light.png`, `logo-dark.png` y `src/app/favicon.ico` correspondan al rediseño 2026 de `BRAND.md`.
   - Revisar `public/cv-es.pdf` y `public/cv-en.pdf` para asegurar coherencia con el rol unificado.
3. **OpenGraph:**
   - Generar/habilitar `/og-image.png` (actualmente comentado en `src/app/[locale]/layout.tsx`).
4. **Limpieza de legado:**
   - Confirmar eliminación de `CLAUDE.md` una vez validado que toda su información útil quedó en `CONTEXT.md`.
