---
title: "Proton Experimental Fixes Attack on Titan 3's Black Screen, and GE-Proton11-18 Is Marked 'Do Not Use'"
description: "Valve's Proton changelog was updated for Proton Experimental as of December 11, 2026, with fixes for Attack on Titan 3's black screen, Hogwarts Legacy on ARM64 and two regressions. Separately, GloriousEggroll has marked GE-Proton11-18, released December 12, as 'bugged, do not use' and promised a hotfix."
summary: "Valve's Proton changelog was updated for Proton Experimental as of December 11, 2026, with fixes for Attack on Titan 3's black screen, Hogwarts Legacy on ARM64 and two regressions. Separately, GloriousEggroll has marked GE-Proton11-18, released December 12, as 'bugged, do not use' and promised a hotfix."
pubDate: 2026-12-13
publishedAt: 2026-12-13T08:40:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["proton", "ge-proton", "steam-deck"]
offTopic: true
trending: false
draft: false
order: 2
cover: "covers/proton-experimental-dec-11-attack-on-titan-3-ge-proton11-18-pulled.png"
sources:
  - title: "Valve: Proton Changelog, Proton Experimental as of 2026-12-11 (wiki revision 32f87f5)"
    url: "https://github.com/ValveSoftware/Proton/wiki/Changelog/32f87f5716251176563ac8c5634577d9d10c808c"
  - title: "Valve: Proton Changelog diff, Dec. 4 to Dec. 11, 2026"
    url: "https://github.com/ValveSoftware/Proton/wiki/Changelog/_compare/0ae6143...32f87f5"
  - title: "GitHub: GE-Proton11-18 release notes, Dec. 12, 2026"
    url: "https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-18"
  - title: "GamingOnLinux: Proton Experimental updated with fixes for Attack on Titan 3, Hogwarts Legacy and others, Dec. 12, 2026"
    url: "https://www.gamingonlinux.com/2026/12/proton-experimental-updated-with-fixes-for-attack-on-titan-3-hogwarts-legacy-and-others/"
  - title: "SteamDeckHQ: New Proton Experimental Update Fixes Attack on Titan 3 Black Screen, Dec. 12, 2026"
    url: "https://steamdeckhq.com/news/proton-experimental-update-attack-on-titan-3/"
  - title: "Cover photo: Steam Deck OLED playing Bomb Rush Cyberfunk, Valve, Steam Deck press page"
    url: "https://www.steamdeck.com/en/press"
---
Valve updated its [Proton changelog](https://github.com/ValveSoftware/Proton/wiki/Changelog/32f87f5716251176563ac8c5634577d9d10c808c) on **Friday, December 11, 2026**. It now reads "Available in Proton Experimental (as of 2026-12-11)." The wiki's history shows no time of day. Proton is the compatibility layer Steam uses to run Windows games on Steam Deck, SteamOS and desktop Linux.

The same weekend, GloriousEggroll marked **GE-Proton11-18** "bugged, do not use" on its [GitHub release page](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-18).

## Proton Experimental (Dec. 11)

These lines are new since the [December 4 build](https://github.com/ValveSoftware/Proton/wiki/Changelog/_compare/0ae6143...32f87f5), quoted from Valve's changelog:

- "Fixed Attack on Titan 3 / A.O.T. 3 DEMO being stuck on a black screen."
- "Fix Hogwarts Legacy not launching on ARM64 systems."
- Under "Fixed Proton 11 regressions": "Lumberjack Dynasty should render Simplified Chinese correctly again."
- "Fixed Proton Experimental regression that made Surgeon Simulator: Experience Reality hang on start."

The December 4 fixes are still in this build, among them Warcraft III: Reforged, Gray Zone Warfare voice chat and Sword Art Online: Hollow Realization. The Hogwarts Legacy fix applies to ARM64 systems only, not to x86 PCs or the Steam Deck.

To try it, open a game's **Properties**, go to **Compatibility**, and choose **Proton Experimental**.

## GE-Proton11-18: wait for the hotfix

GE-Proton is GloriousEggroll's community build of Proton, not a Valve release. GE-Proton11-18 went up on Saturday, December 12. Its listed changes include turning off VKD3D-Proton's descriptor heap on NVIDIA's proprietary driver to fix black DX12 scenes. The release page now opens with "bugged, do not use," and the notes say:

> "I accidentally forgot to apply patches to lsteamclient, umu-helper, and steam-helper and the wayland overlay, so there are things broken related to those in this version. Do not use. I will post a hotfix shortly."

As of 8 a.m. CT on Sunday, December 13, no hotfix had been posted. If you run GE-Proton on Bazzite or another distro with an NVIDIA GPU, including RTX laptops like an RTX 3050 machine, stay on GE-Proton11-17 or use Proton Experimental until the hotfix ships. The NVIDIA DX12 fix only helps once it ships in a working build.

*Sources: [Valve Proton changelog](https://github.com/ValveSoftware/Proton/wiki/Changelog/32f87f5716251176563ac8c5634577d9d10c808c), [changelog diff](https://github.com/ValveSoftware/Proton/wiki/Changelog/_compare/0ae6143...32f87f5), [GE-Proton11-18 release](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-18), [GamingOnLinux](https://www.gamingonlinux.com/2026/12/proton-experimental-updated-with-fixes-for-attack-on-titan-3-hogwarts-legacy-and-others/), [SteamDeckHQ](https://steamdeckhq.com/news/proton-experimental-update-attack-on-titan-3/).*

*Cover photo: Steam Deck OLED playing Bomb Rush Cyberfunk, Valve, [Steam Deck press page](https://www.steamdeck.com/en/press).*
