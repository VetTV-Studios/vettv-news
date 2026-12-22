---
title: "PPSSPP 2.0.2 Released: Direct XMB Startup Boot, God of War & Ad Hoc Fixes, Legacy Savestate Recovery, and Metal Stereo 3D"
description: "PPSSPP 2.0.2 is out now with a popular new option to boot directly into the PSP XMB at startup, major fixes for God of War: Ghost of Sparta and Jeanne d'Arc, ad hoc double-speed patches, legacy savestate recovery, and Stereo 3D on Metal."
summary: "PPSSPP 2.0.2 is out now with a popular new option to boot directly into the PSP XMB at startup, major fixes for God of War: Ghost of Sparta and Jeanne d'Arc, ad hoc double-speed patches, legacy savestate recovery, and Stereo 3D on Metal."
pubDate: 2026-12-22
publishedAt: 2026-12-22T14:50:00-06:00
author: "VetTV News Tech Team"
category: gaming
type: news
tags: ["ppsspp", "emulation", "psp", "retro-gaming", "handhelds", "open-source"]
offTopic: false
featured: true
trending: true
draft: false
cover: "covers/ppsspp-2-0-2-release-fixes-xmb-startup-multiplayer.png"
sources:
  - title: "PPSSPP Official Release Notes (Dec. 22, 2026): PPSSPP 2.0.2 - more fixes"
    url: "https://www.ppsspp.org/news/release-2.0.2/"
  - title: "PPSSPP Official Downloads Page (Windows, macOS, Linux, Android, iOS)"
    url: "https://www.ppsspp.org/download/"
  - title: "GitHub Release Tag: hrydgard/ppsspp v2.0.2"
    url: "https://github.com/hrydgard/ppsspp/releases/tag/v2.0.2"
  - title: "PPSSPP Official Media Gallery (RewnNewt, rez, Beyonel)"
    url: "https://www.ppsspp.org/media/"
---

