---
title: "SteamOS 3.9.8 Beta Fixes Long-Session Lockups, and the Steam Client Beta Adds Post-Quantum Encryption"
description: "Valve released SteamOS 3.9.8 to the Beta and Preview channels on Dec. 8, 2026, fixing a rare lockup after long play sessions. Earlier that day, at 1:10 p.m. CT, a Steam Client Beta added post-quantum ML-KEM key exchange and fixed a Linux startup bug."
summary: "Valve released SteamOS 3.9.8 to the Beta and Preview channels on Dec. 8, 2026, fixing a rare lockup after long play sessions. Earlier that day, at 1:10 p.m. CT, a Steam Client Beta added post-quantum ML-KEM key exchange and fixed a Linux startup bug."
pubDate: 2026-12-09
publishedAt: 2026-12-09T08:40:00-06:00
order: 2
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["steamos", "steam-deck", "steam"]
offTopic: true
trending: false
draft: false
cover: "covers/steamos-3-9-8-beta-steam-client-beta-ml-kem.png"
sources:
  - title: "Valve: SteamOS 3.9.8 Beta, Dec. 8, 2026 (Steam Deck news)"
    url: "https://www.steamdeck.com/en/news"
  - title: "Steam discussion: SteamOS 3.9.8 Beta"
    url: "https://steamcommunity.com/app/1675200/eventcomments/574934781721063367"
  - title: "Valve: Steam Client Beta - December 8th, Dec. 8, 2026, 1:10 p.m. CT"
    url: "https://steamcommunity.com/groups/SteamClientBeta/announcements/detail/713419836693155110"
  - title: "GamingOnLinux: Valve readies up Steam for the post-quantum world, Dec. 9, 2026"
    url: "https://www.gamingonlinux.com/2026/12/valve-readies-up-steam-for-the-post-quantum-world/"
  - title: "Cover photo: Steam Deck OLED press image (Bomb Rush Cyberfunk), Valve, Steam Deck press page"
    url: "https://www.steamdeck.com/en/press"
---
Valve shipped two beta updates on Dec. 8, 2026: SteamOS 3.9.8 for Steam Deck testers, and a Steam Client Beta that starts moving Steam's connections to post-quantum cryptography. Both are betas. Neither is on the Stable channel yet.

## SteamOS 3.9.8 Beta

[Valve's SteamOS 3.9.8 post](https://www.steamdeck.com/en/news) went up on the evening of Dec. 8 CT. It says the update "is for the SteamOS Beta and Preview channels." To opt in, go to **Settings > System > System Update Channel**.

There is only one new item in 3.9.8: "Fixed a rare issue where games could visibly lock up after a long session in some situations."

Everything else in the post carries over from 3.9.7, including the framerate-limiter frame timing work, the backlight regression fix and the Remote Play green-screen fix on NVIDIA GPUs. We covered those in our [SteamOS 3.9.7 Beta story](/posts/steamos-3-9-7-beta-backlight-white-rectangles/).

## Steam Client Beta: ML-KEM and fixes

The [Steam Client Beta - December 8th](https://steamcommunity.com/groups/SteamClientBeta/announcements/detail/713419836693155110) notes were posted at 1:10 p.m. CT. Valve gave no version number. The release notes list these changes:

- **General:** The client now supports post-quantum ML-KEM key exchange for its persistent connections, part of ongoing work to move Steam to post-quantum cryptography. It also fixes a Steam Voice bug where some users couldn't join voice chat, and a startup slowdown, introduced in the previous public client, for users with a very large number of installed or previously installed games.
- **Linux:** Fixes client startup on systems where the D-Bus session bus is filtered by `xdg-dbus-proxy`.
- **macOS:** Fixes a browser error that broke some Store payment methods that use popups.
- **Steam Input:** Fixes a case where a crashed game could stop controller input from working for the rest of the session.
- **Remote Play:** Fixes several rare crashes.

Valve also says it re-released the update later the same day with more fixes, so testers may see two downloads.

**For Vet's MSI laptop:** the client beta covers both Windows 11 and Bazzite. The Linux D-Bus fix matters for sandboxed setups such as the Flatpak Steam client. To try it, open Steam's **Settings > Interface > Client Beta Participation**.

*Sources:* [Valve: SteamOS 3.9.8 Beta](https://www.steamdeck.com/en/news); [Steam discussion thread](https://steamcommunity.com/app/1675200/eventcomments/574934781721063367); [Valve: Steam Client Beta - December 8th](https://steamcommunity.com/groups/SteamClientBeta/announcements/detail/713419836693155110); [GamingOnLinux, Dec. 9, 2026](https://www.gamingonlinux.com/2026/12/valve-readies-up-steam-for-the-post-quantum-world/)

*Cover photo:* Steam Deck OLED press image from [Valve's Steam Deck press page](https://www.steamdeck.com/en/press), © Valve. Cropped and overlaid with the VetTV News logo and headline.
