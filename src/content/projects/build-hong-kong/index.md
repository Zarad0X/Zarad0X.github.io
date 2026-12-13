---
title: "Build Hong Kong"
description: "An interactive 3D atlas of 36 Hong Kong landmarks, modelled procedurally from drawings, surveys and photographs."
date: "2026-12-13"
draft: false
demoURL: "/build-hong-kong/"
---

[Open the atlas →](/build-hong-kong/)

![Central seen from the south-west, with the Bank of China Tower, HSBC Main Building, Lippo Centre and Two IFC](./central.png)

Build Hong Kong places 36 landmarks on a map of Victoria Harbour and beyond: towers in Central, museums in West Kowloon, Choi Hung Estate, Tsing Ma Bridge, the Tian Tan Buddha and the stilt houses of Tai O. Click a building on the map to open it on its own, then walk through preset views of its façade, entrances, roof, interiors and night lighting.

## How it is built

- **Procedural models.** Every landmark is generated in code with Three.js. There are no imported meshes or photo textures; façades, roof tiles and paving are drawn onto canvases at load time.
- **Placed to scale.** Footprints and headings follow OpenStreetMap outlines, and heights and structural grids follow published drawings where they exist. Each landmark lists its sources in the viewer.
- **One generator, two uses.** The same model function feeds both the MapLibre map layer and the detailed single-building view.

![The main hall of Wong Tai Sin Temple in the single-building view](./wong-tai-sin.png)

## Notes

The interface is in Traditional Chinese. The atlas needs WebGL, and the base map loads tiles from OpenFreeMap, with map data from OpenStreetMap contributors. Models are approximations for study and are not survey-grade.
