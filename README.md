# Buceschi.ro — Orthopedic Surgeon Website

A modern, responsive marketing/landing website for **Dr. Buceschi**, an orthopedic surgeon. The site presents the doctor's background, articles, team of colleagues, patient testimonials, and a contact form for booking consultations.

It is a fully static front-end project — no backend, no build step, and no framework. Everything runs directly in the browser.

## Features

- **Bilingual (EN / RO)** — language toggle powered by `data-i18n` attributes
- **Responsive design** — works across mobile, tablet, and desktop
- **Animated UI** — parallax background layers, scroll reveal animations, and animated counters
- **Accessible** — skip link, ARIA attributes, keyboard-friendly navigation
- **Contact form** with client-side validation
- **Privacy Policy** page

## Tech Stack

| Layer | Technology |
|-------|------------|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, flexbox, grid) |
| Behavior | Vanilla JavaScript (ES6+, no frameworks) |
| Fonts | Google Fonts — Figtree & Noto Sans |
| Icons | Inline SVG |

No package manager, bundler, or dependencies are required.

## Project Structure

```
buceschi-site/
├── index.html      # Main landing page
├── privacy.html    # Privacy policy page
├── styles.css      # Main site styles
├── privacy.css     # Privacy page styles
├── script.js       # Main site logic (i18n, parallax, form, animations)
├── privacy.js      # Privacy page logic
└── assets/
    └── doctor.jpg  # Doctor portrait
```

## Prerequisites

The only hard requirement is a **modern web browser** (Chrome, Firefox, Safari, or Edge).

To run it via a local web server (recommended), you need **one** of the following:

- [Python 3](https://www.python.org/) (pre-installed on macOS/Linux), or
- [Node.js](https://nodejs.org/) (for `npx serve`), or
- The **Live Server** extension for VS Code

> An internet connection is needed on first load to fetch the Google Fonts.

## How to Run

Because the site uses relative paths and `fetch`-free vanilla JS, you can simply open the file — but serving it over HTTP is recommended for correct behavior.

### Option 1 — Python (recommended)

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/> in your browser.

### Option 2 — Node.js

```bash
npx serve .
```

Then open the URL printed in the terminal.

### Option 3 — VS Code Live Server

Right-click `index.html` → **Open with Live Server**.

### Option 4 — Open directly

Double-click `index.html` (or open it from your browser's File menu). Some features may behave slightly differently than when served over HTTP.

## License

© 2026 Dr. Buceschi. All rights reserved.
