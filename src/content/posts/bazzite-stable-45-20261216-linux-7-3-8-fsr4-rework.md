---
title: "Bazzite 45.20261216 Stable Ships Linux 7.3.8, Mesa 26.3.2, Steam Deck LCD Wake-on-Bluetooth, and FSR 4 Rework"
description: "Universal Blue's Bazzite 45.20261216 stable image rolls out Linux kernel 7.3.8-ogc4.1, Mesa 26.3.2, InputPlumber 0.86, Steam Deck LCD wake-on-Bluetooth, and reworked AMD FSR 4 configuration tools."
summary: "Universal Blue's Bazzite 45.20261216 stable image rolls out Linux kernel 7.3.8-ogc4.1, Mesa 26.3.2, InputPlumber 0.86, Steam Deck LCD wake-on-Bluetooth, and reworked AMD FSR 4 configuration tools."
pubDate: 2026-12-16
publishedAt: 2026-12-16T11:20:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["bazzite", "linux-gaming", "steam-deck", "handhelds", "mesa"]
offTopic: false
trending: false
draft: false
cover: "covers/bazzite-stable-45-20261216-linux-7-3-8-fsr4-rework.png"
sources:
  - title: "Universal Blue / Bazzite GitHub Release 45.20261216 (Dec. 16, 2026)"
    url: "https://github.com/ublue-os/bazzite/releases/tag/45.20261216"
  - title: "Cover screenshot: KDE Plasma 6 desktop environment, via Wikimedia Commons (GPL)"
    url: "https://commons.wikimedia.org/wiki/File:KDE_Plasma_6.4.5_Light.png"
---

Universal Blue has published **Bazzite `45.20261216`** on the stable channel, delivering a dense round of kernel, graphics driver, handheld hardware, and upscaling updates over the previous `45.20261207` build.

According to the official [Bazzite `45.20261216` release notes on GitHub](https://github.com/ublue-os/bazzite/releases/tag/45.20261216), the image bumps the core Linux gaming stack across desktop, HTPC, and handheld builds while shipping several targeted quality-of-life fixes for Steam Deck and Windows-handheld converts.

## Core Stack Updates in Bazzite 45.20261216

The stable release moves several headline packages forward:

- **Linux Kernel:** `7.3.6-ogc4.1` → **`7.3.8-ogc4.1`**
- **Nvidia LTS Kernel:** `6.18.64-ogc1.1` → **`6.18.67-ogc1.1`**
- **Mesa Graphics Drivers:** `26.3.1-2` → **`26.3.2-1`**
- **InputPlumber:** `0.84.0-4` → **`0.86.0-2`**
- **Gamescope Session:** Updated to `0~20261211git.c285a78-1` (with Gamescope `3.17.0` and SteamOS-Manager updated alongside it)
- **Desktop Environments:** KDE Plasma `6.8.4-2` and GNOME `51.2.1-2`

## Steam Deck LCD Wake-on-Bluetooth & Handheld Fixes

For couch and docked handheld players, one of the most welcome changes in this release is commit `34d7621` (#6556), which **enables wake-on-Bluetooth on the Steam Deck LCD** — bringing a feature OLED owners have enjoyed to original Deck hardware running Bazzite.

The commit log also packs several under-the-hood handheld and hardware fixes:

- **TDP-controlled handhelds:** Masks `thermald` on TDP-controlled handhelds (#6586) to prevent thermal daemon conflicts with custom power profiles.
- **OneXFly F1 Pro:** Applies the OneXFly F1 panel orientation fix to the **F1 Pro** (#6550).
- **AMD BC-250:** Disables the ROCm OpenCL ICD on AMD BC-250 boards (#6555).
- **Gamescope Vulkan Layer:** Preinstalls the Gamescope Vulkan layer Flatpak (#6519) and keeps the low-latency Vulkan layer in place after a quick revert.
- **Storage & Audio:** Stops `jupiter-hw-support` from automounting disks already managed by `/etc/fstab` (#6505), restores the ALSA node suspend override on desktop images (#6542), and restores `toolbox` following a Konsole regression.

## Reworked AMD FSR 4 Configuration

On the upscaling front, Bazzite `45.20261216` lands a multi-commit **AMD FSR 4 configuration rework** (#6608, #6611, #6615), refactoring the `ujust` recipes, `yafti` first-boot setup, and portal controls so enabling and managing FSR 4 settings is cleaner and more consistent across supported GPUs. The release also adds a `ujust` install script for the **Amethyst Mod Manager** (#6479) and includes `memtest86+` in new ISOs (#6524).

## How to Update

Existing Bazzite users will receive `45.20261216` through the standard system updater, or can pull this exact stable image manually from a terminal:

```bash
bazzite-rollback-helper rebase 45.20261216
```

*Sources: [Bazzite `45.20261216` Release Notes (GitHub)](https://github.com/ublue-os/bazzite/releases/tag/45.20261216).*

*Cover screenshot: KDE Plasma 6 desktop environment, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:KDE_Plasma_6.4.5_Light.png) (GPL).*
