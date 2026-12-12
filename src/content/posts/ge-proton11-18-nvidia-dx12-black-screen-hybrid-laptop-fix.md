---
title: "GE-Proton11-18 Fixes Black DX12 Scenes on NVIDIA and a Hybrid-Laptop Compositor Crash"
description: "GloriousEggroll published GE-Proton11-18 on Saturday, December 12, at about 5:06 a.m. CT. It switches off a Vulkan descriptor-heap path on NVIDIA's proprietary driver that left DX12 games showing only the HUD, stops Wine-Wayland windows on a laptop's discrete GPU from crashing the compositor, and adds DualShock 4, DualSense and FSR 4 frame-generation fixes."
summary: "GloriousEggroll published GE-Proton11-18 on Saturday, December 12, at about 5:06 a.m. CT. It switches off a Vulkan descriptor-heap path on NVIDIA's proprietary driver that left DX12 games showing only the HUD, stops Wine-Wayland windows on a laptop's discrete GPU from crashing the compositor, and adds DualShock 4, DualSense and FSR 4 frame-generation fixes."
pubDate: 2026-12-12
publishedAt: 2026-12-12T08:30:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["ge-proton", "proton", "nvidia"]
offTopic: true
trending: false
draft: false
order: 3
cover: "covers/ge-proton11-18-nvidia-dx12-black-screen-hybrid-laptop-fix.png"
sources:
  - title: "GitHub: GE-Proton11-18 release notes, Dec. 12, 2026, about 5:06 a.m. CT (11:06 UTC)"
    url: "https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-18"
  - title: "GitHub: GE-Proton11-17 release notes, Dec. 6, 2026"
    url: "https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-17"
  - title: "SteamDeckHQ: GE-Proton 11-18 Releases With Vermintide 2 And Frosthaven Fixes, Dec. 12, 2026"
    url: "https://steamdeckhq.com/news/ge-proton-11-18-releases-vermintide-2-fixes/"
  - title: "Cover photo: Steam Deck OLED press image (Sackboy), Valve, Steam Deck press page"
    url: "https://www.steamdeck.com/en/press"
---
GloriousEggroll published [GE-Proton11-18](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-18) on GitHub on **Saturday, December 12, at about 5:06 a.m. CT** (11:06 UTC). GE-Proton is the community build of Valve's Proton with extra patches for running Windows games on Linux, SteamOS and Bazzite. It is not an official Valve release.

It follows [GE-Proton11-17](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-17) from December 6. Two fixes stand out for NVIDIA users, and both apply to RTX laptops running Bazzite.

## NVIDIA: black DX12 scenes

The notes say vkd3d-proton's use of `VK_EXT_descriptor_heap` "is now off on NVIDIA's proprietary driver" because "it caused black scenes with only the HUD visible in DX12 games." If a DX12 game rendered only its HUD on your NVIDIA card with 11-17, try 11-18. The notes give `PROTON_VKD3D_DESCRIPTOR_HEAP=1` as a launch option to turn the path back on for testing.

## Hybrid-GPU laptops on Wine-Wayland

On laptops with two GPUs, the notes say "windows rendered on the discrete GPU no longer crash the compositor" under Wine-Wayland. The example given is GNOME crashing when Autodesk Fusion opened a drawing (issue #1112). This is the setup on an Intel or AMD laptop with an NVIDIA GPU, so it covers machines like an MSI RTX 3050 laptop on Bazzite.

## Components

- **Wine** moves to Valve's bleeding-edge tree from December 11. The notes say it includes a GStreamer caps leak fix and a Metro Redux shared-fence workaround.
- **DXVK** moves to v3.2.1-8-g167f9de1. **D7VK** moves to v3.2.1-122-g74eb356e1, with DirectDraw and Direct3D 3–7 fixes for display modes, viewports, gamma and color keying.
- **vkd3d-proton** moves to v3.2-1-g91320c71, which disables UAV compression for *007 First Light*. **vkd3d** and **FEX** are also updated.
- vrclient now supports OpenVR SDK v2.18.4.

## Controllers

- DualShock 4 over Bluetooth: rumble no longer turns the lightbar off. The notes give *Diablo IV* as the example (#1106).
- DualSense haptics over USB are enabled for *Resident Evil Requiem* (#1102).
- XInput no longer stalls on reconnected controllers, and a new opt-in `PROTON_XINPUT_ASYNC_POLL=1` is added.
- Lock-key states sync when a window gets focus, which fixes NumLock breaking control-group double-taps in *StarCraft II*.

## Rendering, video and windowing

- FSR 4 ML frame generation now works with the default Windows 10 prefix. Per the notes, only AMD's frame-generation provider is told it runs on Windows 11 (*The Witcher 3*, *Crimson Desert*, #1103).
- `FSR4_MODEL=int8` no longer disables ML frame generation on GPUs that use the emulated FP8 path (#1103).
- On Wine-Wayland, the Steam overlay and MangoHud stay at screen resolution in low-resolution Vulkan games. `WINE_DISABLE_VULKAN_FULLSCREEN_HACK=1` restores the old behavior.
- Video fixes for *Frosthaven* hero videos, *Night Trap: 25th Anniversary Edition*, and Unity VideoPlayer games that went black after about 15 seconds.
- *Vermintide 2*'s launcher window and *Gabriel Knight 3*'s intro videos and menus are fixed.

## Other changes

- Ubisoft Connect closes after the game exits when a game is launched with a `uplay://` link.
- SteamVR no longer starts with Steam when the Steam Linux Runtime imports the host's OpenXR runtime.
- The new-style file dialog gains an editable address box, New folder and View buttons.
- Protonfixes added for the STOVE launcher and for *Faaast Penguin* on the Epic Games Store.

## Getting it

Download it from the [GitHub release page](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-18). Extract the tarball into Steam's `compatibilitytools.d` folder, or install it with ProtonUp-Qt or ProtonPlus. Restart Steam and pick GE-Proton11-18 per game or as the default. Keep 11-17 installed in case a game regresses.

*Sources:* [GitHub: GE-Proton11-18 release notes, Dec. 12, 2026, about 5:06 a.m. CT](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-18), [GitHub: GE-Proton11-17 release notes](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-17), [SteamDeckHQ](https://steamdeckhq.com/news/ge-proton-11-18-releases-vermintide-2-fixes/)

*Cover photo:* Steam Deck OLED press image from [Valve's Steam Deck press page](https://www.steamdeck.com/en/press). Cropped and overlaid with the VetTV News logo and headline.
