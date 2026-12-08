---
title: "NVIDIA Patches High-Severity Linux Driver Flaw in December 2026 Security Bulletin"
description: "NVIDIA published a GPU display driver security bulletin on Dec. 7, 2026, for CVE-2026-65152, a high-severity flaw in its Linux kernel-mode driver rated 8.8 out of 10. Fixed drivers are 580.196.11, 595.112.13 and 620.73.04 for RTX and Quadro cards. Bazzite's current stable build already ships newer drivers."
summary: "NVIDIA published a GPU display driver security bulletin on Dec. 7, 2026, for CVE-2026-65152, a high-severity flaw in its Linux kernel-mode driver rated 8.8 out of 10. Fixed drivers are 580.196.11, 595.112.13 and 620.73.04 for RTX and Quadro cards. Bazzite's current stable build already ships newer drivers."
pubDate: 2026-12-08
publishedAt: 2026-12-08T08:30:00-06:00
order: 1
author: "Vet, VetTV Studios"
category: linux-steamos
type: news
tags: ["nvidia", "security", "bazzite"]
offTopic: true
trending: false
draft: false
cover: "covers/nvidia-linux-driver-security-bulletin-december-2026.png"
sources:
  - title: "NVIDIA: Security Bulletin, GPU Display Driver Update - December 2026 (bulletin 5950), Dec. 7, 2026"
    url: "https://github.com/NVIDIA/product-security/blob/main/2026/5950/5950.md"
  - title: "Bazzite 45.20261207 stable release notes, Dec. 7, 2026"
    url: "https://github.com/ublue-os/bazzite/releases"
  - title: "GamingOnLinux: Update your NVIDIA GPU driver, another security issue revealed for December 2026, Dec. 7, 2026, 11:42 a.m. CT"
    url: "https://www.gamingonlinux.com/2026/12/update-your-nvidia-gpu-driver-another-security-issue-revealed-for-december-2026/"
  - title: "Cover photo: ASUS ROG Strix GeForce RTX 4090, by Benlisquare, CC BY-SA 4.0, Wikimedia Commons"
    url: "https://commons.wikimedia.org/wiki/File:Asus_Strix_RTX_4090.jpg"
---
NVIDIA published a [GPU display driver security bulletin](https://github.com/NVIDIA/product-security/blob/main/2026/5950/5950.md) on Dec. 7, 2026, covering one vulnerability in its **Linux** kernel-mode driver. The bulletin lists the issue as CVE-2026-65152, with a CVSS 3.1 base score of **8.8 (High)**.

## What the flaw is

NVIDIA says a local, unprivileged attacker with access to GPU device interfaces could exploit an authorization flaw (CWE-863) in the Linux kernel-mode driver. The bulletin lists possible impacts as code execution, escalation of privileges, data tampering, denial of service and information disclosure.

It is a local attack: someone or something has to already be running code on the machine. NVIDIA rates it High rather than Critical.

## Fixed driver versions

For RTX PRO, RTX and Quadro cards on Linux, NVIDIA lists these fixed drivers, all available Dec. 7, 2026:

| Branch | Fixed version |
|---|---|
| R580 | 580.196.11 |
| R595 | 595.112.13 |
| R620 | 620.73.04 |

Tesla data center cards get 580.196.11, 595.112.13 and 620.70.10. vGPU guest drivers get 580.196.11, 595.112.13 and 620.70.10 through NVIDIA's vGPU software channel.

Two things the bulletin doesn't say. GeForce isn't listed as a separate product line, though GeForce Linux drivers come from the same branches. And Windows isn't mentioned at all: every affected platform in the bulletin is Linux.

## Bazzite and Vet's MSI laptop

Bazzite's [stable 45.20261207 release](https://github.com/ublue-os/bazzite/releases), published Dec. 7, lists NVIDIA's open driver at **620.85.02** and the LTS driver at **580.196.11**. Both are at or above the fixed versions NVIDIA lists for those branches. Bazzite users on the NVIDIA images, including RTX 3050 laptops like Vet's MSI, should be covered once they're on that build. Run `ujust update` or let the updater finish, then reboot.

On other distributions, check your version with `nvidia-smi` and update through your distro's packages if it's older than the fixed version for your branch.

*Sources:* [NVIDIA security bulletin 5950, Dec. 7, 2026](https://github.com/NVIDIA/product-security/blob/main/2026/5950/5950.md), [Bazzite releases](https://github.com/ublue-os/bazzite/releases), [GamingOnLinux, Dec. 7, 2026](https://www.gamingonlinux.com/2026/12/update-your-nvidia-gpu-driver-another-security-issue-revealed-for-december-2026/)

*Cover photo:* ASUS ROG Strix GeForce RTX 4090, by [Benlisquare](https://commons.wikimedia.org/wiki/User:Benlisquare), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Asus_Strix_RTX_4090.jpg). Cropped and overlaid with the VetTV News logo and headline.
