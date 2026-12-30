---
title: "retrocast 1.1.0 Adds Nintendo 64 and a Browser Build"
description: "The young static recompiler retrocast released v1.1.0 on December 29, adding Nintendo 64 support and a browser build — with a big vetting caveat."
summary: "retrocast 1.1.0 adds N64 static recompilation and a web build; the project is new and lightly vetted."
pubDate: 2026-12-30
author: "Vet, VetTV Studios"
category: gaming
type: news
tags: ["retrocast", "Nintendo 64", "static recompilation", "retro gaming", "emulation"]
draft: false
sources:
  - title: "rvs-everyth.ing: retrocast v1.1.0 adds Nintendo 64 and a browser build"
    url: "https://rvs-everyth.ing/stories/retrocast-v1-1-0-adds-nintendo-64-to-its-systems-and-a-browser-build/"
---

A new name in static recompilation just took a big step. retrocast — which began as the NES tool famicast — released v1.1.0 on December 29, and its release notes add the Nintendo 64 to its supported systems, plus a browser build.

## What retrocast does

retrocast is a static recompiler, not a traditional emulator: it translates a game's machine code into C and builds it into a native program, running on a small per-system runtime with an SDL3 window, sound, and gamepad support. The project says each recompiled game is checked cycle by cycle against a built-in reference interpreter, and it keeps a per-system compatibility list of tested games.

## What's new in 1.1.0

- **Nintendo 64 support**, naming both the VR4300 CPU and the RSP coprocessor, with a new `n64recomp` recompiler. The notes do not say how many N64 games work.
- **A `-web` archive** — a browser page that can be served from any web server. Windows, Linux, and macOS builds for x64 and arm64 are still offered.
- One program plays every system and works out which system a file is for; games can be dropped on the window even while another is playing; per-system video settings in the in-game menu.

As before, the project ships no games — you need your own dumped ROMs, and some systems need BIOS or firmware files. The notes warn that recompiled programs contain the game and should not be shared.

## The VetTV take — with a caveat

If the N64 support holds up, it is a real step: the N64 would be the first system on retrocast's list with a separate coprocessor (the RSP) for the recompiler to handle, a bigger jump than the 8- and 16-bit systems so far. But the honest caveat matters just as much: the repository is only about six weeks old, it has had little community vetting, and so far the only description comes from the project's own notes. Watch it, let the community kick the tires, and use your own dumps only.

Coverage at [rvs-everyth.ing](https://rvs-everyth.ing/stories/retrocast-v1-1-0-adds-nintendo-64-to-its-systems-and-a-browser-build/).
