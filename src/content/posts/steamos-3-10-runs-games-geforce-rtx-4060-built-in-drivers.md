---
title: "SteamOS 3.10 Preview Now Runs Games on GeForce RTX 4060 Using Built-In Open-Source Drivers"
description: "Community testing shows Valve's SteamOS 3.10 Preview running modern PC games like THE FINALS at up to 160 FPS on an NVIDIA GeForce RTX 4060 using built-in Nouveau and Mesa NVK drivers — no manual driver install required."
summary: "Community testing shows Valve's SteamOS 3.10 Preview running modern PC games like THE FINALS at up to 160 FPS on an NVIDIA GeForce RTX 4060 using built-in Nouveau and Mesa NVK drivers — no manual driver install required."
pubDate: 2026-12-22
publishedAt: 2026-12-22T15:28:00-06:00
author: "VetTV News Tech Team"
category: tech
type: news
tags: ["steamos", "nvidia", "rtx-4060", "linux", "linux-gaming", "nvk", "mesa", "valve"]
offTopic: false
featured: true
trending: true
draft: false
cover: "covers/steamos-3-10-runs-games-geforce-rtx-4060-built-in-drivers.png"
sources:
  - title: "Reddit r/SteamOS (u/Complex_Aide4242): Nvidia working on SteamOS with built-in drivers (no hacky workarounds)"
    url: "https://www.reddit.com/r/SteamOS/comments/1yorckf/nvidia_working_on_steamos_with_builtin_drivers_no/"
  - title: "VideoCardz: SteamOS 3.10 now runs games on GeForce RTX 4060 without additional drivers"
    url: "https://videocardz.com/newz/steamos-3-10-now-runs-games-on-geforce-rtx-4060-without-additional-drivers"
  - title: "Valve SteamOS News: SteamOS 3.10.0 Preview Release Notes (Nov. 13, 2026)"
    url: "https://store.steampowered.com/news/app/1675200/view/687522235410285333"
  - title: "NVIDIA Official GeForce RTX 4060 Family Press Page"
    url: "https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4060-4060ti/"
  - title: "Wikimedia Commons (Daisuke Murase, CC BY-SA 2.0): 4K Linux desktop on Steam Deck"
    url: "https://commons.wikimedia.org/wiki/File:4K_Linux_desktop_on_Steam_Deck.jpg"
---

For years, anyone hoping to run Valve's official SteamOS on a desktop PC powered by an NVIDIA GeForce graphics card hit an immediate brick wall: SteamOS was engineered around AMD's open-source Linux driver stack, leaving NVIDIA owners to rely on community-maintained alternatives like Bazzite or CachyOS. New real-world testing on **SteamOS 3.10 Preview** shows that wall is finally coming down.

