# Portafolio Ciberpunk — Gabriela Gatez (GATEZ-09)

Propuesta de portafolio digital con estética **Cyber-Editorial / Neo-Tokyo** pensada para diseñadora UI/UX, directora de arte o product designer. Listo para desplegar y compartir como demo en vivo.

## Personalización rápida (2 minutos)

Edita un único archivo: `src/data/portfolio.ts`
- Cambia nombre, alias, rol, bio, correo y redes en `DESIGNER_PROFILE`.
- Reemplaza o agrega proyectos en `PROJECTS` y experiencia en `TIMELINE`.
- Sustituye las imágenes en `public/images/` si deseas usar tus propias capturas o retrato.

## Desarrollo local

```bash
npm install
npm run dev
```

## Build de producción (`dist/`)

```bash
npm run build
```

## Opciones rápidas de despliegue

- **Vercel (1 comando):** `npx vercel --prod` (ya incluye `vercel.json`).
- **Netlify Drop (sin CLI):** ejecuta `npm run build` y arrastra la carpeta `dist/` a `https://app.netlify.com/drop` (o conecta el repo con `netlify.toml`).
- **GitHub Pages:** sube el repositorio a GitHub en la rama `main` y habilita *Settings -> Pages -> Source: GitHub Actions* (ya incluye `.github/workflows/deploy.yml` y `base: './'` en `vite.config.ts`).
