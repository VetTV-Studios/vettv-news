---
title: "SteamOS 3.10.3 Preview Speeds Up Legion Go 2 and Fixes ROG Xbox Ally X20 Audio; 3.9.10 Beta Cuts Slow-Charger Warnings"
description: "Valve posted SteamOS 3.9.10 to the Beta channel on December 17 at 6:27 p.m. CT, fixing unnecessary slow-charger warnings, then SteamOS 3.10.3 to the Preview channel at 7:14 p.m. CT with better GPU performance on AMD handhelds like the Legion Go 2, an MSI Claw A8 mic fix and ROG Xbox Ally X20 audio. Decky Loader 4.0.0 also now supports the Steam Frame on Steam betas."
summary: "Valve posted SteamOS 3.9.10 to the Beta channel on December 17 at 6:27 p.m. CT, fixing unnecessary slow-charger warnings, then SteamOS 3.10.3 to the Preview channel at 7:14 p.m. CT with better GPU performance on AMD handhelds like the Legion Go 2, an MSI Claw A8 mic fix and ROG Xbox Ally X20 audio. Decky Loader 4.0.0 also now supports the Steam Frame on Steam betas."
pubDate: 2026-12-18
publishedAt: 2026-12-18T08:30:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["steamos", "steam-deck", "handhelds"]
offTopic: false
trending: false
draft: false
cover: "covers/steamos-3-9-10-beta-3-10-3-preview-legion-go-2-msi-claw-a8-decky-frame.png"
sources:
  - title: "Valve: SteamOS 3.10.3 Preview, Dec. 17, 2026, 7:14 p.m. CT"
    url: "https://store.steampowered.com/news/app/1675200/view/1852363463734590"
  - title: "Valve: SteamOS 3.9.10 Beta, Dec. 17, 2026, 6:27 p.m. CT"
    url: "https://store.steampowered.com/news/app/1675200/view/1852363463734441"
  - title: "SteamOS issue tracker (GitHub)"
    url: "https://github.com/ValveSoftware/SteamOS/issues"
  - title: "Decky Loader v4.0.0 release notes (GitHub)"
    url: "https://github.com/SteamDeckHomebrew/decky-loader/releases/tag/v4.0.0"
  - title: "Decky Loader PR #1019: Support new Steam Betas (only) and Frame"
    url: "https://github.com/SteamDeckHomebrew/decky-loader/pull/1019"
  - title: "GamingOnLinux: SteamOS 3.9.10 Beta and SteamOS 3.10.3 Preview bring bug fixes and performance improvements, Dec. 18, 2026"
    url: "https://www.gamingonlinux.com/2026/12/steamos-3-9-10-beta-and-steamos-3-10-3-preview-bring-bug-fixes-and-performance-improvements/"
  - title: "SteamDeckHQ: We Can Now Use Decky Plugins On The Steam Frame, Dec. 17, 2026"
    url: "https://steamdeckhq.com/news/we-can-now-use-decky-plugins-on-the-steam-frame/"
  - title: "Cover photo: Steam Deck OLED playing Dave the Diver, Valve, Steam Deck press page"
    url: "https://www.steamdeck.com/en/press"
