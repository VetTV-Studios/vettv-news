---
title: "PPSSPP 2.0 Adds PSP Firmware and XMB Support, a Native Metal Renderer and IR-Only JITs"
description: "Henrik Rydgård released PPSSPP 2.0 on Dec. 9, 2026, calling it the biggest PPSSPP release in a long time. The PSP emulator can now install real PSP firmware and run the XMB, UMD video and PS1 games, and it adds a native Metal backend for iOS and Mac. The iOS App Store update went live at 6:18 p.m. CT."
summary: "Henrik Rydgård released PPSSPP 2.0 on Dec. 9, 2026, calling it the biggest PPSSPP release in a long time. The PSP emulator can now install real PSP firmware and run the XMB, UMD video and PS1 games, and it adds a native Metal backend for iOS and Mac. The iOS App Store update went live at 6:18 p.m. CT."
pubDate: 2026-12-10
publishedAt: 2026-12-10T09:00:00-06:00
order: 4
author: "Vet, VetTV Studios"
category: gaming
type: news
tags: ["ppsspp", "emulation", "retro"]
offTopic: true
trending: false
draft: false
cover: "covers/ppsspp-2-0-psp-firmware-xmb-metal.png"
sources:
  - title: "PPSSPP: PPSSPP 2.0 is out!, by Henrik Rydgård, Dec. 9, 2026"
    url: "https://www.ppsspp.org/news/release-2.0/"
  - title: "PPSSPP: v2.0 release on GitHub, Dec. 9, 2026"
    url: "https://github.com/hrydgard/ppsspp/releases/tag/v2.0"
  - title: "Apple App Store: PPSSPP - PSP emulator, version 2.0, Dec. 9, 2026, 6:18 p.m. CT"
    url: "https://apps.apple.com/us/app/ppsspp-psp-emulator/id6496972903"
  - title: "Cover photo: PPSSPP iPad App Store screenshot (KurokPSP homebrew), Millionth Line AB, Apple App Store"
    url: "https://apps.apple.com/us/app/ppsspp-psp-emulator/id6496972903"
---
PPSSPP developer Henrik Rydgård released [PPSSPP 2.0](https://www.ppsspp.org/news/release-2.0/) on Dec. 9, 2026. It's a big jump for the open-source PSP emulator, and Rydgård's announcement opens with "PPSSPP 2.0 is finally out!" The [GitHub release](https://github.com/hrydgard/ppsspp/releases/tag/v2.0) went up the same day.

## The headline features

- **PSP firmware and the XMB:** "Firmware installation is now supported and you can run the XMB, including UMD video discs and emulated PS1 games!" You can install firmware from the update files on game discs or from a firmware updater `EBOOT.PBP`. With firmware installed, video playback and fonts use low-level emulation. You have to supply the firmware yourself. PPSSPP doesn't include it.
- **New CPU path:** "All JITs are now IR-based. The old x86-64, ARM64 and ARM32 JITs have been removed."
- **Metal on Apple devices:** PPSSPP gets a "new native Metal rendering backend," and "iOS now uses Metal only, and OpenGL and MoltenVK have been removed there." The minimum versions are now iOS 15 and macOS 12.
- **Accuracy and multiplayer:** The notes list more accurate graphics, audio, video playback and CPU emulation, improved ad hoc multiplayer, a refreshed UI with searchable settings, and many game and crash fixes.

## Where to get it

- **iOS and iPadOS:** Rydgård wrote that the iOS build would arrive "whenever Apple has finished reviewing it." The [App Store listing](https://apps.apple.com/us/app/ppsspp-psp-emulator/id6496972903) already shows version 2.0, released Dec. 9 at 6:18 p.m. CT.
- **Android:** Google Play users get it as a staged rollout. The post says it "will arrive sometime in the next few days."
- **Desktop:** Builds are on ppsspp.org and the GitHub release. The GitHub notes say the Mac DMG may need its quarantine flag cleared with `xattr -dr com.apple.quarantine PPSSPPSDL.app`.

**For Vet's MSI laptop:** the Windows 11 build is available now from the PPSSPP site. If you installed PPSSPP from Flathub on Bazzite, that package updates on its own schedule.

*Sources:* [PPSSPP: PPSSPP 2.0 is out!](https://www.ppsspp.org/news/release-2.0/); [PPSSPP v2.0 on GitHub](https://github.com/hrydgard/ppsspp/releases/tag/v2.0); [App Store: PPSSPP - PSP emulator](https://apps.apple.com/us/app/ppsspp-psp-emulator/id6496972903)

*Cover photo:* PPSSPP iPad screenshot (KurokPSP homebrew) from the [PPSSPP App Store listing](https://apps.apple.com/us/app/ppsspp-psp-emulator/id6496972903), © Millionth Line AB. Cropped and overlaid with the VetTV News logo and headline.
