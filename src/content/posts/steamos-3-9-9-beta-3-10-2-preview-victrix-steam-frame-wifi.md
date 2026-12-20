---
title: "SteamOS 3.9.9 Beta Fixes Victrix Controllers; 3.10.2 Preview Improves Steam Frame Wireless and Moves to Linux 7.3.5"
description: "Valve posted SteamOS 3.10.2 to the Preview channel on December 14 at 4:57 p.m. CT, with Steam Frame wireless, Steam Machine shutdown and VRR fixes plus a Linux 7.3.5 kernel. SteamOS 3.9.9 followed for the Beta and Preview channels at 11:14 p.m. CT with one fix for certain Victrix controllers for Xbox."
summary: "Valve posted SteamOS 3.10.2 to the Preview channel on December 14 at 4:57 p.m. CT, with Steam Frame wireless, Steam Machine shutdown and VRR fixes plus a Linux 7.3.5 kernel. SteamOS 3.9.9 followed for the Beta and Preview channels at 11:14 p.m. CT with one fix for certain Victrix controllers for Xbox."
pubDate: 2026-12-15
publishedAt: 2026-12-15T08:30:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["steamos", "steam-deck", "steam-frame"]
offTopic: true
trending: false
draft: false
order: 1
cover: "covers/steamos-3-9-9-beta-3-10-2-preview-victrix-steam-frame-wifi.png"
sources:
  - title: "Valve: SteamOS 3.10.2 Preview, Dec. 14, 2026, 4:57 p.m. CT"
    url: "https://store.steampowered.com/news/app/1675200/view/1851729137131239"
  - title: "Valve: SteamOS 3.9.9 Beta, Dec. 14, 2026, 11:14 p.m. CT"
    url: "https://store.steampowered.com/news/app/1675200/view/1851729137131913"
  - title: "SteamOS issue tracker (GitHub)"
    url: "https://github.com/ValveSoftware/SteamOS/issues"
  - title: "GamingOnLinux: SteamOS 3.9.9 Beta and SteamOS 3.10.2 Preview bring lots of fixes, Dec. 15, 2026"
    url: "https://www.gamingonlinux.com/2026/12/steamos-3-9-9-beta-and-steamos-3-10-2-preview-bring-lots-of-fixes/"
  - title: "Cover photo: Steam Deck Docking Station, Valve, Steam Deck press page"
    url: "https://www.steamdeck.com/en/press"
---
Valve pushed two SteamOS test builds on Monday, December 14. [SteamOS 3.10.2 Preview](https://store.steampowered.com/news/app/1675200/view/1851729137131239) went up at 4:57 p.m. CT, and [SteamOS 3.9.9 Beta](https://store.steampowered.com/news/app/1675200/view/1851729137131913) followed at 11:14 p.m. CT. Neither is a Stable release. The current Stable build is still SteamOS 3.9.8, and you opt into test builds under Settings > System > System Update Channel.

## SteamOS 3.9.9 Beta: one controller fix

The 3.9.9 post is for "the SteamOS Beta and Preview channels." Its only new item is:

- "Fixed a 3.9.8 regression with certain Victrix controllers for Xbox"

Valve does not name which Victrix models were affected. If your Victrix pad for Xbox stopped working on 3.9.8 Stable, this beta has the fix.

## SteamOS 3.10.2 Preview: Steam Frame, Steam Machine and VRR fixes

The 3.10.2 notes are for the Preview channel only. Valve repeats its warning that 3.10 "is an early Preview build" and "may contain unexpected bugs or stability issues," and asks testers to report problems on the [SteamOS issue tracker](https://github.com/ValveSoftware/SteamOS/issues).

Highlights from the General list:

- "Improved Steam Frame wireless region detection, throughput and latency"
- "Fixed issue with longer shutdown times with some setups on Steam Machine"
- "Improved WiFi connection time on resume from suspend for certain networks"
- "Fixed a case where the Game Mode cursor could stutter or freeze when VRR is active"
- "Fixed a case where external displays running at 240hz or greater could be limited to slightly below the refresh rate"
- Fixes for two regressions from earlier 3.10 previews: flicker in Monster Hunter Wilds on RDNA3 GPUs, and a crash in Onimusha: Way of the Sword
- Fewer unnecessary "slow charger" warnings, "especially with charge limits set or adapters providing just enough power"

Audio and dock changes:

- "Fixed mono audio toggle occasionally breaking all audio output until Steam is restarted"
- "Improved Steam Machine compatibility with some HDMI ARC and eARC setups"
- New Steam Deck Dock firmware with "Improved DisplayPort stability when using the Steam Deck Dock un-powered"

In Desktop Mode, push-to-talk keybinds can now be bare modifier keys such as Ctrl or Alt. The Bluetooth tray widget now shows battery levels for DualShock 4 and DualSense controllers. Valve also fixed a possible crash when switching to Desktop Mode, plus two 3.10 regressions: lid-closed and tablet-mode detection, and a "Foreground Booster" crash notification.

For developers and tinkerers:

- "Linux kernel updated from version 7.3.1 to 7.3.5"
- "ntfs-3g driver removed in favor of newer in-kernel ntfs support"
- The login screen now uses Wayland when it is manually enabled or when experimental dirlock home-directory encryption is in use
- RenderDoc 1.47, plus fixes for eight listed CVEs (Valve notes that the list "may not be exhaustive" and excludes kernel CVEs)

The ntfs-3g change matters if you keep games on an NTFS-formatted drive. Preview testers should check that those drives still mount and that games on them still launch, and report any problems on the issue tracker.

The post also repeats the earlier 3.10 notes: the Plasma 6.8.2 desktop, mesh shader support on NVIDIA Turing and newer, and HDMI 2.1 VRR, FRL and ALLM on AMD. We covered the first build in [SteamOS 3.10.0 Preview](/posts/steamos-3-10-0-preview-plasma-6-8-kernel-7-3/) and the hotfix in [SteamOS 3.10.1 Preview](/posts/steamos-3-10-1-preview-hotfix-forza-invalid-signal/).

*Sources:* [Valve: SteamOS 3.10.2 Preview](https://store.steampowered.com/news/app/1675200/view/1851729137131239), [Valve: SteamOS 3.9.9 Beta](https://store.steampowered.com/news/app/1675200/view/1851729137131913), [SteamOS issue tracker](https://github.com/ValveSoftware/SteamOS/issues), [GamingOnLinux](https://www.gamingonlinux.com/2026/12/steamos-3-9-9-beta-and-steamos-3-10-2-preview-bring-lots-of-fixes/)

*Cover photo: Steam Deck Docking Station, Valve, [Steam Deck press page](https://www.steamdeck.com/en/press).*
