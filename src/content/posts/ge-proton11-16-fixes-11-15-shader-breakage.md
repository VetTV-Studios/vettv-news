---
title: "GE-Proton11-16 Fixes the Shader Breakage From 11-15 and Adds FSR 4 Model Selection"
description: "GloriousEggroll published GE-Proton11-16 on November 30 at 7:15 p.m. CT. It pulls in an upstream dxbc-spirv fix for the broken shaders that GE-Proton11-15 caused in games such as World of Warcraft, Deadlock and Warframe, and adds FINAL FANTASY XIV controller fixes, Wayland fixes and FSR 4 model selection."
summary: "GloriousEggroll published GE-Proton11-16 on November 30 at 7:15 p.m. CT. It pulls in an upstream dxbc-spirv fix for the broken shaders that GE-Proton11-15 caused in games such as World of Warcraft, Deadlock and Warframe, and adds FINAL FANTASY XIV controller fixes, Wayland fixes and FSR 4 model selection."
pubDate: 2026-12-01
publishedAt: 2026-12-01T08:05:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["ge-proton", "proton", "linux-gaming"]
offTopic: true
trending: false
draft: false
cover: "covers/ge-proton11-16-fixes-11-15-shader-breakage.png"
sources:
  - title: "GitHub: GE-Proton11-16 release notes, Nov. 30, 2026, 7:15 p.m. CT (Dec. 1, 01:15 UTC)"
    url: "https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-16"
  - title: "GitHub: proton-ge-custom issue #1044, shader breakage megathread"
    url: "https://github.com/GloriousEggroll/proton-ge-custom/issues/1044"
  - title: "GamingOnLinux: GE-Proton 11-16, Dec. 1, 2026"
    url: "https://www.gamingonlinux.com/2026/12/ge-proton-11-16-brings-upgrades-for-dxvk-vkd3d-proton-and-more-wayland-fixes/"
  - title: "VetTV News: GE-Proton11-15"
    url: "https://news.vettvstudios.com/posts/ge-proton11-15-release/"
  - title: "Cover photo: Steam Deck OLED press image, Valve"
    url: "https://www.steamdeck.com/en/press"
---
GloriousEggroll published [GE-Proton11-16](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-16) on GitHub on **November 30 at 7:15 p.m. CT** (01:15 UTC on December 1). The git tag was created at 6:55 p.m. CT. GE-Proton is the community build of Valve's Proton compatibility layer, with extra patches for running Windows games on Linux, SteamOS and Bazzite. It is not an official Valve release.