---
Valve pushed two more SteamOS test builds on Thursday evening, December 17. [SteamOS 3.9.10 Beta](https://store.steampowered.com/news/app/1675200/view/1852363463734441) went up at 6:27 p.m. CT, and [SteamOS 3.10.3 Preview](https://store.steampowered.com/news/app/1675200/view/1852363463734590) followed at 7:14 p.m. CT. Neither is a Stable release. The Beta notes say the current Stable build is still SteamOS 3.9.8. You opt into test builds under Settings > System > System Update Channel.

## SteamOS 3.9.10 Beta: fewer false charger warnings

The 3.9.10 post is for the SteamOS Beta channel. It adds two items on top of [3.9.9's Victrix controller fix](https://store.steampowered.com/news/app/1675200/view/1851729137131913):

- "Fixed several cases of unnecessary 'slow charger' warnings, especially with charge limits set or adapters providing just enough power"
- "Security and stability updates"

The slow-charger fix first showed up in the 3.10 Preview line. This build brings it to Beta.

## SteamOS 3.10.3 Preview: third-party handhelds get attention

Valve again calls 3.10 "an early Preview build" that "may contain unexpected bugs or stability issues," and asks testers to file bugs on the [SteamOS issue tracker](https://github.com/ValveSoftware/SteamOS/issues). New in 3.10.3:

- "Improved GPU performance on AMD APU devices with IOMMU enabled, including the Legion Go 2"
- "Add support for MSI Claw A8 built-in microphone"
- "Fixed audio output on the ASUS ROG Xbox Ally X20"
- A fix for a 3.10 regression that lowered maximum brightness on the ROG Xbox Ally X20 OLED
- "Improve support for third-party overlays in Game Mode (such as the new Discord overlay)"
- Fixed corrupted rendering when moving the camera in some games, such as Minecraft
- Fixed popup windows not showing in some games, such as the EULA prompt in Once Human
- Fixed the performance overlay not showing while streaming to another device over Remote Play
- Fixed missing refresh rate controls on handhelds whose displays don't provide an EDID
- Improved support and color accuracy for some external displays with corrupt EDIDs
- Fixed a 3.10 regression that caused a blank screen after changing resolution with VRR on
- Fixed a 3.10 regression with certain Victrix controllers for Xbox
- Fixed a 1-pixel edge artifact with some scaling modes, and a single black frame before the boot animation on some devices

The cumulative 3.10 notes still list a Linux 7.3 kernel, KDE Plasma 6.8.2 in Desktop Mode, HDMI 2.1 VRR, FRL and ALLM on AMD graphics, and Steam Frame wireless improvements.

**For Vet's MSI laptop:** the 3.10 notes include an NVIDIA Graphics section that adds "support for Mesh Shaders on Turing and newer" and fixes rendering corruption in Shadow of the Tomb Raider and The Surge 2. The RTX 3050 is newer than Turing, but that laptop runs Bazzite, not SteamOS. Valve's notes don't say which NVIDIA driver stack this applies to, so don't expect the same change on Bazzite until its own release notes list it.

## Decky Loader 4.0.0 reaches the Steam Frame

Separately, the homebrew plugin loader [Decky Loader 4.0.0](https://github.com/SteamDeckHomebrew/decky-loader/releases/tag/v4.0.0) is now marked Latest on GitHub. Its one changelog entry is "feat: Support new Steam Betas (only) and Frame" ([PR #1019](https://github.com/SteamDeckHomebrew/decky-loader/pull/1019)). The release notes show it on December 16. [SteamDeckHQ reports](https://steamdeckhq.com/news/we-can-now-use-decky-plugins-on-the-steam-frame/) that updated plugins such as CSS Loader and Unifideck should now work on the Steam Frame, though its writer hasn't tested on a headset. Plugins that haven't been updated for the new structure may break, so back up before updating.

*Sources: [Valve: SteamOS 3.10.3 Preview](https://store.steampowered.com/news/app/1675200/view/1852363463734590), [Valve: SteamOS 3.9.10 Beta](https://store.steampowered.com/news/app/1675200/view/1852363463734441), [SteamOS issue tracker](https://github.com/ValveSoftware/SteamOS/issues), [Decky Loader v4.0.0](https://github.com/SteamDeckHomebrew/decky-loader/releases/tag/v4.0.0), [Decky Loader PR #1019](https://github.com/SteamDeckHomebrew/decky-loader/pull/1019), [GamingOnLinux](https://www.gamingonlinux.com/2026/12/steamos-3-9-10-beta-and-steamos-3-10-3-preview-bring-bug-fixes-and-performance-improvements/), [SteamDeckHQ](https://steamdeckhq.com/news/we-can-now-use-decky-plugins-on-the-steam-frame/)*

*Cover photo: Steam Deck OLED playing Dave the Diver, Valve, via the [Steam Deck press page](https://www.steamdeck.com/en/press).*
