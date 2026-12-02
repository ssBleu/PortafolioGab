# Portafolio Editorial Ciberpunk — Gabriela Gatez

Propuesta de portafolio digital minimalista con detalles ciberpunk (botones biselados en cristal translúcido, tipografía variable `Syne` + `Space Grotesk` + `JetBrains Mono`, navegación bloque a bloque con entrada difuminada y modo **Tinta / Papel**). Listo para desplegar y compartir como demo en vivo.

## Personalización rápida (2 minutos)

Edita `src/data/portfolio.ts`:
- Cambia nombre, rol, ubicación, bio, correo y redes en `DESIGNER_PROFILE`.
- Reemplaza o agrega casos en `PROJECTS` (incluye `atmosphere` y campo opcional `liveUrl`), disciplinas en `DISCIPLINES` y experiencia en `TIMELINE`.
- Sustituye `public/images/gabriela-gatez.jpg` por el retrato definitivo (también hay un retrato ciberpunk de muestra en `public/images/hero-designer.jpg`).

## Desarrollo local

```bash
npm install
npm run dev
```

## Build de producción (`dist/`)

```bash
npm run build
```

## Despliegue rápido

- **Vercel:** `npx vercel --prod` (incluye `vercel.json`) o conecta tu repositorio en `https://vercel.com/new`.
- **Netlify Drop:** ejecuta `npm run build` y arrastra `dist/` a `https://app.netlify.com/drop` (incluye `netlify.toml`).
- **GitHub Pages:** sube el repositorio en `main` y habilita *Settings -> Pages -> Source: GitHub Actions* (incluye `.github/workflows/deploy.yml` y `base: './'` en `vite.config.ts`).