The headline fix is cleanup. [GE-Proton11-15](/posts/ge-proton11-15-release/), released two days earlier, broke shaders in a long list of games. 11-16 says it "Fixed the broken shaders from 11-15," tracked in [issue #1044](https://github.com/GloriousEggroll/proton-ge-custom/issues/1044). If you skipped 11-15 because of those reports, this is the build to try.

## The shader fix

DXVK and vkd3d-proton "now carry the upstream dxbc-spirv fix," and "the local dxbc-spirv cherry-picks from 11-15 are dropped." vkd3d-proton "also picks up upstream buffer and resource state fixes."

The notes list these games as affected by the 11-15 breakage, with the symptom each had:

- **World of Warships:** "black water and ships" (#1029)
- **Assassin's Creed Odyssey:** "broken character models" (#1030)
- **World of Warcraft:** "broken fonts" (#1032)
- **Death Stranding Director's Cut:** "black, unreadable scene" (#1033)
- **Quake Champions:** "invisible rockets, trails and explosions" (#1038)
- **Genshin Impact:** "flickering and misplaced bushes" (#1040)
- **Sonic Racing CrossWorlds:** "missing images in game modes" (#1048)
- **Deadlock:** "blue models" (#1051)
- **The Talos Principle 2:** "partially black screen" (#1054)
- **Elite Dangerous:** "graphical errors, flat screen and VR" (#1058)
- **Warframe:** items "without textures or invisible" (#1060)
- **Kingdom Come: Deliverance:** "purple colours" (#1061)
- **Zenless Zone Zero:** "flickering environment" (#1044)

The notes add: "If a game still looks wrong after updating, clear its shader caches once."

## Controllers

- **FINAL FANTASY XIV:** fixed "`winedevice.exe` crashing and no controller" (#1053), and a case where "a DualSense was listed but gave no input" (#1055). The FFXIV launcher also now "keeps the saved Square Enix ID between starts."
- **Replugging:** "Games notice a replugged controller again" (#1053).
- **Analog keyboards:** the joystick that some analog-key keyboards expose no longer takes an XInput slot by default. "Set `PROTON_ENABLE_KEYBOARD_GAMEPADS=1` to keep it."
- **WRC 8:** "Fixed force feedback effect offsets in DirectInput" for Fanatec wheels (PR #928).

## Wayland, windowing and video

- **NieR:Automata** "no longer minimizes itself in fullscreen mode on KDE" (#1035).
- **Battle.net** had "dropped out of fullscreen on the first Hyprland toggle" (#1059); that's fixed.
- A fullscreen window that "comes back as a 160x31 strip on GNOME before 48.7" is fixed (PR #1041). Compositor-maximized windows now get the right size (PR #1043), and "the first OpenGL frame of a window is no longer black" (PR #1042).
- **Assassin's Creed Odyssey** no longer creates "a 300 MB window surface while switching modes," and on X11 wlroots compositors it "now goes fullscreen instead of sitting under the panel."
- An X11 mouse cursor offset while the pointer is clipped is fixed (#1039). Age of Wonders no longer hides its window on Alt+Tab.
- **Return to Krondor** "shows its title screen and menu again," and its "intro videos play again instead of a black screen" (#1028).

## FSR 4, D7VK and other fixes

- **FSR 4 model selection:** "the model can be selected with `FSR4_MODEL`" (or `PROTON_FSR4_MODEL`), with `fp8`, `int8`, `int8_lite` and `int8_rdna2` as the listed values (#874). FSR 4 is AMD's upscaler, so this one is for Radeon owners. It doesn't apply to an NVIDIA card like an RTX 3050.
- **Peggle Deluxe** under D7VK "no longer shows an enlarged top-left part of the game" (#1056).
- **AION 2** "no longer exits after its splash screen" (#1052). An EA app hang is also fixed (#1031).
- **Black Desert:** "with `NOSTEAM=1` the launcher's missing `PASupport.dll` is fetched."
- File dialogs now "suggest matching file names while typing" (PR #1045).

## On Vet's MSI laptop

Nothing in the notes is specific to NVIDIA, so the shader fix matters on an RTX 3050 under Bazzite the same as anywhere else. If you moved a game to 11-15 and saw any of the glitches above, update to 11-16 and clear that game's shader cache once.

## Getting it

The release is on the [GitHub page](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-16). Extract the tarball into Steam's `compatibilitytools.d` folder, or install it with ProtonUp-Qt or ProtonPlus, then restart Steam and pick GE-Proton11-16 per game or as the default. Keep the previous build around in case a game regresses.

*Sources:* [GitHub: GE-Proton11-16 release notes, Nov. 30, 2026, 7:15 p.m. CT](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-16), [GitHub: issue #1044](https://github.com/GloriousEggroll/proton-ge-custom/issues/1044), [GamingOnLinux, Dec. 1, 2026](https://www.gamingonlinux.com/2026/12/ge-proton-11-16-brings-upgrades-for-dxvk-vkd3d-proton-and-more-wayland-fixes/), [VetTV News: GE-Proton11-15](/posts/ge-proton11-15-release/)

*Cover photo:* Steam Deck OLED press image from [Valve's Steam Deck press page](https://www.steamdeck.com/en/press). Cropped and overlaid with the VetTV News logo and headline.
