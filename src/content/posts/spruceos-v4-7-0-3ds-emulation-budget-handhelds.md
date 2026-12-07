---
title: "spruceOS v4.7.0 Pushes Experimental 3DS Emulation Onto Budget Handhelds"
description: "spruceOS v4.7.0, released December 5, adds experimental Nintendo 3DS emulation via Azahar on select devices, a dedicated two-player Netplay app, Gamate and PC-FX support, and offline RetroAchievements caching for standalone emulators."
summary: "spruceOS v4.7.0, released December 5, adds experimental Nintendo 3DS emulation via Azahar on select devices, a dedicated two-player Netplay app, Gamate and PC-FX support, and offline RetroAchievements caching for standalone emulators."
pubDate: 2026-12-07
publishedAt: 2026-12-07T13:25:00-06:00
author: "Vet, VetTV Studios"
category: handhelds
type: news
tags: ["spruceos", "handhelds", "emulation", "3ds", "miyoo", "custom-firmware"]
cover: "covers/spruceos-v4-7-0-3ds-emulation-budget-handhelds.png"
sources:
  - title: "Pants Pants Revolution, Dec 7, 2026: spruceOS v4.7.0 adds experimental 3DS emulation and two-player netplay"
    url: "https://pantspantsrevolution.com/spruceos-v4-7-0-adds-experimental-3ds-emulation-and-two-play/"
  - title: "GitHub, spruceUI/spruceOS: Release spruceOS v4.7.0"
    url: "https://github.com/spruceUI/spruceOS/releases/tag/v4.7.0"
source: "Article Desk: spruceos-v4-7-0-3ds-emulation-budget-handhelds.md"
---

spruceOS started as a rescue job for the sub-$50 Miyoo A30, a handheld that shipped with sluggish emulators and screen brightness bugs. Version 4.7.0, released December 5 according to Pants Pants Revolution, is something else entirely: experimental Nintendo 3DS emulation, a dedicated Netplay app, and two genuinely obscure new systems — all from a free, volunteer-built community firmware. That's the kind of thing stock firmware on budget handhelds simply doesn't do. But I want to be straight up front: the 3DS support is labeled experimental by the Spruce Team themselves, it only runs on part of the lineup, and nobody should buy a budget handheld expecting smooth 3DS out of this. Caveat first, hype second.

## What's new in 4.7.0

The headline is Azahar, the open-source 3DS emulator that, per Pants Pants Revolution, came out of the merger of Lime3DS and PabloMK7's Citra fork after the original Citra shut down in March 2024. The spruceOS v4.7.0 release notes on GitHub list "Nintendo 3DS with Azahar (experimental)" as a new feature — that word, experimental, is theirs, not mine.

Multiplayer gets its own tool this time. The release notes describe a new Netplay app, version 1.3.1, handling two-player sessions with its own sync system, rather than leaving netplay buried inside RetroArch menus.

Two deep-cut systems join the library: the Bit Corporation Gamate, a 1990 handheld most people have never held, and NEC's 32-bit PC-FX console. The changelog also adds cores — armNES, armN64, a 64-bit armSNES, pokedaisy for Nintendo DS, and stella2023 for Atari 2600 — plus a standalone mupen64plus-pow2 build and a dedicated 64-bit RetroArch build for the Trimui Brick, Brick Pro, and Smart Pro.

RetroAchievements players get a practical win: RAOfflineProxy now caches achievements offline in the standalone emulators PPSSPP, Flycast, and DSperate, syncing when you're back on Wi-Fi. Pants Pants Revolution notes that feature first arrived for RetroArch in v4.5.0; 4.7.0 extends it beyond RetroArch. Rounding out the release are a universal Button Reader gamepad tester, automatic cheat downloading, ScreenScraper box art support, faster PyUI menu transitions, lower idle battery drain, and — per the release notes — ten new machine-translated languages, Klingon included.

## The 3DS experiment, and its limits

Here's where I pump the brakes. According to the GitHub release notes, Azahar runs only on the Miyoo Flip, the AISLPC Pocket AIS, Rockchip RK3566 devices running dArkMoss, and Allwinner A133P devices running oakMOSS. If your handheld isn't in that group, 4.7.0 does not give you 3DS. Full stop.

Even on the supported hardware, set expectations low. The 3DS is dual-screen 2011 hardware, and these are low-power Linux chips. Pants Pants Revolution's writer says it plainly: they're skeptical heavier 3D games won't stutter on an A133P, though lighter 2D releases have a fighting chance. I agree with that read. I haven't tested Azahar on any of these devices myself, and neither source published performance benchmarks — so treat any "it runs 3DS!" claim you see floating around social media with suspicion until real footage and frame rates show up. Experimental means experimental. The honest story here is that a community firmware team got 3DS emulation booting on budget chips at all, not that it plays well.

## Which devices get it, and how updates roll out

The GitHub release page's supported-devices table lists 24 entries. The familiar core is all there: the Miyoo A30, Mini v1–v4, Mini Plus, Mini Flip, and Flip; the Trimui Brick, Brick Pro, Smart Pro, and Smart Pro S; and Anbernic's H700 family. Dual-card devices — Anbernic's RG353M and RG351P, the Batlexp G350, Powkiddy's RGB30, RGB20SX, and V10/RGB10, MagicX's XU Mini M, Zero 28, Zero 40, and XU20 V32, among others — run a helper image (BaseOS, dArkMoss, or oakMoss) in slot TF1 while your game library card stays swappable in TF2. That's the spruceOS trick I keep coming back to: one card with your ROMs and saves that moves between handhelds.

Two additions are still works in progress. The changelog lists the AISLPC Pocket AIS and the Anbernic RG351P under new devices as "in development" — the Pocket AIS runs spruceOS from the card over its stock AisOS with ring LED and fan controls, but don't treat either as finished support yet.

If you're already running v4.6.0, you don't need a card reader. The release ships a dedicated OTA package containing only the files changed since the previous stable release, and the changelog notes OTA improvements too: interrupted downloads resume, and stalled ones are aborted. New installs can use the all-in-one installer app for Windows, macOS, and Linux.

My take: 4.7.0 is a strong release even if you strip the 3DS headline out of it — netplay as a real app, offline achievement caching, and Gamate and PC-FX support are exactly the unglamorous, useful work community firmware does better than anyone. The 3DS experiment is worth watching. It is not, yet, a reason to buy anything.

## Sources

- Pants Pants Revolution, spruceOS v4.7.0 adds experimental 3DS emulation and two-player netplay: https://pantspantsrevolution.com/spruceos-v4-7-0-adds-experimental-3ds-emulation-and-two-play/
- GitHub (spruceUI/spruceOS), Release spruceOS v4.7.0: https://github.com/spruceUI/spruceOS/releases/tag/v4.7.0
