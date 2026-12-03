---
title: FILMLABB
summary: A local-first browser application for converting and editing scanned film negatives.
disciplines: [Software, Image processing, Photography]
status: 3.0 beta
order: 1
featured: true
cover:
  src: ../../assets/projects/filmlabb.png
  alt: FILMLABB project interface
meta:
  - label: Platform
    value: Browser-based, local processing
  - label: Core technologies
    value: JavaScript, WebAssembly, WebGL2
  - label: Image pipeline
    value: LibRaw, custom conversion engines, OKLab/OKLCH
  - label: Export
    value: JPEG, PNG, 16-bit PNG, 16-bit TIFF
links:
  - label: Open FILMLABB
    href: https://axeltidehorn.github.io/negative-studio/
  - label: Source code
    href: https://github.com/AxelTidehorn/negative-studio
---

## Overview

FILMLABB is an independent image-processing project built to give analogue photographers more control over the conversion of scanned film negatives. It turns RAW, TIFF and standard image files into digital positives, with tools for film-base calibration, colour rendering, tonal adjustments and composition.

The project brings together a complete conversion and editing workflow in a browser-based application. Images are processed locally on the user's device rather than uploaded to an external processing service. The aim is to preserve the character of film while making the conversion process adjustable, repeatable and technically transparent.

## How it works

The workflow starts with image decoding and film-frame detection. RAW files are decoded using LibRaw compiled to WebAssembly, running inside a Web Worker to keep heavier processing away from the main interface. TIFF and browser-readable image formats follow their corresponding import paths.

A frame detector searches for the photographic image area. Confident detections can be applied automatically, while uncertain candidates can be corrected manually. The confirmed frame, optional film-base reference and analysis region have separate roles in the processing pipeline.

FILMLABB has two conversion engines: **V2/D** and **Standard**. They use distinct conversion and calibration approaches, with Standard also available as a manually selected fallback and comparison. Once a positive has been produced, the image can be refined using Editing 2.0 and a set of custom presentation profiles.

## Colour and rendering

The profile system is developed specifically for FILMLABB. It uses OKLab/OKLCH-based colour transformations to shape tone, chroma and hue, rather than simply applying generic preset filters. The current selection includes Gold 200, Ektar 100, Pro 400H, Portra 400, Backstreet, Afterglow, Pale Static and Redline, as well as neutral colour and black-and-white options.

Previews use WebGL2 where supported, with CPU and Web Worker fallbacks. Shared processing logic and matching GPU implementations help keep the preview and export workflows aligned.

The profiles are photographic interpretations, not spectral reconstructions or certified reproductions of specific film emulsions.

## Precision and export

The export pipeline is designed to retain as much of the source and working precision as the input allows. It supports JPEG and PNG at 8-bit, as well as 16-bit PNG and TIFF. The 16-bit paths use dedicated sampling and encoding rather than passing through an 8-bit canvas.

Large exports are handled in bounded sections with worker processing, progress reporting and cancellation support. Geometry and processing settings are frozen for each export so that the resulting file reflects a consistent version of the edit.

Projects store processing settings, calibration references and geometry rather than embedding the original image files. Original images are re-imported when reopening a project.

## Design philosophy

FILMLABB is built around three priorities: local processing, photographic control and image quality. Instead of depending on a remote conversion service or hiding the process behind fixed presets, it aims to make each stage understandable and adjustable.

It is an ongoing independent development project, currently in its 3.0 beta development line.
