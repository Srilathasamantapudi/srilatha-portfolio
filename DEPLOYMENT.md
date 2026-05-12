# Vercel Deployment Checklist

Use these exact settings for this project.

## Project Structure

- Repo can contain an outer folder (ppportfolio-main)
- App is inside: portfolio-main

## Vercel Settings

- Root Directory: `portfolio-main`
- Build Command: `npm run build`
- Output Directory: `dist/client`

## Routing Fix

This repo includes `vercel.json` with a catch-all rewrite so client-side routes do not 404 on refresh.

## Deploy Flow

1. Push changes to GitHub.
2. In Vercel, confirm Root Directory is `portfolio-main`.
3. Trigger a redeploy.
4. Test direct URL refresh on nested routes.
