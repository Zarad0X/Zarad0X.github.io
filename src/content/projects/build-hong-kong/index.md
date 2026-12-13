---
title: "Build Hong Kong"
description: "An ongoing, interactive 3D atlas of Hong Kong, modelled procedurally from drawings, surveys and photographs."
date: "2026-12-13"
draft: false
demoURL: "/build-hong-kong/"
---

[Open the atlas →](/build-hong-kong/)

Build Hong Kong is a long-running attempt to build the parts of Hong Kong I care about, one place at a time. So far the map of Victoria Harbour and beyond holds towers in Central, museums in West Kowloon, Choi Hung Estate, Tsing Ma Bridge, the Tian Tan Buddha and the stilt houses of Tai O. Click a building on the map to open it on its own, then walk through preset views of its façade, entrances, roof, interiors and night lighting.

## How it is built

- **Procedural models.** Every landmark is generated in code with Three.js. There are no imported meshes or photo textures; façades, roof tiles and paving are drawn onto canvases at load time.
- **Placed to scale.** Footprints and headings follow OpenStreetMap outlines, and heights and structural grids follow published drawings where they exist. Each landmark lists its sources in the viewer.
- **One generator, two uses.** The same model function feeds both the MapLibre map layer and the detailed single-building view.

## Inspiration

The project is inspired by [Building New York City with Agents](https://arxiv.org/abs/2612.07444), which uses coding agents to reconstruct Midtown Manhattan as executable 3D programs.

## Notes

The interface is in Traditional Chinese. The atlas needs WebGL, and the base map loads tiles from OpenFreeMap, with map data from OpenStreetMap contributors. Models are approximations for study and are not survey-grade.
