# 🎨 Tailwind CSS Practicals — Web Designing (2301CS202)

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-v8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Darshan University](https://img.shields.io/badge/DIET-Darshan_University-red)](https://www.darshan.ac.in/)

A comprehensive, interactive web application containing complete solutions for **Tailwind CSS Practicals (Lab 25 to Lab 30)** from the **Web Designing (2301CS202)** curriculum at **Darshan Institute of Engineering & Technology (DIET)**.

---

## 📌 Repository Overview

This project provides a clean, modular, and responsive implementation of all Tailwind CSS practical tasks outlined in the lab manual. Each lab is built as an independent component with clean, medium-level logic and standard Tailwind utility classes, complete with an interactive **Home Page** navigation hub.

---

## 📚 Labs Included

| Lab No. | Practical Title | Key Topics Covered |
| :---: | :--- | :--- |
| **Lab 25** | **Typography & Spacing Classes** | Centered blog titles, content cards, pricing tiers, italic blockquotes, equally spaced nav links, user profiles, H1–H6 heading scale, newsletter signup form, side-by-side paragraphs, and product feature lists. |
| **Lab 26** | **Sizing Classes** | Responsive 3-image gallery, fixed-size product card (`w-72 h-96`), sidebar + main content layout, square boxes (`w-16`, `w-24`, `w-32`), screen-height banner (`h-screen`), min/max width constrained containers, scrollable lists, avatar placeholders, and 16:9 aspect ratio video containers. |
| **Lab 27** | **Background, Lines, Effects & Filters** | Left-to-right gradient hero banners, background image text overlays, frosted glassmorphism card (`backdrop-blur`), hover blur effects, solid/dashed/dotted borders, shadow depths (`sm`, `md`, `2xl`), blend modes (`mix-blend-multiply`), grayscale/sepia/invert filters, pulsing animated gradients, and hover lift effects. |
| **Lab 28** | **Implementing Layouts in Tailwind** | Full responsive implementation of **all 7 figures** from the lab manual: classic dark sidebar layout, Free CSS 3-column & 2-column layouts, fixed column layouts, 3-column over 4-column wireframes, and colored block wireframe grids. |
| **Lab 29** | **Transitions & Animation Classes** | Hover color transition & scale up, group-hover hidden text fade-in, slow zoom image transition, sliding off-canvas drawer sidebar, pulsing notification badges, CSS-only spinner, bouncing download arrow icon, live simulated typing effect with blinking cursor, and click ripple effects. |
| **Lab 30** | **Table, SVG, Transforms & Interactivity** | Bordered striped data table, responsive horizontally scrollable table, colored inline SVGs, animated SVG hover color transitions, hover scale & 45° rotation transforms, button active press states, 3D hover tilt cards, custom interactive toggle switch, and hover dropdown menus. |

---

## 🚀 Features

- 🏠 **Interactive Home Page**: Browse through summary cards for each lab with direct links to run any practical.
- 🔄 **Quick Navigation Bar**: Sticky top bar allowing seamless switching between individual labs or viewing all labs simultaneously.
- ⚡ **Tailwind CSS v4 & Vite**: Blazing fast hot module replacement (HMR) powered by `@tailwindcss/vite`.
- 📱 **Fully Responsive**: Mobile-first designs supporting small mobile viewports, tablets, and large desktop screens.
- 🧼 **Clean & Readable Code**: Free of unnecessary dependencies, using idiomatic standard Tailwind classes.

---

## 📁 Project Structure

```text
Tailwind_Practical/
├── public/                 # Static public assets
├── src/
│   ├── practicals/
│   │   ├── Lab25_TypographySpacing.jsx  # Lab 25 solutions
│   │   ├── Lab26_Sizing.jsx             # Lab 26 solutions
│   │   ├── Lab27_EffectsFilters.jsx     # Lab 27 solutions
│   │   ├── Lab28_Layouts.jsx            # Lab 28 solutions (all 7 layouts)
│   │   ├── Lab29_Animations.jsx         # Lab 29 solutions
│   │   └── Lab30_Interactivity.jsx      # Lab 30 solutions
│   ├── App.jsx             # Tab switcher & header navigation
│   ├── HomePage.jsx        # Landing page with lab module links
│   ├── index.css           # Tailwind v4 import & global styles
│   └── main.jsx            # React root mount
├── index.html              # HTML shell
├── package.json            # Project scripts and dependencies
├── vite.config.js          # Vite config with @tailwindcss/vite
└── README.md               # Project documentation
```

---

## 🛠️ Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/Bhaviik-5202/Tailwind_CSS.git
cd Tailwind_CSS
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run development server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 4. Build for production
```bash
npm run build
```

---

## 🎓 Academic Details

- **Institute**: Darshan Institute of Engineering & Technology (DIET), Darshan University, Rajkot
- **Subject**: Web Designing (2301CS202)
- **Topic**: Tailwind CSS Practical Manual (Labs 25 – 30)
