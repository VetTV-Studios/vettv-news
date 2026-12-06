---
title: "Anthropic and OpenAI Say Unreleased Models Found Weaknesses in Internet Cryptography"
description: "In a joint statement on December 5, Anthropic and OpenAI said researchers at each company, testing unreleased models, separately found weaknesses in some of the cryptography that protects the internet. Both companies say this is not an immediate threat to the public, and both plan to move their own systems to post-quantum cryptography by the first half of 2027."
summary: "In a joint statement on December 5, Anthropic and OpenAI said researchers at each company, testing unreleased models, separately found weaknesses in some of the cryptography that protects the internet. Both companies say this is not an immediate threat to the public, and both plan to move their own systems to post-quantum cryptography by the first half of 2027."
pubDate: 2026-12-06
publishedAt: 2026-12-06T08:40:00-06:00
author: "Vet, VetTV Studios"
category: tech
type: news
tags: ["anthropic", "openai", "post-quantum"]
offTopic: true
trending: false
draft: false
order: 6
cover: "covers/anthropic-openai-ai-found-cryptography-weaknesses-post-quantum-2027.png"
sources:
  - title: "Anthropic: Joint statement from Anthropic and OpenAI on recent advances in cryptography, Dec. 5, 2026"
    url: "https://www.anthropic.com/news/joint-statement-cryptography"
  - title: "OpenAI: Joint statement from OpenAI and Anthropic on recent advances in cryptography, Dec. 5, 2026"
    url: "https://openai.com/index/joint-statement-recent-advances-cryptography/"
  - title: "CISA: Joint Statement from ONCD, NSA, and CISA on Recent Advances in Cryptographic and Cybersecurity Capabilities, Dec. 2, 2026"
    url: "https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities"
  - title: "NSA: Advisory on immediate transition to post-quantum cryptography, Dec. 2, 2026"
    url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/"
  - title: "OpenAI: Joint statement on transition to post-quantum cryptography (nine companies), Dec. 2, 2026"
    url: "https://openai.com/index/joint-statement-post-quantum-cryptography/"
  - title: "Microsoft Edge blog: Post-quantum certificate changes coming to Microsoft Edge, Dec. 4, 2026"
    url: "https://blogs.windows.com/msedgedev/2026/12/04/post-quantum-certificate-changes-coming-to-microsoft-edge/"
  - title: "Anthropic: Measuring model capabilities for pacing the frontier, by Jared Kaplan, Dec. 4, 2026"
    url: "https://www.anthropic.com/research/measuring-capabilities-pacing-frontier"
  - title: "Breaking Defense: NSA urges 'immediate' shift to post-quantum encryption, Dec. 2026"
    url: "https://breakingdefense.com/2026/12/nsa-urges-immediate-shift-to-post-quantum-encryption-for-national-security-systems/"
  - title: "TechCrunch: OpenAI and Anthropic say newfound cryptography vulnerabilities aren't an immediate threat, Dec. 5, 2026"
    url: "https://techcrunch.com/2026/12/05/openai-and-anthropic-say-newfound-cryptography-vulnerabilities-arent-an-immediate-threat/"
  - title: "Cover photo: Anthropic logo artwork, by Anthropic, anthropic.com"
    url: "https://www.anthropic.com/news/joint-statement-cryptography"
