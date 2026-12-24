---
title: "mGBA 0.11.0 Is Finally Here — Canvas Overlays, Custom Borders and Rewritten GBA Linking"
description: "mGBA 0.11.0 released December 23 with roughly 1,500 changes since 0.10.0: a Canvas scripting API for overlays and side panels, custom borders, rewritten GBA link play, and 3DS/Vita forwarders."
summary: "The Game Boy Advance emulator's first major release in more than four years packs roughly 1,500 changes. Scripts can now draw full-color panels beside a running game, GBA linking has been completely rewritten, and desktop builds add custom borders."
pubDate: 2026-12-24
author: "Vet, VetTV Studios"
category: gaming
type: news
tags: ["mGBA", "Game Boy Advance", "emulation", "retro gaming"]
draft: false
sources:
  - title: "mGBA, Dec 23, 2026: mGBA 0.11.0 release notes"
    url: "https://mgba.io/2026/12/23/mgba-0.11.0/"
---

Four years is a long time between major releases. mGBA 0.11.0, posted December 23, is what that wait bought: roughly 1,500 changes since 0.10.0, in a project with fewer than 10,000 revisions total. Most of it is cleanup you will never see. The parts you will see are worth the wait.

## Scripts can draw beside the game now

Lua scripting arrived in basic form in 0.10. Version 0.11 greatly extends it. New `Image` and `Painter` classes let scripts load, save and manipulate images and draw shapes and text. The headline is the new `Canvas` class: scripts can display full-color and transparent images over any part of the screen — or beside the game entirely, with the window extending to keep a side panel visible.

That opens the door to live info panels, control displays and real-time visualizers. One early example from the release notes: a script by user FutureFractal that draws battle-effect wireframes over the *Golden Sun* games as they happen. Scripts can also read keyboard, mouse and controller input directly now, hook into the built-in debugger with breakpoints and watchpoints, store their own data, and run automatically at startup.

## The unglamorous fixes matter more

GBA link play in mGBA was, in the project's own words, flaky — code dating back to 0.2.0 that often needed tinkering to work at all. In 0.11.0, GBA linking has been completely rewritten. It is not flashy, but it should be much more stable, and it lays the foundation for netplay in a future release. Game Boy linking gets the same treatment planned for 0.12.

Desktop builds also add custom borders — pick an image, and the game displays centered over it — plus a lockable game size separate from the window, and more bootleg mappers for the unlicensed end of the Game Boy library. The homebrew ports get forwarders for 3DS and Vita, so a single game can launch straight from the home menu instead of booting the emulator first, along with a faster "loose sync" mode on 3DS and back-grip mapping on Vita.

## What's next, honestly stated

The release notes are candid about pace: mGBA has one core developer, and 0.12 is planned smaller and sooner. RetroAchievements support and the Game Boy link rewrite are high on that list; netplay and the Wireless Adapter are not expected before 2028.

mGBA 0.11.0 is out now from the project's official site, with builds for Windows, macOS and Linux and homebrew ports for 3DS, Switch, Wii and Vita. If your GBA setup has been coasting on 0.10, this is the update to take.
