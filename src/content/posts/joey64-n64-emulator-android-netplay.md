---
title: "Joey64 Brings N64 Emulation With 4-Player Netplay to Android Handhelds"
description: "Joey64 is an early, open-source Nintendo 64 emulator for Android handhelds built on a fork of Mupen64Plus-Next, with automatic per-device graphics setup, a developer-stated ~16 ms latency reduction, and 4-player netplay via 8-character room codes, distributed as a GitHub APK."
summary: "Joey64 is an early, open-source Nintendo 64 emulator for Android handhelds built on a fork of Mupen64Plus-Next, with automatic per-device graphics setup, a developer-stated ~16 ms latency reduction, and 4-player netplay via 8-character room codes, distributed as a GitHub APK."
pubDate: 2026-12-06
publishedAt: 2026-12-06T12:22:00-06:00
author: "Vet, VetTV Studios"
category: gaming
type: news
tags: ["joey64", "n64", "emulation", "android", "handhelds", "netplay"]
cover: "covers/joey64-n64-emulator-android-netplay.png"
offTopic: true
trending: false
draft: false
sources:
  - title: "Joey64 GitHub repository, accessed 2026-12-06: Joey64 README — features, devices, and compatibility"
    url: "https://github.com/JoeysRetroHandhelds/Joey64"
  - title: "GSMGoTech, 2026-12-02: Joey64 Brings Nintendo 64 Emulation and 4-Player Netplay to Android Handhelds"
    url: "https://www.gsmgotech.com/2026/12/joey64-brings-nintendo-64-emulation-and.html"
---

A new Nintendo 64 emulator for Android handhelds, Joey64, is available now as an APK from its [GitHub repository](https://github.com/JoeysRetroHandhelds/Joey64). Joey64 is built by Joey's Retro Handhelds around its own core, joey64-core, which the README describes as a fork of Mupen64Plus-Next changed for handhelds. The pitch is straightforward: instead of making you pick a graphics plugin and a GPU driver by trial and error, Joey64 inspects your device and sets itself up. It also adds netplay for up to four players using 8-character room codes. [GSMGoTech's December 2 report](https://www.gsmgotech.com/2026/12/joey64-brings-nintendo-64-emulation-and.html) covered the launch the same week.

I want to be clear up front about the status, because the project is clear about it: the README labels Joey64 "early." This is an early build distributed by hand from GitHub, not a finished Play Store release, and the honest advice in this article is to check the project's compatibility list before you switch anything over.

## It sets itself up for your device

According to the README, this is the core of the project:

- **Automatic renderer choice:** Joey64 looks at the GPU and its driver and picks the renderer — parallel-RDP on Vulkan, or GLideN64.
- **Automatic driver choice:** the app bundles a dozen Vulkan drivers, mostly Turnip builds, and uses the one that measured fastest on that GPU, or the system driver where that is best.
- **Fallback when a driver fails:** on a GPU the project has not tested, a driver that will not start a game is set aside and the next one is tried automatically.
- **Per-game fixes built in:** a game that needs a setting, a patch, or a different renderer gets it automatically, matched by its ROM. The README says that includes ROM hacks, prototypes, homebrew, and 64DD disk dumps.
- **Controller-first interface:** a box-art library, per-game settings, and an in-game menu designed to be used with a gamepad. Touch and TV remotes also work, per the README.

Every automatic choice can still be changed by hand, according to the project.

## The latency claim — stated as a claim

The developer states that each frame is shown about one frame — roughly 16 ms — sooner than Mupen64Plus normally shows it. That is the project's own claim in its README, not an independently measured result, and I am reporting it that way. The README also lists an exclusive low-latency audio stream where the device allows it, and optional run-ahead of 1–4 frames, off by default, which the project says reduces lag further. Whether you feel a one-frame difference will depend on your device, your display, and the game — treat the number as a reason to test it, not as a settled fact.

## Netplay for up to four players

- **Room codes:** you host a room on your own device and share an 8-character room code, per the README.
- **No relay server:** the README states no relay server sits in the middle, and the router port is opened for you using NAT-PMP or UPnP.
- **Rollback when devices can handle it:** when every device in the room is fast enough, the room uses rollback netcode; otherwise, input delay adjusts to the connection while you play.
- **Local discovery and public rooms:** rooms on the same Wi-Fi show up by themselves, and public rooms are listed worldwide.
- **Same-ROM check:** the room checks that everyone has the same ROM. Netplay supports up to 4 players.

## Devices, requirements, and RetroArch saves

Joey64 requires Android 10 or newer and a 64-bit ARM processor, according to the README. The project is equally direct about testing: compatibility is currently known only for the devices it has tested. That tested list includes the AYN Thor, AYN Odin 2 Portal, AYN Odin 3, Retroid Pocket 5, Retroid Pocket Duo, the original Retroid Pocket Flip, and several Anbernic models, including the RG477M, RG 476H, and RG353P. The README states plainly that Joey64 may install and run on other Android devices, but nothing has been checked on them yet, and its per-device driver and tuning choices have only been measured on the tested list.

For anyone coming from an existing setup, the README says Joey64 reads and writes RetroArch's Mupen64Plus-Next saves and save states as they are, can import a RetroArch setup on first run, and can also import saves and states from M64Plus FZ. It also supports a Transfer Pak for every player, automatic save backups, and a recovery state taken every few minutes and whenever the app goes to the background.

One more disclosure, because the project makes it itself: the README states the app's code was written with Anthropic's Claude through Claude Code, with the author deciding what goes in, designing the screens, and playtesting on real handhelds. The project is GPL-3.0 licensed.

## Should you switch?

Not yet, if your current setup works — and that is my read, not a knock on the project. Joey64 is early, its tested-device list is short, and it is distributed as a GitHub APK you install by hand; there is no Play Store listing. The project maintains a game compatibility list rating titles as Runs, Starts, Broken, or Not checked yet, and you should check your games against it before switching emulators. What Joey64 has, on paper and by its own documentation, is the right idea for handhelds: automatic setup, per-game fixes, and real netplay without a server in the middle. That makes it worth watching and worth testing on a second device — not worth ripping out a working setup for today.
