---
title: "Godot 4.8 Released With Trail3D, Texture Streaming and DualSense Touchpad Support"
description: "The Godot Engine project released Godot 4.8 on Thursday, December 10, at 10 a.m. CT. It adds a built-in Trail3D node, experimental texture streaming in the Forward+ and Mobile renderers, decals in the Compatibility renderer, multitouch input from DualShock 4 and DualSense touchpads, and native Apple Vision Pro apps. C# projects now need .NET 10."
summary: "The Godot Engine project released Godot 4.8 on Thursday, December 10, at 10 a.m. CT. It adds a built-in Trail3D node, experimental texture streaming in the Forward+ and Mobile renderers, decals in the Compatibility renderer, multitouch input from DualShock 4 and DualSense touchpads, and native Apple Vision Pro apps. C# projects now need .NET 10."
pubDate: 2026-12-11
publishedAt: 2026-12-11T09:00:00-06:00
author: "Vet, VetTV Studios"
category: gaming
type: news
tags: ["godot", "game-dev", "linux"]
offTopic: true
trending: false
draft: false
cover: "covers/godot-4-8-trail3d-texture-streaming.png"
sources:
  - title: "Godot Engine: Godot 4.8 release page"
    url: "https://godotengine.org/releases/4.8/"
  - title: "Godot Engine blog: Godot 4.8 – Putting all the pieces together, Dec. 10, 2026, 10:00 a.m. CT"
    url: "https://godotengine.org/article/godot-4-8-putting-all-the-pieces-together/"
  - title: "GamingOnLinux: Godot 4.8 is out with built-in 3D trails and texture streaming to save VRAM, Dec. 11, 2026, 3:40 a.m. CT"
    url: "https://www.gamingonlinux.com/2026/12/godot-4-8-is-out-with-built-in-3d-trails-and-texture-streaming-to-save-vram/"
  - title: "Godot Foundation: Godot Foundation receives donation of console porting technology from W4 Games"
    url: "https://godotengine.org/article/godot-foundation-receives-donation-of-console-porting-technology-from-w4-games/"
  - title: "Cover photo: Godot Engine editor screenshot, by the Godot Engine project, official Steam store art"
    url: "https://store.steampowered.com/app/404790/"
---

The Godot Engine project released **Godot 4.8** on Thursday, December 10. The [release announcement](https://godotengine.org/article/godot-4-8-putting-all-the-pieces-together/) went up at 10 a.m. CT, after release candidates on December 4 and December 8. The [release page](https://godotengine.org/releases/4.8/) says "400 contributors authored over 2000 commits to bring you this new stable branch." Godot is free and open source, and you can get it from the Godot website or [on Steam](https://store.steampowered.com/app/404790/).

## Highlights

- **Trail3D:** "There is now a built-in Trail3D node which aims to cover the most common needs for VFX purposes," for effects like sword swipes and rocket trails.
- **Texture streaming (experimental):** In the Forward+ and Mobile renderers, Godot "progressively loads and unloads textures depending on proximity with the camera," which [GamingOnLinux notes](https://www.gamingonlinux.com/2026/12/godot-4-8-is-out-with-built-in-3d-trails-and-texture-streaming-to-save-vram/) is meant to save VRAM.
- **Decals in the Compatibility renderer:** Decal nodes now work in the Compatibility renderer, which the project says "finally provides a way to render decals on the Web platform."
- **Contact shadows:** Screen-space contact shadows for directional lights, to help small objects like foliage and debris look grounded.
- **Controller input:** Godot now reads touchpad input, including multitouch, from "several modern controllers, including the DualShock 4 and DualSense." Before, it treated the touchpad as a single button. Controller gyros now calibrate automatically by default.
- **Apple Vision Pro:** Native visionOS XR apps with hand tracking and PSVR2 controller support, plus WebXR on Vision Pro.
- **Editor and tools:** Reusable VisualShader node groups, sounds for UI themes, an Android SDK manager in the editor, a fuzzy search API, experimental GDScript symbol renaming, and main-screen plugins that work as regular docks you can float or close.

## Heads-up for C# users

"Godot now requires .NET 10." The release page notes that editing C# projects now needs Visual Studio 2026, because Visual Studio 2022 only supports up to .NET 9.

This release comes a week after the Godot Foundation said W4 Games [donated its console porting technology](https://godotengine.org/article/godot-foundation-receives-donation-of-console-porting-technology-from-w4-games/) to the project.

*Sources: [Godot 4.8 release page](https://godotengine.org/releases/4.8/) · [Godot blog: Godot 4.8 – Putting all the pieces together](https://godotengine.org/article/godot-4-8-putting-all-the-pieces-together/) · [Godot Foundation: W4 Games donation](https://godotengine.org/article/godot-foundation-receives-donation-of-console-porting-technology-from-w4-games/) · [GamingOnLinux](https://www.gamingonlinux.com/2026/12/godot-4-8-is-out-with-built-in-3d-trails-and-texture-streaming-to-save-vram/)*

*Cover photo: Godot Engine editor screenshot by the Godot Engine project, official [Steam store art](https://store.steampowered.com/app/404790/).*
