---
title: "SteamOS 3.9.8 Hits Stable: Frame-Limiter Timing Fixes and a Long-Session Lock-Up Fix"
description: "SteamOS 3.9.8 is the next stable Steam Deck update: improved frame timing with the framerate limiter with and without VRR — including the case where a 30 FPS game at a 60 FPS limit on a 120 Hz display dropped to 24 FPS — fewer missed frames from slow CPU idle wakeups, a fix for games visibly locking up after long sessions, an HDR10 oversaturation fix, a 3.9.5 backlight regression fix, and a Remote Play green-screen fix on NVIDIA GPUs."
summary: "SteamOS 3.9.8 is the next stable Steam Deck update: improved frame timing with the framerate limiter with and without VRR — including the case where a 30 FPS game at a 60 FPS limit on a 120 Hz display dropped to 24 FPS — fewer missed frames from slow CPU idle wakeups, a fix for games visibly locking up after long sessions, an HDR10 oversaturation fix, a 3.9.5 backlight regression fix, and a Remote Play green-screen fix on NVIDIA GPUs."
pubDate: 2026-12-10
publishedAt: 2026-12-10T12:40:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["steamos", "steam-deck", "linux", "valve", "handhelds"]
cover: "covers/steamos-3-9-8-frame-timing-update.png"
sources:
  - title: "Steam Deck HQ, Dec 9, 2026: SteamOS 3.9.8 Releases With Frame Timing Improvements (changelog via Steam)"
    url: "https://steamdeckhq.com/news/steamos-3-9-8-frame-timing-improvements"
source: "Article Desk: steamos-3-9-8-frame-timing-update.md"
---

The next stable SteamOS update is here, and it is the unglamorous kind that actually matters: SteamOS 3.9.8 is mostly about making capped games feel smoother and fixing the weird stuff. Steam Deck HQ has the full changelog, and the headline is frame timing.

## The frame limiter gets better

Per the changelog quoted by Steam Deck HQ, 3.9.8 improves frame timing when using the framerate limiter both with VRR and without it. The without-VRR fix names a specific, maddening case: a capped game whose framerate is a multiple of the limit no longer drops below it — the changelog's own example is a 30 FPS game with a 60 FPS limit at 120 Hz that was running at 24 FPS. If you have ever capped a game on Deck and watched it feel worse than uncapped, this is aimed at you.

The update also reduces missed frames on fixed-refresh displays caused by slow wakeups from deep CPU idle states. Together, the two changes target the same thing: when you limit the framerate to keep a game stable, the frames should arrive evenly.

## Fixes across the board

- Fixed a rare issue where games could visibly lock up after a long session
- Fixed SDR content looking oversaturated on HDR10 output on displays that are not wide gamut
- Fixed a rare rendering corruption error that could show white rectangles on screen
- Fixed several rare crashes and memory errors on shutdown and when clients exit
- Fixed a black screen in RPG Maker games using Fullscreen++, such as *Waste Walkers*
- Fixed games running below the refresh rate on 240 Hz and higher displays
- Fixed Steam Remote Play showing a green screen on NVIDIA GPUs
- Fixed left click getting stuck after a two-finger touchscreen tap
- Fixed gamemode and other LD_PRELOAD libraries breaking when launched through gamescope
- Fixed a 3.9.5 regression with Steam Deck backlight adjustment behavior
- Updated timezone definitions, plus security and stability updates

Desktop Mode also gets a fix for a regression where scripts could not be added using "Add to Steam."

## Why it matters beyond the Deck

This is the Linux handheld lane our RetroOS readers live in: the practical takeaway is smoother capped gaming, straight from the changelog — no benchmark hype added, because Valve's notes do not offer any. If you play on a Steam Deck, the update is waiting in System Settings. Download it, and the next long session should hold together better than the last one.
