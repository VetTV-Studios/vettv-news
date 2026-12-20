---
title: "GE-Proton11-19 Hotfix Restores the Patches Missing From 11-18 and Keeps the NVIDIA DX12 Fix"
description: "GloriousEggroll released GE-Proton11-19 on December 14 as a hotfix for GE-Proton11-18, which had been marked 'bugged, do not use.' It restores the Steam Input fallback, launches without a Steam client and Wayland overlay fixes, and keeps VKD3D-Proton's descriptor heap off on NVIDIA's proprietary driver."
summary: "GloriousEggroll released GE-Proton11-19 on December 14 as a hotfix for GE-Proton11-18, which had been marked 'bugged, do not use.' It restores the Steam Input fallback, launches without a Steam client and Wayland overlay fixes, and keeps VKD3D-Proton's descriptor heap off on NVIDIA's proprietary driver."
pubDate: 2026-12-15
publishedAt: 2026-12-15T08:35:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["ge-proton", "proton", "linux-gaming"]
offTopic: true
trending: false
draft: false
order: 2
cover: "covers/ge-proton11-19-hotfix-steam-input-wayland-overlay.png"
sources:
  - title: "GitHub: GE-Proton11-19 release notes, Dec. 14, 2026"
    url: "https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-19"
  - title: "GitHub: GE-Proton11-18 release notes ('bugged, do not use'), Dec. 12, 2026"
    url: "https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-18"
  - title: "GitHub: Bazzite releases (stable 45.20261207, NVIDIA 620.85.02)"
    url: "https://github.com/ublue-os/bazzite/releases"
  - title: "GamingOnLinux: GE-Proton 11-19 hotfix released to fix up missing patches, Dec. 15, 2026"
    url: "https://www.gamingonlinux.com/2026/12/ge-proton-11-19-hotfix-released-to-fix-up-missing-patches/"
  - title: "Cover photo: Steam Deck OLED playing Sackboy: A Big Adventure, Valve, Steam Deck press page"
    url: "https://www.steamdeck.com/en/press"
---
GloriousEggroll published [GE-Proton11-19](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-19) on Monday, December 14. It is a hotfix for [GE-Proton11-18](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-18), which went out on December 12 and was then marked "bugged, do not use." The new notes open with: "**Hotfix release.** GE-Proton11-18 was accidentally built without some of its patches applied."

GE-Proton is a community build of Proton maintained by GloriousEggroll, not a Valve release. It is used on Bazzite, SteamOS and desktop Linux, and in launchers such as Heroic and Faugus.

## What 11-19 restores

- "Restored: the Steam Input fallback, including the automatic PlayStation controller identity and prompts."
- "Restored: programs start again when no Steam client is reachable (umu launchers such as Faugus)."
- Steam overlay focus handling for controllers on the Wine-Wayland overlay
- "Folder selection dialogs: the Open button works again."

## Other fixes in this build

- **The Finals:** "the main menu no longer ignores mouse clicks." The release also fixes crashes while the window is hidden and freezes with AMD Anti-Lag.
- **Steam overlay on Wine-Wayland:** the overlay now draws inside the game's frame and scales to the screen resolution when a game runs at a lower resolution.
- **VRChat video players:** fixes for live HLS, MPEG-TS and encrypted HLS streams, quality selection and stalled stream starts, plus new RTMP playback support.
- **AMD:** a GPU hang fix for the low-latency layer in Monster Hunter Wilds.
- **Other titles and tools:** Ubisoft Connect, Assetto Corsa updates, Atelier Yumia, Rayman Legends Retold, Autodesk Fusion dialogs, VR launches and xrizer.

## NVIDIA users: this is the build to use

GE-Proton11-18 turned off VKD3D-Proton's descriptor heap on NVIDIA's proprietary driver to fix black scenes in DX12 games. Because 11-18 was broken, that fix wasn't usable. The 11-19 notes say the NVIDIA descriptor heap default is turned off again, so the fix now ships in a working build.

If you run GE-Proton on Bazzite with an NVIDIA GPU, including RTX 3050 laptops, move from 11-17 to 11-19. Skip 11-18. [Bazzite's](https://github.com/ublue-os/bazzite/releases) current stable image (45.20261207) ships the NVIDIA 620.85.02 driver, and none of this week's Bazzite testing or unstable builds changes it. To switch versions, install 11-19 with ProtonUp-Qt or ProtonPlus, then pick it under a game's Properties > Compatibility.

*Sources:* [GE-Proton11-19 release notes](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-19), [GE-Proton11-18 release notes](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-18), [Bazzite releases](https://github.com/ublue-os/bazzite/releases), [GamingOnLinux](https://www.gamingonlinux.com/2026/12/ge-proton-11-19-hotfix-released-to-fix-up-missing-patches/)

*Cover photo: Steam Deck OLED playing Sackboy: A Big Adventure, Valve, [Steam Deck press page](https://www.steamdeck.com/en/press).*
