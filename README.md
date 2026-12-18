# Aysha Riswan – Portfolio Website

Frontend-only static React, TypeScript, Tailwind CSS, and Vite portfolio website for Aysha Riswan, ready for direct static deployment on Netlify.

## Features

- **Modern Agency Portfolio Design**: Responsive design with light/dark theme toggle, sticky navigation with scroll-spy, animations, and custom 404 page.
- **Projects Showcase**: Searchable and filterable project cards with carousel toggle, thumbnail previews, and interactive project detail modals.
- **Skills & Expertise**: Categorized technical skills (`Programming`, `Data Analysis`, `Visualization`) with proficiency indicators and Expertise cards.
- **Certificates & Resume CV**: Inline canvas PDF viewer (`pdfjs-dist`) and direct browser download for `Aysha_Riswan_CV.pdf`.
- **Static Contact & Newsletter Forms**: Client-side validated forms with built-in Netlify Forms compatibility.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Netlify Deployment

```bash
npm run build
```

Deploy the `dist` directory directly to Netlify (`netlify.toml` is pre-configured with `npm run build`, publish directory `dist`, Node `22`, and SPA routing fallback).
