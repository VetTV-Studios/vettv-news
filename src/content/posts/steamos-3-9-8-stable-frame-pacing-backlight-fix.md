---
title: "SteamOS 3.9.8 Hits Stable With Frame Pacing Fixes and the Backlight Regression Fix"
description: "Valve released SteamOS 3.9.8 to all users on Dec. 9, 2026, at 9:30 p.m. CT. The stable update rolls up the 3.9.6 to 3.9.8 beta work, with better framerate-limiter frame timing, a fix for the 3.9.5 Steam Deck backlight regression and a fix for rare long-session lockups."
summary: "Valve released SteamOS 3.9.8 to all users on Dec. 9, 2026, at 9:30 p.m. CT. The stable update rolls up the 3.9.6 to 3.9.8 beta work, with better framerate-limiter frame timing, a fix for the 3.9.5 Steam Deck backlight regression and a fix for rare long-session lockups."
pubDate: 2026-12-10
publishedAt: 2026-12-10T08:30:00-06:00
order: 1
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["steamos", "steam-deck", "valve"]
offTopic: true
trending: false
draft: false
cover: "covers/steamos-3-9-8-stable-frame-pacing-backlight-fix.png"
sources:
  - title: "Valve: SteamOS 3.9.8, Dec. 9, 2026, 9:30 p.m. CT"
    url: "https://steamcommunity.com/games/1675200/announcements/detail/687524796634759351"
  - title: "Valve: Steam Deck news hub"
    url: "https://www.steamdeck.com/en/news"
  - title: "Valve: SteamOS 3.9.5 stable release notes"
    url: "https://steamcommunity.com/games/1675200/announcements/detail/694275728822244964"
  - title: "Cover photo: Steam Deck OLED press image (Dave the Diver), Valve, Steam Deck press page"
    url: "https://www.steamdeck.com/en/press"
---
Valve released [SteamOS 3.9.8](https://steamcommunity.com/games/1675200/announcements/detail/687524796634759351) to the Stable channel on Dec. 9, 2026, at 9:30 p.m. CT. Valve's post says the update "has just been released for all users."

This is the stable release of the work that went through the 3.9.6, 3.9.7 and 3.9.8 betas over the past month. Valve says the notes "contain all changes since the previous SteamOS 3.9.5 stable release."

## What's in SteamOS 3.9.8

From Valve's release notes:

**Frame pacing**

- "Improved frame timing when using the framerate limiter with VRR."
- Improved frame timing with the framerate limiter without VRR. Valve's example: a 30 FPS game with a 60 FPS limit at 120 Hz no longer drops to 24 FPS.
- "Reduced missed frames on fixed refresh caused by slow wakeups from deep CPU idle states."
- Fixed games running below the refresh rate on 240 Hz and higher displays.

**Fixes**

- "Fixed a 3.9.5 regression with Steam Deck backlight adjustment behavior."
- Fixed "a rare issue where games could visibly lock up after a long session in some situations." This was the one new item in the 3.9.8 beta.
- Fixed a rare rendering corruption that put white rectangles on screen.
- Fixed SDR content looking oversaturated on HDR10 output on displays that aren't wide gamut.
- Fixed Steam Remote Play showing a green screen on NVIDIA GPUs.
- Fixed a black screen in RPG Maker games that use Fullscreen++, such as Waste Walkers.
- Fixed left click getting stuck after a two-finger touchscreen tap.
- Fixed gamemode and other `LD_PRELOAD` libraries breaking when launched through gamescope.
- Fixed several rare crashes and memory errors on shutdown and when clients exit.
- Updated timezone definitions, plus security and stability updates.

**Desktop Mode**

- Fixed a regression where scripts couldn't be added with "Add to Steam."

## How to get it

Steam Deck owners on the Stable channel should see the update under **Settings > System**. If you were on the Beta or Preview channel for these fixes, you've already had them. We covered the beta builds in our [SteamOS 3.9.7 Beta story](/posts/steamos-3-9-7-beta-backlight-white-rectangles/).

**For Vet's MSI laptop:** this is a SteamOS release from Valve. Bazzite builds its own images and ships its own gamescope and kernel updates on its own schedule, so this update doesn't install on Bazzite.

*Sources:* [Valve: SteamOS 3.9.8](https://steamcommunity.com/games/1675200/announcements/detail/687524796634759351); [Valve: Steam Deck news](https://www.steamdeck.com/en/news); [Valve: SteamOS 3.9.5 release notes](https://steamcommunity.com/games/1675200/announcements/detail/694275728822244964)

*Cover photo:* Steam Deck OLED press image (Dave the Diver) from [Valve's Steam Deck press page](https://www.steamdeck.com/en/press), © Valve. Cropped and overlaid with the VetTV News logo and headline.
