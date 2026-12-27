---
title: "Diddy Kong Racing Builder Folds the DS Game Into a Native N64 Build"
description: "Diddy Kong Racing Builder 1.3, released Dec. 27, 2026, builds a native version of the N64 racer from your own N64 and DS copies — four DS tracks, Tiny and Dixie Kong, and no emulation underneath."
summary: "Two cartridges, one build: the DS remake's tracks and racers now live inside the N64 original, running natively at 60 Hz."
pubDate: 2026-12-27
author: "Vet, VetTV Studios"
category: gaming
type: news
tags: ["Diddy Kong Racing", "Nintendo 64", "Nintendo DS", "retro gaming", "decompilation"]
draft: false
sources:
  - title: "jeff-strutb/diddykongracing: Diddy Kong Racing Builder releases (GitHub)"
    url: "https://github.com/jeff-strutb/diddykongracing/releases"
  - title: "Checkpoint Retro, Dec 27, 2026: Diddy Kong Racing Builder 1.2 adds DS content"
    url: "https://checkpointretro.org/en/news/diddy-kong-racing-redux-ds-content"
---

The Nintendo 64 version of *Diddy Kong Racing* just absorbed its own remake. **Diddy Kong Racing Builder** — a free tool that compiles a native build of Rare's 1997 kart racer from your own cartridge data, with no emulation layer underneath — added content from *Diddy Kong Racing DS* (2007) in its 1.2 update, and version 1.3 landed this morning, December 27.

This is a decompilation project by developer jeff-strutb: the whole game as C, compiled for your device. The builder ships no game data. You supply dumps of both games, it checks them, converts the data into the game's own form, and produces a standalone build. Once the build is done, the ROMs aren't needed anymore.

## What's new from the DS game

- **Four DS tracks** — Thunder Cove, Meandering Mount, Splashdown Pass, and Strangled Shrine, with their music, scenery, and skies. Each unlocks by completing a world of the adventure; in network games, all tracks and characters are available from the start
- **Tiny Kong and Dixie Kong** join the racer roster, and Taj and Wizpig appear as racers alongside their original unlockable forms
- **The DS opening film**, plus the DS version's richer shapes for the island, the hubs, most tracks, and all boss courses but one
- **The N64 game's handling, camera, and menus** stay in charge — this is the original game wearing the remake's extra content, not the other way around

The game races at a true 60 Hz, with pictures at your display's refresh rate. One to four players can race with controllers, network games run two to four players on a local network across any mix of systems, and phones and tablets can play nearby over direct Wi-Fi or Bluetooth with no network at all. Everyone in a network or nearby game needs the same version.

## What you need

Both dumps, and only the supported ones: the No-Intro ROM of *Diddy Kong Racing* (USA) (En,Fr) for N64, and the ROM of *Diddy Kong Racing DS* (USA). Other cartridge versions aren't supported, and the builder verifies both by MD5 before it builds.

The builder itself runs on macOS, Windows, and Linux. Depending on where you run it, it can produce builds for Mac, iPhone and iPad, Android, Windows, and Linux — Steam Deck included. Minimums from the release notes: macOS 12, Windows 10, iOS 15, and Android 8 for the relevant builds. No developer tools are needed.

## The VetTV take

*Diddy Kong Racing* has always lived in *Mario Kart 64*'s shadow, and the DS remake split the difference — extra tracks and racers, but on a handheld with touch controls bolted on. This builder ends the compromise: the DS content inside the N64 game, running natively on the hardware you already own, at 60 Hz with local-network multiplayer. If you've got both cartridges on the shelf, this is the version of the game that should have existed all along.

Download it free from the project's [GitHub releases page](https://github.com/jeff-strutb/diddykongracing/releases) — and bring your own copies of both games.
