---
title: "nvdriver-windows Update: The Rust Driver Already Boots an RTX 5090 to D3D12 — Still Zero Releases"
description: "A commit audit by The Benchmarque found nvdriver-windows' 111,616-byte Rust WDDM miniport has passed nvidia-smi, CUDA 13.5 discovery, and D3D12CreateDevice on a live VFIO RTX 5090. It still has zero binary releases, no monitor scanout or gaming benchmarks, and requires test-signing that breaks kernel anti-cheat."
summary: "A commit audit by The Benchmarque found nvdriver-windows' 111,616-byte Rust WDDM miniport has passed nvidia-smi, CUDA 13.5 discovery, and D3D12CreateDevice on a live VFIO RTX 5090. It still has zero binary releases, no monitor scanout or gaming benchmarks, and requires test-signing that breaks kernel anti-cheat."
pubDate: 2026-12-07
publishedAt: 2026-12-07T13:35:00-06:00
author: "Vet, VetTV Studios"
category: windows
type: news
tags: ["nvdriver-windows", "nvidia", "rust", "windows-drivers", "gpu"]
cover: "covers/nvdriver-windows-rtx-5090-d3d12-no-releases.png"
sources:
  - title: "The Benchmarque, Dec 6, 2026: Clean-Room Rust NVIDIA Driver Hits Live RTX 5090 on Windows: D3D12CreateDevice S_OK, 111 KB .sys, Yet Zero Releases"
    url: "https://thebenchmarque.com/articles/nvdriver-windows-rust-rtx-5090-wddm-bringup"
source: "Article Desk: nvdriver-windows-rtx-5090-d3d12-no-releases.md"
---

Yesterday I covered nvdriver-windows here on VetTV News, and I was careful about it — the early coverage in both directions didn't hold up. The "near ready" hype oversold it, and the "empty roadmap" dismissal undersold it. Today there's a proper follow-up, because someone actually read the commits. This is that update, and the honest version is: real progress, still do not install.

## What the audit actually found working

The Benchmarque's commit audit, checked against the GitHub API and the project's own documentation on December 6, found that the blank README support matrix is badly out of sync with the code. The repository holds 126 files, including 56 Rust source files, and the work has moved through 19 bring-up waves against a GeForce RTX 5090 passed through via VFIO into Windows 11 Pro.

The headline numbers are specific. The Benchmarque's audit found the Rust WDDM miniport, `nvdriver_wddm.sys`, compiled to 111,616 bytes. On live RTX 5090 hardware, it booted the GSP-RM firmware to ready, unloaded cleanly, and passed `nvidia-smi` with a return code of 0 and no error cells. It passed live CUDA 13.5 enumeration reporting 170 SMs, and it initialized the Vulkan ICD. Then, in commits pushed on December 6, it reached live command submission and `D3D12CreateDevice` returning S_OK — that's the call an application makes to create a Direct3D 12 device, and getting it to succeed on real silicon is a genuine milestone for a clean-room driver this young. The audit also reports zero BSODs across those bring-up waves.

I'll be straight about the limits of that evidence, too. This is one audit of the project's own commits and handoff log, and The Benchmarque itself notes that no independent third-party benchmark has yet reproduced the D3D12 milestone outside the author's VFIO harness. So I'm reporting what the commits show, attributed to that audit — not treating it as independently benchmarked fact.

## What is still missing

Everything that would make this a driver you or I could actually use.

There are still zero binary releases. No installer, no packaged `.sys` on GitHub Releases — nothing to download and run. There is no verified physical monitor scanout on live hardware, which means it has not been shown actually driving a display. There is not a single Windows gaming frame-rate result, and no Windows CUDA or PyTorch throughput benchmark against NVIDIA's stock driver. And so far the live-silicon verification covers exactly one card: the RTX 5090. The Benchmarque reports the other chip variants in the project remain offline unit-tested only.

It's also not a fully self-contained replacement for NVIDIA's stack. Per the audit, the bring-up still loads NVIDIA's own signed GSP firmware at runtime and interfaces with stock closed user-mode DLLs taken from the machine. That's normal for this stage of a driver project, but it matters if anyone tells you this is already a drop-in open alternative. It isn't.

## Why you still can't — and shouldn't — install it

The project's own install documentation warns against uninstalling the stock NVIDIA driver on a primary machine. Bringing this driver up currently requires a disposable VFIO Windows VM with test-signing turned on — `bcdedit /set testsigning on` — and a fallback virtual display.

That test-signing requirement is the deal-breaker for gaming PCs, full stop. Running Windows with test-signing on breaks kernel-mode anti-cheat on sight — The Benchmarque names Vanguard, Ricochet, and Easy Anti-Cheat. So even if a release appeared tomorrow, the signing problem stands between this driver and mainstream Windows gaming: Microsoft's kernel-mode code signing requirements under Secure Boot don't bend for a hobby driver, and competitive multiplayer games won't either.

So my verdict hasn't changed since yesterday, it's just better informed. Dismissing nvdriver-windows as an empty roadmap was wrong — a 111,616-byte Rust miniport getting an RTX 5090 through `nvidia-smi`, CUDA discovery, and a successful D3D12 device creation is real work, done fast. Calling it near ready was also wrong — zero releases, no scanout, no game benchmarks, and a test-signing requirement that kills anti-cheat. It's a project worth watching closely. It is not a driver worth installing. When there's a release, a scanout demo, or an independent benchmark, I'll cover that here too.

## Sources

- The Benchmarque, Clean-Room Rust NVIDIA Driver Hits Live RTX 5090 on Windows: D3D12CreateDevice S_OK, 111 KB .sys, Yet Zero Releases: https://thebenchmarque.com/articles/nvdriver-windows-rust-rtx-5090-wddm-bringup
