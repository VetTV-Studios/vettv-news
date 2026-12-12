---
title: "PPSSPP 2.0 Boots the Real PSP Firmware: XMB, UMD Video and PS1 Games Through Sony's Own Emulator"
description: "PPSSPP 2.0, the PSP emulator's biggest release in years, adds support for installing real PSP firmware — which unlocks booting the actual XMB menu, playing UMD Video discs, and running PS1 games through the firmware's own POPS emulator. Video playback and font rendering now run as low-level emulation with firmware installed, the old JIT recompilers are gone in favor of faster IR-based ones, multiplayer has been reworked against real-hardware tests, and a long list of broken games — including Metal Gear Solid: Peace Walker, God Eater 2 and Killzone: Liberation's Chapter 5 DLC — are now fully playable. You supply your own firmware: PPSSPP ships none of Sony's code."
summary: "PPSSPP 2.0, the PSP emulator's biggest release in years, adds support for installing real PSP firmware — which unlocks booting the actual XMB menu, playing UMD Video discs, and running PS1 games through the firmware's own POPS emulator. Video playback and font rendering now run as low-level emulation with firmware installed, the old JIT recompilers are gone in favor of faster IR-based ones, multiplayer has been reworked against real-hardware tests, and a long list of broken games — including Metal Gear Solid: Peace Walker, God Eater 2 and Killzone: Liberation's Chapter 5 DLC — are now fully playable. You supply your own firmware: PPSSPP ships none of Sony's code."
pubDate: 2026-12-12
publishedAt: 2026-12-12T09:55:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["ppsspp", "emulation", "psp", "retro-gaming", "open-source"]
cover: "covers/ppsspp-2-0-xmb-firmware-release.png"
sources:
  - title: "PPSSPP official release notes: PPSSPP 2.0 - XMB, LLE and so much more!"
    url: "https://www.ppsspp.org/news/release-2.0/"
source: "Article Desk: ppsspp-2-0-xmb-firmware-release.md"
---

PPSSPP has shipped **version 2.0**, and the project is not being modest about it: "This is the biggest release in a long time — so this time we increment the full version!" Everything below is from the project's official release notes.

## The headline: install the real firmware, boot the real XMB

**Firmware installation is now supported.** PPSSPP can install PSP firmware from update files shipped on game discs or from an updater EBOOT.PBP — automatically on game launch if you enable it. With firmware installed, you can **boot the actual XMB**, the PSP's own main menu, on all firmware versions.

That one capability unlocks a stack of things high-level emulation never quite reached:

- **UMD Video and UMD Music discs play**, including from the XMB and directly from the game list
- **PS1 games run through the firmware's own POPS emulator** — PSN EBOOTs and disc images (cue/bin, CHD and others) — on a new emulation of the PSP's Media Engine
- The **Saved Data Utility, Camera, and memory-stick music and video** work in the XMB
- **Video playback and font rendering run as low-level emulation (LLE)** with firmware installed, using the firmware's real code — which the notes credit for fixing video problems across many games and improving font rendering
- Even the **ARK-5 custom firmware's** XMB menus and ISO loader work

One boundary worth stating clearly, because it is the legal line the whole feature stands on: **PPSSPP does not ship Sony's firmware.** You install firmware you supply yourself, from your own discs or update files. The emulator provides the machine; the firmware is yours to bring.

## Under the hood: the old JITs are gone

CPU emulation has been rebuilt around accuracy and consistency. The **old JIT recompilers have been removed — only the new IR-based ones remain, and per the notes they are faster**, compile quicker (less stutter on slower devices), and behave identically across PC and Android, ending the old cross-platform desync problem. VFPU math is now bit-exact with real hardware, and a new fuzzer continuously checks that all CPU backends agree.

## Multiplayer, reworked against real PSPs

**Ad hoc multiplayer has been reworked against new tests run on pairs of real PSPs** — matching, discovery and timing now behave like the hardware — and **infrastructure multiplayer runs smoother**, with the PSP's network stack behavior (sockets, DNS, access points) replicated more faithfully. The built-in ad hoc server now includes a relay, with a new lower-latency UDP mode.

## Newly fully playable

The notes list a long run of fixed games. The standouts:

- **Metal Gear Solid: Peace Walker** — no more black screen after the long comic-style cutscene
- **God Eater 2 (v1.4)** — no longer crashes when a mission finishes loading; its PKG-format updates can now be installed directly, no ISO patching
- **Killzone: Liberation** — the **Chapter 5 DLC now works**, installed straight from the official download
- **Resistance: Retribution** — a crash after the Bonn boss is fixed, so the game can be completed
- Plus NFL Street 3, Race Driver 2006, Spider-Man 3, Frontier Gate Boost+ and many more, alongside graphics fixes such as working flashlights in both Silent Hill games

## Availability

PPSSPP 2.0 is out now from the project's download page. **Android** users who installed from Google Play will get the update "sometime in the next few days" as the rollout catches crashes early; on **iOS**, it arrives whenever Apple's review finishes — the project notes lead times are long.

For handheld owners, the practical change is this: PPSSPP has spent a decade approximating the PSP. With your own firmware installed, 2.0 stops approximating the parts that mattered most — the menu you grew up with, the video discs, and Sony's own PS1 emulator, all running inside the emulator that replaced the hardware.
