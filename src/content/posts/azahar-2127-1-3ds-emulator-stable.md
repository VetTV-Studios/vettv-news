---
title: "Azahar 2127.1 Ships as a Stable Release, Fixing OpenGL and Vulkan Performance Regressions"
description: "The Azahar 3DS emulator team published Azahar 2127.1 on GitHub on November 29 at 3:38 p.m. CT, two days after its release candidate. The minor release fixes a surface-recycling performance regression from 2126.1, Anime4K under Vulkan, DLC in ROM bundles, and Android and libretro bugs."
summary: "The Azahar 3DS emulator team published Azahar 2127.1 on GitHub on November 29 at 3:38 p.m. CT, two days after its release candidate. The minor release fixes a surface-recycling performance regression from 2126.1, Anime4K under Vulkan, DLC in ROM bundles, and Android and libretro bugs."
pubDate: 2026-12-01
publishedAt: 2026-12-01T08:00:00-06:00
author: "Vet, VetTV Studios"
category: gaming
type: news
tags: ["azahar", "emulation", "retro"]
offTopic: true
trending: false
draft: false
cover: "covers/azahar-2127-1-3ds-emulator-stable.png"
sources:
  - title: "azahar-emu/azahar: Azahar 2127.1, Nov. 29, 2026, 3:38 p.m. CT"
    url: "https://github.com/azahar-emu/azahar/releases/tag/2127.1"
  - title: "azahar-emu/azahar: Azahar 2127.1 Release Candidate 1, Nov. 27, 2026"
    url: "https://github.com/azahar-emu/azahar/releases/tag/2127.1-rc1"
  - title: "VetTV News: Azahar 2127.1 Release Candidate"
    url: "https://news.vettvstudios.com/posts/retro-roundup-2026-11-27-azahar-2127-1-rc1-trimui-brick-pro-u/"
  - title: "Cover image: Azahar project logo, from the azahar-emu/azahar repository (dist/azahar.png)"
    url: "https://github.com/azahar-emu/azahar/blob/master/dist/azahar.png"
---
The Azahar team published [Azahar 2127.1](https://github.com/azahar-emu/azahar/releases/tag/2127.1) on GitHub on **November 29 at 3:38 p.m. CT** (21:38 UTC). Azahar is an open-source Nintendo 3DS emulator for desktop and mobile, and it also ships as a libretro core. The release notes describe it as "a minor release for the 2127 branch" focused on performance and stability regressions.

This is the stable version of the [release candidate we covered on November 27](/posts/retro-roundup-2026-11-27-azahar-2127-1-rc1-trimui-brick-pro-u/). The RC was a pre-release; 2127.1 is now marked as the latest release.

## All platforms

Quoted from the notes, with the linked pull requests:

- "Previous issues present when using the Anime4K texture filter with the Vulkan renderer have now been fixed" (#2893)
- "Addressed a performance regression caused by broken surface recycling" (#2889). The RC notes said this regression was "first introduced in 2126.1," and it mainly affected OpenGL performance.
- "Addressed a performance issue in the Vulkan renderer when Skip Duplicate Frames is enabled." (#2850)
- "Fixed an issue where DLC wouldn't work correctly if used with a ROM bundle" (#2882)
- "Fixed an issue where a couple of debug settings weren't being properly loaded from the settings file." (#2846)

## Desktop

- "Fixed an issue first seen in 2126.0 where several command line options wouldn't work correctly" (#2798, #2887)
- "Fixed an issue which could cause phantom inputs on the emulated touchscreen when certain hotkeys were used." (#2909)

## Android

- Fixed the touch overlay layout generated after a fresh install, which could put buttons partly off-screen (#2878).
- "Fixed an app crash which could sometimes occur after putting Azahar in the background" and reopening it (#2880).
- Fixed a setting's intended default value not being reflected in Azahar's C++ code (#2895).

## libretro core

- "Fixed an issue which could prevent certain libretro frontends from correctly unloading Azahar's core." (#2805)
- "Fixed an issue which could prevent shader cache from working correctly when using the OpenGL renderer." (#2914)
- "Fixed an issue where the libretro core could use Vulkan features which weren't enabled, triggering undefined behaviour." (#2849)

Builds are on the [GitHub release page](https://github.com/azahar-emu/azahar/releases/tag/2127.1).

*Sources:* [azahar-emu/azahar: Azahar 2127.1, Nov. 29, 2026, 3:38 p.m. CT](https://github.com/azahar-emu/azahar/releases/tag/2127.1), [azahar-emu/azahar: Azahar 2127.1 Release Candidate 1](https://github.com/azahar-emu/azahar/releases/tag/2127.1-rc1), [VetTV News: Azahar 2127.1 Release Candidate](/posts/retro-roundup-2026-11-27-azahar-2127-1-rc1-trimui-brick-pro-u/)

*Cover photo:* The Azahar project logo from the [azahar-emu/azahar repository](https://github.com/azahar-emu/azahar/blob/master/dist/azahar.png), placed on a dark background and overlaid with the VetTV News logo and headline.
