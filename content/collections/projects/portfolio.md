---
_id: project-portfolio-2026
_type: project
slug: portfolio-personal-2026
year: "2026"
startDate: "2026-01-18"
featured: true
link: "https://portfolio-web-rouge-tau.vercel.app"
github: "https://github.com/abelardo-salazar/portfolio-web"
lighthouse:
  measuredAt: "2026-11-22"
  formFactor: mobile
  scores:
    performance: 98
    accessibility: 100
    bestPractices: 96
    seo: 100
tags:
  - Next.js 16
  - React 19
  - TypeScript
  - Tailwind CSS v4
  - Sanity
  - next-intl
  - Zod
  - Core UI
title_es: "Portfolio Personal & CMS"
title_en: "Personal Portfolio & CMS"
features_es:
  - "Portfolio bilingüe (español/inglés) con Next.js 16 App Router, Server Components y `next-intl`."
  - "Contenido como código: archivos Markdown y YAML sincronizados con Sanity mediante un script propio de Node.js que también gestiona y deduplica imágenes."
  - "Revalidación por webhook: Sanity avisa los cambios y la página actualiza solo el contenido afectado, con caché por tags."
  - "Formulario de contacto con React Hook Form y Zod, validado también en el servidor con una Server Action (con protección contra spam y entradas sobredimensionadas) y enviado con Resend."
  - "Interfaz construida con Core UI (`@abelardo-salazar/core-ui-design-system`) instalado desde npm usando `./tailwind.css` en una sola compilación de Tailwind v4 y fuente Ubuntu vía `next/font`."
  - "Experiencia interactiva de proyectos: catálogo filtrable con `Combobox` y `Chip`, vista previa en vivo de Core UI, tarjeta de métricas Lighthouse y cabeceras CSP de seguridad."
features_en:
  - "Bilingual (Spanish/English) portfolio built with the Next.js 16 App Router, Server Components, and `next-intl`."
  - "Content as code: Markdown and YAML files synced to Sanity through my own Node.js script, which also uploads and deduplicates project images."
  - "Webhook-driven revalidation: Sanity reports changes and the site refreshes only the affected content, using tag-based caching."
  - "Contact form with React Hook Form and Zod, also validated on the server through a Server Action (with spam and oversized-input hardening) and sent with Resend."
  - "UI built with Core UI (`@abelardo-salazar/core-ui-design-system`) installed from npm using `./tailwind.css` in a single Tailwind v4 compilation and Ubuntu loaded via `next/font`."
  - "Interactive project experience: filterable catalog with `Combobox` and `Chip`, live Core UI showcase, manual Lighthouse scores card, and CSP security headers."
challenges_es:
  - "Resolví en el script de sincronización las restricciones de la API de Sanity: generar `_key` únicos, transformar campos planos en objetos anidados y separar el contenido bilingüe de cada archivo."
  - "Protegí el endpoint de revalidación verificando la firma HMAC del webhook antes de confiar en su contenido, y revalidando por tag en lugar de toda la caché."
  - "En una auditoría posterior detecté que el email de contacto insertaba los datos del usuario sin escapar. Aprendí a distinguir validar la entrada de codificar la salida."
  - "Un locale fuera de es/en rompía la página en producción. Tras corregirlo, la lección fue preguntarme siempre \"¿qué pasa si no llega lo que espero?\", no solo resolver el camino feliz."
challenges_en:
  - "Handled the Sanity API's constraints in the sync script: generating unique `_key` values, turning flat fields into nested objects, and splitting each file's bilingual content."
  - "Secured the revalidation endpoint by verifying the webhook's HMAC signature before trusting its payload, and revalidating by tag instead of the whole cache."
  - "A later audit found that the contact email inserted user input without escaping it. I learned to separate validating input from encoding output."
  - "A locale outside es/en broke the page in production. After fixing it, the lesson was to always ask \"what if I don't get what I expect?\", not just solve the happy path."
---

## es

Mi portfolio personal, construido de punta a punta con Next.js 16 y Sanity como CMS headless. El contenido vive en archivos Markdown y YAML dentro del repositorio y se sincroniza con Sanity mediante un script propio, mientras la interfaz consume Core UI desde npm en una única compilación de Tailwind CSS v4. Incluye monitoreo de Lighthouse, cabeceras de seguridad CSP y endurecimiento continuo tras auditorías de código y UX.

## en

My personal portfolio, built end to end with Next.js 16 and Sanity as a headless CMS. Content lives in Markdown and YAML files in the repository and syncs to Sanity through my own script, while the UI consumes Core UI from npm in a single Tailwind CSS v4 compilation. It includes Lighthouse monitoring, CSP security headers, and continuous hardening from code and UX audits.
