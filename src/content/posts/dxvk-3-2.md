---
title: "DXVK 3.2 Adds Steadier Frame Pacing, a Reflex Rewrite, and Better VRAM Eviction"
description: "DXVK 3.2, published November 26, can use VK_EXT_present_timing for more consistent frame pacing when VSync is on and you are on a recent gamescope build or a Wayland-enabled Proton such as GE-Proton. The notes also rewrite Reflex, improving cases where some games were locked at 10 FPS, and they recommend NVIDIA driver 620.70.06 or newer."
summary: "DXVK 3.2, published November 26, can use VK_EXT_present_timing for more consistent frame pacing when VSync is on and you are on a recent gamescope build or a Wayland-enabled Proton such as GE-Proton. The notes also rewrite Reflex, improving cases where some games were locked at 10 FPS, and they recommend NVIDIA driver 620.70.06 or newer."
pubDate: 2026-11-30
publishedAt: 2026-11-30T08:24:04-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["dxvk", "proton", "linux-gaming"]
offTopic: true
trending: false
draft: false
featured: false
cover: "covers/dxvk-3-2.png"
sources:
  - title: "GitHub: DXVK 3.2 release notes, published Nov. 26, 2026, 10:01 a.m. CT"
    url: "https://github.com/doitsujin/dxvk/releases/tag/v3.2"
  - title: "GamingOnLinux: DXVK 3.2, Nov. 26, 2026"
    url: "https://www.gamingonlinux.com/2026/11/dxvk-3-2-brings-improvements-for-frame-pacing-nvidia-reflex-vram-eviction-logic-and-more/"
  - title: "VetTV News: GE-Proton11-15"
    url: "https://news.vettvstudios.com/posts/ge-proton11-15-release/"
  - title: "Cover: photograph of an ASUS ROG Strix GeForce RTX 4090 by Benlisquare, CC BY-SA 4.0, via Wikimedia Commons"
    url: "https://commons.wikimedia.org/wiki/File:Asus_Strix_RTX_4090.jpg"
source: "Article Desk: dxvk-3-2.md"
---
[DXVK 3.2](https://github.com/doitsujin/dxvk/releases/tag/v3.2) was published on November 26 at 10:01 a.m. CT (4:01 p.m. UTC). DXVK is the Vulkan-based translation layer that most Proton and Wine setups use to run Direct3D 8, 9, 10, and 11 games. The notes lead with steadier frame pacing, a rewritten Reflex implementation, and improved VRAM eviction. [GE-Proton11-15](/posts/ge-proton11-15-release/), published two days later, ships this release.

## Present timing

"If sufficiently supported by the compositor and graphics driver, `VK_EXT_present_timing` can now be used to achieve more consistent frame pacing" when a game runs "in full-screen mode with a non-native refresh rate," or when "Using the built-in frame rate limiter via the `dxvk.maxFrameRate` config option." Because "we cannot perform mode switches on Wayland, we have to emulate the lower refresh rate."

"Vertical synchronization **must** be enabled for this to work in all cases." The feature "**requires** using either a recent Gamescope build with `ENABLE_GAMESCOPE_WSI=1`, or a Wayland-enabled Proton build (e.g. Proton-GE) on top of a Wayland compositor with support for the `commit-timing-v1` protocol." The notes say "Upstream `winewayland` currently does not work properly on all setups, and XWayland as well as Windows do not sufficiently support timing."

For games that already cap themselves, "it may be useful to manually set e.g. `DXVK_CONFIG="dxvk.maxFrameRate=60"` for consistent pacing on higher-refresh displays."

## Reflex rewrite and a driver recommendation

The notes say they "Rewrote and simplified the Reflex implementation. This fixes issues with some games being locked to 10 FPS with Reflex enabled." They add: "Using at least driver version **620.70.06** is recommended to avoid frame pacing issues in some games." That version is a recommendation, not a requirement.

## VRAM, HDR, VR, and other changes

"Improved VRAM eviction logic. This should help performance in various games on VRAM-constained setups. (PR #6006)." An update to `libdisplay-info` is "in order to fix HDR detection on some devices, such as the ROG Ally." The notes also "Fixed various long-standing VR issues that could occationally lead to stale images being presented."

`VK_EXT_descriptor_heap` is "Disabled ... on AMD's Windows driver due to reported issues. (#5837)." The notes warn: "This will considerably regress CPU-bound performance on RDNA3/4 GPUs. Users can manually re-enable the feature via `dxvk.conf` for games where it works."

Other changes include improved D3D11 resource uploads "in order to reduce stuttering in some cases," support for "D3D11 target-independent rasterization with single-sampled render targets" on drivers that support `VK_NV_framebuffer_mixed_samples`, and fixes for stale DXGI back buffers "when using incremental presentation. (#5919)."

## Game fixes

- **7 Days to Die:** "Fixed intermittent stuttering on weaker GPUs."
- **Aniimo:** "Fixed shader compiler crash when loading into the game."
- **Deadlock:** "Worked around a GPU hang on Nvidia when using certain hero abilities."
- **Fallout New Vegas:** "Changed GPU override so that not all GPUs are reported as a Radeon 6700 XT."
- **Quantum Break:** "Fixed regression that would cause visual artifacts with specific render resolutions."
- **Sid Meier's Pirates!:** "Fixed broken color space conversion with some D3D9 video formats. (#6007)."
- **Supreme Commander: Forged Alliance:** "Added D3D9 Multihead support for multi-monitor setups. (PR #6024)."
- **Ridiculous Space Battles:** "Fixed point size calculation for particles."

The 3.2 source archive is on the [GitHub release page](https://github.com/doitsujin/dxvk/releases/tag/v3.2). Most Steam and Proton users will get this version through a Proton or GE-Proton update rather than installing the archive by hand.

*Sources:* [GitHub: DXVK 3.2 release notes, published Nov. 26, 2026, 10:01 a.m. CT](https://github.com/doitsujin/dxvk/releases/tag/v3.2), [GamingOnLinux: DXVK 3.2, Nov. 26, 2026](https://www.gamingonlinux.com/2026/11/dxvk-3-2-brings-improvements-for-frame-pacing-nvidia-reflex-vram-eviction-logic-and-more/), [VetTV News: GE-Proton11-15](/posts/ge-proton11-15-release/), [Cover: photograph of an ASUS ROG Strix GeForce RTX 4090 by Benlisquare, CC BY-SA 4.0, via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Asus_Strix_RTX_4090.jpg)

*Cover:* Photograph of an ASUS ROG Strix GeForce RTX 4090 by [Benlisquare](https://commons.wikimedia.org/wiki/User:Benlisquare), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Asus_Strix_RTX_4090.jpg). Cropped and overlaid with the VetTV News logo and headline.
