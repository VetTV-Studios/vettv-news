---
title: "OutRunners Port 2.0.5 Brings the CRT Menu to Handhelds — With One Honest Caveat"
description: "Version 2.0.5 of cheviman's native OutRunners port adds the VIDEO pixel menu to Switch, phones, Anbernic handhelds and the R36S, and stops CRT filters dragging the game below 60 fps. The developer is upfront: none of it was tested on real devices yet."
summary: "OutRunners port 2.0.5 adds SHARP/SMOOTH/BILINEAR/CRT/CRT SOFT choices on Switch, Android, iOS, Anbernic and R36S, fixes CRT frame pacing, and keeps saves — but Switch/Android/handheld players must rebuild their game, and the changes are untested on real hardware."
pubDate: 2026-12-22
author: "Vet, VetTV Studios"
category: gaming
type: news
tags: ["OutRunners", "Sega", "arcade", "retro gaming", "decompilation", "Anbernic", "R36S"]
draft: false
sources:
  - title: "rvs-everyth.ing, Dec 22, 2026: OutRunners port 2.0.5 brings the VIDEO menu to every device and fixes CRT slowdown"
    url: "https://rvs-everyth.ing/stories/outrunners-port-2-0-5-brings-the-video-menu-to-every-device-and-fixes-crt-slowdo/"
  - title: "cheviman/outrunners-port on GitHub"
    url: "https://github.com/cheviman/outrunners-port"
---

Sega's 1992 arcade racer *OutRunners* keeps getting better on hardware Sega never shipped it for. Version 2.0.5 of cheviman's native port landed December 22, built on the C decompilation of the original arcade program — not an emulator, the game's own code rebuilt to run natively.

## The menu finally travels

The headline is small and exactly right: OPTIONS > VIDEO > PIXELS now exists on Nintendo Switch, Android, iOS, Anbernic handhelds and the R36S. Players can pick SHARP, SMOOTH, BILINEAR, CRT or CRT SOFT, and the game remembers the choice. SMOOTH stays the default on those devices, so nobody's setup changes under them — the CRT look is now an option on the couch and in your pocket, not just on a computer.

Android and iOS also get an OPTIONS > CONTROLS page for assigning a game controller's buttons to each action, with PlayStation symbols shown on those controllers. Touch controls are unchanged.

## CRT filters stop slowing the race

The fix underneath matters more than the menu. On a Raspberry Pi 4 with a 60 Hz screen, the CRT and CRT SOFT filters could fall behind the display, and every late frame slowed the whole game down. Version 2.0.5 holds 60 frames a second by skipping the next frame after a late one — a stutter you might catch, instead of a race running in syrup.

On Android, Anbernic devices and the R36S, where the GPU can be too slow for the renderer introduced in 2.0, the game now tries drawing on the processor once at each start and keeps whichever method is faster. The `outrunners.log` file records which one it chose, so if performance feels off, there's a receipt to check.

## Before you upgrade

Saves and settings carry over. On computers, iOS and Raspberry Pi, the game keeps the asset pack 2.0.0 created. On Switch, Android, Anbernic handhelds and the R36S, you need to rebuild your game with this release's tool, because 2.0 does not accept assets made by 1.x. As always with this port, the packages contain nothing from the game itself — you supply your own copy of the original arcade ROM set, and the game extracts its assets from it on first launch.

And the honest caveat, in the developer's own release notes: none of these changes have been tested on the real devices or on a Raspberry Pi 4. They were checked on a computer, running the device builds in a window with a simulated 60 Hz screen and a deliberately slowed GPU. That's a reasonable way to develop, and saying so out loud is how fan projects earn trust — but it means early adopters on handhelds are the test team. Back up your current build before you rebuild, and if 2.0.5 misbehaves on your device, that's useful information to report, not a surprise.
