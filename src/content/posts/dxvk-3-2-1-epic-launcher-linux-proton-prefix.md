---
title: "DXVK 3.2.1 Fixes DayZ and Darktide Launchers, and Epic's Launcher Can Now Delete Proton Prefixes on Linux"
description: "DXVK 3.2.1, released Dec. 8, 2026, fixes a D3D9 regression that broke the DayZ and Warhammer 40,000: Darktide launchers and temporarily disables descriptor heaps on RTX 50 series GPUs. The same day, Epic Games Launcher 0.131.0 added an option on Linux to delete a game's Proton prefix when you uninstall it."
summary: "DXVK 3.2.1, released Dec. 8, 2026, fixes a D3D9 regression that broke the DayZ and Warhammer 40,000: Darktide launchers and temporarily disables descriptor heaps on RTX 50 series GPUs. The same day, Epic Games Launcher 0.131.0 added an option on Linux to delete a game's Proton prefix when you uninstall it."
pubDate: 2026-12-09
publishedAt: 2026-12-09T08:50:00-06:00
order: 3
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["dxvk", "proton", "epic-games"]
offTopic: true
trending: false
draft: false
cover: "covers/dxvk-3-2-1-epic-launcher-linux-proton-prefix.png"
sources:
  - title: "GitHub: DXVK Version 3.2.1 release notes, Dec. 8, 2026"
    url: "https://github.com/doitsujin/dxvk/releases/tag/v3.2.1"
  - title: "Epic Games Launcher release notes: 0.131.0, Dec. 8, 2026"
    url: "https://launcher.epicgames.com/release-notes"
  - title: "GamingOnLinux: DXVK 3.2.1 brings improvements for Dawn of War 4, DayZ, Warhammer 40K: Darktide and more, Dec. 8, 2026"
    url: "https://www.gamingonlinux.com/2026/12/dxvk-3-2-1-brings-improvements-for-dawn-of-war-4-dayz-warhammer-40k-darktide-and-more/"
  - title: "GamingOnLinux: Epic Games Launcher preview for Linux adds Proton prefix deletion, Dec. 9, 2026"
    url: "https://www.gamingonlinux.com/2026/12/epic-games-launcher-preview-for-linux-adds-proton-prefix-deletion/"
  - title: "SteamDeckHQ: DXVK 3.2.1 update helps Dawn of War 4 VRAM demands"
    url: "https://steamdeckhq.com/news/dxvk-3-2-1-update-helps-dawn-of-war-4-vram-demands/"
  - title: "Cover photo: Break Arcade Games Out running on Arch Linux using Proton, by Peter Placzek, CC0 1.0, Wikimedia Commons"
    url: "https://commons.wikimedia.org/wiki/File:Break_Arcade_Games_Out_running_on_Arch_Linux_using_Proton.png"
---
Two Linux gaming tools updated on Dec. 8, 2026: DXVK, the Direct3D 8/9/10/11-to-Vulkan layer used by Proton, reached version 3.2.1, and Epic Games Launcher 0.131.0 added a Proton cleanup option for Linux.

## DXVK 3.2.1

[DXVK 3.2.1](https://github.com/doitsujin/dxvk/releases/tag/v3.2.1) is a stable bug-fix release. Per the release notes:

- **RTX 50 series:** Descriptor heaps are temporarily disabled on Blackwell GPUs to work around a driver issue that causes GPU hangs.
- **D3D9 regression:** Fixes a bug that broke the launchers for DayZ, Warhammer 40,000: Darktide and possibly other games.
- **Shader compiler:** Fixes a regression that could lock up the shader compiler. The notes name Black Desert Online as one affected game.
- **WebView2:** Fixes newer WebView2 versions failing to initialize.
- **Turnip:** Works around a crash in many Unity games on Turnip, Mesa's driver for Qualcomm Adreno GPUs.
- **Dawn of War 4:** Further improves resource eviction to cope with the game's heavy VRAM use. RADV users may want to set `RADV_PERFTEST=nogttspill` for this game.
- **Game fixes:** A small performance regression in Dark Souls: Prepare to Die Edition, and intro video playback in Spider-Man (2002).

Most people get DXVK through Proton or GE-Proton rather than installing it directly, so these fixes reach Steam Deck and Bazzite once a Proton build picks up 3.2.1. **For Vet's MSI laptop:** the Blackwell change doesn't affect the RTX 3050, which is an Ampere GPU.

## Epic Games Launcher 0.131.0

Epic's [launcher release notes](https://launcher.epicgames.com/release-notes) for 0.131.0, dated Dec. 8, include one Linux change: "When you uninstall a game, you will now be offered the option to delete its Proton prefix." A Proton prefix holds a game's Windows-side files, including saves and settings for some games, so check before you delete one.

The same release fixes a nearly finished download failing to resume when free disk space was under 200 MB, and restores a missing "Retry" option on locked-file errors. It also fixes download settings carried over from the legacy launcher, such as automatic updates being off, needing a restart to take effect. Epic's notes don't call the Linux build a preview, but GamingOnLinux does. We last covered the Linux launcher in [our 0.106 story](/posts/epic-games-launcher-preview-0-106-linux-keyring-fix/).

*Sources:* [DXVK 3.2.1 on GitHub](https://github.com/doitsujin/dxvk/releases/tag/v3.2.1); [Epic Games Launcher release notes](https://launcher.epicgames.com/release-notes); [GamingOnLinux on DXVK 3.2.1](https://www.gamingonlinux.com/2026/12/dxvk-3-2-1-brings-improvements-for-dawn-of-war-4-dayz-warhammer-40k-darktide-and-more/); [GamingOnLinux on Epic's launcher](https://www.gamingonlinux.com/2026/12/epic-games-launcher-preview-for-linux-adds-proton-prefix-deletion/); [SteamDeckHQ](https://steamdeckhq.com/news/dxvk-3-2-1-update-helps-dawn-of-war-4-vram-demands/)

*Cover photo:* [Break Arcade Games Out running on Arch Linux using Proton](https://commons.wikimedia.org/wiki/File:Break_Arcade_Games_Out_running_on_Arch_Linux_using_Proton.png) by Peter Placzek, CC0 1.0, via Wikimedia Commons. Cropped and overlaid with the VetTV News logo and headline.
