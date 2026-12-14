---
title: Somewhere
summary: An open-source walking and photography game that turns real geographic data into explorable places.
disciplines: [Procedural generation, Software, Photography]
status: Active prototype
order: 4
featured: true
placeholder: false
cover:
  src: ../../assets/projects/somewhere-poster.png
  alt: Somewhere promotional artwork rendered from the game prototype.
meta:
  - label: Format
    value: Exploration and photography game
  - label: Technology
    value: Godot 4, GDScript, Python
  - label: World data
    value: OpenStreetMap and elevation data
  - label: Development
    value: Open-source personal project
links:
  - label: Project repository
    href: https://github.com/AxelTidehorn/open-walking-sim
  - label: Watch the prototype trailer
    href: https://github.com/AxelTidehorn/open-walking-sim/blob/main/art/promo/trailer.mp4
gallery:
  - src: ../../assets/projects/somewhere-moheda.jpg
    alt: Generated main street in Moheda, Sweden, from a world-generation review.
    caption: Moheda — procedural world-generation review.
  - src: ../../assets/projects/somewhere-salka.png
    alt: Prototype landscape at Sälka in the Swedish mountains.
    caption: Sälka — testing the experience in a mountain landscape.
---

## Overview

Somewhere brings two of my interests together: photography and the engineering of systems that turn data into something tangible. It is a walking and photography game set in real places, generated from geographic data rather than modelled street by street.

The idea is to arrive somewhere, walk around, notice the light or a small detail, and take a photograph. I want the environment to feel recognisable and believable without pursuing photorealism.

## Generating real places

The central technical challenge is to reconstruct the character of a place automatically. Roads, buildings, terrain and land use provide a geographic foundation; procedural rules supply detail where the source data is incomplete.

My current priority is to make the generator work reliably on unfamiliar Swedish towns, with a target of roughly 80–90% perceived fidelity and minimal manual correction. That is a development goal, not a measured result. The prototype uses Moheda, Vrigstad, Jokkmokk and the mountain landscape around Sälka as development and review locations.

Deterministic generation, repeatable visual reviews and mobile performance are important parts of the work. Longer term, I want to support other countries through open geographic datasets and reusable regional rules, rather than building each town by hand.

## Photography and exploration

Photography is a core interaction rather than a screenshot feature. The prototype explores camera controls, exposure, focus, lenses, composition and changing environmental conditions.

The longer-term vision is a world that rewards observation: changing seasons, atmospheric weather, passing trains, wildlife and occasional local events. Saved journeys, trail awards, photo challenges and equipment progression are design directions under consideration, not finished features. The experience should remain enjoyable without compulsory objectives.

## An open platform

I want the entire project to be open source, with tools and content that others can build upon. A future creator tool could let contributors refine generated places, while regional contributions could improve the automatic generation of many places at once.

Somewhere is a personal project, not an attempt to start a game studio. I am interested in building something useful and enjoyable that can grow through contributions from people who share that interest. A future packaged release could help support the project while keeping the source and content open.

## Current development

The project is in active prototype development in Godot. The immediate focus is geographic fidelity, reliable generation and a convincing walking and photography experience. A larger living world, persistent journeys and community authoring are longer-term ambitions.

The repository contains the prototype, development documentation and public issue backlog.
