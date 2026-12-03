---
title: Vrigstad Joyride
summary: A collaborative open-world driving game set in a detailed 3D recreation of Vrigstad, Sweden.
disciplines: [Game development, Software, 3D graphics]
order: 3
featured: true
placeholder: false
cover:
  src: ../../../vjr.png
  alt: Gameplay screenshot from Vrigstad Joyride, showing a red Volvo 240 driving through a stylised town centre.
meta:
  - label: Format
    value: Browser-based open-world driving game
  - label: Setting
    value: Vrigstad, Sweden — approximately 2.2 × 2.2 km
  - label: Technologies
    value: TypeScript, Three.js, Rapier3D, Vite
  - label: World data
    value: OpenStreetMap and elevation data
links:
  - label: Play the game
    href: https://vrigstad-joyride.se
  - label: Explore the 3D map
    href: https://vrigstad-joyride.se/map.html
  - label: Watch the teaser
    href: https://vrigstad-joyride.se/media/teaser.mp4
  - label: Project repository
    href: https://github.com/OliverRomhagen/vrigstad-joyride
---

## Overview

Vrigstad Joyride is a collaborative open-world driving game set in a 3D recreation of the real Swedish village of Vrigstad. Built to run directly in the browser, it combines an explorable small-town environment with arcade-style driving, vehicle collecting and customisation, and chaotic police pursuits.

The idea is to turn a familiar place into a playful sandbox. Players can explore on foot, get behind the wheel of a range of vehicles — from a Volvo 240 and Saab 900 to an EPA-traktor and tractor — and make their own trouble around town.

## The world

The playable area covers approximately 2.2 × 2.2 kilometres and is built from real geographic source data. OpenStreetMap provides roads, buildings, land use and water features, while elevation data gives the terrain its shape. Dedicated processing tools turn these sources into a compact world dataset used by both the game and its companion 3D map.

The environment is then brought to life with generated terrain, roads, buildings, bridges, vegetation, water and street furniture. Where geographic data is incomplete, deterministic placement rules add detail while keeping the result consistent between builds. A separate interactive map lets visitors inspect the same area from above and explore its terrain.

## Gameplay

The game mixes free exploration with a loose set of activities and systems:

- **Driving and exploration:** move around on foot, enter vehicles and drive through the village using keyboard or touch controls.
- **Police pursuits:** stealing vehicles and causing trouble raises the wanted level, bringing police cars into the chase. Escape, find a safehouse or get caught and sent back to the square.
- **Garage and vehicle economy:** repair, tune and repaint vehicles, buy cars or sell stolen ones at the scrapyard.
- **Local details:** visit the kiosk, scratch lottery tickets, discover safehouses and interact with characters and other small activities.

The result is intended to feel like a compact, living playground rather than a conventional level-based racing game.

## Technical approach

The game is written in TypeScript and rendered with Three.js. Vite builds the game and the companion map as browser-ready pages, with the supporting fonts and 3D assets delivered alongside them.

A dedicated simulation loop handles input, vehicle behaviour, traffic, pedestrians, police and the wider game state. Rapier3D provides a separate physics world for physical interactions such as knocking over street objects and handling impacts; it is not the sole system responsible for the cars' driving model.

The rendering pipeline combines a stylised cel-shaded look with optional outlines, dynamic daylight, procedural clouds, water and level-of-detail systems for larger environmental elements. Keyboard and touch input are both supported, so the same world can be explored on desktop and mobile devices.

## Development

Vrigstad Joyride is developed as an ongoing collaboration, with the world, gameplay systems and visual presentation evolving together. The project also includes automated checks for the built game and map, plus browser-based smoke tests for important player interactions.
