---
title: "PPSSPP 2.0 Is Out: PSP Firmware Support, the Real XMB Menu, and Silent Hill Shadow Fixes"
description: "PPSSPP 2.0, which the team calls its biggest release in a long time, adds official PSP firmware support — install firmware you supply and you can boot the classic XrossMediaBar, play movie discs and emulated PS1 games — plus new IR-based JITs for steadier frame pacing, fixed shadows in both Silent Hill games, lower audio latency, and cleaner multiplayer. It is out now for Windows, macOS, Linux and Android."
summary: "PPSSPP 2.0, which the team calls its biggest release in a long time, adds official PSP firmware support — install firmware you supply and you can boot the classic XrossMediaBar, play movie discs and emulated PS1 games — plus new IR-based JITs for steadier frame pacing, fixed shadows in both Silent Hill games, lower audio latency, and cleaner multiplayer. It is out now for Windows, macOS, Linux and Android."
pubDate: 2026-12-10
publishedAt: 2026-12-10T12:10:00-06:00
author: "Vet, VetTV Studios"
category: gaming
type: news
tags: ["ppsspp", "psp", "emulation", "android", "retro"]
cover: "covers/ppsspp-2-0-firmware-xmb-update.png"
sources:
  - title: "Digital Trends, Dec 10, 2026: Retro gaming on your phone or PC just got better with the huge PPSSPP 2.0 update"
    url: "https://www.digitaltrends.com/gaming/retro-gaming-on-your-phone-or-pc-just-got-better-with-the-huge-ppsspp-2-0-update/"
source: "Article Desk: ppsspp-2-0-firmware-xmb-update.md"
---

The PSP emulator PPSSPP has hit version 2.0, and the jump in the version number is earned. Digital Trends reports that creator Henrik Rydgård and the project team are calling it their biggest release in a long time — headlined by something emulation fans have wanted for years: official PSP firmware support, and with it, the real XrossMediaBar.

## The headline: boot the actual XMB

If you install PlayStation Portable firmware, PPSSPP 2.0 can now boot into the classic XrossMediaBar (XMB) — the familiar home screen from the original handheld. Per Digital Trends, that opens the door to features beyond standard game files, including movie disc playback and emulated PlayStation 1 games, and with firmware installed, video playback and text rendering can run through low-level emulation, which helps reduce quirks in tricky titles.

The caveat comes first, because it matters: the firmware-dependent features need firmware **you supply yourself**. PPSSPP does not ship Sony's firmware, and this article is not going to pretend otherwise. If you have a PSP and can dump its firmware, 2.0 is the release that finally makes that dump useful inside the emulator. If you do not, the rest of the update still applies to you.

## Under the hood

Digital Trends reports the team has officially retired its legacy just-in-time (JIT) recompilers in favor of newer intermediate-representation (IR) ones, which translate the original console's instructions more efficiently and keep frame pacing steady across desktop processors and non-Snapdragon Android devices. That last part is the practical one: if your Android handheld or phone is not running a Snapdragon chip, steadier pacing is exactly the improvement you feel.

Long-standing graphics bugs have been squashed too — most notably the broken shadows in both *Silent Hill* games on PSP — and audio latency has been trimmed, which matters most in rhythm-based titles where timing is the game.

## Multiplayer and polish

Local ad-hoc wireless networking code has been cleaned up, and online infrastructure mode connects faster and drops less often, per Digital Trends. Behind the scenes, the update expands automated regression testing, improves crash diagnostics, and refreshes RetroAchievements and Discord Rich Presence support.

## Where to get it

PPSSPP 2.0 is available now from the official website for Windows, macOS, Linux, and Android, with app store listings rolling out as review queues clear. Whether your PSP library lives on a tablet, a living-room PC, or a dedicated handheld, this is the update to install — and if you have firmware to bring, it is the update that makes PPSSPP feel like real PSP hardware.
