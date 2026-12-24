---
title: "Linux 7.4 Turns On AMD HDMI 2.1 by Default and Adds Switch 2 Controller Support"
description: "Kernel 7.4, released Dec. 21, enables HDMI 2.1 by default for AMD GPUs — 4K120, VRR/FreeSync, and ALLM on compatible displays — and adds Valve-funded USB support for Joy-Con 2, the Switch 2 Pro Controller, and the GameCube controller."
summary: "The living-room gap Linux gamers complained about for years just closed in the kernel. Most people should still wait for their distro to ship it."
pubDate: 2026-12-24
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["Linux kernel", "AMD", "HDMI 2.1", "Switch 2", "living room PC"]
draft: false
cover: "images/linux-kernel-7-4-amd-hdmi-2-1-switch-2-controllers.svg"
sources:
  - title: "GamingOnLinux, Dec 21, 2026: Linux kernel 7.4 is out now with AMD HDMI 2.1 enabled by default"
    url: "https://www.gamingonlinux.com/2026/12/linux-kernel-7-4-is-out-now-with-amd-hdmi-2-1-enabled-by-default-and-more-gaming-handheld-improvements/"
---

Linux kernel 7.4 is out — Linus Torvalds announced the release on Dec. 21 — and for anyone running a Linux box under a TV, this is the big one: **HDMI 2.1 is now enabled by default for AMD GPUs**, bringing 4K at 120Hz, HDMI VRR, FreeSync, and Auto Low Latency Mode on compatible displays.

If you've built a living-room Linux PC in the last few years, you know the pain: a modern TV, a capable Radeon card, and a refresh rate stuck at 60Hz over HDMI because of licensing and driver gaps. That was one of the last practical reasons to keep a Windows partition on a couch rig. Kernel 7.4 removes it — no patches, no workarounds, on by default.

## Switch 2 controllers, courtesy of Valve

The other headline for gamers: **Nintendo Switch 2 controller support**, from work funded by Valve. That covers the Joy-Con 2, the Switch 2 Pro Controller, and the Switch Online GameCube controller — USB only for now, so keep a cable handy.

Also in the gaming column:

- Initial support for Valve's Steam Frame VR headset, including Wi-Fi 7, Bluetooth, and storage
- Handheld improvements: power controls for the ROG Xbox Ally X, charging controls for the AYANEO 2S and OneXPlayer Apex, and support for the OneXPlayer 3
- GameSir controller fixes, including rumble for the Nova Lite and a working Share button on the G7 Pro in Xbox mode via its wireless dongle
- A new driver for Pulsar gaming mice with battery reporting
- AMD PerfOpt automatically enabled on supported Radeon integrated graphics

Beyond gaming, 7.4 brings CPU scheduler fixes (including games getting stuck on slower Ryzen cores while faster ones idle), faster Btrfs file cloning, and early prep for AMD Zen 6 and Apple's M4/A18 Pro.

## Should you install it today?

Probably not by hand. Kernel releases reach most people through their distribution, and the first point releases shake out the regressions. If you're on a rolling distro or a gaming-focused image that tracks mainline kernels, you'll get 7.4 soon. If you're on Fedora or a Bazzite-style setup, wait for it to arrive in updates — the HDMI 2.1 win will still be there, minus the early-adopter risk.

**Bottom line:** 4K120 with VRR over HDMI on AMD, Switch 2 controllers over USB, and Steam Frame groundwork, all in one kernel. For RetroOS-style living-room builds, this is exactly the upstream change that makes the TV setup feel finished.

*Sources: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/linux-kernel-7-4-is-out-now-with-amd-hdmi-2-1-enabled-by-default-and-more-gaming-handheld-improvements/).*
*Cover: VetTV News text graphic. No photo used.*
