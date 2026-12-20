---
title: "Bazzite 45.20261207, D7VK 2.5, ProtonPlus 0.6.10 and Faugus Launcher 2.6.3"
description: "Bazzite's developers published stable build 45.20261207 early on Dec. 7, 2026, CT, with an NVIDIA fix for Waydroid and a check-anticheat cleanup. D7VK v2.5, ProtonPlus v0.6.10 and Faugus Launcher 2.6.3, which adds Epic Games Store support, all shipped on GitHub on Dec. 5."
summary: "Bazzite's developers published stable build 45.20261207 early on Dec. 7, 2026, CT, with an NVIDIA fix for Waydroid and a check-anticheat cleanup. D7VK v2.5, ProtonPlus v0.6.10 and Faugus Launcher 2.6.3, which adds Epic Games Store support, all shipped on GitHub on Dec. 5."
pubDate: 2026-12-07
publishedAt: 2026-12-07T08:30:00-06:00
order: 1
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["bazzite", "proton", "linux"]
offTopic: true
trending: false
draft: false
cover: "covers/bazzite-45-20261207-d7vk-2-5-protonplus-0-6-10-faugus-2-6-3.png"
sources:
  - title: "ublue-os/bazzite: Release 45.20261207 (Stable), Dec. 7, 2026, 12:44 a.m. CT"
    url: "https://github.com/ublue-os/bazzite/releases/tag/45.20261207"
  - title: "ublue-os/bazzite PR #6525: Install the NVIDIA stack on Waydroid init and hide the GPU menu"
    url: "https://github.com/ublue-os/bazzite/pull/6525"
  - title: "ublue-os/bazzite PR #6521: Drop NVIDIA warning from check-anticheat"
    url: "https://github.com/ublue-os/bazzite/pull/6521"
  - title: "WinterSnowfall/d7vk: Release v2.5, Dec. 5, 2026"
    url: "https://github.com/WinterSnowfall/d7vk/releases/tag/v2.5"
  - title: "Vysp3r/ProtonPlus: Release v0.6.10, Dec. 5, 2026"
    url: "https://github.com/Vysp3r/ProtonPlus/releases/tag/v0.6.10"
  - title: "Faugus/faugus-launcher: Release 2.6.3, Dec. 5, 2026"
    url: "https://github.com/Faugus/faugus-launcher/releases/tag/2.6.3"
  - title: "GamingOnLinux: D7VK v2.5 brings more improvements for classic Direct3D games on Linux, Dec. 7, 2026"
    url: "https://www.gamingonlinux.com/2026/12/d7vk-v2-5-brings-more-improvements-for-classic-direct3d-games-on-linux/"
  - title: "GamingOnLinux: ProtonPlus v0.6.10 adds easy Steam launch options searching, Dec. 7, 2026"
    url: "https://www.gamingonlinux.com/2026/12/protonplus-v0-6-10-adds-easy-steam-launch-options-searching/"
  - title: "GamingOnLinux: Faugus Launcher brings Epic Games Store support, Dec. 7, 2026"
    url: "https://www.gamingonlinux.com/2026/12/faugus-launcher-brings-epic-games-store-support/"
  - title: "Cover photo: Steam Deck OLED press image, Valve, Steam Deck press page"
    url: "https://www.steamdeck.com/en/press"
---
Four Linux gaming tools shipped updates between Dec. 5 and Dec. 7, 2026. Bazzite's developers published stable image [45.20261207](https://github.com/ublue-os/bazzite/releases/tag/45.20261207) at about 12:44 a.m. CT on Dec. 7 (GitHub shows 06:44 UTC). [D7VK v2.5](https://github.com/WinterSnowfall/d7vk/releases/tag/v2.5), [ProtonPlus v0.6.10](https://github.com/Vysp3r/ProtonPlus/releases/tag/v0.6.10) and [Faugus Launcher 2.6.3](https://github.com/Faugus/faugus-launcher/releases/tag/2.6.3) were all published on GitHub on Dec. 5. [GamingOnLinux](https://www.gamingonlinux.com/2026/12/faugus-launcher-brings-epic-games-store-support/) wrote about the last three early on Dec. 7.

## Bazzite 45.20261207 (Stable)

This is a small stable update that follows 45.20261205. The release lists four commits:

