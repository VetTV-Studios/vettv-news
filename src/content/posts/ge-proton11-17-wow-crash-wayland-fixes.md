---
title: "GE-Proton11-17 Fixes a World of Warcraft Crash From 11-16 and Piles On Wayland Fixes"
description: "GloriousEggroll published GE-Proton11-17 early on Sunday, December 6, at about 2:13 a.m. CT. It fixes a random World of Warcraft crash and a Wine-Wayland Alt+Tab regression that came in with GE-Proton11-16, moves to vkd3d-proton 3.2, and adds video playback fixes for Burnout Paradise Remastered and two other games."
summary: "GloriousEggroll published GE-Proton11-17 early on Sunday, December 6, at about 2:13 a.m. CT. It fixes a random World of Warcraft crash and a Wine-Wayland Alt+Tab regression that came in with GE-Proton11-16, moves to vkd3d-proton 3.2, and adds video playback fixes for Burnout Paradise Remastered and two other games."
pubDate: 2026-12-06
publishedAt: 2026-12-06T08:40:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["ge-proton", "proton", "linux-gaming"]
offTopic: true
trending: false
draft: false
order: 4
cover: "covers/ge-proton11-17-wow-crash-wayland-fixes.png"
sources:
  - title: "GitHub: GE-Proton11-17 release notes, Dec. 6, 2026, about 2:13 a.m. CT (08:13 UTC)"
    url: "https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-17"
  - title: "GitHub: GE-Proton11-16 release notes, Nov. 30, 2026"
    url: "https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-16"
  - title: "VetTV News: GE-Proton11-15"
    url: "https://news.vettvstudios.com/posts/ge-proton11-15-release/"
  - title: "Cover photo: Steam Deck OLED press image (Dave the Diver), Valve, Steam Deck press page"
    url: "https://www.steamdeck.com/en/press"
---
GloriousEggroll published [GE-Proton11-17](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-17) on GitHub early on **Sunday, December 6, at about 2:13 a.m. CT** (08:13 UTC). GE-Proton is the community build of Valve's Proton with extra patches for running Windows games on Linux, SteamOS and Bazzite. It is not an official Valve release.

This one is mostly cleanup after [GE-Proton11-16](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-16), which shipped November 30 to fix the shader breakage from [GE-Proton11-15](/posts/ge-proton11-15-release/). The notes list two regressions from 11-16 that are now fixed:

- **World of Warcraft** no longer crashes at random (issue #1087).
- On **Wine-Wayland**, a fullscreen game no longer loses its window after Alt+Tab. The notes give Warhammer Survivors as the example (#1063).

## Components

- **Wine** moves to a newer Valve development tree, which also reverts a service-account change made in 11-15.
- **DXVK** moves to a v3.2 development snapshot that fixes black rendering in WebView2 apps, such as launchers built on Tauri (#1084).
- **vkd3d-proton** moves to v3.2. **dxvk-nvapi**, **vkd3d** and **D7VK** are also updated. The D7VK update brings Direct3D 3, 5 and 6 display-mode fixes.

## Wayland and windowing

- Warhammer Survivors no longer shows an old frame when you Alt+Tab back (#1050).
- Programs that start minimized now get a window and a taskbar entry (#1063).
- Window sizing after leaving fullscreen is fixed on KWin 5.27 (#1063).
- Keys without a character now show Windows names such as Ctrl and Enter, which fixes hotkey labels in Company of Heroes 3 (#1076).
- Warframe no longer minimizes itself when restored under GNOME (#975). A protonfix also sets `WAYLANDDRV_FOCUS_LOSS=0` for Warframe on Wine-Wayland automatically.
- Autodesk Fusion's 3D view no longer goes black after a move or resize (#1091).
- On Xwayland, the mouse pointer is no longer confined to a smaller area after you leave fullscreen (#1095).

## Video, rendering and HDR

- **Burnout Paradise Remastered** no longer stays on a black screen after its intro videos (#1067).
- **Max: The Curse of Brotherhood** no longer crashes when a video starts (#1068).
- **COTTON Reboot!** gets past its warning screen and shows its logo movies with video, not just audio (#1070).
- **Atomfall**'s HDR option can be turned on again (#1088).
- `WINE_FULLSCREEN_FSR=1` shows an image again at lower resolutions (#1081).
- On AMD RDNA3 GPUs, `FSR4_MODEL=int8` selects the INT8 model when the WMMA workaround is on (#1074).
- D7VK now loads even when a game ships its own `ddraw.dll`, so the GOG version of Dungeon Keeper 2 opens its window again.

## Other fixes

- **The Medium** gets its sound back after the title screen.
- **Ubisoft Connect** closes after the game exits when a game is launched with a `uplay://` link.
- **Sword Art Online: Hollow Realization Deluxe Edition** gets a CPU count limit, taken from upstream Proton.
- File dialogs remember their view mode and per-folder sort order (#1069, #1085).

## For NVIDIA laptops on Bazzite

Nothing in the notes targets NVIDIA hardware specifically. The FSR 4 change applies only to AMD RDNA3 cards. If you play World of Warcraft or run games under Wine-Wayland on an NVIDIA laptop, such as an RTX 3050 machine on Bazzite, update to 11-17. You get the WoW crash fix, the Alt+Tab fix and the dxvk-nvapi update.

## Getting it

The release is on the [GitHub page](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-17). Extract the tarball into Steam's `compatibilitytools.d` folder, or install it with ProtonUp-Qt or ProtonPlus. Then restart Steam and pick GE-Proton11-17 for each game or as the default. Keep the previous build in case a game regresses.

*Sources:* [GitHub: GE-Proton11-17 release notes, Dec. 6, 2026, about 2:13 a.m. CT](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-17), [GitHub: GE-Proton11-16 release notes](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-16), [VetTV News: GE-Proton11-15](/posts/ge-proton11-15-release/)

*Cover photo:* Steam Deck OLED press image from [Valve's Steam Deck press page](https://www.steamdeck.com/en/press). Cropped and overlaid with the VetTV News logo and headline.
