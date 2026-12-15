---
title: "GE-Proton 11-19 Hotfix Puts Back What Broken 11-18 Left Out"
description: "GE-Proton 11-19 restores the Steam Input fallback with PlayStation controller prompts, Wine-Wayland overlay and focus handling, and fixes for The Finals, VRChat video playback, and a Monster Hunter Wilds GPU hang — all lost or broken in 11-18. If you run GE-Proton, skip 11-18 entirely."
summary: "GE-Proton 11-19 restores the Steam Input fallback with PlayStation controller prompts, Wine-Wayland overlay and focus handling, and fixes for The Finals, VRChat video playback, and a Monster Hunter Wilds GPU hang — all lost or broken in 11-18. If you run GE-Proton, skip 11-18 entirely."
pubDate: 2026-12-15
publishedAt: 2026-12-15T08:55:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["GE-Proton", "Linux gaming", "Proton", "Wayland"]
cover: "covers/ge-proton-11-19-hotfix.png"
sources:
  - title: "FOSSWire, checked Dec 15, 2026: GE-Proton 11-19 hotfix restores Steam Input, Wayland overlay and VRChat video playback"
    url: "https://fosswire.org/news/ge-proton-11-19-hotfix-restores-steam-input-wayland-overlay"
  - title: "GamingOnLinux, checked Dec 15, 2026: GE-Proton 11-19 hotfix released to fix up missing patches"
    url: "https://www.gamingonlinux.com/2026/12/ge-proton-11-19-hotfix-released-to-fix-up-missing-patches/"
source: "Article Desk: ge-proton-11-19-hotfix.md"
---

Short version: if you use GE-Proton, **do not run 11-18**. That build shipped without several essential patches, and **GE-Proton 11-19 is the hotfix that puts them back** — restoring controller handling, the Steam overlay on Wayland, and video playback that 11-18 broke.

## What 11-19 restores

- **Steam Input fallback**, including automatic PlayStation controller identity and prompts. On 11-18, God of War Ragnarök with a DualSense and Steam Input disabled showed Xbox prompts — or accepted no input at all.
- **Wine-Wayland overlay and focus handling.** For OpenGL games launched from Steam, the overlay now draws into the game's own frame instead of a separate window, which also enables F12 screenshots.
- **Programs start again when no Steam client is reachable** — a regression that hit umu-based launchers such as Faugus, which matters for anyone launching non-Steam games.

## Game-specific fixes

- **The Finals on Wine-Wayland:** fixed a crash on Sway when the window is hidden or on another workspace, multi-second freezes with AMD Anti-Lag on RADV, and ignored mouse clicks in the main menu.
- **VRChat video playback:** live HLS streams no longer hang; MPEG-TS, AES-128-encrypted HLS, and RTMP streams play; multi-quality HLS now picks the best rendition instead of a low-res one.
- **Monster Hunter Wilds:** a low-latency-layer **GPU hang on AMD RADV is fixed**.
- **NVIDIA proprietary driver:** VK_EXT_descriptor_heap is disabled again by default to avoid black scenes in DX12 titles.

## The VetTV read

GE-Proton is the build most Linux players reach for outside Steam — through Heroic, Lutris, and other umu launchers — precisely because it picks up fixes ahead of Valve's official Proton. That also means a broken release lands harder: 11-18 did not just miss features, it broke controllers and launchers people depend on daily.

The practical move is simple: **update straight to 11-19 and skip 11-18** if your updater has not already pulled it. For RetroOS and Bazzite users, this is the usual reminder of why the community Proton builds are worth tracking separately from the stock stack — the fixes for Wayland compositors like Sway and for RADV hangs are landing here first.
