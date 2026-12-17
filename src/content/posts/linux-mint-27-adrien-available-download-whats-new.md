---
title: "Linux Mint 27 'Adrien' Is Now Available for Download — Links and Everything New"
description: "Final stable ISO images for Linux Mint 27 'Adrien' (Cinnamon 6.8, Xfce 4.20, MATE 1.28) are now live on official mirrors, bringing Ubuntu 26.04 LTS, Linux kernel 7.0, Wayland support, a unified System Administration hub, and six new native XApps. Here are the verified download links and full breakdown."
summary: "Final stable ISO images for Linux Mint 27 'Adrien' (Cinnamon 6.8, Xfce 4.20, MATE 1.28) are now live on official mirrors, bringing Ubuntu 26.04 LTS, Linux kernel 7.0, Wayland support, a unified System Administration hub, and six new native XApps. Here are the verified download links and full breakdown."
pubDate: 2026-12-16
publishedAt: 2026-12-16T23:20:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["linux-mint", "linux-mint-27", "cinnamon", "linux-desktop", "ubuntu-26-04"]
offTopic: false
trending: true
draft: false
cover: "covers/linux-mint-27-adrien-available-download-whats-new.png"
sources:
  - title: "Linux Mint Official Site: New Features in Linux Mint 27 'Adrien'"
    url: "https://www.linuxmint.com/rel_adrien_whatsnew.php"
  - title: "Official Linux Mint 27 Stable Mirror (Kernel.org)"
    url: "https://mirrors.edge.kernel.org/linuxmint/stable/27/"
  - title: "Linux Mint Official Downloads & Global Mirrors"
    url: "https://www.linuxmint.com/mirrors.php"
  - title: "9to5Linux (Dec. 16, 2026): Linux Mint 27 'Adrien' Is Now Available for Download, Here's What's New"
    url: "https://9to5linux.com/linux-mint-27-adrien-is-now-available-for-download-heres-whats-new"
  - title: "Cover screenshot: Official Linux Mint 27 'Adrien' Cinnamon desktop (linuxmint.com)"
    url: "https://www.linuxmint.com/pictures/screenshots/adrien/cinnamon.png"
---

The final stable ISO images for **Linux Mint 27 "Adrien"** have arrived on the official Linux Mint download mirrors ahead of the team's formal blog announcement — marking one of the biggest structural and feature updates in the distribution's 20-year history.

Built on **Ubuntu 26.04 LTS ("Resolute Raccoon")** and powered by **Linux kernel 7.0**, Linux Mint 27 is a Long Term Support release backed by security updates through **2031**. It also inaugurates Linux Mint's shift to a **yearly, year-numbered release cadence** (retiring traditional six-month `.x` point releases) and kicks off a fresh alphabetical cycle of codenames starting back at "A."

## Download Linux Mint 27 "Adrien" (Official Links)

As is customary with Linux Mint launches, final stable ISOs sync across the official mirror network slightly ahead of the front-page update on [linuxmint.com/download.php](https://www.linuxmint.com/download.php). All three flagship 64-bit desktop editions are live right now on the official [Kernel.org Linux Mint 27 stable mirror](https://mirrors.edge.kernel.org/linuxmint/stable/27/) (where you can also grab `sha256sum.txt` and `sha256sum.txt.gpg` to verify your image before flashing):

- **Cinnamon 6.8 Edition (64-bit):** [linuxmint-27-cinnamon-64bit.iso](https://mirrors.edge.kernel.org/linuxmint/stable/27/linuxmint-27-cinnamon-64bit.iso)
- **Xfce 4.20 Edition (64-bit):** [linuxmint-27-xfce-64bit.iso](https://mirrors.edge.kernel.org/linuxmint/stable/27/linuxmint-27-xfce-64bit.iso)
- **MATE 1.28 Edition (64-bit):** [linuxmint-27-mate-64bit.iso](https://mirrors.edge.kernel.org/linuxmint/stable/27/linuxmint-27-mate-64bit.iso)
- **Other Regions & Official Mirror List:** [linuxmint.com/mirrors.php](https://www.linuxmint.com/mirrors.php)

Existing Linux Mint 22.3 "Zena" users waiting for an in-place upgrade path should hold off until the Linux Mint team publishes its official release blog post and upgrade instructions on [blog.linuxmint.com](https://blog.linuxmint.com/).

## What's New in Linux Mint 27 "Adrien"

According to the official [New Features in Linux Mint 27 "Adrien"](https://www.linuxmint.com/rel_adrien_whatsnew.php) documentation and reporting from [9to5Linux](https://9to5linux.com/linux-mint-27-adrien-is-now-available-for-download-heres-whats-new), the release overhauls both the core desktop and Mint's bundled app lineup:

### 1. Cinnamon 6.8, Full Wayland Support & Nemo Previews
- **Wayland Graduates:** Cinnamon 6.8 brings full Wayland session support alongside smooth one-to-one touchpad gestures and a refreshed screensaver and login screen with improved fingerprint authentication.
- **File Manager & Applets:** The Nemo file manager gains a built-in **preview pane**, while the Network applet is more unified and the Sound, Window List, Grouped Window List, and Settings apps receive quality-of-life refinements.
- **Secrets & Power:** Adds support for the `oo7` Secret Service provider and exposes built-in hibernation directly through the main menu's Suspend action.

### 2. Six New Native XApps (Plus a Redesigned Library)
Linux Mint 27 debuts a major wave of homegrown XApps designed to work consistently across Cinnamon, Xfce, and MATE:

- **Clockenstein & Clocks:** A brand-new calendar app supporting local calendars, Google Calendar, and CalDAV services like Nextcloud — complete with live remote sync status reporting, read-only offline fallback, a background daemon/notification agent, Cinnamon panel integration, and an Android-inspired **Clocks** alarm app.
- **Velocitty:** A modern terminal emulator replacing legacy defaults, built with color-coded session tabs and saveable tab-layout projects.
- **Superlight:** A clean, responsive new system resource monitor.
- **Xepub:** A dedicated native EPUB eBook reader.
- **Unfold:** A streamlined new archive manager.
- **Thingy (Library):** Redesigned for cleaner document management.

### 3. Unified System Administration & New Live Installer
- **System Administration Hub:** Consolidates **User Accounts** (now supporting home directory encryption when creating new users after install, plus live webcam avatar capture), **system-wide Environment Variables** for both GUI and console sessions, and **Sleep Modes** (**Hybrid Sleep** and **Suspend-then-Hibernate**).
- **Series-Based Kernel Management:** Moved out of Update Manager into System Administration (supporting both Linux Mint and LMDE). Pick which kernel series to track and how many fallback kernels to keep, and Mint automatically cleans up older kernels weekly — with manual cleanup and history views built in.
- **Live Installer & Timeshift:** Replaces Ubuntu's legacy Ubiquity installer with Mint's **Live Installer** (already battle-tested in LMDE), and lets users temporarily pause automated snapshots in **Timeshift**.

*Sources: [Linux Mint Official New Features (`rel_adrien_whatsnew.php`)](https://www.linuxmint.com/rel_adrien_whatsnew.php), [Kernel.org Official Linux Mint 27 Mirror](https://mirrors.edge.kernel.org/linuxmint/stable/27/), [Linux Mint Official Mirrors](https://www.linuxmint.com/mirrors.php), and [9to5Linux](https://9to5linux.com/linux-mint-27-adrien-is-now-available-for-download-heres-whats-new).*

*Cover screenshot: Official Linux Mint 27 "Adrien" Cinnamon desktop, via [linuxmint.com](https://www.linuxmint.com/rel_adrien_whatsnew.php).*
