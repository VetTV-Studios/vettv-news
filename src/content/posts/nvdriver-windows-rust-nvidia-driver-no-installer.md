---
title: "Open-Source Rust Nvidia Driver Comes to Windows — But There's No Installer Yet"
description: "Notebookcheck reports NVDRIVER-Windows, a clean-room Rust WDDM driver project led by Eric Hartford, is in early architecture phase with no installable build, despite targeting DirectX 11/12, Vulkan, OpenGL, and CUDA."
summary: "Notebookcheck reports NVDRIVER-Windows, a clean-room Rust WDDM driver project led by Eric Hartford, is in early architecture phase with no installable build, despite targeting DirectX 11/12, Vulkan, OpenGL, and CUDA."
pubDate: 2026-12-06
publishedAt: 2026-12-06T12:06:00-06:00
author: "Vet, VetTV Studios"
category: windows
type: news
tags: ["nvidia", "rust", "drivers", "windows", "open-source"]
cover: "covers/nvdriver-windows-rust-nvidia-driver-no-installer.png"
offTopic: true
trending: false
draft: false
sources:
  - title: "Notebookcheck, Dec 5, 2026: NVDRIVER-Windows aims to bring open-source Nvidia drivers"
    url: "https://www.notebookcheck.net/NVDRIVER-Windows-aims-to-bring-open-source-Nvidia-drivers.1469297.0.html"
  - title: "GitHub: nvdriver/nvdriver-windows — The Official Unofficial NVIDIA Windows Driver"
    url: "https://github.com/nvdriver/nvdriver-windows"
  - title: "Windows Forum, Dec 5, 2026: NVDRIVER-Windows: Open-Source Nvidia Driver Project in Early Development, Not Installable"
    url: "https://windowsforum.com/news/nvdriver-windows-open-source-nvidia-driver-project-in-early-development-not-installable.455501/"
  - title: "Neowin, Dec 5, 2026: Open-source Windows Nvidia driver near ready, & it's made on Microsoft's favorite language"
    url: "https://www.neowin.net/news/open-source-windows-nvidia-driver-near-ready--its-made-on-microsofts-favorite-language/"
---

There is now an open-source, clean-room Nvidia driver project for Windows written in Rust. There is not a driver you can install. Both of those facts are in the project's own documentation, and I am putting the second one in the lede because some of the coverage around this project runs ahead of it.

