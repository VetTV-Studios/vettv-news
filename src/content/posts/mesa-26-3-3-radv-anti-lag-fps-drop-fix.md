---
title: "Mesa 26.3.3 Fixes a Linux Bug That Could Tank Games From 60 to 20 FPS"
description: "Mesa 26.3.3, released Dec. 21, 2026, fixes an AMD RADV Anti-Lag bug that could throttle frame output for 20–50 seconds, plus Intel ANV glitches in ARC Raiders and Dune: Awakening and a Counter-Strike 2 GPU hang."
summary: "Your game isn't slow — your driver was. The Christmas maintenance update Linux gamers actually needed."
pubDate: 2026-12-25
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["Mesa", "Linux gaming", "AMD", "RADV", "Intel", "Steam Deck"]
draft: false
cover: "images/mesa-26-3-3-radv-anti-lag-fps-drop-fix.svg"
sources:
  - title: "Igor's Lab, Dec 24, 2026: Mesa 26.3.3 fixes graphics glitches and FPS drops"
    url: "https://www.igorslab.de/en/mesa-26-3-3-fixes-graphics-glitches-frame-rate-drops-linux/"
---

The Mesa project released **version 26.3.3 on Dec. 21, 2026** — a maintenance update with no new features and an exceptionally long bug-fix list. For Linux gamers, one fix stands out.

## The 60-to-20 FPS bug

AMD's free Vulkan driver RADV had a bug in its Anti-Lag implementation: a sudden change in GPU load could cause frame output to be artificially throttled for an extended period. In the documented case, the frame rate dropped **from 60 to 20 FPS and stayed there for 20 to 50 seconds** — even though the GPU was mostly idle.

That's the nasty kind of bug, because it doesn't feel like a driver problem. Low FPS plus low GPU utilization usually sends you hunting for a CPU bottleneck, a game issue, or RAM bandwidth. In reality, the latency control that keeps prepared frames from piling up fell out of sync after a load change, and the hardware sat waiting for work. Raising the GPU clock doesn't help when the GPU is waiting.

## Intel and other fixes

- **Intel ANV:** yellowish rendering glitches in ARC Raiders on Meteor Lake fixed; terrain rendering in Dune: Awakening on Xe2 hardware fixed; a Counter-Strike 2 GPU hang on Tiger Lake fixed. These are targeted compatibility fixes, not blanket FPS optimizations.
- **Older AMD Polaris:** Vulkan frames through Gamescope could show pixels in the wrong positions when Flatpak apps on Mesa 26.2.x ran on a host with Mesa 26.3.1 — a reminder that the runtime your app actually uses matters when diagnosing.
- **Beyond gaming:** a RADV fix for faulty H.264 video encoding under Vulkan on Phoenix hardware, and a Raspberry Pi 5 V3DV change for GPU performance queries.

The update doesn't change API generations — OpenGL 4.6, OpenCL 3.1, and Vulkan 1.4 remain the documented levels, with actual support depending on driver and hardware.

## When do you get it?

That depends on your distribution's package maintenance; Flatpak runtimes and SteamOS run on their own update cycles. If your system is affected, check your regular update channel for the driver version rather than installing by hand. For RetroOS-style and couch-PC setups, this is exactly the kind of invisible fix that makes Linux gaming feel like it should.

*Sources: [Igor's Lab](https://www.igorslab.de/en/mesa-26-3-3-fixes-graphics-glitches-frame-rate-drops-linux/).*
*Cover: VetTV News text graphic. No photo used.*
