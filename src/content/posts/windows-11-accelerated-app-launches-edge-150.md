---
title: "Windows 11 Adds Accelerated App Launches, and Edge 150 Is First to Use Them"
description: "Microsoft's new Windows 11 accelerated app launch framework cuts browser reopen times by 15% on average and up to 33% under heavy multitasking, debuting first in Microsoft Edge 150 with update KB5127936 or later."
summary: "Microsoft's new Windows 11 accelerated app launch framework cuts browser reopen times by 15% on average and up to 33% under heavy multitasking, debuting first in Microsoft Edge 150 with update KB5127936 or later."
pubDate: 2026-10-30
publishedAt: 2026-10-30T15:28:37.000Z
author: "Vet, VetTV Studios"
category: windows
type: news
tags: ["windows-11","microsoft-edge","performance"]
offTopic: true
cover: "covers/windows-11-accelerated-app-launches-edge-150.png"
sources:
  - title: "Microsoft Edge Blog (Oct. 29, 2026): Edge is faster on Windows with accelerated app launches"
    url: "https://blogs.windows.com/msedgedev/2026/10/29/edge-is-faster-on-windows-with-accelerated-app-launches/"
  - title: "Microsoft Learn: Accelerated launch"
    url: "https://learn.microsoft.com/en-us/windows/apps/develop/launch/accelerated-launch"
source: "VetTV: Windows 11 accelerated app launches"
---

Windows 11 has introduced an operating-system optimization called **accelerated app launches**, and **Microsoft Edge 150** is the first application built to take advantage of it, according to a [Microsoft Edge Dev Blog post](https://blogs.windows.com/msedgedev/2026/10/29/edge-is-faster-on-windows-with-accelerated-app-launches/) published October 29, 2026.

## How accelerated app launches work

When a multi-process desktop app like a web browser is already running—either in a visible window or in the background—clicking its taskbar icon, launching it from the Start menu, or clicking a link inside another program historically forced Windows to spin up a short-lived intermediary process just to discover the existing instance, forward the launch parameters, and exit. Under heavy CPU or disk load, that redundant process creation creates noticeable lag before a new tab or window appears.

With accelerated app launches, Edge registers its already-running instance directly with Windows. When a new launch request arrives, the OS bypasses the throwaway intermediary process altogether and routes the activation straight to the active browser process.

## Measured speed improvements

According to Microsoft's telemetry published on the Edge Dev Blog, skipping that intermediary handoff yields measurable real-world gains whenever Edge is already running:

- **Around 15% faster launch times** on average across typical everyday Windows 11 usage.
- **Up to 33% faster launches** during heavy multitasking workloads, when CPU contention and background I/O normally slow down new process creation the most.

Those numbers apply specifically to reopening or passing links to an already-active instance—not cold-starting the browser for the first time after a reboot.

## System requirements

Getting the speedup requires both an updated browser and a recent Windows 11 build:

- **Microsoft Edge version 150** or later.
- **Windows 11** (versions 25H2, 26H1, or 26H2) with the October preview update, **KB5127936**, or any subsequent cumulative update that includes the change. We broke down the other desktop and gaming additions in that release in our [KB5127936 coverage](/posts/windows-11-kb5127936-context-menu-xbox-task-view/).

## What it means for third-party Windows apps

Other Windows applications do not receive accelerated app launches automatically. As detailed in [Microsoft Learn's Accelerated Launch documentation](https://learn.microsoft.com/en-us/windows/apps/develop/launch/accelerated-launch), the capability is exposed through a **limited-access Windows API** that developers must explicitly opt into and implement. If Microsoft widens access beyond Edge to heavy single-instance desktop apps—such as Discord, Slack, Spotify, Steam, or Electron-based productivity tools—the same OS-level shortcut could trim responsiveness delays across Windows 11, especially on lower-power laptops and Windows gaming handhelds where CPU overhead is felt first.

*Sources:* [Microsoft Edge Blog (Oct. 29, 2026)](https://blogs.windows.com/msedgedev/2026/10/29/edge-is-faster-on-windows-with-accelerated-app-launches/), [Microsoft Learn: Accelerated launch](https://learn.microsoft.com/en-us/windows/apps/develop/launch/accelerated-launch).
