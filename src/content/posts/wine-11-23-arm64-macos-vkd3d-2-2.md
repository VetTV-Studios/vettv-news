---
title: "Wine 11.23 Adds ARM64 macOS Support and vkd3d 2.2, Fixes Mafia III and Heroes V"
description: "The Wine project released development version 11.23 on November 27, with the source tarball posted at 2:54 p.m. CT. It adds support for ARM64 macOS, upgrades the bundled vkd3d to 2.2, adds AVX support in 32-bit emulation on ARM64, and closes 40 bugs."
summary: "The Wine project released development version 11.23 on November 27, with the source tarball posted at 2:54 p.m. CT. It adds support for ARM64 macOS, upgrades the bundled vkd3d to 2.2, adds AVX support in 32-bit emulation on ARM64, and closes 40 bugs."
pubDate: 2026-11-30
publishedAt: 2026-11-30T08:43:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["wine", "linux", "windows-games"]
offTopic: true
trending: false
draft: false
cover: "covers/wine-11-23-arm64-macos-vkd3d-2-2.png"
sources:
  - title: "Wine 11.23 ANNOUNCE (official release notes, GitHub mirror of the wine-11.23 tag)"
    url: "https://github.com/wine-mirror/wine/blob/wine-11.23/ANNOUNCE.md"
  - title: "WineHQ: wine-11.23 source tarball, Nov. 27, 2026, 2:54 p.m. CT"
    url: "https://dl.winehq.org/wine/source/11.x/wine-11.23.tar.xz"
  - title: "GamingOnLinux: Wine 11.23 brings support for ARM64 macOS, vkd3d 2.2, and more ARM64 improvements"
    url: "https://www.gamingonlinux.com/2026/11/wine-11-23-brings-support-for-arm64-macos-vkd3d-2-2-and-more-arm64-improvements/"
  - title: "Cover photo: Mafia III: Definitive Edition screenshot, 2K, Steam store"
    url: "https://store.steampowered.com/app/360430/"
---
The Wine project released development version **11.23** on **November 27**, with the source tarball posted to WineHQ at **2:54 p.m. CT**. Wine is the compatibility layer that runs Windows software on Linux and macOS, and Valve's Proton is built on it. We skipped 11.22; our last Wine post covered [Wine 11.21](/posts/wine-11-21-wow64-opengl-voice-capture/).

## What's new

The [official release announcement](https://github.com/wine-mirror/wine/blob/wine-11.23/ANNOUNCE.md) lists these headline changes:

- "Support for ARM64 macOS."
- "Bundled vkd3d upgraded to version 2.2." vkd3d is Wine's own Direct3D 12 implementation. It is separate from the vkd3d-proton fork that Proton uses for D3D12 games.
- "AVX support in 32-bit emulation on ARM64."
- "Better support for generating C++ headers in WIDL."
- "Various bug fixes."

## Games and apps fixed

The release closes **40** bug reports. Game fixes include:

- **Mafia III: Definitive Edition** not getting past the intro.
- **Heroes of Might and Magic V (GOG)** crashing after the intro videos.
- **FEAR 2** crashing with the WineD3D Vulkan renderer.
- **Arknights: Endfield** crashing on an unimplemented `ntoskrnl.exe` function.
- The **SafeDisc** driver for **The Sims 1** failing to load, and **Civilization 4** failing to start with the disc in the drive.
- **RollerCoaster Tycoon 1 and 2** showing black icons in the Load/Save dialogs.
- Keys that produce non-ASCII characters (such as é and è) not working as shortcuts in **Unreal Engine** games.

Several fixes target the `EmulateModeset` display option: white rectangles left in fullscreen borders in "multiple games," **Ghost Master** not filling the screen, a cursor offset in **Civilization III**, corrupted anti-aliasing in **Star Trek: Elite Force II**, and **Against the Storm** looking too dark with the OpenGL renderer. App fixes cover Kontakt 8, VirtualDJ 2026, Ableton window sizing, Logos Bible 10, CUERipper and several 32-bit Cygwin tools. Wine 11.23 also fixes processes that crashed at random on startup "when the randomized exe address is already used by host mappings."

## Who it matters for

This is a development release. Most Steam Deck and Bazzite users get Wine changes through Proton and GE-Proton builds, not straight from upstream. For Vet's MSI laptop (RTX 3050) on Bazzite, the fixes matter once Proton, GE-Proton or Wine-based launchers rebase onto them. The release notes list no NVIDIA-specific changes.

Development releases come out about every two weeks. The source is available from WineHQ, and binary packages arrive through distribution download sites.

*Sources:* [Wine 11.23 ANNOUNCE](https://github.com/wine-mirror/wine/blob/wine-11.23/ANNOUNCE.md), [WineHQ: wine-11.23 source](https://dl.winehq.org/wine/source/11.x/wine-11.23.tar.xz), [GamingOnLinux: Wine 11.23](https://www.gamingonlinux.com/2026/11/wine-11-23-brings-support-for-arm64-macos-vkd3d-2-2-and-more-arm64-improvements/)

*Cover photo: Mafia III: Definitive Edition screenshot by 2K, from [Steam](https://store.steampowered.com/app/360430/).*
