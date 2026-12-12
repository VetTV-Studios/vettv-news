---
title: "Microsoft Ships a Second Straight Day of Emergency Windows 11 Updates — KB5143899 Fixes the Bluetooth Calling Bug Patch Tuesday Broke"
description: "For the second day in a row, Microsoft has pushed out-of-band Windows 11 updates outside the normal schedule. KB5143899 (26H2, 25H2, 24H2) and KB5143901 (26H1) fix a Bluetooth hands-free calling failure that arrived with the December 8 security update KB5135566 — PCs paired with phones fine, but calls through Phone Link and other HFP apps silently failed. One known issue does carry over: files synced through Autodesk Desktop Connector can still download unreadable while reporting a successful sync, and the only mitigation runs through an enterprise support case."
summary: "For the second day in a row, Microsoft has pushed out-of-band Windows 11 updates outside the normal schedule. KB5143899 (26H2, 25H2, 24H2) and KB5143901 (26H1) fix a Bluetooth hands-free calling failure that arrived with the December 8 security update KB5135566 — PCs paired with phones fine, but calls through Phone Link and other HFP apps silently failed. One known issue does carry over: files synced through Autodesk Desktop Connector can still download unreadable while reporting a successful sync, and the only mitigation runs through an enterprise support case."
pubDate: 2026-12-11
publishedAt: 2026-12-11T20:15:00-06:00
author: "Vet, VetTV Studios"
category: windows
type: news
tags: ["windows-11", "microsoft", "updates", "bluetooth", "patch-tuesday"]
cover: "covers/windows-11-kb5143899-kb5143901-bluetooth-fix.png"
sources:
  - title: "Neowin, Dec 11, 2026: Microsoft releases out-of-band updates KB5143899 and KB5143901 for Windows 11"
    url: "https://www.neowin.net/news/microsoft-releases-out-of-band-updates-kb5143899-and-kb5143901-for-windows-11/"
  - title: "Microsoft Message Center MC1588616 (summary): Out-of-band update released to address an issue affecting applications using Bluetooth hands-free calling"
    url: "https://blog.tophhie.cloud/message-center/mc1588616"
  - title: "Windows Forum, Dec 11, 2026: Windows 11 KB5143899 Fixes Bluetooth Calls, Leaves Autodesk File Corruption Issue Unresolved"
    url: "https://windowsforum.com/news/windows-11-kb5143899-fixes-bluetooth-calls-leaves-autodesk-file-corruption-issue-unresolved.456541/"
source: "Article Desk: windows-11-kb5143899-kb5143901-bluetooth-fix.md"
---

December's Windows patch cycle is turning into a saga. One day after shipping out-of-band updates KB5143579 and KB5143578, Microsoft has done it again — a second consecutive day of emergency releases, this time to repair damage done by its own Patch Tuesday update.

## What shipped

- **KB5143899** covers Windows 11 26H2, 25H2 and 24H2, moving them to builds **26300.10253, 26200.10253 and 26100.10253** respectively.
- **KB5143901** covers Windows 11 26H1, moving it to build **28000.3784**.
- A hotpatch variant, **KB5143900**, carries the same fix to hotpatch-enrolled devices, which install it without a restart.
- Both are **non-security, cumulative, and optional** — they will not force-install. Grab them through **Settings → Windows Update → Check for updates**, or from the Microsoft Update Catalog.

## The fix: Bluetooth calls that paired but never rang

After installing the December 8 security update **KB5135566**, some PCs lost the ability to make or receive calls through applications that use the Bluetooth Hands-Free Profile in its Hands-Free role (HFP-HF) — Microsoft's own Phone Link among them. The failure was easy to misdiagnose: phones still paired and connected normally, messages and notifications kept flowing, and only the actual calling feature was dead. KB5143899 and KB5143901 mark the issue fixed across all four Windows 11 versions.

## The known issue that did not get fixed

The Autodesk problem survives this round. On devices using **Autodesk Desktop Connector**, a cloud file that has been replaced by a larger version can download with portions unreadable — while the connector reports the sync as successful. Open the file in Revit or another Autodesk application and you can be met with corruption errors. Microsoft traces the problem to the **Cloud Filter API** and says it is investigating.

A mitigation exists, but only for enterprise devices, and only the slow way: open a case with Microsoft Support for business through Engage Center, citing Product **Windows SDK for Windows 11**, Problem type **System Services Development**, Problem subtype **Cloud Filter API**, and requesting the workaround from internal KB5138279. There is no toggle, download, or registry fix for everyone else yet.

Separately, Neowin notes Microsoft still has not acknowledged the installation failures some users hit with the Patch Tuesday updates themselves.

## Should you install it?

- **If your Bluetooth or Phone Link calls broke this week:** yes — this is the fix, and it is cumulative, so it rolls in everything before it.
- **If you rely on Autodesk Desktop Connector:** this update does not solve your problem, and the sync issue has been listed since the November updates. Verify important synced files before you trust them.
- **Everyone else:** it is an optional non-security update. Two out-of-band releases in two days says this patch cycle is still settling — if your machine is behaving, there is no harm in letting this one wait for the dust to clear.
