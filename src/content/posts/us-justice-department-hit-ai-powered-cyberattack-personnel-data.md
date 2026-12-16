---
title: "BREAKING: US Justice Department Breached in AI-Powered Cyberattack Wave Exploiting Microsoft IIS Flaw"
description: "The U.S. Department of Justice confirmed Wednesday that hackers breached a legacy emergency alert system as part of an AI-assisted hacking wave exploiting Microsoft's 'NemesIIS' vulnerability (CVE-2026-142748). Security researchers say exposed attacker logs point to accessed federal personnel phone numbers and text communications."
summary: "The U.S. Department of Justice confirmed Wednesday that hackers breached a legacy emergency alert system as part of an AI-assisted hacking wave exploiting Microsoft's 'NemesIIS' vulnerability (CVE-2026-142748). Security researchers say exposed attacker logs point to accessed federal personnel phone numbers and text communications."
pubDate: 2026-12-16
publishedAt: 2026-12-16T15:05:00-06:00
author: "Vet, VetTV Studios"
category: national
type: news
tags: ["breaking-news", "doj", "cybersecurity", "ai", "microsoft", "national-security"]
offTopic: true
featured: true
trending: true
draft: false
cover: "covers/us-justice-department-hit-ai-powered-cyberattack-personnel-data.png"
sources:
  - title: "Channel NewsAsia / Reuters (Dec. 16, 2026): US Justice Department breached as part of AI-powered hacking wave"
    url: "https://www.channelnewsasia.com/business/us-justice-department-breached-part-ai-powered-hacking-wave-6721296"
  - title: "Forbes (Dec. 16, 2026): Justice Department Hit In Massive AI-Powered Cyberattack Wave"
    url: "https://www.forbes.com/sites/thomasbrewster/2026/12/16/justice-department-hit-in-massive-ai-powered-cyberattack-wave/"
  - title: "Decrypt (Dec. 16, 2026): US Justice Department Hit by AI-Powered Hackers Exploiting Microsoft Flaw"
    url: "https://decrypt.co/385250/justice-department-ai-powered-hack-microsoft-flaw"
  - title: "FBI IC3 Public Service Announcement I-120526-PSA (Dec. 5, 2026): Cyber Actors Use Super Intelligence to Automate Attacks Against US Government and Private Sector"
    url: "https://www.ic3.gov/PSA/2026/PSA261205"
  - title: "Cover photo: U.S. Department of Justice Building, Washington, D.C., by Ajay Suresh, CC BY 2.0, Wikimedia Commons"
    url: "https://commons.wikimedia.org/wiki/File:U.S._Department_of_Justice_(DOJ)_(53840386529).jpg"
---

**BREAKING —** The U.S. Department of Justice confirmed Wednesday, Dec. 16, that hackers broke into a federal emergency alert system operated by the department, marking the highest-profile government breach yet tied to a sweeping wave of AI-assisted cyberattacks exploiting a critical Microsoft server flaw.

The intrusion — first reported by [Forbes](https://www.forbes.com/sites/thomasbrewster/2026/12/16/justice-department-hit-in-massive-ai-powered-cyberattack-wave/) and confirmed by [Reuters via Channel NewsAsia](https://www.channelnewsasia.com/business/us-justice-department-breached-part-ai-powered-hacking-wave-6721296) — occurred within the past week and targeted a crisis communications platform built to send emergency notifications to Justice Department personnel.

## What the Justice Department Confirmed — and What Was Exposed

In an emailed statement on Wednesday, a Justice Department spokesperson confirmed the breach while downplaying operational disruption:

> "The incident that occurred impacted a legacy system that was being decommissioned. It has been taken offline. The matter is under investigation, and there are no significant service disruptions to report at this time."

In a separate response to Forbes, the department said it "continues to assess the impact" of the underlying Microsoft vulnerability and is "taking immediate steps to remediate it without disrupting operations." The DOJ has not publicly confirmed whether or how much data was exfiltrated, and the FBI did not immediately respond to a request for comment.

However, Israeli cybersecurity firm **Gambit Security** uncovered evidence of the compromise after attackers inadvertently left portions of their own operational logs exposed to the public internet. According to Gambit Security's findings — and a source familiar with the matter who confirmed the targeted system belonged to the DOJ — the logs showed attackers accessing databases containing **government employee phone numbers and text communications**, including records tied to federal law enforcement personnel. The affected notification service had been hosted on Amazon Web Services' government cloud infrastructure, according to [Decrypt](https://decrypt.co/385250/justice-department-ai-powered-hack-microsoft-flaw).

## Inside the Microsoft "NemesIIS" Flaw and AI Automation Wave

The DOJ intrusion is part of a much wider global exploitation spree driven by **`CVE-2026-142748`**, a maximum-urgency 9.8-severity unauthenticated remote code execution vulnerability dubbed **"NemesIIS"** affecting classic ASP.NET applications running on **Microsoft Internet Information Services (IIS)** web servers.

Microsoft issued a security patch during its December Patch Tuesday release (Dec. 8–9), but attackers weaponized the flaw almost immediately. On Tuesday, Dec. 15, Microsoft updated its advisory to warn that a **self-propagating worm** had been observed actively exploiting NemesIIS — and cautioned that applying the patch alone does not remove attackers from servers that were already compromised.

Multiple threat campaigns have paired the IIS vulnerability with **Artex**, a publicly available framework that coordinates AI agents to automate reconnaissance and penetration-testing workflows at machine speed:

- **~80 Government Agencies Hit:** Reuters reported Monday that roughly 80 federal, state, and local government organizations — including **NASA**, the **Department of Energy**, and the **U.S. Patent and Trademark Office** — were targeted in the same NemesIIS wave.
- **Global Private-Sector Reach:** Cybersecurity firm **SOCRadar** tracked **532 compromised servers across 56 countries**, with deeper intrusions at 23 organizations, noting operators used Artex for rapid automated reconnaissance before pivoting into manual follow-on intrusions. **CrowdStrike** separately flagged a campaign targeting roughly 290 organizations across nearly 60 countries.
- **Prior FBI Warning:** On Dec. 5 — days before NemesIIS was even publicly patched — the FBI's Internet Crime Complaint Center issued [Public Service Announcement `I-120526-PSA`](https://www.ic3.gov/PSA/2026/PSA261205), warning that cyber actors have been using agentic AI frameworks including ARTEX since at least October 2026 to automate intrusions against U.S. government, law enforcement, and critical infrastructure targets.

This is a developing story. We will update this report if the Justice Department, CISA, or the FBI release additional details on the scope of exposed personnel records.

*Sources: [Reuters / Channel NewsAsia](https://www.channelnewsasia.com/business/us-justice-department-breached-part-ai-powered-hacking-wave-6721296), [Forbes](https://www.forbes.com/sites/thomasbrewster/2026/12/16/justice-department-hit-in-massive-ai-powered-cyberattack-wave/), [Decrypt](https://decrypt.co/385250/justice-department-ai-powered-hack-microsoft-flaw), and [FBI IC3 (`I-120526-PSA`)](https://www.ic3.gov/PSA/2026/PSA261205).*

*Cover photo: U.S. Department of Justice Building, Washington, D.C., by Ajay Suresh, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:U.S._Department_of_Justice_(DOJ)_(53840386529).jpg) (CC BY 2.0).*
