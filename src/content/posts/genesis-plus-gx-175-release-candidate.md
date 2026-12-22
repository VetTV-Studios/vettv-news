---
title: "Genesis Plus GX Cuts a Frame of Lag After 13 Years — Just Don't Upgrade Mid-Run"
description: "Eke-Eke's 1.7.5 release candidate gathers 13 years of rolling work on the Sega emulator: reworked frame timing, hardware-verified Sega CD fixes, and optional CHD support. The catch is in the release notes — older savestates break."
summary: "Eke-Eke's 1.7.5 release candidate gathers 13 years of rolling work on the Sega emulator: reworked frame timing, hardware-verified Sega CD fixes, and optional CHD support. The catch: older savestates break."
pubDate: 2026-12-21
author: "Vet, VetTV Studios"
category: gaming
type: news
tags: ["Genesis Plus GX", "emulation", "Sega", "Sega CD", "RetroArch", "retro gaming"]
draft: false
sources:
  - title: "Pants Pants Revolution, Dec 21, 2026: Genesis Plus GX cuts a frame of input lag and adds CHD support"
    url: "https://pantspantsrevolution.com/genesis-plus-gx-cuts-a-frame-of-input-lag-and-adds-chd-suppo/"
---

Thirteen years between version numbers would kill most software. For Genesis Plus GX, it just means the changelog got long.

Lead developer Eke-Eke has tagged a 1.7.5 release candidate dated December 20, gathering 13 years of cumulative work on the multi-system Sega emulator. The last numbered stable release, 1.7.4, came out in June 2013. Since then the work piled into a rolling 1.7.5 — which is why this release candidate reads less like an update and more like an era.

## The headline: a frame back

The change players will feel is frame timing. Starting frame emulation at vertical blanking shaves a frame of input lag. One frame sounds small until you're playing something that punishes late inputs — then it's the difference between an emulator that feels right and one you keep making excuses for.

Now the warning, and the release notes don't whisper it: that timing change breaks compatibility with older savestates. If you're mid-run on anything you care about, finish it first. Upgrade on a clean slate, not over a save folder you'll miss.

## Sega CD got the deep work

The biggest pile of fixes lands on the Sega CD, historically the hard part — a second Motorola 68000, scaling hardware, PCM audio, and a CD controller that all have to agree on timing. Eke-Eke leaned on Krikzz's hardware test suite to verify registers, DMA transfers, decoder behavior, and interrupts against real consoles.

The payoff is specific, which is how you know it's real: audio stutters in Popful Mail FMV scenes gone, intro sync and cutscene glitches in Snatcher sorted, freezes fixed in Final Fight CD on Model 2 BIOS, Spider-Man vs. The Kingpin, and Night Striker. Optional CHD support in the cumulative log lets multi-track CUE/BIN dumps compress into single files — your Sega CD shelf gets tidier, too.

A note on honesty: not everything in this changelog happened this week. The December 20 tag reprints the full cumulative 1.7.5 log, including work like CHD support that landed in earlier rolling builds. That's not a knock — it's the point. This is the moment 13 years of scattered builds become one thing you can actually download and judge.

## Wii and GameCube still first-class

Genesis Plus GX covers Genesis and Mega Drive, Sega CD, Master System, Mark III, Game Gear, and SG-1000, and its portable core does heavy lifting inside RetroArch, BizHawk, and OpenEmu. But the 2026 release candidate still treats GameCube and Wii homebrew as first-class — and a modded Wii pushing 240p over component remains one of the cheapest honest ways to play 16-bit Sega on a CRT.

Is a final, non-RC 1.7.5 close? After 13 years, nobody sensible is putting Eke-Eke on a schedule. The release candidate is here. Back up your saves, finish your run, then go feel that missing frame.
