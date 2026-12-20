---
title: "GE-Proton11-15 Brings DXVK 3.2, DualSense Bluetooth Fixes, and Early GameInput Support"
description: "GloriousEggroll released GE-Proton11-15 on GitHub late on November 28. The git tag is stamped 9:50 p.m. CT. The community Proton build updates DXVK to v3.2 and Wine to a Nov. 28 bleeding-edge build, fixes several DualShock 4 and DualSense Bluetooth problems, and adds Wine fixes aimed at Microsoft GameInput controller support."
summary: "GloriousEggroll released GE-Proton11-15 on GitHub late on November 28. The git tag is stamped 9:50 p.m. CT. The community Proton build updates DXVK to v3.2 and Wine to a Nov. 28 bleeding-edge build, fixes several DualShock 4 and DualSense Bluetooth problems, and adds Wine fixes aimed at Microsoft GameInput controller support."
pubDate: 2026-11-29
publishedAt: 2026-11-29T08:30:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["ge-proton", "proton", "linux-gaming"]
offTopic: true
trending: false
draft: false
cover: "covers/ge-proton11-15-dxvk-3-2-dualsense-gameinput.png"
sources:
  - title: "GloriousEggroll/proton-ge-custom: GE-Proton11-15, tagged Nov. 28, 2026, 9:50 p.m. CT"
    url: "https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-15"
  - title: "DXVK: releases (v3.2)"
    url: "https://github.com/doitsujin/dxvk/releases"
  - title: "SteamDeckHQ, Nov. 29, 2026: GE-Proton 11-15 Releases With DXVK 3.2, Fixes for Guild Wars 2, And More"
    url: "https://steamdeckhq.com/news/ge-proton-11-15-releases-with-dxvk-3-2-fixes-for-guild-wars-2-and-more/"
  - title: "Cover photo: Break Arcade Games Out running on Arch Linux using Proton, by Peter Placzek, CC0 1.0, Wikimedia Commons"
    url: "https://commons.wikimedia.org/wiki/File:Break_Arcade_Games_Out_running_on_Arch_Linux_using_Proton.png"
---
GloriousEggroll released [GE-Proton11-15](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-15) on GitHub late on **November 28**. The git tag is stamped **9:50 p.m. CT**. GE-Proton is a community build of Valve's Proton that you install yourself, by hand or with a tool like ProtonPlus. It isn't an official Valve release. The notes list "Changes since GE-Proton11-14." We covered [GE-Proton11-14](/posts/ge-proton11-14-hotfix-d8vk-nvidia-cyberpunk/) earlier this week.

## Components

- "Wine updated to bleeding-edge 2026-11-28."
- "DXVK updated to v3.2." That brings in the [DXVK 3.2](https://github.com/doitsujin/dxvk/releases) frame-pacing work we covered in our [Proton Experimental and DXVK 3.2 roundup](/posts/proton-experimental-nov-27-dxvk-3-2-linux-mint-27-beta/).
- "vkd3d-proton, vkd3d, dxvk-nvapi and FEX updated to their latest upstream commits."
- A dxbc-spirv fix addresses a bug "which made Black Desert hang when joining a server or swapping characters in DX11 and DX12."

## Controllers

- "God of War (2018): held buttons no longer drop out with Bluetooth DualShock 4 and DualSense controllers."
- "Death Stranding: Director's Cut: DualSense HD haptics over Bluetooth no longer fall back to classic rumble."
- "PRAGMATA: DualSense haptics now work by default."
- "Microsoft GameInput (Gears of War: E-Day and other GDK games): Wine fixes so its HID controller support can work." The notes add a caveat: "Note this does NOT fix rumble or haptics yet."

## Overlay, Wayland and video

- "The Steam overlay now works in games without the Steam API," with Star Wars Galactic Battlegrounds given as an example.
- Wine-Wayland fixes include "Guild Wars 2 launcher: no longer blank when a compositor rule maximizes it," a fix for the Warframe borderless crop at fractional scaling, and uppercase hotkey labels again in StarCraft II and Company of Heroes 2.
- "Indeo 3 and 5 videos now play with a built-in decoder," and a new decoder handles MS-MPEG4 AVIs.

## Rendering, fixes and a new option

- "The HDR colorspace layer now loads for games launched from Steam."
- "Silent Hill: Townfall: shaders now get wave size clamping, aimed at the GPU hang on wave64-only AMD GPUs."
- "Company of Heroes 2: launches with `-refresh 120`, since the game hangs on its title screen above 120 Hz."
- "Skyrim Together no longer exits with code 136."
- A new `PROTON_PRELOAD_DLLS` option "loads the listed DLLs into a process before it starts, for mods that need an injector." The notes warn that it "should not be used in anti-cheat enabled games. USE AT YOUR OWN RISK."
- "protonfixes now requires Python 3.13."

## What it means for Vet's MSI laptop

This is a Bazzite (Linux) item, not a Windows 11 one. The NVK fix in this release ("Chromium/CEF launchers such as Battle.net no longer render with a black area") applies to Mesa's open-source NVK driver. Bazzite's NVIDIA images use NVIDIA's own driver instead, so that fix doesn't apply to the RTX 3050 there. The GE-Proton11-15 notes don't mention the Cyberpunk 2077 crash on NVIDIA that [GE-Proton11-14](/posts/ge-proton11-14-hotfix-d8vk-nvidia-cyberpunk/) warned about. Nothing in this release says that crash is fixed.

*Sources:* [GloriousEggroll/proton-ge-custom: GE-Proton11-15](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-15), [DXVK releases](https://github.com/doitsujin/dxvk/releases), [SteamDeckHQ](https://steamdeckhq.com/news/ge-proton-11-15-releases-with-dxvk-3-2-fixes-for-guild-wars-2-and-more/)

*Cover photo: "Break Arcade Games Out running on Arch Linux using Proton" by Peter Placzek, [CC0 1.0, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Break_Arcade_Games_Out_running_on_Arch_Linux_using_Proton.png).*
