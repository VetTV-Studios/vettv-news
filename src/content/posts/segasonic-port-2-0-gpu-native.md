---
title: "SegaSonic The Hedgehog Port 2.0 Drops the Arcade Hardware Model Entirely"
description: "Version 2.0 of cheviman's native SegaSonic The Hedgehog port removes the System 32 hardware model, renders on the GPU, and adds CRT filters and LAN room codes. Bring your own Japanese revision C ROM set."
summary: "The 1993 arcade game that never came home now draws its own graphics natively — no System 32 model underneath."
pubDate: 2026-12-28
author: "Vet, VetTV Studios"
category: gaming
type: news
tags: ["SegaSonic", "Sonic", "Sega", "retro gaming", "decompilation", "arcade"]
draft: false
sources:
  - title: "rvs-everyth.ing, Dec 28, 2026: SegaSonic The Hedgehog port 2.0 drops its System 32 hardware model and draws on the GPU"
    url: "https://rvs-everyth.ing/stories/segasonic-the-hedgehog-port-2-0-drops-its-system-32-hardware-model-and-draws-on-/"
---

*SegaSonic The Hedgehog* — Sega's 1993 arcade game starring Sonic, Ray, and Mighty — never got an official home release. The fan native port by cheviman, built on the same developer's verified C decompilation, just reached version 2.0, and the headline change is under the hood.

Version 1.5 still ran the game over a C model of the System 32 arcade board's video and sound chips. In 2.0 that model is gone: the game draws its own graphics and plays its own sound. The developer reports 98 test runs totalling 1.5 million frames still produce the same picture and sound as before.

## What 2.0 changes

- **GPU rendering** — on the developer's PC, processor time per frame dropped from 7.3 ms to 1.3 ms; memory use rose from 92 MB to 240 MB in exchange
- **Two CRT screen filters** — CRT SOFT and CRT ARCADE
- **Room codes** for local network games, plus a long list of multiplayer fixes
- **Button settings on every device**, including phones and handhelds

The port lists Windows, Linux, macOS, Switch, Android, iPhone and iPad, Raspberry Pi, and Anbernic handhelds. One honest caveat from the developer: 2.0 has not been tested on real hardware other than a PC, or on GPUs not made by NVIDIA, and reports are welcome.

## What you need

The port includes no game data. You supply your own copy of the original arcade ROM set, specifically the Japanese revision C. It's a fan project with no affiliation to Sega.

## The VetTV take

This is the line between emulation and a true native port, crossed in public. Earlier versions kept a hardware model as a compatibility layer; 2.0 removes it, so the game code itself produces the output. For a trackball arcade oddity that Sega never brought home, that's about as close to a proper home version as it gets — CRT filters and LAN room codes included.

Details and downloads are linked from the [rvs-everyth.ing write-up](https://rvs-everyth.ing/stories/segasonic-the-hedgehog-port-2-0-drops-its-system-32-hardware-model-and-draws-on-/).
