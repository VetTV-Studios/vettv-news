---
title: "Anthropic Bans Using Claude to Find New Ways to Break Cryptography"
description: "Anthropic changed its Usage Policy on Dec. 8, 2026 to prohibit using Claude to develop new or improved methods for breaking widely used cryptography, and turned on safeguards that enforce it for every customer. Ordinary security work, like adding encryption or fixing weak cipher settings, stays allowed."
summary: "Anthropic changed its Usage Policy on Dec. 8, 2026 to prohibit using Claude to develop new or improved methods for breaking widely used cryptography, and turned on safeguards that enforce it for every customer. Ordinary security work, like adding encryption or fixing weak cipher settings, stays allowed."
pubDate: 2026-12-09
publishedAt: 2026-12-09T08:30:00-06:00
order: 1
author: "Vet, VetTV Studios"
category: tech
type: news
tags: ["anthropic", "claude", "security"]
offTopic: true
trending: false
draft: false
cover: "covers/anthropic-usage-policy-bans-cryptanalysis-claude.png"
sources:
  - title: "Claude changelog: Updates to our Usage Policy and cyber safeguards for cryptanalysis, Dec. 8, 2026"
    url: "https://claude.com/changelog/cyber-safeguards-cryptanalysis"
  - title: "Anthropic: Joint statement on cryptography, Dec. 5, 2026"
    url: "https://www.anthropic.com/news/joint-statement-cryptography"
  - title: "BleepingComputer: Anthropic blocks AI-assisted cryptanalysis amid fears of ECC weakness, by Lawrence Abrams, Dec. 8, 2026"
    url: "https://www.bleepingcomputer.com/news/security/anthropic-blocks-ai-assisted-cryptanalysis-amid-fears-of-ecc-weakness/"
  - title: "Cover photo: Claude changelog artwork, by Anthropic, claude.com"
    url: "https://claude.com/changelog/cyber-safeguards-cryptanalysis"
---
Anthropic has changed its Usage Policy to ban using Claude to "develop novel or improved methods to break widely used cryptography." The company announced the change and new enforcement safeguards in a [Claude changelog post dated Dec. 8, 2026](https://claude.com/changelog/cyber-safeguards-cryptanalysis). The post doesn't give a time.

It follows the [Dec. 5 joint statement](https://www.anthropic.com/news/joint-statement-cryptography) in which Anthropic and OpenAI said their AI systems had found weaknesses in cryptography.

## What's banned, and what isn't

The new rule covers research into new attacks on today's standard algorithms and on their post-quantum replacements, plus work on the math problems that cryptography's security depends on.

Anthropic says the changes aren't meant to stop everyday security work. Per the changelog, these are still allowed:

- Adding encryption to an app
- Fixing flaws such as outdated cipher suites or weak random seeds
- Updating code to current best practice
- Finding bugs in cryptography code
- Developing non-cryptographic quantum algorithms

## How it's enforced

The expanded safeguards are "live on Claude Opus 5.5, Fable 5.2, and Mythos 5.2," and "the safeguards apply to all customers," including members of Anthropic's Cyber Verification Program.

Anthropic expects them to "affect less than 0.006% of sessions on Opus." It also says they may block some legitimate work, such as new cryptography design and overlapping math research in number theory and computational complexity theory, and that they "may also flag permitted work by mistake." Claude Code users can report a false positive with `/feedback`.

## What's still unknown

Anthropic's post doesn't name any algorithm. BleepingComputer, citing an unverified New York Times report based on unnamed sources, says the weakness is a mathematical attack on elliptic curve cryptography (ECC) that Anthropic found in October and OpenAI largely replicated in November. Neither company has confirmed that. BleepingComputer also notes the U.S. government has said there is "no immediate widespread threat" to cryptography in use today.

*Sources:* [Claude changelog, Dec. 8, 2026](https://claude.com/changelog/cyber-safeguards-cryptanalysis); [Anthropic joint statement, Dec. 5, 2026](https://www.anthropic.com/news/joint-statement-cryptography); [BleepingComputer, Dec. 8, 2026](https://www.bleepingcomputer.com/news/security/anthropic-blocks-ai-assisted-cryptanalysis-amid-fears-of-ecc-weakness/)

*Cover photo:* Artwork from [Anthropic's Claude changelog post](https://claude.com/changelog/cyber-safeguards-cryptanalysis), © Anthropic. Cropped and overlaid with the VetTV News logo and headline.
