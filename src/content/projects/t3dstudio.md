---
title: T3dstudio
kind: Tool
order: 1
year: '2026'
role: Solo, directing AI coding agents
summary: A 3D model studio inside T3 Code. Describe an object, your coding agent builds it, then click a part and say what should change.
color: '#a6d3ec'
links:
  - label: Website
    href: https://jamadriani.github.io/T3dstudio/
  - label: Code
    href: https://github.com/Jamadriani/T3dstudio
---

## What it is

T3 Code is a desktop app for working with coding agents. T3dstudio adds a 3D workbench to it. You describe an object, the agent writes a script that builds it in Blender, and the result lands on a turntable. Click one part, say what should change, and you get a new version to compare with the old one.

AI coding agents wrote the code and I directed them. The tool works the same way: you describe, an agent builds. It is open source and installs with one command.

<div class="figures three">
  <figure><img src="/images/library.webp" width="1078" height="1880" loading="lazy" alt="The library, showing five models with their triangle counts"><figcaption>Every model you made, with its triangle count</figcaption></figure>
  <figure><img src="/images/part.webp" width="1078" height="1880" loading="lazy" alt="A mushroom house with its cap selected and measured"><figcaption>One part selected, ready for a change</figcaption></figure>
  <figure><img src="/images/export.webp" width="1078" height="1880" loading="lazy" alt="The export menu open over a moka pot"><figcaption>Export for a game, a website or a 3D printer</figcaption></figure>
</div>

## How a build works

1. The panel sends the agent a brief with your description, pictures and chosen style.
2. The agent writes the model as a script and builds it.
3. It looks at four renders of its own work, improves the script and builds again. Each try replaces the last one on the turntable, so you can watch it get better.
4. The finished model exports to FBX, GLB, OBJ, STL or USDZ, or goes straight into an open Roblox Studio place.

## Decisions worth explaining

### A model is a script, not a file

Every version keeps the script that made it. A change edits the script instead of pushing vertices around, so you can compare two versions, or start a new one from any of them.

### Sizes a game can use

Models are measured in centimetres or Roblox studs, next to an avatar if you want one. Parts over Roblox's limit of 20,000 triangles get a warning, and a slider slims a model down without asking an agent.

### No accidental second upload

Uploading to Roblox is permanent. If a report says an upload worked but gives no asset ID, the panel blocks the next one until you supply it.

## Credits

The idea, and parts of the code that talks to T3 Code, come from [t3-3d-studio](https://github.com/MateuszJuszczyk/t3-3d-studio) by Mateusz Juszczyk. T3dstudio is a community project and is not affiliated with T3 Tools, Inc.
