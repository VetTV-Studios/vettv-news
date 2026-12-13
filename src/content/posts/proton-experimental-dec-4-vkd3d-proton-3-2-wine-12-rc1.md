---
title: "Proton Experimental Fixes Warcraft III: Reforged, VKD3D-Proton 3.2 Lands, and Wine 12.0-rc1 Starts the Code Freeze"
description: "Valve updated Proton Experimental on Dec. 4, 2026, with fixes for Warcraft III: Reforged, Gray Zone Warfare voice chat and Sword Art Online: Hollow Realization. The same day, VKD3D-Proton 3.2 made descriptor heap the default, and the Wine project released Wine 12.0-rc1 at 1:58 p.m. CT, starting its yearly code freeze."
summary: "Valve updated Proton Experimental on Dec. 4, 2026, with fixes for Warcraft III: Reforged, Gray Zone Warfare voice chat and Sword Art Online: Hollow Realization. The same day, VKD3D-Proton 3.2 made descriptor heap the default, and the Wine project released Wine 12.0-rc1 at 1:58 p.m. CT, starting its yearly code freeze."
pubDate: 2026-12-05
publishedAt: 2026-12-05T09:00:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["proton", "vkd3d-proton", "wine"]
offTopic: true
trending: false
draft: false
cover: "covers/proton-experimental-dec-4-vkd3d-proton-3-2-wine-12-rc1.png"
sources:
  - title: "Valve: Proton Changelog, Proton Experimental as of 2026-12-04"
    url: "https://github.com/ValveSoftware/Proton/wiki/Changelog/0ae6143df7bc460ed932721986d0e03f50ef5db0"
  - title: "HansKristian-Work/vkd3d-proton: Release v3.2, Dec. 4, 2026"
    url: "https://github.com/HansKristian-Work/vkd3d-proton/releases/tag/v3.2"
  - title: "WineHQ: Wine 12.0-rc1 release, Dec. 4, 2026, 1:58 p.m. CT"
    url: "https://gitlab.winehq.org/wine/wine/-/releases/wine-12.0-rc1"
  - title: "Wine 12.0-rc1 ANNOUNCE (wine-mirror on GitHub)"
    url: "https://github.com/wine-mirror/wine/blob/wine-12.0-rc1/ANNOUNCE.md"
  - title: "GamingOnLinux: Proton Experimental brings fixes for Gray Zone Warfare, Warcraft III: Reforged and more, Dec. 5, 2026"
    url: "https://www.gamingonlinux.com/2026/12/proton-experimental-brings-fixes-for-gray-zone-warfare-warcraft-iii-reforged-and-more/"
  - title: "GamingOnLinux: VKD3D-Proton version 3.2 out now, Dec. 4, 2026"
    url: "https://www.gamingonlinux.com/2026/12/vkd3d-proton-version-3-2-out-now-should-enable-more-new-games-to-just-work/"
  - title: "GamingOnLinux: We're on the road to Wine 12.0 with a first release candidate, Dec. 5, 2026"
    url: "https://www.gamingonlinux.com/2026/12/were-on-the-road-to-wine-12-0-with-a-first-release-candidate/"
  - title: "SteamDeckHQ: New Proton Experimental Update Fixes Sword Art Online: Hollow Realization Crashing, Dec. 4, 2026"
    url: "https://steamdeckhq.com/news/proton-experimental-update-fixes-sword-art-online-hollow-realization/"
  - title: "Cover photo: Break Arcade Games Out running on Arch Linux using Proton, by Peter Placzek, public domain, Wikimedia Commons"
    url: "https://commons.wikimedia.org/wiki/File:Break_Arcade_Games_Out_running_on_Arch_Linux_using_Proton.png"
---
Three pieces of the Windows-games-on-Linux stack moved on Friday, December 4, 2026. Valve refreshed **Proton Experimental**, the VKD3D-Proton project shipped **version 3.2** of its Direct3D 12 translation layer, and the Wine project released **Wine 12.0-rc1**, its first release candidate for Wine 12.

## Proton Experimental (Dec. 4)

Valve's [Proton changelog](https://github.com/ValveSoftware/Proton/wiki/Changelog/0ae6143df7bc460ed932721986d0e03f50ef5db0) now reads "Available in Proton Experimental (as of 2026-12-04)." The build carries "All changes from Proton 11.0-3," plus these fixes, quoted from the changelog:

