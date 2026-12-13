---
title: "Windows 11's Emergency Bluetooth Patch Is Out — but Task Manager Still Lies About Your CPU Speed"
description: "Microsoft's Dec 11 out-of-band update KB5143899 fixed the Bluetooth hands-free calling breakage from Patch Tuesday — the third emergency update in four days. What it did not fix: a Task Manager bug, confirmed by Microsoft the same day, that freezes the CPU speed readout at the processor's base frequency or a fixed low value. The bug started in the Nov 19 preview update KB5132057, rode the Dec 8 security update onto patched machines, affects Windows 11 24H2 through 26H2 on Intel and AMD — and is strictly cosmetic. Your CPU is boosting fine; Task Manager just cannot show it."
summary: "Microsoft's Dec 11 out-of-band update KB5143899 fixed the Bluetooth hands-free calling breakage from Patch Tuesday — the third emergency update in four days. What it did not fix: a Task Manager bug, confirmed by Microsoft the same day, that freezes the CPU speed readout at the processor's base frequency or a fixed low value. The bug started in the Nov 19 preview update KB5132057, rode the Dec 8 security update onto patched machines, affects Windows 11 24H2 through 26H2 on Intel and AMD — and is strictly cosmetic. Your CPU is boosting fine; Task Manager just cannot show it."
pubDate: 2026-12-13
publishedAt: 2026-12-13T10:05:00-06:00
author: "Vet, VetTV Studios"
category: windows
type: news
tags: ["windows-11", "microsoft", "kb5143899", "task-manager", "bugs"]
cover: "covers/windows-11-task-manager-cpu-speed-bug.png"
sources:
  - title: "Microsoft Windows release health: Windows 11, version 26H2 known issues — 'Task Manager might display incorrect CPU speed after Windows updates' (Confirmed, originating update KB5132057)"
    url: "https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-26h2"
  - title: "Pureinfotech: Windows 11 Task Manager CPU speed bug"
    url: "https://pureinfotech.com/windows-11-task-manager-cpu-speed-bug/"
  - title: "Windows Latest, Dec 12, 2026: Windows 11 KB5143899 is the third forced update in four days"
    url: "https://www.windowslatest.com/2026/12/12/windows-11-kb5143899-is-the-third-forced-update-in-four-days-after-decembers-patch-tuesday-broke-bluetooth-calls-and-task-manager-and-microsoft-is-still-cleaning-up-the-mess/"
source: "Article Desk: windows-11-task-manager-cpu-speed-bug.md"
---

On Friday we covered **KB5143899**, Microsoft's Dec 11 out-of-band update that repaired Bluetooth hands-free calling after the Dec 8 Patch Tuesday release (KB5135566) broke HFP calls in apps like Phone Link. Two things are worth adding to that story: the week it landed in, and the bug it left behind.

## Three emergency updates in four days

KB5143899 was not an isolated fire drill. The sequence, per Windows Latest's Dec 12 accounting: **Dec 8** brought Patch Tuesday (KB5135566), which broke Bluetooth calling. **Dec 10** brought an emergency out-of-band security patch, **KB5143579**, for an Internet Information Services flaw. **Dec 11** brought KB5143899 (with hotpatch KB5143900 and KB5143901 for 26H1) to fix the Bluetooth breakage, moving systems to builds **26300.10253 (26H2), 26200.10253 (25H2) and 26100.10253 (24H2)**. KB5143899's own known issue remains the Autodesk Desktop Connector one from Friday's piece: cloud files grown larger can sync back with unreadable portions.

## The bug still standing: Task Manager's frozen CPU speed

Open Task Manager, go to Performance, click CPU, and on an affected machine the **Speed figure just sits there** — stuck at the processor's base frequency, or pinned at a fixed low value like 1.3 or 1.5 GHz — no matter what the machine is actually doing.

Microsoft confirmed the issue on its **Windows release health dashboard on Dec 11**, and the entry is worth reading carefully because it corrects the obvious assumption:

- **Origin:** the **Nov 19 optional preview update, KB5132057** — not Patch Tuesday. The December security updates (KB5135566, and the Dec 10 KB5143579 that replaced it) carried the bug forward onto fully patched machines.
- **Affected:** Windows 11 versions **24H2, 25H2, 26H1 and 26H2**, with reports spanning **Intel and AMD** processors.
- **Impact, in Microsoft's words:** the issue "is strictly with the Task Manager reading and reporting of processor speed. **It does not affect actual device or CPU performance.**" Your processor is boosting normally. One tool is failing to show it — and Microsoft notes other monitoring tools may keep reporting frequency correctly.

## What to do about it

- **Check real clocks with a tool that reads the chip directly.** CPU-Z or HWiNFO will show your actual, moving clock speeds. If those climb under load, your CPU is fine and only Task Manager is stuck. Do not change power plans, repaste, or return a laptop over a frozen number.
- **Preview-only installs can roll back.** If you installed the November preview KB5132057 but *not* the December security updates, uninstalling the preview (Settings → Windows Update → Update history → Uninstall updates) restores normal reporting, per user reports in Microsoft's Tech Community. If you are on the December security updates, that door is closed — and you should not uninstall a security update to fix a cosmetic readout.
- **The fix:** Microsoft says a resolution is "planned for a future Windows update." No date has been announced, and Microsoft has published no official workaround in the meantime.

## The VetTV read

A display-only bug sounds trivial until you remember what Task Manager is: the first tool most people open when a PC feels slow. A frozen 1.15 GHz readout on a healthy machine sends people down a hardware-troubleshooting hole — coolers, power plans, warranty returns — for a number that was never real. Microsoft confirmed it the same day it shipped the Bluetooth fix, which is the right order of operations. Now it needs the actual fix, dated.
