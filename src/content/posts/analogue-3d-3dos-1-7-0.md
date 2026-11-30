---
title: "Analogue 3D Firmware 1.7.0 Adds Unleashed+ Overclock and True Color"
description: "Analogue's official 3DOS 1.7.0 notes, dated November 27, add an experimental Unleashed+ overclock profile, a True Color pipeline that is automatically enabled with the 32-bit Color option, a wired Virtual Controller Pak, and a Color Temperature setting, plus fixes for Bass Rush and John Romero's Daikatana (Japan)."
summary: "Analogue's official 3DOS 1.7.0 notes, dated November 27, add an experimental Unleashed+ overclock profile, a True Color pipeline that is automatically enabled with the 32-bit Color option, a wired Virtual Controller Pak, and a Color Temperature setting, plus fixes for Bass Rush and John Romero's Daikatana (Japan)."
pubDate: 2026-11-30
publishedAt: 2026-11-30T08:24:04-06:00
author: "Vet, VetTV Studios"
category: gaming
type: news
tags: ["analogue-3d", "retro", "firmware"]
offTopic: true
trending: false
draft: false
featured: false
cover: "covers/analogue-3d-3dos-1-7-0.png"
sources:
  - title: "Analogue: 3D Firmware 1.7.0 release notes, dated Nov. 27, 2026"
    url: "https://www.analogue.co/support/3d/firmware/1.7.0"
  - title: "Analogue: 3D firmware index"
    url: "https://www.analogue.co/support/3d/firmware"
  - title: "Time Extension: Analogue 3D 1.7.0, Nov. 30, 2026"
    url: "https://www.timeextension.com/news/2026/11/new-analogue-3d-update-introduces-advanced-overclock-feature-and-improved-32-bit-colour-processing"
  - title: "Cover: official Analogue 3D press photograph from Analogue's press kit"
    url: "https://www.analogue.co/press/1-Analogue%203D"
source: "Article Desk: analogue-3d-3dos-1-7-0.md"
---
Analogue posted [3D Firmware 1.7.0](https://www.analogue.co/support/3d/firmware/1.7.0) for the Analogue 3D, its FPGA-based Nintendo 64 console. The official release notes are dated November 27, 2026, and list the version number as 1.7.0. The company's [firmware index](https://www.analogue.co/support/3d/firmware) lists the same date under the heading "3D os 1.7.0." The update adds an "Unleashed+" overclock profile, a True Color pipeline for 32-bit color, a wired Virtual Controller Pak, and a Color Temperature option, plus game fixes.

## Unleashed+

The notes describe **Unleashed+** as "An advanced overclocking profile designed to eliminate legacy memory and bandwidth bottlenecks." They list four parts of that profile:

- **CPU:** "Expands read and write buffer capacities and decoupls the instruction and data pipeline interlocks, allowing simultaneous, independent memory access over a full 64-bit data path to RDRAM."
- **RDP:** "Enables direct pixel rendering to DDR memory, bypassing the original RDRAM transfer pipeline."
- **RSP & Video:** "Implements larger Direct Memory Access (DMA) transfer blocks to maximize data throughput across subsystems."
- **RDRAM:** "Enables predictive request pre-processing and reduces read-timing latencies for faster memory access."

A note on the same page marks Unleashed+ as "Experimental - Some games may exhibit unexpected behavior."

## True Color, wired Controller Pak, and Color Temperature

**True Color** is "A new color pipeline that preserves full 32-bit alpha precision and eliminates 16-bit color dithering patterns, delivering a dramatic improvement to gradients and transparency." It is "Automatically enabled when using the 32-bit Color option."

**Wired Virtual Controller Pak** means "Virtual Controller Pak can now be used with wired original controllers." The path is "Navigate to 'Hardware' → 'Wired Virtual Controller Pak' from the Configure menu or In-Game Menu."

**Color Temperature** is "A new per-game display calibration option that recreates the cooler 9300K white point and phosphor response of Japanese consumer CRTs, restoring the intended color balance for Japanese titles," under "Display Mode → Color Temperature."

## Core fixes

The core list repeats Unleashed+ and True Color, and it includes improved COP0 and TLB behavior, improved IMEM/DMEM DMA read and write timing, improved PIF timing and controller polling, and improved user and supervisor address-space handling. It also lists "Fix: 32-bit color and transparency effects regression," "Fix: Controller issue in Bass Rush: ECOGEAR PowerWorm Championship," and "Fix: Issue with John Romero's Daikatana (Japan)." Under OS, Analogue "Improved: Library info and hardware defaults for some games."

The firmware page points to Analogue's own guide on updating firmware. The listed MD5 for this build is `48116f288fa9d9f745c1355b7bc26c3a`.

*Sources:* [Analogue: 3D Firmware 1.7.0 release notes, dated Nov. 27, 2026](https://www.analogue.co/support/3d/firmware/1.7.0), [Analogue: 3D firmware index](https://www.analogue.co/support/3d/firmware), [Time Extension: Analogue 3D 1.7.0, Nov. 30, 2026](https://www.timeextension.com/news/2026/11/new-analogue-3d-update-introduces-advanced-overclock-feature-and-improved-32-bit-colour-processing), [Cover: official Analogue 3D press photograph from Analogue's press kit](https://www.analogue.co/press/1-Analogue%203D)

*Cover:* Official Analogue 3D press photograph from [Analogue's press kit](https://www.analogue.co/press/1-Analogue%203D). Cropped and overlaid with the VetTV News logo and headline.
