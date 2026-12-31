---
title: "Microsoft's AI Scanner Uncovers 21-Year-Old Linux Kernel Bug as Windows 11 Resets to 'Fundamentals First'"
description: "Microsoft FORGE Lab's MDASH scanner led to 59 validated Linux kernel bug reports, 33 CVEs, and 38 merged fixes — including a 21-year-old cls_u32 flaw — while Windows 11 faces a stability reset."
summary: "Microsoft FORGE Lab's MDASH scanner led to 59 validated Linux kernel bug reports, 33 CVEs, and 38 merged fixes — including a 21-year-old cls_u32 flaw — while Windows 11 faces a stability reset."
pubDate: 2026-12-31
publishedAt: 2026-12-31T13:15:00-06:00
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["linux", "windows-11", "microsoft", "security", "github"]
featured: false
draft: false
cover: "covers/microsoft-mdash-finds-21-year-linux-kernel-bug-windows-11-fundamentals.jpg"
sources:
  - title: "Microsoft Security Blog: Lessons from 59 Linux kernel bug reports"
    url: "https://www.microsoft.com/en-us/security/blog/2026/11/11/lessons-from-59-linux-kernel-bug-reports/"
  - title: "Windows Central: Windows 11 2026 report card and promises"
    url: "https://www.windowscentral.com/microsoft/windows-11/windows-11-report-card-2026-promises"
  - title: "Cover photo: PCB HDR Macro, by bengt-re (CC BY 2.0), Wikimedia Commons"
    url: "https://commons.wikimedia.org/wiki/File:PCB_HDR_Macro_Fisheye_(3596077174).jpg"
---
One of the standout cross-platform engineering stories closing out 2026 comes from Microsoft's own security lab: an automated LLM-assisted code scanner codenamed **MDASH** helped uncover dozens of deep-seated Linux kernel vulnerabilities — including one that sat undetected for **21 years**.

## Inside Microsoft FORGE Lab's Linux Findings

According to Microsoft's Security Blog, scanning targeted Linux networking and filesystem subsystems produced more than 26,500 raw leads in roughly two weeks. Filtering those leads through QEMU-based reproduction and four person-months of human researcher validation yielded:

- **59 validated upstream bug reports**
- **33 assigned CVEs** and **38 merged kernel fixes**
- **21-year-old flaw:** `CVE-2026-74544`, a shift-out-of-bounds bug in the `cls_u32` traffic-control classifier
- **Use-after-free flaw:** `CVE-2026-64563` in `rhashtable`, alongside 8 CVEs reproduced as local root privilege-escalation exploits in lab tests

Crucially, Microsoft highlighted the **maintainer workload** bottleneck: AI can generate thousands of candidate bugs overnight, so pairing automated scanning with human reproduction and private patch coordination (such as its GitHub maintainer pilots) is essential to avoid overwhelming open-source teams. Operators running Linux distributions, cloud VMs, or Android devices should continue applying downstream kernel updates as patches roll through vendors.

## Meanwhile on Desktop: Windows 11's 'Fundamentals First' Pivot

Back on desktop Windows, Microsoft spent the second half of 2026 addressing sustained user and enterprise frustration over aggressive Copilot prompts, sponsored Start menu surfaces, and reliability complaints — committing publicly to a "fundamentals first" focus on speed, stability, and polish heading into 2027, even as desktop alternatives like Linux Mint and Ubuntu draw renewed curiosity from power users.

*Sources:* [Microsoft Security Blog](https://www.microsoft.com/en-us/security/blog/2026/11/11/lessons-from-59-linux-kernel-bug-reports/), [Windows Central](https://www.windowscentral.com/microsoft/windows-11/windows-11-report-card-2026-promises).

*Cover photo:* [PCB HDR Macro Fisheye](https://commons.wikimedia.org/wiki/File:PCB_HDR_Macro_Fisheye_(3596077174).jpg) by bengt-re (CC BY 2.0), via Wikimedia Commons.
