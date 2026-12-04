---
title: "Bazzite's 'Fortnite Update' Adds Easy Anti-Cheat v2 Setup Checks and Fixes Legion Go 2 and Ally X20 Brightness"
description: "Bazzite's developers released stable 45.20261203, which they call \"The Fortnite Update\", on Dec. 3 at 4:42 p.m. CT. ujust check-anticheat now has the final Easy Anti-Cheat Linux v2 requirements and can set the kernel arguments for you. The update also fixes maximum brightness on the Legion Go 2 and ASUS Ally X20 and moves to kernel 7.3.6. The NVIDIA driver is still 620.73.04."
summary: "Bazzite's developers released stable 45.20261203, which they call \"The Fortnite Update\", on Dec. 3 at 4:42 p.m. CT. ujust check-anticheat now has the final Easy Anti-Cheat Linux v2 requirements and can set the kernel arguments for you. The update also fixes maximum brightness on the Legion Go 2 and ASUS Ally X20 and moves to kernel 7.3.6. The NVIDIA driver is still 620.73.04."
pubDate: 2026-12-04
publishedAt: 2026-12-04T08:30:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["bazzite", "easy-anti-cheat", "fortnite"]
offTopic: true
trending: false
draft: false
cover: "covers/bazzite-45-20261203-fortnite-update-eac-v2.png"
sources:
  - title: "Universal Blue forum: The Fortnite Update - Bazzite December 3rd Update, Dec. 3, 2026, 4:42 p.m. CT"
    url: "https://universal-blue.discourse.group/t/the-fortnite-update-bazzite-december-3rd-update/12831"
  - title: "ublue-os/bazzite: Release 45.20261203 Stable"
    url: "https://github.com/ublue-os/bazzite/releases/tag/45.20261203"
  - title: "Epic Online Services: EAC Linux v2 Brings Fortnite to Linux in Beta, Dec. 2, 2026"
    url: "https://onlineservices.epicgames.com/news/eac-linux-v2-brings-fortnite-to-linux-in-beta"
  - title: "GamingOnLinux: Bazzite Linux gets a quick 'Fortnite Update' release to support Easy Anti-Cheat V2, Dec. 4, 2026"
    url: "https://www.gamingonlinux.com/2026/12/bazzite-linux-gets-a-quick-fortnite-update-release-to-support-easy-anti-cheat-v2/"
  - title: "Cover image: Bazzite preview art, Bazzite project"
    url: "https://bazzite.gg/"
---
Bazzite's developers released stable build [45.20261203](https://github.com/ublue-os/bazzite/releases/tag/45.20261203) on December 3. Bazzite developer Kyle Gospodnetich announced it on the [Universal Blue forum](https://universal-blue.discourse.group/t/the-fortnite-update-bazzite-december-3rd-update/12831) at 4:42 p.m. CT under the title "The Fortnite Update." He called it "a quick hotfix." It arrives one day after Epic [made Fortnite playable on Linux in beta](https://onlineservices.epicgames.com/news/eac-linux-v2-brings-fortnite-to-linux-in-beta) through Easy Anti-Cheat (EAC) Linux v2. Epic lists Bazzite among the distributions it has tested.

## What's new

From the release post:

- **EAC v2 check:** "`ujust check-anticheat` has been updated with the final requirements for the EAC Linux v2 Beta." Adding `--set-kargs` or `--unset-kargs` to the command will "automatically apply or remove the needed changes for EAC Linux v2." The commits list this as "update check-anticheat for EACv2 go-live" ([#6481](https://github.com/ublue-os/bazzite/pull/6481)) plus a script update ([#6483](https://github.com/ublue-os/bazzite/pull/6483)).
- **Bazzite Portal:** The same check is now in the Bazzite Portal app ([#6478](https://github.com/ublue-os/bazzite/pull/6478)).
- **Launcher advice:** "We recommend using the Epic Games Launcher AppImage at this time."
- **Handheld fix:** Maximum display brightness problems "on the Legion GO 2 and ASUS Ally X20 with Kernel 7.3.x have been resolved."
- **Kernel:** 7.3.5-ogc3.1 → **7.3.6-ogc3.1**, with "minor bug fixes to the AMD HDMI stack."
- **Other:** OneXPlayer 3 and X2 Mini volume-key fixes ([#6448](https://github.com/ublue-os/bazzite/pull/6448)), a `ujust` for AC3 surround sound ([#6449](https://github.com/ublue-os/bazzite/pull/6449)), a Logitech TrueForce kernel module (kmod-logitech-trueforce), and GNOME 51.1 → 51.2.1.

Mesa stays at 26.3.1. The forum post says another update will likely follow "when Mesa 26.3.2 lands."

## For NVIDIA laptops

The release post lists "Latest Nvidia Driver," but the changelog shows only a package rebuild: NVIDIA Open goes from **620.73.04-1 to 620.73.04-2**, the same driver version. NVIDIA's newer Linux driver, 620.85.02, has not reached Bazzite stable. The NVIDIA LTS driver (580.196.07) and its 6.18.64 kernel are unchanged. One commit moves the Steam Deck-specific `ujust` recipes so they apply only to the Deck images.

On an NVIDIA laptop such as an RTX 3050 machine on Bazzite, this update mainly brings the EAC check, which is the easiest way to see whether the system meets Epic's requirements. Those requirements include Secure Boot turned on with a key Epic recognizes. Neither Epic nor Bazzite has published NVIDIA-specific Fortnite results.

Steam Deck and Steam Machine still aren't supported. Epic says they "do not currently support the Secure Boot features that Easy Anti-Cheat v2 relies on."

Systems that follow the stable branch get it through the normal Bazzite update.

*Sources:* [Universal Blue forum: The Fortnite Update - Bazzite December 3rd Update, Dec. 3, 2026, 4:42 p.m. CT](https://universal-blue.discourse.group/t/the-fortnite-update-bazzite-december-3rd-update/12831), [ublue-os/bazzite: Release 45.20261203 Stable](https://github.com/ublue-os/bazzite/releases/tag/45.20261203), [Epic Online Services: EAC Linux v2 Brings Fortnite to Linux in Beta, Dec. 2, 2026](https://onlineservices.epicgames.com/news/eac-linux-v2-brings-fortnite-to-linux-in-beta), [GamingOnLinux: Bazzite Linux gets a quick 'Fortnite Update' release, Dec. 4, 2026](https://www.gamingonlinux.com/2026/12/bazzite-linux-gets-a-quick-fortnite-update-release-to-support-easy-anti-cheat-v2/)

*Cover photo:* Preview art from [Bazzite](https://bazzite.gg/), the Bazzite project.
