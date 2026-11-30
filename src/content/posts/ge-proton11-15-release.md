---
title: "GE-Proton11-15 Lands With DXVK 3.2 and a Batch of DualSense and Wayland Fixes"
description: "GloriousEggroll published GE-Proton11-15 late in the evening of November 28, Central Time. The community Proton build ships DXVK 3.2 and fixes DualSense issues in God of War, Ragnarök, Death Stranding Director's Cut, and PRAGMATA, plus Guild Wars 2's blank launcher. Valve also updated Proton Experimental on November 27, the first changelog since November 13."
summary: "GloriousEggroll published GE-Proton11-15 late in the evening of November 28, Central Time. The community Proton build ships DXVK 3.2 and fixes DualSense issues in God of War, Ragnarök, Death Stranding Director's Cut, and PRAGMATA, plus Guild Wars 2's blank launcher. Valve also updated Proton Experimental on November 27, the first changelog since November 13."
pubDate: 2026-11-30
publishedAt: 2026-11-30T08:24:04-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["ge-proton", "proton", "linux-gaming"]
offTopic: true
trending: false
draft: false
featured: true
cover: "covers/ge-proton11-15-release.png"
sources:
  - title: "GitHub: GE-Proton11-15 release notes, published late evening Nov. 28, 2026 CT (Nov. 29, 5:11 a.m. UTC)"
    url: "https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-15"
  - title: "ValveSoftware/Proton wiki changelog, as of Nov. 27, 2026"
    url: "https://github.com/ValveSoftware/Proton/wiki/Changelog"
  - title: "GamingOnLinux: GE-Proton 11-15, Nov. 30, 2026"
    url: "https://www.gamingonlinux.com/2026/11/ge-proton-11-15-out-with-dxvk-v3-2-and-numerous-bug-fixes-for-windows-games-on-steamos-linux/"
  - title: "GamingOnLinux: Proton Experimental update, Nov. 27, 2026"
    url: "https://www.gamingonlinux.com/2026/11/proton-experimental-updated-with-fixes-for-strange-brigade-fbc-firebreak-terminator-dark-fate-defiance-and-more/"
  - title: "VetTV News: GE-Proton11-13"
    url: "https://news.vettvstudios.com/posts/ge-proton11-13-release/"
  - title: "VetTV News: Proton Experimental as of Nov. 13, 2026"
    url: "https://news.vettvstudios.com/posts/proton-experimental-nov-13-dwproton-11-0-17/"
  - title: "Cover: official Steam Deck OLED press image from Valve"
    url: "https://www.steamdeck.com/en/press"
source: "Article Desk: ge-proton11-15-release.md"
---
GloriousEggroll published [GE-Proton11-15](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-15) late in the evening of November 28, Central Time. The GitHub release is timestamped November 29 at 5:11 a.m. UTC (11:11 p.m. CT on November 28). GE-Proton is the community build of Valve's Proton compatibility layer, with extra patches for running Windows games on Linux. The notes are headed "Changes since GE-Proton11-14." This follows our earlier coverage of [GE-Proton11-13](/posts/ge-proton11-13-release/). The build ships [DXVK 3.2](/posts/dxvk-3-2/), and it includes a long list of DualSense, Wayland, and video-playback fixes. Some items in the notes are marked as not yet tested in the affected game; those are called out below.

## Component updates

- **Wine** is updated to a bleeding-edge snapshot dated November 28.
- **DXVK** is updated to v3.2. vkd3d-proton, vkd3d, dxvk-nvapi, and FEX move to their latest upstream commits, and protonfixes is updated.
- **dxbc-spirv**, in both DXVK and vkd3d-proton, adds "upstream's fix for shaders that never finished compiling, which made Black Desert hang when joining a server or swapping characters in DX11 and DX12 (#1008)." The notes say this is "Confirmed in game."

## Controllers

The notes lead with Sony pads over Bluetooth:

- **God of War (2018):** "held buttons no longer drop out with Bluetooth DualShock 4 and DualSense controllers. The DualShock 4 frame counter now advances over Bluetooth, and late Bluetooth reports are repeated (#1003)." `PROTON_SONY_BT_STEADY_REPORTS=0` turns off the report repeating.
- **God of War Ragnarök:** "both analog sticks work again with a DualSense (#1004)."
- **Watch_Dogs 2:** "controllers now use native Sony input, showing the DualSense to the game as a DualShock 4 (#1011)."
- **PRAGMATA:** "DualSense haptics now work by default (USB audio entries, Windows-style device names, no automatic XInput slot) (#1015)."
- **Death Stranding: Director's Cut:** "DualSense HD haptics over Bluetooth no longer fall back to classic rumble (#1025)."
- **Microsoft GameInput**, including Gears of War: E-Day and other GDK games: "Wine fixes so its HID controller support can work." `WINE_GAMEINPUT_HIDE_WINE=1` "optionally hides Wine from the GameInput redistributable." The notes say "this does NOT fix rumble or haptics yet."

`PROTON_SONY_DUALSENSE_AS_DUALSHOCK4=0` "now overrides the per-game DualSense-as-DualShock 4 default."

## Steam Overlay, Wayland, and windowing

"The Steam overlay now works in games without the Steam API, such as Star Wars Galactic Battlegrounds, on X11 and Wine-Wayland." On Wine-Wayland, "key and mouse button releases now get through while the overlay is open, so Tab no longer stays held after Shift+Tab (#1012)." The notes add that "The original Sea Power report is still to be confirmed."

