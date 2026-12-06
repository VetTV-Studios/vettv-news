---
title: "CachyOS Nearly Matches Windows 11 on AMD — Nvidia and Intel Still Lag"
description: "ComputerBase's 19-game benchmark, reported by Windows Forum, found CachyOS at 99–100% of Windows 11 26H2 raster performance on a Radeon RX 9070 XT, while an RTX 5070 Ti ran at 83–87% and an Intel Arc B580 at 78%."
summary: "ComputerBase's 19-game benchmark, reported by Windows Forum, found CachyOS at 99–100% of Windows 11 26H2 raster performance on a Radeon RX 9070 XT, while an RTX 5070 Ti ran at 83–87% and an Intel Arc B580 at 78%."
pubDate: 2026-12-06
publishedAt: 2026-12-06T12:02:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["cachyos", "linux-gaming", "windows-11", "benchmarks", "nvidia", "amd"]
cover: "covers/cachyos-windows-11-benchmark-computerbase.png"
offTopic: true
trending: false
draft: false
sources:
  - title: "Windows Forum, Dec 3, 2026: Windows 11 26H2 vs. CachyOS Gaming Benchmarks: AMD Matches Windows, Nvidia and Intel Lag"
    url: "https://windowsforum.com/news/windows-11-26h2-vs-cachyos-gaming-benchmarks-amd-matches-windows-nvidia-and-intel-lag.455222/"
---

CachyOS has effectively caught Windows 11 in rasterized gaming if you run an AMD Radeon card, and it has not caught it if you run Nvidia or Intel. That is the split result from ComputerBase's 19-game benchmark, published December 1 and [reported by Windows Forum](https://windowsforum.com/news/windows-11-26h2-vs-cachyos-gaming-benchmarks-amd-matches-windows-nvidia-and-intel-lag.455222/). ComputerBase found the Radeon RX 9070 XT at 100% of Windows 11 26H2 performance at WQHD and 99% at Ultra HD in rasterization, the GeForce RTX 5070 Ti at 83% and 87%, and the Intel Arc B580 at 78% at Full HD. In ray tracing, the report puts the Arc B580 at 61%.

I am treating these as ComputerBase's numbers via Windows Forum's reporting, not as my own testing. The vendor split is the story.

## How ComputerBase tested

Windows Forum reports that ComputerBase, in testing by Wolfgang Andermahr, paired a fully updated Windows 11 26H2 installation against CachyOS, the Arch-based distribution tuned for desktop and gaming use. The report lists the Linux stack as follows:

- **Kernel:** Linux 7.3.3.1, as reported by Windows Forum
- **AMD and Intel driver:** Mesa 26.2.6-arch3.1
- **Nvidia driver:** Proprietary driver 620.70.06
- **Compatibility layer:** Valve's Proton Experimental via Steam

The cards were a Sapphire Radeon RX 9070 XT Pure and an MSI GeForce RTX 5070 Ti Ventus 3X OC, tested at WQHD (2560 × 1440) and Ultra HD (3840 × 2160), and a reference-clocked Intel Arc B580 Limited Edition tested separately at Full HD (1920 × 1080). Windows Forum notes ComputerBase said minor in-game setting differences prevented a 100% identical comparison between the Radeon and GeForce models, and that the focus was each card's own delta between the two operating systems.

The 19 Steam titles listed in the report include *007: First Light*, *ARC Raiders*, *Borderlands 4*, *Control Resonant*, *Crimson Desert*, *Cyberpunk 2077*, *Death Stranding 2*, *Doom: The Dark Ages*, *Gears of War: E-Day*, *Halo: Campaign Evolved*, *Hogwarts Legacy*, *Indiana Jones and the Great Circle*, *Kingdom Come: Deliverance 2*, *Pragmata*, *Resident Evil Requiem*, and *Warhammer 40,000: Space Marine 2*.

## The results, by vendor

Windows Forum's table of ComputerBase's geometric-mean results breaks down like this:

- **Radeon RX 9070 XT, rasterization:** 100% of Windows at WQHD and 99% at Ultra HD on average FPS, with percentile FPS at 98% at both resolutions
- **Radeon RX 9070 XT, ray tracing:** 95% at WQHD and 93% at Ultra HD
- **GeForce RTX 5070 Ti, rasterization:** 83% at WQHD and 87% at Ultra HD, with percentile FPS at 88% at both resolutions
- **GeForce RTX 5070 Ti, ray tracing:** 85% at WQHD and 89% at Ultra HD
- **Intel Arc B580, rasterization:** 78% at Full HD, with percentile FPS at 75%
- **Intel Arc B580, ray tracing:** 61% at Full HD, with percentile FPS at 58%

