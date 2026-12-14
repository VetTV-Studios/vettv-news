---
title: "Proton-CachyOS 11.0-20261203 Adds Audio Hot-Plug, Wayland Cursor Fixes and an NVIDIA NGX Updater Option"
description: "CachyOS released Proton-CachyOS 11.0-20261203 on GitHub on Sunday, December 13, 2026. It rebases on Proton Experimental and adds PipeWire audio hot-plugging, Wayland driver fixes, FSR1 and FSR4 changes, an NVIDIA NGX updater tweak, and its first experimental LLVM-built packages."
summary: "CachyOS released Proton-CachyOS 11.0-20261203 on GitHub on Sunday, December 13, 2026. It rebases on Proton Experimental and adds PipeWire audio hot-plugging, Wayland driver fixes, FSR1 and FSR4 changes, an NVIDIA NGX updater tweak, and its first experimental LLVM-built packages."
pubDate: 2026-12-14
publishedAt: 2026-12-14T08:40:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["proton", "cachyos", "nvidia"]
offTopic: true
trending: false
draft: false
order: 3
cover: "covers/proton-cachyos-11-0-20261203-pipewire-wayland-ngx-updater.png"
sources:
  - title: "CachyOS on GitHub: proton-cachyos release cachyos-11.0-20261203-slr, Dec. 13, 2026"
    url: "https://github.com/CachyOS/proton-cachyos/releases/tag/cachyos-11.0-20261203-slr"
  - title: "GamingOnLinux: Proton-CachyOS 11.0-20261203 brings plenty of PipeWire and Wayland improvements, Dec. 14, 2026"
    url: "https://www.gamingonlinux.com/2026/12/proton-cachyos-11-0-20261203-brings-plenty-of-pipewire-and-wayland-improvements/"
  - title: "Cover photo: Steam Deck OLED playing Dave the Diver, Valve, Steam Deck press page"
    url: "https://www.steamdeck.com/en/press"
---
CachyOS published **Proton-CachyOS 11.0-20261203** on its [GitHub releases page](https://github.com/CachyOS/proton-cachyos/releases/tag/cachyos-11.0-20261203-slr) on **Sunday, December 13, 2026**. The page doesn't give a time zone, so we can't give a CT time. [GamingOnLinux](https://www.gamingonlinux.com/2026/12/proton-cachyos-11-0-20261203-brings-plenty-of-pipewire-and-wayland-improvements/) covered it early Monday.

Proton-CachyOS is a community build of Proton from the CachyOS team. It is not a Valve release, and Steam doesn't offer it in its own Proton list. You don't need CachyOS to use it: GamingOnLinux calls it "just another build of Proton with various enhancements."

## What changed

The release rebases on Valve's Proton Experimental build `experimental-11.0-20261203b`. Beyond that, most of the work is audio:

- **PipeWire:** "Plug and unplug audio devices while a game runs," and "Games follow when you change the default output or input." It also "Fixed audio timing breaking after about 25 hours of uptime."
- **Spatial audio:** "3D sound on headphones through Steam Audio." Set `PROTON_SPATIAL_SOUND=1` to turn it on.
- **XAudio2, DirectSound and waveOut:** "Games now notice a lost audio device, like on Windows."
- **Wayland driver:** "support for animated cursors and fixing keyboard layout issues."
- **FSR1:** fixes for black screens on Mesa, and the option to "add RCAS sharpening at native resolution when FSR1 is enabled."
- **FSR4:** a custom DLL can be loaded with `PROTON_FSR4_UPGRADE=/path/to/alternate/amdxcffx64.dll`.
- **Unity games:** "Re-introduced a fix for memory leaks in Unity games."
- **Components:** updated d7vk, dxvk-sarek, vkd3d-low-latency and protonfixes. The release also "Removed the custom prefix version which caused error messages."

This is also the first Proton-CachyOS release with packages built using the LLVM toolchain, marked with an `-llvm` suffix. The release notes label those builds experimental, so use the regular packages unless you want to test.

## For NVIDIA laptops on Bazzite

One change matters for NVIDIA owners, including Vet's MSI laptop with an RTX 3050 running Bazzite. The release notes say "`PROTON_ENABLE_NGX_UPDATER` is the equivalent of `PROTON_DLSS_UPGRADE` but backed by the NVidia driver." This release will "Apply the needed `DXVK_NVAPI_DRS_SETTINGS` configuration" when that option is used, and "This option will also upgrade Streamline for the games that use it." In other words, DLSS upgrades go through NVIDIA's own driver mechanism instead of Proton swapping files itself. The notes don't promise any performance gains, and we haven't tested it.

The release page has no install instructions. Proton-CachyOS is a custom Proton build, so it goes in Steam's `compatibilitytools.d` folder like GE-Proton, and then you pick it under a game's **Properties > Compatibility**. If a game breaks, switch back to Proton Experimental. GE-Proton users should know that, as of Monday morning, GE-Proton11-18 was still marked "bugged, do not use" with no hotfix posted.

*Sources: [Proton-CachyOS 11.0-20261203 release on GitHub](https://github.com/CachyOS/proton-cachyos/releases/tag/cachyos-11.0-20261203-slr), [GamingOnLinux](https://www.gamingonlinux.com/2026/12/proton-cachyos-11-0-20261203-brings-plenty-of-pipewire-and-wayland-improvements/).*

*Cover photo:* Steam Deck OLED playing Dave the Diver, Valve, [Steam Deck press page](https://www.steamdeck.com/en/press).
