# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- A photography audience looking at Axel Tidehorn's photographs.
- Potential clients and commissioners.
- Peers and friends, including fellow makers.

## Product Purpose

Axel Tidehorn's personal portfolio (axeltidehorn.se). A successful visit means the visitor looks through the photographs, tries or reads about the projects, and leaves understanding the range of the practice.

## Positioning

Photography first, with product design, mechanical engineering, software and experiments alongside it, by one person in Sweden. The projects include tools that serve the photography, such as FILMLABB for converting film negatives.

## Operating Context

- Static site; content lives in Markdown collections and `src/data/site.ts`, separate from components.
- Photography is shot both digitally and on film.
- Social profiles: Instagram and LinkedIn.

## Capabilities and Constraints

- Astro static build, deployed as a Cloudflare Worker named `portfolio` (static assets). Worker name and DNS must not change during design work.
- Routes: home, photography (index and series), projects (index and detail), about, gear, 404.
- UI copy is English only.
- Open: no direct contact details are published yet, although clients are an intended audience.
- Open: some project covers and records are still marked placeholder.

## Brand Commitments

- Name: Axel Tidehorn.
- Logo: the original `src/assets/brand/LogoB.svg`, used unchanged.
- Photographs are not filtered or cropped for decorative effect.
- Voice in existing copy: first person, plain, and candid about unfinished work.

## Evidence on Hand

- Photographs in `src/assets/photography/`, currently one series, "Selected photographs"; most alt texts are generic.
- Portrait: `src/assets/profile/axel-tidehorn.png`.
- Live projects: FILMLABB and Vrigstad Joyride (a collaboration), with links and images in `src/content/projects/`.
- In-progress projects without real imagery: film digitisation, headphone headband, parametric shirt pattern, small-scale prototyping.
- No testimonials, client list, press or awards on hand; do not invent any.

## Product Principles

1. Photography leads; everything else sits alongside it.
2. Show the work itself: photographs to look at, projects to try.
3. State project status honestly; never present unfinished work as finished.
4. Make the range of the practice understandable without diluting the photography.
5. Adding work should not require touching components.
