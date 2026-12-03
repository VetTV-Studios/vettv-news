---
title: "Fortnite Arrives on Linux in Beta Through Easy Anti-Cheat v2, but Steam Deck and Steam Machine Are Left Out"
description: "Epic Games said on Dec. 2 that the Windows version of Fortnite is now playable on Linux in beta through Proton, using version 2 of Easy Anti-Cheat for Linux. Epic has tested Bazzite, CachyOS, Fedora, Omarchy and Ubuntu, but says Steam Deck and Steam Machine lack the Secure Boot support it needs and that \"the ball is in Valve's court.\""
summary: "Epic Games said on Dec. 2 that the Windows version of Fortnite is now playable on Linux in beta through Proton, using version 2 of Easy Anti-Cheat for Linux. Epic has tested Bazzite, CachyOS, Fedora, Omarchy and Ubuntu, but says Steam Deck and Steam Machine lack the Secure Boot support it needs and that \"the ball is in Valve's court.\""
pubDate: 2026-12-03
publishedAt: 2026-12-03T08:40:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["fortnite", "easy-anti-cheat", "linux-gaming"]
offTopic: true
trending: false
draft: false
cover: "covers/fortnite-linux-beta-easy-anti-cheat-v2.png"
sources:
  - title: "Epic Online Services: EAC Linux v2 Brings Fortnite to Linux in Beta, Dec. 2, 2026"
    url: "https://onlineservices.epicgames.com/news/eac-linux-v2-brings-fortnite-to-linux-in-beta"
  - title: "Epic Online Services: Introducing Easy Anti-Cheat Linux v2 (requirements)"
    url: "https://onlineservices.epicgames.com/news/introducing-easy-anti-cheat-linux-v2"
  - title: "Easy Anti-Cheat: Linux player setup guide"
    url: "https://www.easy.ac/support/articles#linux-setup"
  - title: "GamingOnLinux: Fortnite arrives on Linux in Beta but not for SteamOS yet, Dec. 2, 2026, 8:26 a.m. CT"
    url: "https://www.gamingonlinux.com/2026/12/fortnite-arrives-on-linux-in-beta-but-not-for-steamos-yet/"
  - title: "Cover image: Epic Online Services announcement art, Epic Games"
    url: "https://onlineservices.epicgames.com/news/eac-linux-v2-brings-fortnite-to-linux-in-beta"
---
Epic Games said on December 2 that Fortnite is now playable on Linux in beta. In an [Epic Online Services post](https://onlineservices.epicgames.com/news/eac-linux-v2-brings-fortnite-to-linux-in-beta), Epic wrote: "Starting today, the Windows version of Fortnite is available on Linux through the Proton compatibility layer." The launch runs on version 2 of Easy Anti-Cheat (EAC) for Linux, which Epic has been building with distribution maintainers since it [first described the new system](https://onlineservices.epicgames.com/news/introducing-easy-anti-cheat-linux-v2). Epic's post doesn't give a time. [GamingOnLinux](https://www.gamingonlinux.com/2026/12/fortnite-arrives-on-linux-in-beta-but-not-for-steamos-yet/) reported it at 8:26 a.m. CT the same day.

## How to play

Epic says players install and launch Fortnite through the Epic Games Launcher "on distributions that meet our security requirements." Those requirements include "Secure Boot enabled with a key we recognize," and players must also set their systems up as described in the [EAC Linux player guide](https://www.easy.ac/support/articles#linux-setup).

Epic credits the maintainers of Bazzite, CachyOS, Fedora, Nobara, Omarchy and Ubuntu for feedback. It says it has "successfully tested Bazzite, CachyOS, Fedora, Omarchy and Ubuntu" with EAC v2 and Fortnite. Nobara is on the feedback list but not on the tested list.

Two limits apply for now:

- **No tournaments.** Epic says tournaments "have special integrity requirements that are not yet supported."
- **No kernel driver.** Epic says EAC Linux v2 "doesn't install or load a kernel module." It relies on security features in the mainline Linux kernel, Epic's own eBPF logic, and "an anti-cheat system service that runs only while Fortnite is running."

## Steam Deck and Steam Machine

Valve's own hardware is not supported. Epic's FAQ says: "Steam Deck and Steam Machine do not currently support the Secure Boot features that Easy Anti-Cheat v2 relies on." Epic says Fortnite will support them if Valve's devices "support Secure Boot in their BIOS settings and sign SteamOS, or help deliver an alternate solution to Linux anticheat," and adds: "The ball is in Valve's court." GamingOnLinux advises against changing SteamOS devices yourself to try to get around this.

## For Bazzite on an NVIDIA laptop

Bazzite is on Epic's tested list, which makes it the most direct route for a Bazzite PC or laptop, including an NVIDIA RTX 3050 laptop, as long as Secure Boot is on with a key Epic recognizes and the player guide's steps are followed. Epic hasn't published GPU-specific notes, so NVIDIA laptop results aren't confirmed yet. GamingOnLinux tested on Fedora KDE 45 and reported that "Everything seems to be working perfectly." That is one outlet's test, not a guarantee for every setup.

## What's next

Epic says it will open EAC Linux v2 "to other developers to ship with their games" once it has "battletested" it with Fortnite. Distribution maintainers who want Fortnite support can contact Epic at linux-gaming@epicgames.com.

*Sources:* [Epic Online Services: EAC Linux v2 Brings Fortnite to Linux in Beta, Dec. 2, 2026](https://onlineservices.epicgames.com/news/eac-linux-v2-brings-fortnite-to-linux-in-beta), [Epic Online Services: Introducing Easy Anti-Cheat Linux v2](https://onlineservices.epicgames.com/news/introducing-easy-anti-cheat-linux-v2), [Easy Anti-Cheat: Linux player setup guide](https://www.easy.ac/support/articles#linux-setup), [GamingOnLinux: Fortnite arrives on Linux in Beta but not for SteamOS yet, Dec. 2, 2026](https://www.gamingonlinux.com/2026/12/fortnite-arrives-on-linux-in-beta-but-not-for-steamos-yet/)

*Cover photo:* Announcement art from [Epic Online Services](https://onlineservices.epicgames.com/news/eac-linux-v2-brings-fortnite-to-linux-in-beta), Epic Games. Cropped and overlaid with the VetTV News logo and headline.
