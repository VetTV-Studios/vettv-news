---
title: "Analogue Pocket GBA Core 2.0.0 Plays Real Cartridges — Read the Save Warning First"
description: "mincer_ray.GBA 2.0.0 brings MiSTer's accuracy branch and experimental physical Game Boy Advance cartridge play to the Analogue Pocket. In-game saves go to the cart, sleep/wake doesn't work on carts yet, and v2 save-states won't load in v1."
summary: "The Analogue Pocket's mincer_ray.GBA core hits 2.0.0: MiSTer accuracy branch, experimental physical GBA cartridge play, 2x fast-forward with optional chipmunk audio, and automatic RTC/rumble detection. Manual saves only on carts; no sleep/wake on physical cartridges."
pubDate: 2026-12-22
author: "Vet, VetTV Studios"
category: handhelds
type: news
tags: ["Analogue Pocket", "Game Boy Advance", "openFPGA", "MiSTer", "retro gaming", "handhelds"]
draft: false
sources:
  - title: "Checkpoint Retro, Dec 20, 2026: Analogue Pocket GBA Core 2.0.0 Adds Cartridge Play"
    url: "https://checkpointretro.org/en/news/mincer-ray-gba-2-0-0-update"
  - title: "mincer-ray/openfpga-GBA on GitHub"
    url: "https://github.com/mincer-ray/openfpga-GBA"
---

The Analogue Pocket already plays Game Boy Advance cartridges through its built-in hardware. What it couldn't do — until now — was play them through the openFPGA GBA core, with that core's features attached. Version 2.0.0 of mincer_ray.GBA changes that, and it's available now on GitHub and through Pocket Updater.

## Real carts, core features

Physical GBA cartridges can now be played in the core, with the feature still marked experimental. That word is doing real work, so here are the rules before you slot in a cart you care about: in-game saves go to the cartridge itself, loading a memory file does not replace the cartridge's save, and only a manual in-game save updates the cart. Sleep and wake are not supported while using a physical cartridge. Translation: treat a physical cart session like it's 2003 — save in the game, properly, before you power down.

## Accuracy catches up

Developer peetor built 2.0.0 on MiSTer's accuracy branch, raising the core's test-suite results to a level comparable with Spiritualized GBA. Fast-forward has been reworked with a 2x speed cap and an option for accelerated, "chipmunk-style" audio. Color correction is ported from MiSTer for players who don't use the Pocket's own filters.

The quality-of-life list keeps going: real-time clock and rumble requirements are now detected automatically, including in ROM hacks, so the old force-quirk toggle is gone. Fixes address serial-port and link-cable features and RTC drift during extended play.

One compatibility note, same shape as every core jump: version 2.0.0 save-state files cannot be loaded by the version 1 core, while version 1 saves should generally load in version 2. If you keep a v1 install around for an in-progress run, finish the run there — don't expect states to travel backwards.

For Pocket owners, the appeal is simple. One machine, your actual cartridges, and a core that's now measurably closer to the real hardware — as long as you respect the experimental label and save like you mean it.
