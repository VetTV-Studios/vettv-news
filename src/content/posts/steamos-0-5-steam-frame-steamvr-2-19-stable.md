---
title: "SteamOS 0.5 for Steam Frame and SteamVR 2.19 Are Out for Everyone"
description: "Valve released SteamVR 2.19 on December 1 at 2:01 p.m. CT and SteamOS 0.5 for Steam Frame at 2:48 p.m. CT, moving the recent betas to all users. SteamVR 2.19 raises default streaming resolution and sharpens streamed text and color, and SteamOS 0.5 adds a display sharpness control, prism correction and microphone echo cancellation."
summary: "Valve released SteamVR 2.19 on December 1 at 2:01 p.m. CT and SteamOS 0.5 for Steam Frame at 2:48 p.m. CT, moving the recent betas to all users. SteamVR 2.19 raises default streaming resolution and sharpens streamed text and color, and SteamOS 0.5 adds a display sharpness control, prism correction and microphone echo cancellation."
pubDate: 2026-12-02
publishedAt: 2026-12-02T08:30:00-06:00
author: "Vet, VetTV Studios"
category: gaming
type: news
tags: ["steam-frame", "steamvr", "steamos"]
offTopic: true
trending: false
draft: false
cover: "covers/steamos-0-5-steam-frame-steamvr-2-19-stable.png"
sources:
  - title: "Valve: SteamOS 0.5 for Steam Frame, Dec. 1, 2026, 2:48 p.m. CT"
    url: "https://store.steampowered.com/news/app/4165890/view/694278903563291555"
  - title: "Valve: Introducing SteamVR 2.19, Dec. 1, 2026, 2:01 p.m. CT"
    url: "https://store.steampowered.com/news/app/250820/view/683019904491719692"
  - title: "GamingOnLinux: SteamOS 0.5 for Steam Frame now released to everyone, Dec. 2, 2026"
    url: "https://www.gamingonlinux.com/2026/12/steamos-0-5-for-steam-frame-now-released-to-everyone/"
  - title: "GamingOnLinux: SteamVR 2.19 is out now with better streaming quality, Dec. 2, 2026"
    url: "https://www.gamingonlinux.com/2026/12/steamvr-2-19-is-out-now-with-better-streaming-quality/"
  - title: "VetTV News: SteamVR Beta 2.19.5 and SteamOS 0.5.11 Beta"
    url: "https://news.vettvstudios.com/posts/steamos-0-5-11-beta-steam-frame-steamvr-2-19-5/"
  - title: "Cover photo: SteamVR 2.19 streaming comparison image, by Valve, SteamVR 2.19 release notes"
    url: "https://store.steampowered.com/news/app/250820/view/683019904491719692"
---
Valve released [SteamVR 2.19](https://store.steampowered.com/news/app/250820/view/683019904491719692) on December 1 at 2:01 p.m. CT, then [SteamOS 0.5 for Steam Frame](https://store.steampowered.com/news/app/4165890/view/694278903563291555) at 2:48 p.m. CT. The Steam Frame post says SteamOS 0.5 "has just been released for all users." Both updates follow the release candidates we covered last week, [SteamVR Beta 2.19.5 and SteamOS 0.5.11 Beta](/posts/steamos-0-5-11-beta-steam-frame-steamvr-2-19-5/), and are now on the default channels instead of beta.

## SteamVR 2.19

Valve opens the notes with: "Today's SteamVR brings improvements to streamed image quality: sharper text, clearer colors, and better detail." The streaming changes include:

- The default encoded video size on Steam Frame goes "from 1152 to 1280." The default render scale for streamed PC VR is now 1.5, "targeting 1.4× the headset's panel resolution."
- Better color filtering before encoding, sharper peripheral image quality outside the foveated region, and "Crisper text and UI throughout SteamVR."
- Chroma-key transparency, which "enables Room View with remote dashboards and other use cases." Host chroma-key settings moved to **Play Area**, and there are now per-app chroma-key settings. On Quest, chroma key "requires opting into the Steam Link beta."
- Steam Link support for "Intel Arc, Intel Iris and Intel UHD Graphics 700-series & up."
- A fix for "a possible cause of Error 17," plus per-game haptics settings and per-application refresh-rate overrides.

**For gaming laptops:** Valve writes that "On laptops with two GPUs, Steam Link now uses the high-performance GPU, unless a Windows graphics preference is set for SteamVR." That covers hybrid-graphics machines like Vet's MSI laptop with an RTX 3050. If you set a Windows graphics preference for SteamVR earlier, that setting still wins.

The Linux section matters for Bazzite and other desktop Linux setups. SteamVR "now runs under the Sniper runtime," "Non-Proton OpenXR games can now launch without SteamVR already running," and the OpenVR and OpenXR runtimes "can now run inside Flatpak, bubblewrap, and other sandbox environments." Valve also added a 32-bit OpenXR runtime symlink "which can also be used by Proton," lists "Improved performance on Nvidia with wired headsets," and fixed "a performance regression that was causing some games to run at half rate."

## SteamOS 0.5 for Steam Frame

The headset update "Added global display sharpness control (defaulting to ON)," found under VR Settings > Display > Display Sharpness. Valve also "Reduced 'green tint' on high frequency greyscale image content." Overlay render quality "is now always set to Low on Steam Frame, and the option is hidden," which Valve says "fixes problems that happened when Ultra was selected." The release also "Removed Advanced Supersampling support on Steam Frame."

Other changes:

- A sturdier connection through the Steam Frame Wireless Adapter, better eye-tracking latency, and lower idle power use when a VR game is left running.
- Accessibility settings for prism correction (diplopia), under Advanced Settings > General > Accessibility. The headset needs a restart for it to apply.
- "Echo cancellation and noise suppression for external microphones." Controls to turn them off require the current Steam Client Beta.
- Fixes for charging in low-power states, black displays after refresh-rate changes, and "a system lock-up caused by certain apps installed from Discover (eg: VLC)."
- WebXR support "in Chromium 157 & up," and the line "SteamVR has been updated to version 2.19."

Valve asks for bug reports in the [Steam Frame Bug Report forum](https://steamcommunity.com/app/4165890/discussions/1/) and the [SteamVR Bug Report forum](https://steamcommunity.com/app/250820/discussions/3/), not in replies to the announcements.

*Sources:* [Valve: SteamOS 0.5 for Steam Frame, Dec. 1, 2026, 2:48 p.m. CT](https://store.steampowered.com/news/app/4165890/view/694278903563291555), [Valve: Introducing SteamVR 2.19, Dec. 1, 2026, 2:01 p.m. CT](https://store.steampowered.com/news/app/250820/view/683019904491719692), [GamingOnLinux: SteamOS 0.5 for Steam Frame now released to everyone](https://www.gamingonlinux.com/2026/12/steamos-0-5-for-steam-frame-now-released-to-everyone/), [GamingOnLinux: SteamVR 2.19 is out now with better streaming quality](https://www.gamingonlinux.com/2026/12/steamvr-2-19-is-out-now-with-better-streaming-quality/), [VetTV News: SteamVR Beta 2.19.5 and SteamOS 0.5.11 Beta](/posts/steamos-0-5-11-beta-steam-frame-steamvr-2-19-5/)

*Cover photo:* SteamVR 2.19 streaming comparison image by Valve, from the [SteamVR 2.19 release notes](https://store.steampowered.com/news/app/250820/view/683019904491719692). Cropped and overlaid with the VetTV News logo and headline.
