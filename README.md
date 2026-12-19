# AimaraTec (`aimaratec.org`)

Sitio web oficial de **AimaraTec**, laboratorio independiente de investigación e ingeniería en inteligencia artificial desde América Latina.

## Stack profesional

- **Astro 5** con generación estática, View Transitions (`ClientRouter`), i18n nativo (**ES / EN**) y `@astrojs/sitemap` multilingüe (`hreflang`).
- **Tailwind CSS v4** (`@tailwindcss/vite` + `@tailwindcss/typography`) con diseño minimalista suizo en modo **Light / Dark** sin parpadeo (zero-FOUC).
- **TypeScript estricto** + **Astro Content Collections** con validación Zod para notas técnicas bilingües (`src/content/research/es/` y `src/content/research/en/`).
- **Visualización generativa interactiva** (`VectorFieldHero.astro`) y **Consola de Arquitectura** (`LabConsole.astro`).

## Rutas (ES / EN)

| Español (default) | English (`/en`) |
| --- | --- |
| `/` | `/en` |
| `/mision` | `/en/mission` |
| `/investigacion` | `/en/research` |
| `/investigacion/[slug]` | `/en/research/[slug]` |
| `/iniciativas` | `/en/initiatives` |
| `/contacto` | `/en/contact` |

## Comandos

```bash
npm install
npm run dev      # Desarrollo local en http://localhost:4321
npm run check    # Verificación estricta de tipos Astro + TS
npm run build    # Compilación de producción en ./dist
npm run preview  # Vista previa de producción
```
