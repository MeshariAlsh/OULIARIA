# OULIARIA — أولياريا

A cinematic bilingual web experience for a fictional contemporary Saudi oud and perfume house.

OULIARIA is a portfolio project exploring luxury fragrance storytelling through motion, typography, atmosphere, and scroll-driven interaction. The experience moves through three visual chapters — **Essence → Origin → Ritual** — before resolving into a minimal contact section.

## Showcase

### 01 — Essence

A rotating perfume bottle emerges from a near-black, amber-lit environment while the user's scroll drives the cinematic sequence.

![OULIARIA — Essence perfume scene](./showcase-perfume.png)

### 02 — Origin

The second chapter reveals the raw material behind the fragrance through a slowly opening oud presentation box.

![OULIARIA — Origin oud scene](./showcase-oud.png)

### 03 — Ritual

The final cinematic chapter reveals the source of the recurring smoke motif: a contemporary bakhoor burner with a restrained ember glow.

![OULIARIA — Ritual bakhoor scene](./showcase-bakhoor.png)

## Overview

The homepage uses full-screen pre-rendered cinematic footage rather than real-time 3D rendering. Scroll position controls playback, while a custom inertial settling system allows each animation to coast naturally to a halt when the user stops scrolling.

The narrative consists of:

1. **Essence** — perfume as the finished expression
2. **Origin** — natural oud as the raw material
3. **Ritual** — bakhoor, ember, and smoke
4. **Presence** — a minimal contact experience and footer

The interface is available in **English and Arabic**, with dedicated RTL typography and scene-specific Arabic text placement rather than simply mirroring the English composition.

## Features

- Scroll-controlled cinematic video playback
- Inertial motion and smooth settling when scrolling stops
- Full-screen pinned narrative scenes
- Optimized H.264 assets for responsive video seeking
- Cinematic transitions between separately generated scenes
- English / Arabic language switch
- Dedicated RTL Arabic layout
- Scene-specific Arabic copy positioning
- Responsive desktop and mobile treatment
- Ember-orange navigation glow
- Animated left-to-right navigation underline
- Reduced-motion accessibility support
- Minimal contact section and footer

## Tech Stack

- **Next.js**
- **React**
- **TypeScript**
- **GSAP**
- **GSAP ScrollTrigger**
- **CSS**
- **HTML5 Video**

## Interaction Concept

OULIARIA treats scrolling as part of the storytelling rather than simply as page navigation.

```text
Scroll
  │
  ▼
ESSENCE
Perfume bottle
  │
  ▼
ORIGIN
Oud box
  │
  ▼
RITUAL
Bakhoor burner
  │
  ▼
PRESENCE
Contact
```

Each cinematic scene is pinned while GSAP maps scroll progress to the corresponding video's playback position. When input stops, the controller applies a short inertial settling phase so the footage slows into position rather than stopping mechanically.

## Visual Direction

The identity avoids overly familiar luxury-fragrance tropes and instead focuses on:

- darkness
- materiality
- smoke
- warm amber light
- negative space
- editorial typography
- restrained motion

The interface palette is derived from the cinematic footage:

```css
--background: #0B0705;
--surface:    #170F0C;
--warm:       #291913;
--text:       #E8DED3;
--muted:      #9B8C80;
--brass:      #A47C5A;
--ember:      #C45A25;
```

The ember tone is intentionally reserved for small interactive details such as navigation glow and hover states.

## Bilingual Experience

OULIARIA supports:

**English**  
**العربية**

Arabic mode includes:

- RTL document direction
- Arabic-specific typography and spacing
- scene-specific text positioning around the cinematic objects
- translated navigation and narrative copy
- translated contact interface
- bilingual OULIARIA / أولياريا identity

## Project Structure

```text
ouliaria/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navbar.tsx
│   ├── ScrollVideo.tsx
│   └── ContactFooter.tsx
├── public/
│   ├── videos/
│   │   ├── perfume.mp4
│   │   ├── box.mp4
│   │   └── burner.mp4
│   ├── posters/
│   └── grain.webp
├── showcase-perfume.jpg
├── showcase-oud.jpg
├── showcase-bakhoor.jpg
├── package.json
├── tsconfig.json
└── README.md
```

The three `showcase-*.jpg` files intentionally live at the repository root so the README can reference them with simple relative GitHub paths.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/ouliaria.git
cd ouliaria
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Video Architecture

The primary cinematic scenes use pre-rendered video rather than WebGL. This allows the project to retain realistic smoke, glass refraction, detailed wood, reflections, and volumetric lighting while keeping the frontend focused on interaction design.

The web video assets are encoded for frequent seeking. Scroll position is translated into a target timestamp and then passed through a two-stage damping model:

```text
scroll position
      ↓
normalized scene progress
      ↓
target video timestamp
      ↓
inertial smoothing
      ↓
rendered video frame
```

While the user is actively scrolling, playback follows quickly. Once input stops, the remaining movement eases into a natural halt and a small dead zone prevents end-frame jitter.

## Navigation Interaction

Navigation text carries a subtle ember-orange halo at rest. On hover or keyboard focus:

- the glow intensifies
- a thin underline draws from left to right
- the underline retracts when the interaction ends

The effect remains restrained so that it supports rather than competes with the cinematic footage.

## Accessibility

The experience respects `prefers-reduced-motion` and provides keyboard-accessible navigation and language controls.

## Future Development

Potential additions include:

- custom OULIARIA wordmark
- mobile-specific 9:16 cinematic renders
- expanded fragrance collection
- dedicated product pages
- atmospheric sound design
- production contact form
- additional loading and performance optimization
- subtle WebGL effects where they genuinely add interactivity

## Portfolio Context

OULIARIA is a fictional brand created as a portfolio project. The goal is to explore the intersection of:

**frontend development × motion design × art direction × luxury branding × bilingual UX**

## License

This project is intended for portfolio and educational purposes. Visual assets, generated media, brand concepts, and design elements should not be redistributed or reused commercially without permission.
