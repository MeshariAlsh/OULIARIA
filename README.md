# ODYSSI — أوديسي

A cinematic bilingual web experience for a fictional contemporary Saudi oud and perfume house.

ODYSSI is a portfolio project exploring luxury fragrance storytelling through motion, typography, atmosphere, and scroll-driven interaction. The experience moves through three visual chapters — **Essence → Origin → Ritual** — before resolving into a minimal contact section.

## Showcase

### 01 — Essence

A rotating perfume bottle emerges from a near-black, amber-lit environment while the user's scroll drives the cinematic sequence.

![ODYSSI — Essence perfume scene](./showcase-perfume.png)

### 02 — Origin

The second chapter reveals the raw material behind the fragrance through a slowly opening oud presentation box.

![ODYSSI — Origin oud scene](./showcase-oud.png)

### 03 — Ritual

The final cinematic chapter reveals the source of the recurring smoke motif: a contemporary bakhoor burner with a restrained ember glow.

![ODYSSI — Ritual bakhoor scene](./showcase-bakhoor.png)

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

ODYSSI treats scrolling as part of the storytelling rather than simply as page navigation.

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