- "Fixed Warcraft III: Reforged failing to start after a recent game update."
- "Fixed voice chat in Gray Zone Warfare not working after a recent game update."
- "Fixed Sword Art Online: Hollow Realization Deluxe Edition crashing on machines with high CPU count." A second fix stops it "freezing after tutorial."
- "Fixed The Electorate missing scenario data if installed on an external drive in some cases."
- "Fixed some icons appearing black in load/save game dialogs in RollerCoaster Tycoon."

The "Now playable" list on this build adds CPM2, Sudden Strike Gold, Cool People Club and Nancy Drew Dossier: Lights, Camera, Curses!, according to [GamingOnLinux](https://www.gamingonlinux.com/2026/12/proton-experimental-brings-fixes-for-gray-zone-warfare-warcraft-iii-reforged-and-more/). To use it on Steam Deck or desktop Linux, open a game's Properties, go to Compatibility, and pick Proton Experimental.

## VKD3D-Proton 3.2 (Dec. 4)

[VKD3D-Proton 3.2](https://github.com/HansKristian-Work/vkd3d-proton/releases/tag/v3.2) is the layer Proton uses to run Direct3D 12 games on Vulkan. The main changes in the release notes:

- **Descriptor heap by default.** "This is now default across the board." The older path is still available with `VKD3D_CONFIG=no_descriptor_heap`, and descriptor heap robustness is now on by default.
- **Rewritten shader control flow.** The dxil-spirv structurizer was rewritten, which the notes say should make new games "far more likely to 'just work' on release."
- **Cross-vendor matrix support.** Cooperative matrix support moves to the `VK_EXT_cooperative_matrix_maintenance1` extension where drivers support it, replacing an NVIDIA-specific extension.
- **Older iGPUs.** A memory allocation change "may slow down certain ancient iGPUs that don't support cached-coherent memory."

Standalone VKD3D-Proton releases reach Steam users when Valve rolls them into Proton or Proton Experimental. GE-Proton and other community builds usually pick them up sooner.

## Wine 12.0-rc1 (Dec. 4, 1:58 p.m. CT)

The Wine project tagged [Wine 12.0-rc1](https://gitlab.winehq.org/wine/wine/-/releases/wine-12.0-rc1) at 1:58 p.m. CT. The [announcement](https://github.com/wine-mirror/wine/blob/wine-12.0-rc1/ANNOUNCE.md) says it "marks the beginning of the yearly code freeze period" and asks users to "give this release a good testing." What's new:

- "Cross-process rendering on macOS OpenGL."
- "Performance improvements in GdiPlus."
- "Support for TCP/IP congestion notifications."

The release fixes 15 bugs, including missing background music in Anno 1503, an invisible window for World of Warcraft (retail) under winewayland, and Rage failing to launch. This is a release candidate, not the final Wine 12.0. Wine hasn't given a date for the stable release. Valve builds each major Proton version on a Wine stable branch, but it hasn't announced a Proton 12.

## For NVIDIA laptops

None of the three releases lists a fix specific to NVIDIA laptops. On an RTX 3050 laptop running Bazzite, the VKD3D-Proton changes reach Steam games through Proton Experimental or the next GE-Proton, not through a system update.

*Sources:* [Valve: Proton Changelog, Proton Experimental as of 2026-12-04](https://github.com/ValveSoftware/Proton/wiki/Changelog/0ae6143df7bc460ed932721986d0e03f50ef5db0), [HansKristian-Work/vkd3d-proton: Release v3.2](https://github.com/HansKristian-Work/vkd3d-proton/releases/tag/v3.2), [WineHQ: Wine 12.0-rc1](https://gitlab.winehq.org/wine/wine/-/releases/wine-12.0-rc1), [Wine 12.0-rc1 ANNOUNCE](https://github.com/wine-mirror/wine/blob/wine-12.0-rc1/ANNOUNCE.md), [GamingOnLinux: Proton Experimental fixes](https://www.gamingonlinux.com/2026/12/proton-experimental-brings-fixes-for-gray-zone-warfare-warcraft-iii-reforged-and-more/), [GamingOnLinux: VKD3D-Proton 3.2](https://www.gamingonlinux.com/2026/12/vkd3d-proton-version-3-2-out-now-should-enable-more-new-games-to-just-work/), [GamingOnLinux: Wine 12.0-rc1](https://www.gamingonlinux.com/2026/12/were-on-the-road-to-wine-12-0-with-a-first-release-candidate/), [SteamDeckHQ: Proton Experimental fixes Sword Art Online](https://steamdeckhq.com/news/proton-experimental-update-fixes-sword-art-online-hollow-realization/)

*Cover photo: "Break Arcade Games Out running on Arch Linux using Proton" by Peter Placzek, [public domain, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Break_Arcade_Games_Out_running_on_Arch_Linux_using_Proton.png).*
