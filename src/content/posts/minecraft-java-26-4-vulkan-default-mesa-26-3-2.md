---
title: "Minecraft Java 26.4 Makes Vulkan the Default, and Mesa 26.3.2 Fixes Two RADV Game Regressions"
description: "Mojang released Minecraft: Java Edition 26.4, Deep Freeze, on Dec. 8, 2026. It makes Vulkan the default graphics backend on PC and keeps OpenGL as a fallback. On Dec. 9, Mesa 26.3.2 fixed RADV regressions in Far Cry 6 on RDNA4 and in Death Stranding 2."
summary: "Mojang released Minecraft: Java Edition 26.4, Deep Freeze, on Dec. 8, 2026. It makes Vulkan the default graphics backend on PC and keeps OpenGL as a fallback. On Dec. 9, Mesa 26.3.2 fixed RADV regressions in Far Cry 6 on RDNA4 and in Death Stranding 2."
pubDate: 2026-12-10
publishedAt: 2026-12-10T08:50:00-06:00
order: 3
author: "Vet, VetTV Studios"
category: gaming
type: news
tags: ["minecraft", "vulkan", "mesa"]
offTopic: true
trending: false
draft: false
cover: "covers/minecraft-java-26-4-vulkan-default-mesa-26-3-2.png"
sources:
  - title: "Mojang: Minecraft: Java Edition 26.4, Dec. 8, 2026, 9:00 a.m. CT"
    url: "https://www.minecraft.net/en-us/article/minecraft-java-edition-26-4"
  - title: "Mesa: Mesa 26.3.2 release notes, Dec. 9, 2026"
    url: "https://docs.mesa3d.org/relnotes/26.3.2.html"
  - title: "GamingOnLinux: Minecraft Java Edition 26.4 Deep Freeze is out with Vulkan as the default, Dec. 9, 2026"
    url: "https://www.gamingonlinux.com/2026/12/minecraft-java-edition-26-4-deep-freeze-is-out-with-vulkan-as-the-default-lots-of-new-content/"
  - title: "Cover photo: Minecraft: Java Edition 26.4 article hero image, Mojang Studios, minecraft.net"
    url: "https://www.minecraft.net/en-us/article/minecraft-java-edition-26-4"
---
Two graphics changes landed this week that matter for PC players on both Windows and Linux.

## Minecraft: Java Edition 26.4 switches to Vulkan

Mojang's [Minecraft: Java Edition 26.4 post](https://www.minecraft.net/en-us/article/minecraft-java-edition-26-4), from the Java Team, went up on Dec. 8, 2026, at 9:00 a.m. CT. The update is called Deep Freeze. It adds the Ice Caves biome, the Frostbite mob, packed ice brick, snow brick and calcite block sets, jukebox playlists and a new music disc, "Flurry" by Hyper Potions.

The biggest technical change is under "Vulkan Support." The patch notes say:

- "Vulkan is now the default graphics backend."
- "OpenGL will still be used as a fallback if Vulkan 1.2 is not supported."
- The Vulkan backend no longer requires the dynamic rendering or push descriptor extensions.
- The "Prefer Vulkan" option "is no longer considered experimental," and "Default" now behaves the same as "Prefer Vulkan."
- The game no longer changes the setting by itself if it detects a startup crash.

The update also sets Java's heap size automatically, using up to 25% of system RAM with a 4 GB cap. You can still override it with startup arguments.

Mods that hook into the OpenGL renderer may need updates. If a modpack breaks, switching the Graphics API video setting back to OpenGL is the first thing to try.

## Mesa 26.3.2 fixes RADV regressions

Mesa 26.3.2 is dated Dec. 9, 2026. Its [release notes](https://docs.mesa3d.org/relnotes/26.3.2.html) call it "a bug fix release which fixes bugs found since the 26.3.1 release." Game-related fixes listed in the notes:

- **Far Cry 6 on RDNA4 (RADV):** water surfaces missing or partly black. This was a regression in 26.3.1. The bug report says 26.2.6 was fine.
- **Death Stranding 2 (RADV):** some NPCs rendering wrong, broken since Mesa 26.3.0.
- **RADV:** a GPU hang when mixing compute shader objects with ray tracing pipelines, and a segfault when depth test is dynamic and the fragment shader writes depth, a 26.3 regression.
- **Payday 2:** a crash on Intel's Arc B580 (ANV).
- **Alien: Isolation:** an assert at launch.
- **Space Station 14:** broken graphics on the D3D12 driver.

Mesa 26.3.2 also fixes Navi 48 video decode reading stale data, and an NVK bug copying buffers to R8 images on Kepler.

**For Vet's MSI laptop:** Minecraft's Vulkan switch applies on Windows 11 and on Linux, and the RTX 3050 supports Vulkan 1.2, so the game should use Vulkan by default on both. Mesa's fixes are for AMD, Intel and the open NVK driver, so they don't touch the RTX 3050 on NVIDIA's proprietary driver. Bazzite's newest unstable build, 45.20261209.1, still ships Mesa 26.3.1, so AMD-based Bazzite handhelds will get these fixes in a later image.

*Sources:* [Mojang: Minecraft: Java Edition 26.4](https://www.minecraft.net/en-us/article/minecraft-java-edition-26-4); [Mesa 26.3.2 release notes](https://docs.mesa3d.org/relnotes/26.3.2.html); [GamingOnLinux, Dec. 9, 2026](https://www.gamingonlinux.com/2026/12/minecraft-java-edition-26-4-deep-freeze-is-out-with-vulkan-as-the-default-lots-of-new-content/); [Bazzite releases](https://github.com/ublue-os/bazzite/releases)

*Cover photo:* Minecraft: Java Edition 26.4 article hero image from [minecraft.net](https://www.minecraft.net/en-us/article/minecraft-java-edition-26-4), © Mojang Studios. Cropped and overlaid with the VetTV News logo and headline.