The head-to-head flip is worth stating plainly. Windows Forum reports that at WQHD in rasterization under Windows 11 26H2, ComputerBase put the RTX 5070 Ti ahead at 124.5 FPS against the RX 9070 XT's 120.1 FPS. On CachyOS, the RX 9070 XT held at 119.6 FPS while the RTX 5070 Ti fell to 103.7 FPS. At 4K, the report says a small GeForce lead on Windows turned into an 11% Radeon advantage on Linux.

The report also tracks AMD's ray-tracing progress in this same ComputerBase series. It says the RX 9070 XT delivered 67% of its Windows ray-tracing performance at 1440p and 60% at 4K in July 2025, 90% and 91% by March 2026, and 95% and 93% in the November 2026 run. Nvidia, by contrast, moved from 80% to 83% in WQHD rasterization over that same July 2025 to November 2026 span, according to the report.

## Averages are not the whole test

ComputerBase flagged caveats, and Windows Forum carried them. I am not going to skip them, because they change what the headline numbers mean in practice:

- **Measurement tools differ:** The report says Linux lacks equivalents to Windows tools such as CapFrameX and MSI Afterburner, and that ComputerBase measured on CachyOS with MangoHud and the Goverlay front end, which polls at fixed intervals rather than logging every frame
- **Shader compilation:** The report says pre-compilation through Steam and Proton worked well on Radeon, but routinely took around ten minutes on GeForce and Intel Arc, and that GeForce still showed shader-compilation stutter in *Borderlands 4* and *Halo: Campaign Evolved*
- **Missing features and crashes:** The report says ray-tracing toggles appeared greyed out in *Resident Evil Requiem*, *Pragmata*, and *The Witcher 3 Remastered*, that *The Witcher 3 Remastered* lacked DLSS support under Linux, and that enabling ray tracing caused crashes in *Control Resonant* on GeForce and *Cyberpunk 2077* on Intel Arc
- **Intel visual problems:** The report says the Arc B580 showed graphical glitches in *The Last of Us Part II* and severe rendering defects in *Crimson Desert* that left that game unplayable
- **Radeon frame pacing:** The report says ComputerBase observed frame-pacing irregularities on Radeon in *Control Resonant*, *Halo: Campaign Evolved*, *Hogwarts Legacy*, *Pragmata*, *Resident Evil Requiem*, and *The Witcher 3 Remastered*

The test was also limited to Steam titles under Proton Experimental. Games from third-party launchers or needing manual Wine work were left out, according to the report.

## The anti-cheat part moved the same week

ComputerBase excluded titles using incompatible kernel-level anti-cheat, and Windows Forum notes the report specifically said Electronic Arts games such as *Battlefield 6* do not run on Linux.

The same report flagged that Easy Anti-Cheat v2 was slated to bring Linux support to *Fortnite*. Windows Forum reports Epic Games then launched *Fortnite* on Linux in beta on December 2, 2026, through Proton and the Epic Games Launcher.

According to the report, EAC v2 on Linux does not use a Windows-style kernel driver. It relies on Secure Boot, TPM 2.0, Measured Boot, signed kernels and modules, IOMMU, Kernel Lockdown Integrity Mode, and eBPF logic paired with a temporary systemd service. The report says Epic worked with maintainers of CachyOS, Bazzite, Fedora, Nobara, Omarchy, and Ubuntu, and that Steam Deck and Steam Machine remain locked out for now because SteamOS does not yet implement the Secure Boot chain EAC v2 requires.

## What I take from it

If you are a Linux gamer deciding whether to switch, your graphics card decides most of this. On the card ComputerBase tested, AMD owners are at raster parity and within single digits in ray tracing. Nvidia owners still pay a performance tax of roughly 13–17% in rasterization in this test, before the shader-compile and crash issues above. Intel Arc owners pay the largest tax in this test, especially in ray tracing.

That is a narrower gap than Linux gaming used to have, and the *Fortnite* launch the same week shows the anti-cheat wall moving. It is not the same as universal compatibility, and ComputerBase's own crash and feature notes are the reason I would not read the AMD average as "Linux has caught Windows, full stop."
