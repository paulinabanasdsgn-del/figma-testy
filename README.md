# Medora OS — Figma library test

Front-end test of the Medora OS design system extracted from [the Figma library](https://www.figma.com/design/kGgVpzJpchXke2Ye9FD3jT/Untitled).

## Run locally

```bash
npm install
npm run dev
```

Open the local URL Astro prints. Pages:

- `/` — Library Review
- `/foundations` — color, type, spacing, radius
- `/inventory` — every component variant

## Stack

Astro, TypeScript, and Tailwind CSS 4. Design tokens live as CSS variables in `src/styles/global.css`.
