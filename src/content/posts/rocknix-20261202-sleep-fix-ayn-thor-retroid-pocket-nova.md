---
title: "ROCKNIX's December Build Finally Fixes Sleep on the AYN Thor and Retroid Pocket Nova"
description: "ROCKNIX 20261202, released December 2, adds suspend-to-RAM and deep sleep for all SM8550 handhelds including the AYN Thor and Retroid Pocket Nova, plus RG DS motion support, Wi-Fi fixes, and a new armGBA core."
summary: "ROCKNIX 20261202, released December 2, adds suspend-to-RAM and deep sleep for all SM8550 handhelds including the AYN Thor and Retroid Pocket Nova, plus RG DS motion support, Wi-Fi fixes, and a new armGBA core."
pubDate: 2026-12-06
publishedAt: 2026-12-06T12:18:00-06:00
author: "Vet, VetTV Studios"
category: handhelds
type: news
tags: ["rocknix", "ayn-thor", "retroid-pocket", "handhelds", "linux", "emulation"]
cover: "covers/rocknix-20261202-sleep-fix-ayn-thor-retroid-pocket-nova.png"
offTopic: true
trending: false
draft: false
sources:
  - title: "ROCKNIX, 2026-12-02: ROCKNIX Release 20261202 — official release notes and changelog"
    url: "https://releases.rocknix.org/?release_id=465731174"
  - title: "Arcade Punks, 2026-12-02: ROCKNIX 20261202: Sleep Fixes for AYN Thor and RP Nova"
    url: "https://www.arcadepunks.com/rocknix-december-update-brings-proper-sleep-to-the-ayn-thor-and-retroid-pocket-nova/"
---

ROCKNIX has released build 20261202, its December update, and the headline change is sleep. According to the [official 20261202 release notes](https://releases.rocknix.org/?release_id=465731174), suspend-to-RAM now works on every SM8550 device the project supports, the chip can reach deep sleep while suspended, and two accidental wake sources — the AYANEO Pocket EVO's fan and the AYN Thor's lid — no longer wake a suspended handheld. The Retroid Pocket Nova gets suspend-to-RAM in the same build. For new readers: ROCKNIX describes itself as "a community developed Linux distribution for handheld gaming devices."

I cover a lot of emulator updates on this site, and sleep is the one I care about most, because it is the feature that decides daily use. A handheld you can close, drop in a bag, and pick up hours later in the same game, with the battery roughly where you left it, gets played. A handheld that wakes in the bag and comes out flat does not. That is why this build matters more than its version number suggests.

## What changed for SM8550 handhelds

The SM8550 is the Snapdragon 8 Gen 2 platform. The release page lists the SM8550 image as covering the AYN Odin 2 family, the AYN Thor, the AYANEO Pocket Ace, Pocket DMG, Pocket EVO, Pocket DS, Pocket S Mini and Pocket S models, and the Retroid Pocket 6 and Retroid Pocket Nova.

- **Suspend-to-RAM on every SM8550 device:** the changelog entry reads "SM8550: suspend to RAM on every device."
- **Deep sleep in suspend:** a separate entry, "SM8550: let the SoC reach deep sleep in suspend," addresses battery drain while the device is asleep, not just whether it sleeps.
- **No more accidental wakes:** "SM8550: keep the EVO fan and Thor lid from waking suspend," plus a change making the PCIe WAKE# GPIOs active-low.
- **Retroid Pocket Nova extras:** suspend-to-RAM on the Nova is listed as its own entry, and the Nova's top buttons are now mapped to F2 and F3.
- **Kernel update:** SM8550 moves to Linux 7.3.5 in this build, with broken qce crypto disabled, according to the changelog.

## Other device fixes

- **Retroid Pocket Classic 6:** support added for the button variant of the Classic 6, listed in the changelog under SM8550.
- **Anbernic RG DS and RG DS Plus:** charge current limit set to 1.5 A. The RG DS also gains IMU motion sensor support — the changelog lists "add imu support to RG DS and RG Vita Pro" for the RK35x6 family, and the RK3566 kernel entry notes the RG DS IMU specifically.
- **Wi-Fi on SM6115 and SM4450:** a fix for Wi-Fi speed on networks using protected management frames (PMF).
- **Wi-Fi on RK3566:** a patch for Wi-Fi speed and stability.
- **RK3326:** a Vulkan fix, plus RAM improvements transferred from the RK3566 build.
- **SM6115 graphics:** Mesa no longer uses 8bpp UBWC on the Adreno 610, which the changelog says garbled GL textures, and RetroArch gets threaded video enabled on SM6115.
- **Trimui TG4070:** initial bring-up on the SM6450 platform appears in this release, with its own download image listed on the release page. I am treating that as early support, because the changelog calls it an initial bring-up.
- **Original AYN Odin (SDM845):** the Home button is freed up for emulators.

## Emulators and frontend

- **armGBA:** a new libretro core, added in this build "for GB, GBC and GBA" — Game Boy, Game Boy Color, and Game Boy Advance in one core.
- **ARMSX2:** the standalone PlayStation 2 emulator moves to version 2.9.5.
- **DuckStation:** the standalone build gets a version bump; the release notes do not name a version number, so I am not naming one either.
- **dsperate:** the standalone package moves to v4.0.1.
- **RetroArch and EmulationStation:** both get package bumps in the changelog.
- **SwanStation:** a patch to lower shader memory use.
- **Vita3K+ and Xemu:** Vita3K+ is updated to v1.4, and Xemu-SA is updated with a new BIOS check warning.

## How to get it

If you are already running ROCKNIX, the release page says to download and install the update online via the System Settings menu. If the online update does not work, the same page says to download the release from GitHub, copy the update to the device's update share over the network, and reboot — the update then begins automatically. Fresh installs are per-platform images, and the release page lists which image belongs to which device, so check your exact model against that table before flashing anything.

My take is simple: if you own a Thor, an Odin 2, a Retroid Pocket 6, or a Nova and you have been putting off ROCKNIX because of sleep, this is the build that addresses the reason you were waiting.