In a hands-on test shared on [r/SteamOS by user `u/Complex_Aide4242`](https://www.reddit.com/r/SteamOS/comments/1yorckf/nvidia_working_on_steamos_with_builtin_drivers_no/) and highlighted by [VideoCardz](https://videocardz.com/newz/steamos-3-10-now-runs-games-on-geforce-rtx-4060-without-additional-drivers), **SteamOS 3.10 Preview** booted and ran demanding modern PC games on an **NVIDIA GeForce RTX 4060** using **only the operating system's built-in open-source drivers** — the **Nouveau** kernel driver paired with **Mesa's NVK Vulkan driver** — without installing separate proprietary NVIDIA driver packages or resorting to third-party kernel patches.

---

## Up to 160 FPS in THE FINALS on Built-In NVK Drivers

The most striking takeaway from the test isn't merely that an RTX 4060 displays a desktop under SteamOS 3.10 — it's how close the open-source Vulkan stack already comes to NVIDIA's standard Linux driver:

- ***THE FINALS*:** Delivered **140 to 160 FPS** on SteamOS 3.10's built-in **NVK** Vulkan driver, compared to **150 to 175 FPS** using NVIDIA's own Linux drivers on the same hardware.
- **Overall Performance Estimate:** Across testing, `u/Complex_Aide4242` estimated open-source NVK gaming performance at roughly **70% to 90%** of NVIDIA's standard Linux driver depending on the title (no direct Windows comparison was benchmarked).
- **Experimental Upscaling (DLSS vs. FSR 3):** Experimental **DLSS** support functioned in ***Cities: Skylines II*** with frame rates comparable to **FSR 3**, though the tester could not get DLSS working inside *THE FINALS*.

| Test Metric | SteamOS 3.10 Built-In (Nouveau + Mesa NVK) | NVIDIA Standard Linux Driver |
| --- | --- | --- |
| ***THE FINALS*** | **140–160 FPS** | 150–175 FPS |
| **Estimated Overall Performance** | **~70%–90%** of proprietary Linux driver | 100% baseline |
| **Experimental DLSS** | Working in *Cities: Skylines II* (comparable to FSR 3); not working in *THE FINALS* | Full driver support |
| **Extra Driver Install Needed** | **None** (ships inside SteamOS 3.10 Preview) | Separate driver package required |

![NVIDIA GeForce RTX 4060 family graphics card press render](/images/steamos-3-10-rtx-4060/nvidia-rtx-4060-family.jpg)
*The GeForce RTX 4060 (Ada Lovelace) benefits from SteamOS 3.10's updated Linux 7.3 kernel, Mesa NVK Vulkan stack, and newly enabled Mesh Shader support for Turing and newer GPUs. Image: [NVIDIA GeForce RTX 4060 Family Press Page](https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4060-4060ti/).*

---

## Why an SSD Swap Is Still Required — and What's Still Broken

Before GeForce owners rush to wipe their Windows drives, `u/Complex_Aide4242`'s setup notes underline that SteamOS 3.10 on NVIDIA is still an **early Preview milestone**, not a turnkey consumer installer:

1. **The Public Recovery Image Is Still Behind:** Valve's current downloadable **SteamOS 3.8 installation image** does not have the required NVIDIA kernel driver enabled out of the box. To get around that, the tester installed SteamOS on a laptop with Intel graphics, switched the OS to the **SteamOS 3.10 Preview** channel, and then moved the SSD into the RTX 4060 desktop PC.
2. **Power & Clock Management Bugs Remain:** The tester reported ongoing issues with **sleep**, **hibernation**, and **GPU clock management** — critical pieces for a living-room or handheld-style experience where instant resume and predictable power curves matter.
3. **No Official Release Date Yet:** While GeForce gaming now works using drivers distributed directly inside SteamOS, Valve has not announced a timeline for official public NVIDIA desktop support or an updated universal installer image.

---

## How Valve Quietly Built Toward Native NVIDIA Support

This milestone didn't happen overnight. Back in September 2026, Valve enabled NVIDIA graphics drivers inside the main SteamOS development tree while working with NVIDIA to improve compatibility and close the performance gap with NVIDIA's proprietary Linux stack.

Then, in November's official **[SteamOS 3.10.0 Preview](/posts/steamos-3-10-0-preview-plasma-6-8-kernel-7-3/)** ([Valve release notes](https://store.steampowered.com/news/app/1675200/view/687522235410285333)), Valve rebased SteamOS onto **Linux kernel 7.3** and **KDE Plasma 6.8.2** — and quietly slipped an explicit NVIDIA graphics section into the changelog:

- **"General stability and performance improvements"** on NVIDIA hardware
- **"Added support for Mesh Shaders on Turing and newer"** (covering RTX 20-series, RTX 30-series, RTX 40-series including the RTX 4060, and newer architectures)
- Fixes for rendering corruption in ***Shadow of the Tomb Raider*** and ***The Surge 2***

![Steam Deck connected to a 4K external monitor running Arch Linux desktop mode](/images/steamos-3-10-rtx-4060/steamos-linux-desktop.jpg)
*SteamOS's immutable Arch Linux foundation favors in-tree open-source Mesa and kernel graphics drivers that update atomically alongside the OS. Photo: Daisuke Murase via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:4K_Linux_desktop_on_Steam_Deck.jpg) (CC BY-SA 2.0).*

---

## Why Nouveau + Mesa NVK Matters for Desktop SteamOS

From an architectural standpoint, running GeForce cards via **Nouveau + Mesa NVK** (and eventually Linux's newer Rust-based **Nova** kernel driver) solves Valve's biggest long-term headache with immutable operating systems.

Because SteamOS ships as a read-only, atomically updated system image, shipping out-of-tree proprietary kernel modules creates fragile upgrade paths and licensing friction. AMD's RADV and Intel's ANV live directly inside upstream Mesa and the Linux kernel, letting Valve ship seamless OS updates to millions of devices. Bringing NVIDIA's open-source Mesa NVK stack to **70–90% of proprietary speed** — with mesh shaders already online — is the exact technical bridge Valve needs if it plans to offer a general-purpose desktop SteamOS release in 2027 without splitting its OS images.

For now, desktop NVIDIA gamers who want a polished console-like Linux experience today are still better served by mature NVIDIA-ready distributions — or checking out our [Linux Mint 27 "Adrien" review and PC gaming setup guide](/posts/linux-mint-27-adrien-review-gaming-setup-verdict/) for a traditional desktop workflow. But for the first time, **official SteamOS running modern games on a GeForce RTX 4060 with zero extra drivers is no longer theoretical — it's already happening.**
