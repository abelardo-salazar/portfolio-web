# SPEC.md — `portfolio-web`

## Objetivos del portafolio

- Presentar la identidad profesional de **Abelardo Salazar** como **Frontend Developer** con rigor técnico, claridad y evidencia tangible.
- Servir como punto de entrada bilingüe (**ES / EN**) para reclutadores, clientes y colaboradores.
- Centralizar proyectos (casos de estudio), experiencia, certificaciones, descarga de CV y contacto directo.

## Secciones y casos de estudio actuales

- **Inicio (`/[locale]`):** Hero/presentación, secciones principales (`HomeSections`), experiencia (`experience/`), certificaciones (`certifications/`), y contacto (`schemas/contact.ts`, `resend`).
- **Proyectos (`/[locale]/projects`):** Catálogo y detalle de proyectos/casos de estudio gestionados desde Sanity + `content/collections/`.
- **CMS (`/[locale]` + `/studio`):** Sanity Studio embebido para edición de perfil, proyectos, experiencia y certificaciones, sincronizable desde `content/`.
- **Preferencias de usuario:** Cambio de tema (claro/oscuro con `next-themes`) y cambio de idioma (`es` / `en` con `next-intl`).

## Criterios de coherencia con la marca personal (`00-brand-core/BRAND.md`)

1. **Rol unificado:** Usar **"Frontend Developer"** sin nivel (eliminar referencias a "Junior") en metadatos, copy de UI (`messages/*.json`), perfil (`content/singletons/profile.md`) y CVs (`public/cv-es.pdf`, `public/cv-en.pdf`).
2. **Paleta y tokens:** Consumir exclusivamente los tokens de `@abelardo-salazar/core-ui-design-system` (`src/tailwind.css`), respetando Navy (`#302B6E`) como primario claro, Lavender (`#B7B1FF`) en oscuro, Olive (`#426020`) como acento claro y Mint/Lime solo como destello decorativo (nunca texto sobre blanco).
3. **Tipografía:** Mantener **Ubuntu** (`300`, `400`, `500`, `700`) como familia única vía `--font-sans`.
4. **Logos e isotipo:** Usar las piezas del rediseño 2026 (isotipo AS en favicon/avatares, imagotipo horizontal en cabeceras) respetando zona de respeto y variantes por fondo.
5. **Tono y bilingüismo:** Directo, técnicamente riguroso y accesible en ambos idiomas (`es` y `en`).

## Alcance futuro

- Alinear textos y assets pendientes con `BRAND.md` v2.
- Actualizar CVs (`cv-es.pdf`, `cv-en.pdf`) y `og-image.png` (actualmente comentado en `src/app/[locale]/layout.tsx`).
- Mantener sincronizada la versión de `@abelardo-salazar/core-ui-design-system` conforme evolucione el Design System.
