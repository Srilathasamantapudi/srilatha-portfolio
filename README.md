# Portfolio

Personal portfolio website built with React, Vite, and TanStack Router.

## Tech Stack

- React 19
- Vite 7
- TypeScript
- TanStack Router / TanStack Start
- Tailwind CSS

## Project Folder

The deployable app is inside:

- `portfolio-main`

If your local root folder is `ppportfolio-main`, use the inner `portfolio-main` as project root for builds/deploys.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run locally

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

## Vercel Deployment (Important)

Use these settings in Vercel:

- Root Directory: `portfolio-main`
- Build Command: `npm run build`
- Output Directory: `dist/client`

This repo includes `vercel.json` with SPA rewrites to prevent 404 errors on refresh.

## GitHub Repository

- https://github.com/Srilathasamantapudi/portfolio

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build production client and server bundles
- `npm run preview` - Preview production build
- `npm run lint` - Lint source files
- `npm run format` - Format files with Prettier