[Notebookcheck reported on December 5](https://www.notebookcheck.net/NVDRIVER-Windows-aims-to-bring-open-source-Nvidia-drivers.1469297.0.html) that developers led by Eric Hartford of QuixiAI have started building NVDRIVER-Windows, a Windows port of NVDRIVER, as a separate GitHub repository aiming to deliver a clean-room alternative to Nvidia's proprietary Windows graphics stack. The [project repository itself](https://github.com/nvdriver/nvdriver-windows) describes its status in plain language: "Early Architecture & Planning," and "not yet installable or ready for daily-driver desktop, gaming, or CUDA use." When I opened the repository, it showed zero releases.

This is a tech-watch follow-up from me, not a download recommendation. Keep Nvidia's official driver on any machine you use.

## What the project says it wants to build

Notebookcheck lists the planned API support as DirectX 11, DirectX 12, Vulkan, OpenGL, and CUDA. The repository's own core objectives line up with that, and add the desktop and media pieces:

- **WDDM miniport:** A native Windows Display Driver Model kernel miniport, `nvdriver_wddm.sys`, interfacing with `dxgkrnl.sys`, targeting Desktop Window Manager composition, multi-monitor output, HDR, high refresh rates, and VRR/G-Sync, according to the repository
- **Gaming APIs:** Hardware-accelerated Direct3D 11/12, Vulkan, and OpenGL through clean-room or open user-mode driver layers, according to the repository
- **CUDA and media:** Full GPU compute, PyTorch, `llama.cpp`, NVENC/NVDEC media acceleration, and hardware telemetry, according to the repository
- **All-Rust code:** The repository says both the shared GPU hardware core and the Windows miniport are written in `#![no_std]` Rust using Microsoft's `windows-drivers-rs` WDK bindings
- **GPU coverage as a target:** Notebookcheck says the project targets architectures spanning Maxwell through Blackwell, and the repository's support matrix also lists Rubin entries and says pre-Maxwell generations — Kepler, Fermi, and Tesla — are out of scope

A target in a support matrix is not support. [Windows Forum's December 5 follow-up](https://windowsforum.com/news/nvdriver-windows-open-source-nvidia-driver-project-in-early-development-not-installable.455501/) makes that point directly about this repository: in the matrix legend, a blank entry means a supported target that has not been started.

## The point of it: removing software locks

Notebookcheck says the Windows initiative targets the Windows Display Driver Model with the goal of removing software locks typically enforced on consumer GeForce GPUs. The repository states the same principle as "No Artificial Software Locks," listing:

- **NVENC sessions:** Unlocked NVENC sessions, removing the session limits Notebookcheck also lists as a planned capability
- **Resizable BAR:** Enabled by default
- **Telemetry:** Unrestricted hardware telemetry
- **PCIe peer-to-peer:** PCIe P2P where the silicon supports it

Those are goals stated by the project. Windows Forum notes none of them has been shown working on Windows, and that the repository's performance table against Nvidia's driver is meant to be filled in only as head-to-head benchmarks are run.

## Where it actually stands

The repository lays out a four-phase roadmap, and it is still on the first one:

- **Phase 1 — Foundation:** Align the shared Rust core from the Linux project and set up the Rust WDK build pipeline, kernel hygiene checks, and a test-signed VM with VFIO passthrough
- **Phase 2 — Bring-up and compute:** Build the miniport skeleton, map PCIe BARs and MMIO, add DMA and MSI-X interrupts, GPU memory management, command submission, CUDA compute, telemetry, and reset recovery
- **Phase 3 — Desktop display:** Enumerate connectors, parse EDID, negotiate VidPn topology, and handle multi-monitor modesetting, VRR, and DWM composition
- **Phase 4 — Gaming:** Integrate WDDM memory management and scheduling, then add the Vulkan, Direct3D 11/12, and OpenGL layers, media acceleration, and real-world benchmarks

Notebookcheck's assessment matches that roadmap. It says replicating complex DirectX 12 pipelines and implementing game-specific optimizations will require substantially more engineering effort than porting a Linux kernel module, and that PC gamers should not expect day-one parity with official GeForce releases.

Windows Forum adds two practical hurdles from the project's own guidance. The installation guide says there is no installable `.sys` driver release yet and warns users not to uninstall a working stock Nvidia driver on a daily-use PC. The bring-up guide is aimed at contributors in a disposable VM, not at consumers, and the project plans to use test-signed drivers during development. Windows Forum notes that a project needing test-signing is a long way from something a gamer could use, and that any wider release would also have to clear Microsoft's signing path.

## About the "near ready" framing

[Neowin's December 5 headline](https://www.neowin.net/news/open-source-windows-nvidia-driver-near-ready--its-made-on-microsofts-favorite-language/) calls this project "near ready," and Neowin reports the developer is teasing it as "coming soon" via their official X handle. Neowin's own article text then says the project "is currently in its early architecture and planning phase and is not yet installable or ready for everyday desktop, gaming, or CUDA workloads." I am going with the project documentation over the headline. "Near ready" oversells a repository with no releases and a Phase 1 roadmap.

The Linux results do not change that. Notebookcheck cites early Linux testing on an older Tesla V100 that demonstrated up to 26 percent higher memory bandwidth by unlocking higher HBM2 clock rates. Neowin reports figures from the Linux project's GitHub page — up to 26.8% higher memory bandwidth, with a moderate GPU memory overclock enabled — and notes those figures have not been independently verified. Windows Forum makes the obvious point: those are Linux results, and they say nothing about Windows performance.

## What I am watching for

I cover Windows driver work because a clean-room, open-source alternative to a proprietary graphics stack would matter if it ever shipped. This one has not shipped. The milestones that would change my read are concrete: an installable, signed build, display output working on real hardware, and published head-to-head benchmarks against Nvidia's own Windows driver — the same benchmarks the repository says its empty performance table is waiting for.

Until then, this stays on my tech-watch list as an early architecture project with an ambitious roadmap, led by a named developer, in a public repository. That is worth watching. It is not a driver you can run.
