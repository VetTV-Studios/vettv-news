---
title: "AMD's Next Radeon Video Engine Is Called 'Neural' — First Linux Patches Replace VCN With NVE"
description: "AMD has posted the first Linux driver patches for NVE — spelled out in one patch as the Neural Video Engine — a new multimedia block in the GFX13 bring-up with no VCN 6.0 anywhere in sight. Decode covers H.264, HEVC, VP9, AV1 and JPEG; encode covers AV1, HEVC and AVC. What the patches do not do is document any machine-learning features: the 'neural' part is a name, and AMD has not said what, if anything, it does."
summary: "AMD has posted the first Linux driver patches for NVE — spelled out in one patch as the Neural Video Engine — a new multimedia block in the GFX13 bring-up with no VCN 6.0 anywhere in sight. Decode covers H.264, HEVC, VP9, AV1 and JPEG; encode covers AV1, HEVC and AVC. What the patches do not do is document any machine-learning features: the 'neural' part is a name, and AMD has not said what, if anything, it does."
pubDate: 2026-12-11
publishedAt: 2026-12-11T11:00:00-06:00
author: "Vet, VetTV Studios"
category: gaming
type: news
tags: ["amd", "radeon", "linux", "drivers", "rdna-5", "streaming"]
cover: "covers/amd-neural-video-engine-rdna-5-linux-patches.png"
sources:
  - title: "Hardware Busters, Dec 11, 2026 (via Phoronix): AMD's RDNA 5 Trades VCN for a 'Neural Video Engine,' First Linux Patches Show"
    url: "https://hwbusters.com/news/amds-rdna-5-trades-vcn-for-a-neural-video-engine-first-linux-patches-show/"
source: "Article Desk: amd-neural-video-engine-rdna-5-linux-patches.md"
---

AMD's next-generation Radeon hardware has a new video engine, and it has a name designed to get attention: **NVE**, which one of AMD's own patches spells out as the **Neural Video Engine**. The first Linux driver patches for the block went out on the amd-gfx mailing list on December 10, first picked up by Phoronix and reported by Hardware Busters. Here is what the code actually shows — and, just as clearly, what it does not.

## What the patches show

- The patches bring up two versions of the block, **NVE v0.5 and v0.5.1**. The driver code itself describes it only as a "multimedia engine"; the full name appears in one patch.
- **Decode:** H.264/AVC, HEVC, VP9, AV1 and JPEG.
- **Encode:** AV1, HEVC and H.264/AVC.
- **No references yet to H.266/VVC or AV2** — the next round of codecs is not in this code.
- The series also wires up JPEG handling and a video post-processing (VPP) path.
- The code references **SMU15 and GFX13**, the graphics IP widely expected to be RDNA 5 — though **AMD has not confirmed the RDNA 5 name**.

## The telling absence: no VCN 6.0

Video Core Next has handled Radeon media since VCN 1.0 arrived with the Raven Ridge APUs in 2018, replacing the separate UVD decoder and VCE encoder. AMD's GFX13 bring-up has so far added a new display engine (DCN 6), a new micro-engine scheduler (MES 13) and GDDR7 memory support — but no VCN 6.0. If NVE is VCN's successor, this is the first rename of AMD's media block in roughly eight years.

## What "neural" does not yet mean

This is the part to read carefully. Phoronix spotted a **"VPP_ML"** identifier in the post-processing path. ML would naturally read as machine learning, and that would fit the "neural" branding — **but nothing in the patches says what that path actually does, and AMD has documented no ML features for this block.**

Both readings fit the code as it stands: NVE could be an evolved VCN with a fashionable new name, or its post-processing hardware could genuinely run small networks for scaling, denoising or encoder decisions. Anyone claiming either as fact today is ahead of the evidence.

## Why streamers should care anyway

Encode quality has been Radeon's weak spot among streamers for years. If the neural branding ever turns into documented ML-assisted rate control or pre-filtering, it would be aimed squarely at that gap — which is why this block is worth watching from a creator desk, even in patch form.

Timeline, for expectations: the patches arrived too late for Linux 7.5 — AMD's last feature pull for that cycle went in a week earlier — making **Linux 7.6 the earliest realistic landing**. And the hardware is not imminent: current rumors point to only a handful of RDNA 5 parts in 2027, with the bulk of the lineup slipping to 2028. For now, NVE is a name in a patch series. What the name means is AMD's to prove.
