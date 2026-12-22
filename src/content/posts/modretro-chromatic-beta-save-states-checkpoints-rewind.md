---
title: "ModRetro's Chromatic Beta Adds Save States, Checkpoints, and Rewind to the Purist Cartridge Handheld"
description: "The Game Boy and Game Boy Color FPGA handheld's opt-in beta firmware adds menu save states with no SD card needed, a hotkey checkpoint, 4.5–18 second rewind, Sleep Mode, new DMG palettes, and EZ-Flash Junior support through the Chromatic Firmware Updater's Beta channel."
summary: "ModRetro's Chromatic beta brings emulator-style quality of life to a cartridge-first handheld: persistent save states, a session-only checkpoint, rewind up to 18 seconds, sleep mode, Force DMG, new palettes, and EZ-Flash Junior support. It is opt-in, and beta means bugs are possible."
pubDate: 2026-12-22
author: "Vet, VetTV Studios"
category: gaming
type: news
tags: ["ModRetro", "Chromatic", "Game Boy", "Game Boy Color", "retro gaming", "FPGA"]
draft: false
cover: "images/modretro-chromatic-beta-save-states-rewind.svg"
sources:
  - title: "ModRetro Support: Chromatic Beta — System Settings (save states, rewind, checkpoint, sleep)"
    url: "https://support.modretro.com/en_us/chromatic-beta-system-settings-B1ngCxQbmg"
  - title: "ModRetro Support: Chromatic Beta — Hotkeys"
    url: "https://support.modretro.com/en_us/chromatic-beta-hotkeys-H1GvMXXx"
  - title: "ModRetro Support: Chromatic Firmware Updater"
    url: "https://support.modretro.com/en_us/chromatic-firmware-updater-ryhoYnzCx"
  - title: "Retro Dodo, Dec 22, 2026: The ModRetro Chromatic Gets Save States, Checkpoints and Rewind Features"
    url: "https://retrododo.com/the-modretro-chromatic-gets-save-states-checkpoints-and-rewind-features/"
---

The ModRetro Chromatic built its name on doing Game Boy and Game Boy Color the purist way: real cartridges, FPGA hardware, a screen that respects the originals. Its new **opt-in beta firmware** now adds the three features purists were supposedly not supposed to want — **save states, checkpoints, and rewind** — plus Sleep Mode, new DMG palettes, and EZ-Flash Junior support.

This is pure VetTV Retro territory, so let's get into what actually changed, how to turn it on, and the one question that matters: does emulator-style convenience break the Chromatic's spell, or finally complete it?

## Save states, no SD card required

The beta adds a **Save States** tab to the menu. Opening the menu now pauses the game automatically, so you can save at any point instead of hunting for a safe moment first. Pick an empty slot, confirm, and the handheld tells you how much room the save takes — that varies by game and save type. Scrolling over a saved state shows the screenshot captured with it behind the menu, and selecting one offers load, save, or delete.

ModRetro's manual adds the practical limits: up to **28 save states** can be stored depending on free space, they **persist across power cycles**, and — the line everyone will ask about — **you do not need an SD card** to use the feature. One caution from the manual is worth knowing before you build a library of saves: save states made on older firmware may not load after an update.

## Checkpoints: the quick-save that knows it's temporary

Save states solve the "nowhere near a save point" problem, but diving into a menu over and over during a hard section is its own chore. The **checkpoint** is the faster tool: a single-slot save state that only works through hotkeys and **disappears when you power the system off**.

Turn **Checkpoint** on in the Controls tab, then **hold Select + Up** to save and **hold Select + Down** to load. An on-screen icon confirms whether it worked, including a failure indicator if you have not made a checkpoint yet this session or the existing one belongs to a different game. Think of it as a retry button for one sitting, not a save file — use a real save state for anything you want to keep.

## Rewind, from 4.5 to 18 seconds

Rewind is the feature lead FPGA engineer MR-FireSauce called a favorite to make and to use, and it is easy to see why. Turn **Rewind** on in the Controls tab and set **Rewind Length** to **4.5, 6 (the default), 9, or 18 seconds**. Shorter buffers scrub in finer increments, which suits action games and platformers; longer buffers give RPG players the biggest safety net.

To use it, **hold Select, then hold Left**. A timeline appears at the top of the screen; keep holding Select and switch between Left and Right to find the moment you want, then release both buttons to resume from there. Missed the jump, ate the boss hit, watched your best move whiff — rewind turns all of those into a few seconds of correction instead of a lost run.

Two limits from the manual: rewind and checkpoints are **disabled during Link Cable activity**, and save states, rewind, and checkpoints are **not currently supported** for a short list of titles — Kirby Tilt 'n' Tumble, Robopon Sun Version, and Game Boy Camera among them, plus some Japan-only titles. Unsupported games show a message when you try.

## The smaller additions

The beta also adds **Sleep Mode** — hold **Menu + B for one second** to sleep and pause the core, hold it again to wake — a **Force DMG mode** for games that support both Game Boy and Game Boy Color, **new DMG palettes**, and **EZ-Flash Junior support**. For the EZ-Flash, your Chromatic needs to be in the new **Authentic** boot mode and the flash cart needs its latest firmware. ModRetro's updated manual includes a dedicated beta section covering the new settings and hotkeys.

## How to get it — and whether you should

Download the **Chromatic Firmware Updater** on your computer, open it, choose **Beta** from the Channel dropdown, click Update, and follow the prompts. That is the whole install path, and it is deliberately opt-in: nobody's stable firmware changes under them.

Our take: if the Chromatic is your daily driver and you have been waiting on exactly these features, the beta is the update you asked for — Retro Dodo reports it works in testing, and the manual already documents it like a real feature set, not an experiment. But beta still means beta. ModRetro has not announced a stable-release date, and features like save states carry the usual early-firmware risk, including saves that may not survive a later update. If your Chromatic holds a long RPG run you care about, the cartridge save is still the one to trust, and waiting for stable costs you nothing but patience.

As for the purist question: the spell was never really about suffering through 1989 save-point placement. It was about real carts on hardware that treats them right. Save states you can ignore, a checkpoint that vanishes at power-off, and rewind you have to deliberately hold two buttons to use do not change what the Chromatic is — they just stop punishing you for having a bus stop, a lunch break, or a bedtime. That reads less like breaking the spell and more like finishing it.

*Cover: VetTV News text graphic. No ModRetro images used.*