- **Waydroid on NVIDIA:** [PR #6525](https://github.com/ublue-os/bazzite/pull/6525) installs the NVIDIA stack when Waydroid initializes and hides Waydroid's GPU menu. The release lists a separate Waydroid (NVIDIA) package at 0.1.2-3, alongside Waydroid 1.6.3-2.
- **check-anticheat:** [PR #6521](https://github.com/ublue-os/bazzite/pull/6521) removes the NVIDIA warning from Bazzite's `check-anticheat` tool.
- **Housekeeping:** The update moves the uupd updater config to `usr/lib` (PR #6523) and refreshes the Homebrew image digest (PR #6514).

The driver and kernel versions match the Dec. 5 stable build: NVIDIA Open 620.85.02-1, NVIDIA LTS 580.196.11-1, kernel 7.3.6-ogc4.1 (6.18.64-ogc1.1 on the NVIDIA LTS image), Mesa 26.3.1-2 and KDE Plasma 6.8.4. Across all images, vulkan-loader moves from 1.4.350.0 to 1.4.363.0 and Lutris from 0.5.22 to 0.5.23.

**For Vet's MSI laptop (RTX 3050, Bazzite):** There's no driver change this time. If you run Android apps through Waydroid on the NVIDIA image, the #6525 fix is the one that matters. Rebase with `bazzite-rollback-helper rebase stable`, or pin this build with `bazzite-rollback-helper rebase 45.20261207`. The release notes don't mention the deck-nvidia image.

## D7VK v2.5

D7VK is a Vulkan translation layer for games that use Direct3D 7 and older Direct3D versions. Developer WinterSnowfall says this release "focuses on removing some of the lingering dependencies which still tethered D7VK" to the underlying DirectDraw implementation. According to the release notes, as summarized by GamingOnLinux, v2.5:

- Rebases on DXVK 3.2.
- Adds a Glide compatibility mode that reports a 3dfx Voodoo 4 4500 card.
- Removes the maximum DirectDraw surface size limit by default. The limit stays on for Conquest: Frontier Wars and Severance: Blade of Darkness.
- Adds a filter that hides display modes "with refresh rates below 60 Hz" but keeps fractional rates such as 59.94 Hz.
- Fixes or works around problems in Breath of Fire IV (back buffer resizing), Star Trek: Starfleet Academy (texture eviction), Evel Knievel Interactive Stunt Game (startup failure) and Take No Prisoners (256-color warning).
- Fixes memory leaks in `ProcessVertices` calls and in DirectDraw proxied objects.

## ProtonPlus v0.6.10

ProtonPlus manages compatibility tools such as GE-Proton for Steam, Lutris and other launchers. Its release notes say version 0.6.10:

- "Reworked the Steam launch options editor with a searchable catalog, more GE-Proton options" and a per-game command preview.
- "Expanded Lutris Wine game settings with graphics, synchronization, Gamescope" options, plus environment variables and command prefixes.
- "Added per-game OptiScaler installation, updates, and removal for eligible Steam and Lutris games," including non-Steam shortcuts that run through Proton.
- Adds lsfg-vk 2.x frame generation profile controls and a Preview track for Proton-CachyOS prereleases and DXVK and VKD3D-Proton nightly builds.
- Makes AppImages launch without FUSE and adds Sigstore signatures to release checksums.

## Faugus Launcher 2.6.3

Faugus Launcher, a simple Wine and Proton game launcher, now supports the Epic Games Store through Legendary, the same backend Heroic Games Launcher uses. Its release notes call Legendary "an amazing tool developed by the Heroic team." You can sign in from the Epic add screen and pick from your owned games. When you launch a game, Faugus checks the install and installs or updates it if it's missing or incomplete. The context menu gains Repair and Uninstall, and the old Epic Games installer is gone.

The AppImage now comes in two versions: Full, which bundles all dependencies, and Light, which uses the packages already on your system.

*Sources: [Bazzite 45.20261207 release](https://github.com/ublue-os/bazzite/releases/tag/45.20261207), [Bazzite PR #6525](https://github.com/ublue-os/bazzite/pull/6525), [Bazzite PR #6521](https://github.com/ublue-os/bazzite/pull/6521), [D7VK v2.5 release](https://github.com/WinterSnowfall/d7vk/releases/tag/v2.5), [ProtonPlus v0.6.10 release](https://github.com/Vysp3r/ProtonPlus/releases/tag/v0.6.10), [Faugus Launcher 2.6.3 release](https://github.com/Faugus/faugus-launcher/releases/tag/2.6.3), [GamingOnLinux on D7VK](https://www.gamingonlinux.com/2026/12/d7vk-v2-5-brings-more-improvements-for-classic-direct3d-games-on-linux/), [GamingOnLinux on ProtonPlus](https://www.gamingonlinux.com/2026/12/protonplus-v0-6-10-adds-easy-steam-launch-options-searching/), [GamingOnLinux on Faugus Launcher](https://www.gamingonlinux.com/2026/12/faugus-launcher-brings-epic-games-store-support/).*

*Cover photo: Steam Deck OLED press image by Valve, from the [Steam Deck press page](https://www.steamdeck.com/en/press).*
