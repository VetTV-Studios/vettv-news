---
title: "NVIDIA Reflex 2 With Frame Warp Is Live in THE FINALS — and the 74% Latency Claim Is NVIDIA's Own Number"
description: "NVIDIA's Reflex 2 with Frame Warp is out now in THE FINALS on all GeForce RTX GPUs via the latest Game Ready driver. NVIDIA's own testing shows 50 ms down to 13 ms on an RTX 5070 at 4K — a 74% reduction — but Frame Warp cuts camera-rotation latency only, not click latency, it does not work with DLSS Frame Generation, and NVIDIA recommends 70+ FPS. One game supports it so far, and independent testing has not landed yet."
summary: "NVIDIA's Reflex 2 with Frame Warp is out now in THE FINALS on all GeForce RTX GPUs via the latest Game Ready driver. NVIDIA's own testing shows 50 ms down to 13 ms on an RTX 5070 at 4K — a 74% reduction — but Frame Warp cuts camera-rotation latency only, not click latency, it does not work with DLSS Frame Generation, and NVIDIA recommends 70+ FPS. One game supports it so far, and independent testing has not landed yet."
pubDate: 2026-12-10
publishedAt: 2026-12-10T12:50:00-06:00
author: "Vet, VetTV Studios"
category: windows
type: news
tags: ["nvidia", "reflex", "the-finals", "pc-gaming", "drivers"]
cover: "covers/nvidia-reflex-2-frame-warp-the-finals.png"
sources:
  - title: "Forge PC, Dec 10, 2026: NVIDIA Reflex 2 With Frame Warp Arrives in THE FINALS (reporting NVIDIA's Dec 9 announcement and TechPowerUp)"
    url: "https://forgepc.co.uk/news/nvidia-reflex-2-frame-warp-the-finals"
source: "Article Desk: nvidia-reflex-2-frame-warp-the-finals.md"
---

NVIDIA has released Reflex 2 with Frame Warp, and the first game to get it is Embark Studios' free-to-play shooter *THE FINALS*. Forge PC reports NVIDIA announced the release on its GeForce news site on December 9, with TechPowerUp reporting it December 10. The headline number is big — up to 74% lower latency — and the most important thing about that number is whose it is: NVIDIA's. Here is the feature, the figures, and the caveats, in that order.

## What Frame Warp does

The original NVIDIA Reflex, which arrived in 2020, paces the CPU through an SDK in the game engine so frames reach the GPU just in time, removing the render queue. Forge PC notes more than 200 games now support it.

Reflex 2 combines that Reflex Low Latency mode with Frame Warp. While the GPU renders a frame, the CPU is already working out the camera position for the next frame from your latest mouse or controller input. Frame Warp takes that newer camera position and warps the frame the GPU just rendered to match it, as late as possible before the frame reaches the display. Shifting the image leaves small gaps where the new angle reveals parts of the scene that were not rendered; NVIDIA says it fills those with a latency-optimized predictive rendering algorithm using camera, color, and depth data from earlier frames.

## NVIDIA's numbers — labeled as NVIDIA's

These figures are from NVIDIA's own testing in *THE FINALS*, as reported by Forge PC:

| Test setup | Reflex off | Reflex Low Latency | Reflex 2 with Frame Warp |
| --- | --- | --- | --- |
| GeForce RTX 5070, 4K, max settings, DLSS Super Resolution Quality | 50 ms | 26 ms | 13 ms (NVIDIA: 74% lower) |
| GeForce RTX 5090, 1080p, CPU-bound | 17 ms | No further reduction | Under 13 ms (NVIDIA: 21% lower) |

The second row is the interesting one: standard Reflex cannot help much when a game is CPU-bound, but NVIDIA says Frame Warp still cut latency there. These are manufacturer figures from one game. Forge PC has not tested it, and neither have we — treat them as a best case until independent results arrive.

## The caveats

- **Camera only.** NVIDIA says Frame Warp reduces camera-rotation latency, not mouse-click latency. Aiming and turning feel more immediate; a click does not register sooner.
- **No Frame Generation.** Reflex 2 is not currently compatible with DLSS Frame Generation, though it supports the latest DLSS Super Resolution models. Turn Frame Generation off first.
- **Run it fast.** NVIDIA recommends using it above 70 frames per second for the best image quality, with an uncapped frame rate for the biggest latency savings.
- **Your chain adds more.** NVIDIA's figures cover PC latency, not your mouse and monitor.

## How to try it

Reflex 2 works on all GeForce RTX GPUs and RTX Spark systems — not just the RTX 50-series cards in NVIDIA's tests — and TechPowerUp's report adds that this applies whatever CPU platform you use. You need the latest GeForce Game Ready Driver and *THE FINALS*' latest update, then turn on "NVIDIA Reflex Frame Warp" in the game's settings. To measure your own results, NVIDIA points to FrameView version 2.0 or newer.

NVIDIA says it will soon release the Reflex 2 SDK publicly so developers can add Frame Warp to more multiplayer games. For now, *THE FINALS* is the only game named with support. It is a free driver and game update, not new hardware — if you own any RTX card and play *THE FINALS*, it costs nothing to try. Just read the 74% the way we do: as NVIDIA's best case, pending independent testing.
