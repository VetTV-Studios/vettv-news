---
title: "Bazzite Stable 45.20261205 Brings NVIDIA 620.85.02 and Narrows the Anti-Cheat Handheld Block"
description: "Bazzite's developers published stable build 45.20261205 on the evening of Dec. 4, 2026, CT. It moves NVIDIA images to driver 620.85.02, updates the NVIDIA LTS driver to 580.196.11 and the kernel to 7.3.6-ogc4.1, and limits the check-anticheat kernel-argument block to handhelds that need RyzenAdj."
summary: "Bazzite's developers published stable build 45.20261205 on the evening of Dec. 4, 2026, CT. It moves NVIDIA images to driver 620.85.02, updates the NVIDIA LTS driver to 580.196.11 and the kernel to 7.3.6-ogc4.1, and limits the check-anticheat kernel-argument block to handhelds that need RyzenAdj."
pubDate: 2026-12-05
publishedAt: 2026-12-05T08:55:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["bazzite", "nvidia", "easy-anti-cheat"]
offTopic: true
trending: false
draft: false
cover: "covers/bazzite-45-20261205-nvidia-620-85-02-stable.png"
sources:
  - title: "ublue-os/bazzite: Release 45.20261205 Stable, Dec. 4, 2026 (evening CT)"
    url: "https://github.com/ublue-os/bazzite/releases/tag/45.20261205"
  - title: "ublue-os/bazzite PR #6493: Only block handhelds that required RyzenAdj in check-anticheat"
    url: "https://github.com/ublue-os/bazzite/pull/6493"
  - title: "ublue-os/bazzite commit ce94012: Use RYZENADJ_HANDHELD flag globally"
    url: "https://github.com/ublue-os/bazzite/commit/ce94012"
  - title: "ublue-os/bazzite PR #6490: AC3 surround fix"
    url: "https://github.com/ublue-os/bazzite/pull/6490"
  - title: "NVIDIA download server: Linux x86_64 driver 620.85.02 files, posted Nov. 29, 2026"
    url: "https://download.nvidia.com/XFree86/Linux-x86_64/620.85.02/"
  - title: "Cover photo: Bazzite preview art, Bazzite project"
    url: "https://bazzite.gg/"
---
Bazzite's developers published stable build [45.20261205](https://github.com/ublue-os/bazzite/releases/tag/45.20261205) on the evening of Friday, December 4, CT. GitHub's timestamp is 01:40 UTC on December 5. It's the second stable release in two days, after the December 3 "Fortnite Update" (45.20261203). The project hasn't posted a forum announcement for it. The details below come from the release's changelog.

## NVIDIA images get 620.85.02

The NVIDIA change is the one that matters most for laptops. According to the package table:

- **NVIDIA Open:** 620.73.04-2 → **620.85.02-1**
- **kmod-nvidia** (NVIDIA images): 620.73.04-1 → **620.85.02-2**
- **NVIDIA LTS:** 580.196.07-1 → **580.196.11-1**. The LTS image's kernel stays at 6.18.64-ogc1.1.

Bazzite's previous stable build was still on 620.73.04. That means the 620.85.02 Linux driver, whose files NVIDIA [posted on November 29](https://download.nvidia.com/XFree86/Linux-x86_64/620.85.02/), has now reached Bazzite's stable channel. On an NVIDIA laptop such as an MSI with an RTX 3050 running a Bazzite NVIDIA image, the normal update brings the new driver. Neither Bazzite's notes nor the commits name a laptop or hybrid-graphics fix. NVIDIA posted the driver without a detailed changelog, so there's no official list of what 620.85.02 fixes. The release doesn't change the bazzite-deck-nvidia image specifically.

## Other changes

- **Kernel:** 7.3.6-ogc3.1 → **7.3.6-ogc4.1**
- **KDE Plasma:** 6.8.3 → 6.8.4
- **uupd** (the updater): 1.5.9 → 1.5.10
- **Anti-cheat check:** [PR #6493](https://github.com/ublue-os/bazzite/pull/6493), "Only block handhelds that required RyzenAdj in check-anticheat," narrows which devices `ujust check-anticheat` refuses to set kernel arguments on. A follow-up commit, [ce94012](https://github.com/ublue-os/bazzite/commit/ce94012), uses a `RYZENADJ_HANDHELD` flag for that decision instead of a separate hardware-detection script. The warning still explains that kernel lockdown would interfere with RyzenAdj TDP control. The changes don't list which handheld models are affected.
- **Audio:** [PR #6490](https://github.com/ublue-os/bazzite/pull/6490) fixes AC3 surround output so it no longer picks a format the a52 plugin can't open.

Mesa stays at **26.3.1** and Gamescope at 3.17.0. Systems on the stable branch get the build through the normal Bazzite update. Run `ujust update` or wait for the automatic update, then reboot.

*Sources:* [ublue-os/bazzite: Release 45.20261205](https://github.com/ublue-os/bazzite/releases/tag/45.20261205), [PR #6493](https://github.com/ublue-os/bazzite/pull/6493), [commit ce94012](https://github.com/ublue-os/bazzite/commit/ce94012), [PR #6490](https://github.com/ublue-os/bazzite/pull/6490), [NVIDIA: Linux driver 620.85.02 files](https://download.nvidia.com/XFree86/Linux-x86_64/620.85.02/)

*Cover photo:* Preview art from [Bazzite](https://bazzite.gg/), the Bazzite project.
