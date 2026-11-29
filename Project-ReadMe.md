
# Web Technologies Portfolio

## Project Overview

This project is a personal portfolio website created for my Certificate IV in Information Technology (Programming).

The website showcases my coding skills, projects and work completed during my studies.

## Website Pages

- Home
- About
- Resume
- Projects
- Sample Project
- Contact

## Technologies Used

- HTML
- CSS
- Tailwind CSS
- JavaScript
- Git and GitHub

## Project Structure

- `assets/` – CSS, images and JavaScript files.
- `evidence/` – Assessment screenshots and evidence.
- `pages/` – Website pages.
- `projects/` – Sample project files.
- `src/` – Tailwind input CSS file.
- `index.html` – Home page.
- `tailwind.config.js` – Tailwind configuration.
- `package.json` – Project dependencies and scripts.
- `package-lock.json` – Dependency version information.

## Tailwind CSS

Tailwind CSS is used to style all six website pages with utility classes.

The Tailwind input file is located at `src/input.css`, and the generated CSS file is saved at `assets/css/site.css`.

To rebuild the CSS during development, run:

```bash
npx tailwindcss -i ./src/input.css -o ./assets/css/site.css --watch
```

## Website Colour Palette

| Colour | RGB | HEX |
|---|---|---|
| Dark Slate | 30, 41, 59 | #1E293B |
| Blue | 2, 132, 199 | #0284C7 |
| Light Grey | 244, 246, 248 | #F4F6F8 |
| Pale Blue Grey | 226, 232, 240 | #E2E8F0 |