---
Anthropic and OpenAI published a [joint statement](https://www.anthropic.com/news/joint-statement-cryptography) on **Saturday, December 5**, also posted on [OpenAI's site](https://openai.com/index/joint-statement-recent-advances-cryptography/). It says that "while testing unreleased models, researchers at Anthropic and OpenAI separately found weaknesses in some of the cryptography" that protects the internet. Neither page gives a time of day.

The companies don't say which algorithms or systems are affected. They say they are withholding their methods and the exact timing of the discoveries.

## What the companies said

- **Where the flaws are:** "The weaknesses are in the underlying mathematics and have always existed."
- **How serious:** "These findings do not affect NIST's post-quantum standards and they aren't an immediate threat to the public."
- **Who was told:** "We promptly reported these weaknesses to the US government and have been working closely with them since then." The statement says the government referred to the findings in its December 2 announcement.
- **Containment:** "We have restricted access to these findings, tightened security around our most capable models." The companies say they are also adding safeguards so their commercial and internal models don't help anyone build new attacks on widely used cryptography. They also say they now test their models' cryptographic abilities before release.
- **Their own migration:** "Anthropic and OpenAI are aggressively bringing forward the migration of our own systems" to post-quantum cryptography, "from several years out to the first half of 2027," "with critical systems finishing migration earlier."
- **Not related:** "These weaknesses are also unrelated to Anthropic's recent papers on lattice cryptography."

## What the U.S. government said on December 2

The Office of the National Cyber Director (ONCD), the NSA and CISA issued a [joint statement](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) on December 2. It names no companies. It says that, in consultation with technology companies, the agencies' current assessment is that the recent advances "do not present an immediate and widespread threat to that cryptography." It calls on industry and government to "expeditiously upgrade our digital infrastructure and cybersecurity capabilities," and it cites an executive order titled "Securing the Nation Against Advanced Cryptographic Attacks."

The same day, the [NSA advised](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) owners, operators and vendors of National Security Systems to "immediately accelerate" the move to post-quantum cryptography, [Breaking Defense reported](https://breakingdefense.com/2026/12/nsa-urges-immediate-shift-to-post-quantum-encryption-for-national-security-systems/).

Also on December 2, nine companies (Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI and Oracle) signed a [short joint statement](https://openai.com/index/joint-statement-post-quantum-cryptography/) backing the government's guidance. It urges organizations to move to NIST's post-quantum algorithms and to "accelerate the migration as soon as possible." It sets no dates.

## The first product change: Microsoft Edge

On December 4, Microsoft's Edge team [announced](https://blogs.windows.com/msedgedev/2026/12/04/post-quantum-certificate-changes-coming-to-microsoft-edge/) a faster certificate timeline, linking to the NSA advisory: "By March 15, 2027, Edge plans to stop trusting ECDSA P-256 (secp256r1) keys in certification authority (CA) certificates." Visitors to sites whose certificate chain still uses such a CA key will see a full-page warning. The change also applies to apps built on WebView2.

Microsoft tells site owners to get a replacement certificate without ECDSA P-256 CA keys and to turn on hybrid ML-KEM key agreement (X25519MLKEM768). It says it is working with CAs so that Merkle Tree Certificates "are available in Edge in early 2027." Microsoft's post doesn't say whether P-256 is one of the weaknesses Anthropic and OpenAI found, and neither company has said so.

## What it means for you

For now, nothing changes for most people. The companies and the government both say there is no immediate threat to the public, and the fixes fall on browser makers, certificate authorities and site operators. Keep your browser and operating system updated so the post-quantum changes reach you as they ship. If you run a website, check your certificate chain before Edge's March 15, 2027, cutoff.

## Related: Anthropic on pacing frontier AI

In a separate post on December 4, Anthropic co-founder and Chief Science Officer Jared Kaplan [responded](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier) to a proposal from OpenAI Chief Scientist Jakub Pachocki to use pretraining loss as the yardstick for slowing frontier AI development. Kaplan argues: "Loss misses a lot about what makes models capable." He says that "a policy limit based on loss would have blocked GPT-4.5 before it blocked o3," even though o3 was the more capable model. He proposes measuring overall capability instead, along with internal tests of whether models can evade monitoring and measures of how much AI is speeding up AI research. He adds that "we must avoid recursive self-improvement without human oversight." This is Kaplan's policy argument, not a product announcement.

*Sources:* [Anthropic: joint statement, Dec. 5, 2026](https://www.anthropic.com/news/joint-statement-cryptography), [OpenAI: joint statement, Dec. 5, 2026](https://openai.com/index/joint-statement-recent-advances-cryptography/), [CISA: ONCD, NSA and CISA joint statement, Dec. 2, 2026](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities), [NSA advisory, Dec. 2, 2026](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/), [Nine-company post-quantum statement, Dec. 2, 2026](https://openai.com/index/joint-statement-post-quantum-cryptography/), [Microsoft Edge blog, Dec. 4, 2026](https://blogs.windows.com/msedgedev/2026/12/04/post-quantum-certificate-changes-coming-to-microsoft-edge/), [Anthropic: Jared Kaplan, Dec. 4, 2026](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier), [Breaking Defense](https://breakingdefense.com/2026/12/nsa-urges-immediate-shift-to-post-quantum-encryption-for-national-security-systems/), [TechCrunch, Dec. 5, 2026](https://techcrunch.com/2026/12/05/openai-and-anthropic-say-newfound-cryptography-vulnerabilities-arent-an-immediate-threat/)

*Cover photo:* Anthropic logo artwork from [Anthropic's statement page](https://www.anthropic.com/news/joint-statement-cryptography). Cropped and overlaid with the VetTV News logo and headline.