- **Guild Wars 2 launcher:** "no longer blank when a compositor rule maximizes it (#1007)."
- **Warhammer Survivors:** "no longer slows down and lags after Alt+Tab in exclusive fullscreen (#1002)."
- A hang on exit "when they destroy a Vulkan swapchain during shutdown, as Skyrim SE does (#1023)," is "Verified with a test program; not yet tested in Skyrim SE."
- New Wine-Wayland windows "start at their output's scale." The notes say this "targets the Warframe borderless crop at fractional scaling (#975), and is not yet tested in game."

Other Wayland and windowing items include Star Wars Galactic Battlegrounds no longer quitting with "Could not initialize graphics system" on Wine-Wayland, an Age of Wonders save-load crash fix, Lords of Magic refresh-rate and edge-scrolling fixes (#1006), uppercase hotkey labels again in StarCraft II and Company of Heroes 2 (#1027), and a Ducati World Championship minimize-and-restore crash fix.

## Video, rendering, and HDR

A built-in Indeo 3 and 5 decoder now plays those videos in Age of Wonders, Star Wars Galactic Battlegrounds, and Ducati World Championship, so those games "no longer need `icodecs`." A Microsoft MPEG-4 Video for Windows decoder covers MS-MPEG4 AVIs such as Powerboat GT's (#1005). Close Combat videos now play. "Ys VIII: the WMV opening no longer uses up memory (#1018)." "Five Hearts Under One Roof: cutscenes now play with sound," and the notes say that fix is "Verified in game."

On the rendering side, "The HDR colorspace layer now loads for games launched from Steam, so the Steam overlay shows correct colors over Wine-Wayland HDR games (#1026)." "D3D11 games no longer hang presenting to hidden windows on compositors without `wp_fifo_v1`, such as sway 1.12 and KWin 5.27 (#1022)." For NVK, "Chromium/CEF launchers such as Battle.net no longer render with a black area (#1020)." The notes caution that "The automatic NVK detection is not yet tested on NVK hardware." A Silent Hill: Townfall shader change is "aimed at the GPU hang on wave64-only AMD GPUs such as Vega and Renoir (#1014)," and is "Not yet confirmed whether this alone avoids the hang."

## Other changes

- **Skyrim Together** "no longer exits with code 136 (#981)."
- **Call of Duty: Black Ops III** is "no longer stuck on a black screen after the intro on systems where the kernel falls back to a slow clock (#1010)."
- A new `PROTON_PRELOAD_DLLS` option "loads the listed DLLs into a process before it starts, for mods that need an injector." The notes say "this is for mods and should not be used in anti-cheat enabled games. USE AT YOUR OWN RISK."
- MapleStory "gets in game again with the default prefix setup," and that fix is confirmed in game. A `GlobalMemoryStatus()` change for 32-bit programs that are not large address aware is meant to fix Vampire: The Masquerade - Bloodlines (retail) exiting with "Available memory less than 15MB"; it is "Verified with a test program; not yet tested in the game."

## Getting it

Downloads are on the release page as `GE-Proton11-15-x86_64.tar.gz` and an `aarch64` build, each with a `.sha512sum` file. Extract the tarball into Steam's `compatibilitytools.d` folder, restart Steam, and pick GE-Proton11-15 per game or as the global default under Compatibility settings. GE-Proton is a community project, not an official Valve release, so keep the previous build around if a favorite game regresses.

## Proton Experimental, as of November 27

Valve also updated [Proton Experimental](https://github.com/ValveSoftware/Proton/wiki/Changelog). The wiki section is headed "Available in Proton Experimental (as of 2026-11-27)," the first Experimental changelog update since [November 13](/posts/proton-experimental-nov-13-dwproton-11-0-17/). It includes "All changes from Proton 11.0-3."

Among the additions since that earlier Experimental list, "EVERYONE'S TIER LIST!" is now marked playable. The same section includes "Fixed FBC: Firebreak crashing when anyone joins a party," "Fixed main menu and HUD rendering in VR mode in F1 22 and F1 23," "Fixed missing audio in the cutscenes of Terminator: Dark Fate - Defiance," "Fixed memory leak of the Strange Brigade launcher," and "Fixed missing text on new game intro screen in Return to Krondor." The wiki list is cumulative and also keeps earlier Experimental fixes.

*Sources:* [GitHub: GE-Proton11-15 release notes, published late evening Nov. 28, 2026 CT (Nov. 29, 5:11 a.m. UTC)](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-15), [ValveSoftware/Proton wiki changelog, as of Nov. 27, 2026](https://github.com/ValveSoftware/Proton/wiki/Changelog), [GamingOnLinux: GE-Proton 11-15, Nov. 30, 2026](https://www.gamingonlinux.com/2026/11/ge-proton-11-15-out-with-dxvk-v3-2-and-numerous-bug-fixes-for-windows-games-on-steamos-linux/), [GamingOnLinux: Proton Experimental update, Nov. 27, 2026](https://www.gamingonlinux.com/2026/11/proton-experimental-updated-with-fixes-for-strange-brigade-fbc-firebreak-terminator-dark-fate-defiance-and-more/), [VetTV News: GE-Proton11-13](/posts/ge-proton11-13-release/), [VetTV News: Proton Experimental as of Nov. 13, 2026](/posts/proton-experimental-nov-13-dwproton-11-0-17/), [Cover: official Steam Deck OLED press image from Valve](https://www.steamdeck.com/en/press)

*Cover:* Official Steam Deck OLED press image from [Valve's Steam Deck press page](https://www.steamdeck.com/en/press). Cropped and overlaid with the VetTV News logo and headline.
