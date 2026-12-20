---
title: "SteamOS 3.10.3 Preview Is Valve Tuning Everybody Else's Handheld"
description: "Valve's opt-in SteamOS 3.10.3 Preview improves GPU performance on AMD APU devices with IOMMU enabled, including the Legion Go 2, and adds fixes for MSI and ASUS handhelds. Valve published no performance figures, and it warns the early Preview build may contain bugs."
summary: "Valve's opt-in SteamOS 3.10.3 Preview improves GPU performance on AMD APU devices with IOMMU enabled, including the Legion Go 2, and adds fixes for MSI and ASUS handhelds. Valve published no performance figures, and it warns the early Preview build may contain bugs."
pubDate: 2026-12-20
publishedAt: 2026-12-20T11:10:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["SteamOS", "Valve", "handhelds"]
draft: false
sources:
  - title: "Valve / Steam News, checked Dec 20, 2026: Steam Deck - SteamOS 3.10.3 Preview"
    url: "https://store.steampowered.com/news/app/1675200/view/562550611789218244"
  - title: "GamingOnLinux, checked Dec 20, 2026: SteamOS 3.9.10 Beta and SteamOS 3.10.3 Preview bring bug fixes and performance improvements"
    url: "https://www.gamingonlinux.com/2026/12/steamos-3-9-10-beta-and-steamos-3-10-3-preview-bring-bug-fixes-and-performance-improvements/"
source: "Article Desk: steamos-3-10-3-preview-amd-handhelds.md"
---

Valve has released SteamOS 3.10.3 on the Preview channel, reported by GamingOnLinux on December 18, and the headline change is not aimed only at Valve's own hardware. The update improves GPU performance on AMD APU devices with IOMMU enabled, including the Legion Go 2. It is opt-in through Settings, System, then System Update Channel, and Valve is clear that this is an early Preview build of SteamOS 3.10 that may contain unexpected bugs or stability issues.

Valve also published no benchmark, percentage, or tested-games list for the GPU improvement. "Improved" is a release-note claim, not a number to switch operating systems over.

## The device list tells the story

Read past the first line and SteamOS looks less like a Steam Deck update and more like a handheld platform being maintained device by device. SteamOS 3.10.3 adds support for the MSI Claw A8 built-in microphone. It fixes audio output on the ASUS ROG Xbox Ally X20, and fixes an earlier 3.10 Preview regression that lowered maximum brightness on the ROG Xbox Ally X20 OLED. It also fixes missing refresh rate controls on handhelds whose displays do not provide an EDID.

Unglamorous fixes, and that is why they count: a working microphone, audio, brightness, and refresh controls are the difference between a weekend tinker and an OS you leave installed.

It also improves third-party overlay support in Game Mode, naming the new Discord overlay, and fixes corrupted rendering in certain games such as Minecraft, missing popups such as Once Human's EULA prompt, a 1-pixel scaling artifact, and the performance overlay during Remote Play. Security and stability updates are included.

## What this means if your handheld is not a Deck

For owners of other companies' handhelds, the question is support after the install — the microphone, display, controls, and next regression. Valve naming the Legion Go 2, MSI Claw A8, and ROG Xbox Ally X20 in its own notes puts those machines inside the maintenance loop, at least in this Preview.

It is not evidence that every AMD handheld gets faster, or by how much. The GPU note is specifically tied to AMD APU devices with IOMMU enabled. If that condition does not describe your setup, Valve has promised you nothing here.

## The VetTV read

Valve is doing the boring work of supporting other companies' handhelds in public, one microphone and display bug at a time. That is how an OS becomes the default people ask for.

Our call is simple. Testers can opt into Preview and measure it. Everyone else should wait for stable and for actual numbers. Do not reinstall your handheld over an unquantified release note — but do watch the device list, because it keeps getting harder to call SteamOS just the Steam Deck's operating system.

*Sources: Valve / Steam News, "Steam Deck - SteamOS 3.10.3 Preview"; GamingOnLinux, December 18, 2026. Checked December 20, 2026.*
