# 🌟 Northstar Studio — Tailwind CSS Demo Project

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-v8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Darshan University](https://img.shields.io/badge/DIET-Darshan_University-red)](https://www.darshan.ac.in/)
[![Web Designing](https://img.shields.io/badge/Subject-2301CS202-blue)](#-academic-details)

A modern, responsive, and minimalist creative studio landing page designed to demonstrate contemporary web layout architecture, responsive design patterns, and modern front-end tooling with **React 19**, **Tailwind CSS v4**, and **Vite**.

This project serves as the featured demonstration website within the **Web Designing (2301CS202)** coursework at **Darshan Institute of Engineering & Technology (DIET)**.

---

## 📌 Project Overview

**Northstar Studio** is a sleek single-page agency landing page built to illustrate clean visual hierarchy, semantic markup, custom CSS artwork, and modular React styling. It pairs an earthy, editorial aesthetic with modern engineering practices.

### Key Highlights:
- **Editorial Visual Aesthetic**: Warm terracotta accents, soft sandy tones, and deep charcoal contrast blocks.
- **Pure CSS Solar Illustration**: Custom geometric artwork featuring abstract sunrise orbits rendered purely with CSS transforms and pseudo-elements.
- **Modular Design Tokens**: CSS custom variables for seamless color-scheme adjustments and fluid typography using `clamp()`.
- **Modern Tooling**: Instantaneous compilation and HMR powered by **Vite 8** and `@tailwindcss/vite`.

---

## 🚀 Page Sections & Features

| Section | Description | Design Elements |
| :--- | :--- | :--- |
| **🧭 Header Navigation** | Sticky, minimalist top navigation bar | Brand logo mark, anchor links (`#home`, `#about`, `#contact`), and active CTA button (`Let's talk ↗`). |
| **🌅 Hero Banner** | High-impact introduction showcase | Eyebrow status tag, bold responsive headline, dual CTA buttons, and scroll guide prompt (`01 / 03`). |
| **🪐 Solar Art Piece** | Pure CSS illustration canvas | Abstract sun circle with layered elliptical orbits (`-24°` and `32°` rotations) and studio badge caption. |
| **💡 About & Philosophy** | Two-column narrative editorial section | Studio mission statement, typography hierarchy, and a 3-pillar Core Values grid (`Stay curious`, `Make it matter`, `Keep it human`). |
| **📬 Contact Callout** | High-contrast call-to-action block | Deep charcoal background card with direct `mailto:hello@northstar.studio` contact action button. |
| **⚓ Site Footer** | Minimal grounding footer | Studio brand mark, core philosophy motto, and smooth "Back to top ↑" return link. |

---

## 🎨 Design System & Colors

```
┌─────────────────────────────────────────────────────────────┐
│                       Color Palette                         │
├───────────────────┬───────────────────┬─────────────────────┤
│ Terracotta Accent │ Deep Charcoal     │ Warm Sand Canvas    │
│ #E87552           │ #252A32           │ #F2E7DB             │
├───────────────────┼───────────────────┼─────────────────────┤
│ Muted Earth       │ Dark Text         │ Secondary Text      │
│ #D3A68E           │ #08060D           │ #6B6375             │
└───────────────────┴───────────────────┴─────────────────────┘
```

- **Fluid Typography**: Responsive headings dynamically calculated via CSS `clamp(42px, 5vw, 68px)` for optimal reading across all viewport widths.
- **Responsive Breakpoints**:
  - `Desktop`: Max container width `1440px` with expansive grid splits.
  - `Tablet` (`≤ 800px`): Single-column hero realignment and stacked contact section.
  - `Mobile` (`≤ 560px`): Compact navigation, optimized font scales, and full-width card layouts.

---

## 📁 Project Structure

```text
Tailwind_Demo_Project/
├── public/                     # Static assets
│   ├── favicon.svg             # Vector brand favicon
│   └── icons.svg               # SVG sprite definitions
├── src/
│   ├── assets/                 # Graphics & framework logos
│   │   ├── hero.png            # Showcase imagery
│   │   ├── react.svg           # React icon
│   │   └── vite.svg            # Vite icon
│   ├── App.css                 # Studio styles, solar artwork & responsive rules
│   ├── App.jsx                 # Main Northstar studio landing page component
│   ├── index.css               # Design tokens, CSS variables & typography resets
│   └── main.jsx                # React 19 application root mount
├── eslint.config.js            # ESLint rules and React hooks config
├── index.html                  # HTML5 entry template
├── package.json                # Dependencies, project metadata & scripts
├── vite.config.js              # Vite configuration with React & Tailwind plugins
└── README.md                   # Project documentation
```

---

## 🛠️ Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (v18 or later recommended) installed on your system.

### 1. Clone the repository
```bash
git clone https://github.com/Bhaviik-5202/Tailwind_CSS.git
cd Tailwind_CSS/Tailwind_Demo_Project
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 4. Build for production
```bash
npm run build
```
The compiled, production-ready assets will be generated in the `dist/` directory.

### 5. Preview production build
```bash
npm run preview
```

### 6. Lint the codebase
```bash
npm run lint
```

---

## 📜 Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts Vite local development server with instant HMR |
| `npm run build` | Compiles optimized production bundle into `dist/` |
| `npm run preview` | Locally serves the production build for testing |
| `npm run lint` | Runs ESLint across all JavaScript/JSX source files |

---

## 🎓 Academic Details

- **Institute**: Darshan Institute of Engineering & Technology (DIET), Darshan University, Rajkot
- **Subject**: Web Designing (2301CS202)
- **Component**: Tailwind CSS Demo Project (Northstar Studio Showcase)
- **Repository**: [Bhaviik-5202/Tailwind_CSS](https://github.com/Bhaviik-5202/Tailwind_CSS)
