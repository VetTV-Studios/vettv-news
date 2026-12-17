---
title: "Steam's December 16 Client Update Improves Offline Mode, Revamps Controller Detection, and Adds Post-Quantum Key Exchange"
description: "Valve shipped a stable Steam client update at 2:18 p.m. CT on December 16 that saves achievement icons and avatars for offline use, lets Big Picture Mode go offline without internet, rebuilds Steam Input controller detection, and adds ML-KEM post-quantum key exchange. Valve also warns that nearly all CSS class names changed, so third-party UI mods will need updates."
summary: "Valve shipped a stable Steam client update at 2:18 p.m. CT on December 16 that saves achievement icons and avatars for offline use, lets Big Picture Mode go offline without internet, rebuilds Steam Input controller detection, and adds ML-KEM post-quantum key exchange. Valve also warns that nearly all CSS class names changed, so third-party UI mods will need updates."
pubDate: 2026-12-17
publishedAt: 2026-12-17T08:30:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["steam", "steamos", "steam-deck"]
offTopic: true
trending: false
draft: false
cover: "covers/steam-client-update-december-16-2026-offline-mode-steam-input.png"
sources:
  - title: "Steam Client Update - December 16th (Valve, Steam News)"
    url: "https://store.steampowered.com/news/app/593110/view/678517573151623453"
  - title: "GamingOnLinux: Steam client beta November 18 may break some UI mods"
    url: "https://www.gamingonlinux.com/2026/11/steam-client-beta-november-18-gets-even-more-startup-improvements-may-break-some-ui-mods"
  - title: "Cover photo: Steam Deck OLED home screen, by SparklesTrainNerd, CC BY-SA 4.0, Wikimedia Commons"
    url: "https://commons.wikimedia.org/wiki/File:Steam_Deck_OLED_framsida_hemsk%C3%A4rm.jpg"
---
Valve released a new stable Steam client update on **December 16 at 2:18 p.m. CT**, according to its [Steam Client Update - December 16th](https://store.steampowered.com/news/app/593110/view/678517573151623453) post. The client "will be automatically downloaded," Valve says. The update covers Windows, macOS, Linux and SteamOS, including Steam Deck, and its biggest themes are offline behavior, startup speed, and a rebuilt Steam Input controller layer.

## Offline mode

Valve lists a long set of changes for when a PC or handheld loses its connection:

- Achievement icons, and friend, family member and group avatars, are now saved to disk so they show in the client and in-game UI while offline.
- Big Picture Mode (BPM) can now go into offline mode when there is no internet. Valve says this "was previously disabled for Steam Deck/BPM."
- BPM Chat gets a button to reconnect to friends and chat if BPM started without internet.
- The "Go Offline" button is now available when not connected to the internet.
- Store and Community pages get new "failed to load" graphics and messaging in desktop and Big Picture modes.
- Most entries in a game's activity feed should keep showing after the connection drops.

## Startup, security and general fixes

Valve says the client now gets "UI onscreen quickly during startup so it doesn't feel like 'nothing happened' for a few seconds after launch," with further startup improvements and a fix for a startup regression that hit users with a very large number of installed or previously installed games.

The client's cryptographic algorithms now "support post-quantum ML-KEM key exchanges for our persistent client connections," which Valve calls "part of ongoing work to update to post-quantum cryptography in Steam." The update also fixes Workshop items sometimes picking the wrong version on a game's default branch and a Steam Voice connection problem.

## Steam Input

Valve writes that it "completely revamped how controllers are detected, please report any issues!" Other Steam Input changes:

- Trigger rumble for the Flydigi Vader 4 Pro and Vader 5 Pro, and Bluetooth support for the Vader 5S Pro.
- Support for the 8BitDo M30 2.4G Gamepad, and a hotplug fix for the 8BitDo Ultimate 2 Wireless over Bluetooth.
- Rumble for wired Xbox controllers on macOS.
- Better GameCube adapter support on all platforms and better Nintendo Switch Pro controller detection, plus gyro for third-party Switch Pro controllers that support it.
- A fix for some Xbox controllers being detected twice.
- A fix for Steam Frame controllers getting a different configuration while streaming than when playing locally.

## Remote Play, Big Picture and achievements

Remote Play gets a faster initial connection, better resolution matching when "Match Client" is selected, and **hardware H.264 and HEVC encoding on newer Intel GPUs**, plus fixes for Intel framerate issues and several VR streaming crashes.

The on-screen keyboard is faster, especially with custom skins, and Valve fixed touchscreen typing and a case where unplugging an external controller on Steam Deck could leave the touchscreen in mouse-click mode. Achievement Sets, introduced in [the November 11 stable update](/posts/steam-client-stable-november-11-2026/), gain sorting by rarity and controller reordering of pinned achievements.

## Linux, SteamOS and Steam Frame

The Linux section fixes games failing to launch when `~/.steam` symlinks were edited by an external tool, library filters such as "VR Games" missing titles, clipped notification popups, and client startup when the D-Bus session bus is filtered by `xdg-dbus-proxy`. Those fixes apply to the Steam client on desktop distributions, including Bazzite.

On SteamOS, the "Switch to Desktop Mode" power option is now available during the out-of-box setup, and the "Slow Charger" pop-up is gone; that information now lives in **Settings > Power**. Steam Frame's Playtime mode now switches off automatically when the headset is charging.

## Heads-up for UI mods

Valve closes the notes with a warning: "because of an internal build tool change, this client includes a rare change to nearly all CSS class names." Valve says it does not officially support third-party UI modifications, but is "including this note so that both authors and users can be aware that updates are needed." Valve gave the same warning with its [November 18 client beta](https://www.gamingonlinux.com/2026/11/steam-client-beta-november-18-gets-even-more-startup-improvements-may-break-some-ui-mods). *VetTV note:* tools that restyle or hook into Steam's interface, such as Decky Loader plugins and CSS Loader themes, could be affected until their authors ship updates. Valve did not name specific projects.

*Sources: [Steam Client Update - December 16th (Valve)](https://store.steampowered.com/news/app/593110/view/678517573151623453), [GamingOnLinux on the November 18 beta](https://www.gamingonlinux.com/2026/11/steam-client-beta-november-18-gets-even-more-startup-improvements-may-break-some-ui-mods).*

*Cover photo: Steam Deck OLED home screen, by SparklesTrainNerd, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Steam_Deck_OLED_framsida_hemsk%C3%A4rm.jpg). Cropped and overlaid with the VetTV News logo and headline.*