Just ten days after the landmark [PPSSPP 2.0 release introduced real PSP firmware installation and XMB booting](/posts/ppsspp-2-0-xmb-firmware-release/), lead developer Henrik Rydgård has shipped **[PPSSPP 2.0.2](https://www.ppsspp.org/news/release-2.0.2/)**. Released December 22, 2026 across desktop, mobile, and handheld platforms, the point update delivers a sweeping wave of bug fixes reported after 2.0 and 2.0.1 — alongside several quality-of-life additions requested by the emulation community.

Among the headliners: players with PSP firmware installed can now configure PPSSPP to **boot straight into the real XMB menu on launch**, older savestates from versions as far back as PPSSPP 1.12 load reliably again, a nasty double-speed ad hoc multiplayer bug has been squashed across multiple fighting and racing classics, and flat-screen Stereo 3D has graduated out of Developer Tools with full Apple Metal support.

---

## Boot Straight Into the PSP XMB at Startup

One of the most requested additions since PPSSPP 2.0 arrived is now official: when you have your own PSP firmware installed, PPSSPP 2.0.2 adds a **new setting to launch directly into the XMB on startup**, plus a `--xmb` command-line alias for `--vsh` (`#23541`).

For retro handheld PC owners running Steam Deck, ROG Ally, Legion Go, or dedicated emulation frontends, that single toggle lets PPSSPP behave almost identically to powering on original Sony PlayStation Portable hardware. As always, PPSSPP does not bundle any proprietary Sony firmware — users supply their own update files from personal discs or backups.

---

## Major Game Fixes: God of War, Jeanne d'Arc, Silent Hill & WWE

PPSSPP 2.0.2 resolves a sharp list of visual glitches, pacing stutters, and playback regressions across marquee PSP titles:

- ***God of War: Ghost of Sparta* (`#23509`, `#23560`):** Eliminates dropped frames and one-frame character rendering glitches during demanding sequences like the streets of Sparta. A separate GPU fix also removes stray triangles stretching across the screen on Mali GPUs using OpenGL ES 2.0.
- ***Jeanne d'Arc* (`#23510`):** Now runs with an even 30fps frame pace by default — or a smooth 60fps when **"Limit framerate to 30 fps"** is turned off.
- ***Silent Hill: Shattered Memories* (`#23566`):** Flashlight rendering has been fixed across additional scenes.
- ***WWE SmackDown vs. Raw 2008 to 2011* (`#23556`):** Arena crowd rendering is repaired across four consecutive entries in the wrestling series.
- ***Miami Vice: The Game* & *Sonic Rivals* (`#23548`):** Depth-of-field and bloom effects no longer break into blocky artifacts when texture filtering is set to **Nearest**.
- ***Mobile Train Simulator* (`#23555`):** Clock, speed, and distance HUD elements now render properly on top of video footage.
- **Firmware Video & Savedata Compatibility (`#23588`, `#23577`):** Games that expect a newer PSP firmware version than the one installed play their videos again, and titles that include a slash (`/`) inside savedata names can save without error.

![God of War: Ghost of Sparta running in PPSSPP, showing Kratos in combat](/images/ppsspp-2-0-2/god-of-war-ghost-of-sparta.jpg)
*God of War: Ghost of Sparta eliminates dropped frames, one-frame character glitches in heavy scenes like the streets of Sparta, and Mali OpenGL ES 2.0 stray triangles in PPSSPP 2.0.2. Screenshot: RewnNewt via [PPSSPP Media Gallery](https://www.ppsspp.org/media/).*

---

## Ad Hoc Multiplayer Fixes & Pre-2020 MAC Address Warnings

Online and local wireless play gets two major upgrades in 2.0.2. First, PPSSPP fixes an ad hoc timing bug (`#23511`, `#23514`, `#23533`) that caused several multiplayer favorites to run at **double speed** during ad hoc sessions:

- *Fate/Unlimited Codes*
- *Bleach: Heat the Soul* 1 through 7
- The *Kamen Rider Climax Heroes* series
- *Burnout Dominator*
- *Crazy Taxi: Fare Wars*

Second, the emulator now warns players when their configured **MAC address cannot be used for ad hoc multiplayer** (`#23576`). According to Rydgård, invalid addresses silently blocked other players from connecting — and **roughly half of all MAC addresses generated by PPSSPP before 2020** suffered from the issue. The built-in ad hoc server browser also adds live server status indicators alongside player count and uptime readouts (`#23540`).

![Burnout Dominator running at high resolution in PPSSPP](/images/ppsspp-2-0-2/burnout-dominator.jpg)
*Burnout Dominator is among the titles freed from the ad hoc double-speed bug in PPSSPP 2.0.2. Screenshot: rez via [PPSSPP Media Gallery](https://www.ppsspp.org/media/).*

---

## Legacy Savestate Recovery

Players upgrading from older PPSSPP builds ran into stubborn savestate load failures in 2.0 and 2.0.1. Version 2.0.2 restores compatibility for several legacy cases (`#23527`, `#23529`, `#23545`):

- Savestates created as far back as **PPSSPP 1.12**
- States saved during video playback in **PPSSPP 1.20**
- States saved after a game closed its fonts

In addition, PPSSPP no longer displays a misleading "from a newer version" message every time a savestate fails to load (`#23528`).

---

## Stereo 3D on Metal, VR Additions & Broad GPU Driver Fixes

Graphics and display enthusiasts get meaningful upgrades across desktop, macOS, and VR headsets:

- **Dedicated Stereo 3D Settings & Metal Support (`#23553`, `#23563`):** Flat-screen stereo 3D has moved out of Developer Tools into its own dedicated settings page, adds a new **separation** slider, and now works on Apple's **Metal** backend.
- **New VR 3D Titles (`#23515`):** Community contributor `lvonasek` added VR 3D support for ***MotorStorm: Arctic Edge*** and ***Ultimate Ghosts 'n Goblins***.
- **Legacy & Mobile GPU Driver Fixes:** Resolves OpenGL shader compilation failures on **Intel HD Graphics 2000 and 3000** (`#23571`), fixes the sharp bilinear upscaling shader on **Mali-400** (`#23577`), repairs **Mali OpenGL ES 2.0** geometry corruption (`#23560`), and fixes Metal rendering issues on older **Intel, AMD, and NVIDIA Mac GPUs** (`#23562`).

![MotorStorm: Arctic Edge snow race running in PPSSPP](/images/ppsspp-2-0-2/motorstorm-arctic-edge.jpg)
*MotorStorm: Arctic Edge gains 3D VR support in PPSSPP 2.0.2 thanks to contributor lvonasek. Screenshot: Beyonel via [PPSSPP Media Gallery](https://www.ppsspp.org/media/).*

---

## UI Polish, Cheat Inspector, Android, Meta Quest & libretro

Rounding out 2.0.2 are practical usability and platform fixes across the board:

- **Cheat Inspector (`#23532`):** The Cheats menu now includes an **info button** that explains what each line of a cheat code does and which memory address in the game it modifies.
- **Cleaner Game Launches (`#23530`):** Loading screens no longer obscure a game's startup intro.
- **Android Improvements (`#23530` + Play crash fixes):** Remote ISO can once again serve folders stored on an SD card, touch control vibration works on more handsets, Samsung One UI receives a targeted fix, and multiple crashes and ANRs surfaced via Google Play telemetry have been resolved.
- **Meta Quest (`#23568`):** The regular (non-VR) PPSSPP build no longer opens to a black window on Quest headsets.
- **libretro Core (`#23587`):** Controller vibration is now properly forwarded to the libretro frontend (contributed by `MisaelVieira93`).

---

## How to Download PPSSPP 2.0.2

PPSSPP 2.0.2 is available immediately for **Windows, macOS, Linux, and Android APKs** from the official **[PPSSPP Downloads Page](https://www.ppsspp.org/download/)** and on **[GitHub (`v2.0.2`)](https://github.com/hrydgard/ppsspp/releases/tag/v2.0.2)**.

- **Google Play Store (Android):** Rolling out gradually over the next week so the team can catch any early device-specific crashes.
- **Apple App Store (iOS):** Submitting now and will go live once Apple completes App Store Review.
