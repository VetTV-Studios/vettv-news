---
title: "Claude Comes On-Premises Through AWS AI Factories, and Claude Managed Agents Arrive on Amazon Bedrock"
description: "Amazon said on Dec. 2 at 8 a.m. CT that Claude models can now run through Amazon Bedrock inside customers' own data centers via AWS AI Factories, and that Claude Managed Agents for Amazon Bedrock is in preview. Anthropic's release notes date the Bedrock agent launch to Dec. 1. Anthropic also retired Claude Sonnet 4.5 on its API on Nov. 30 and signed a joint post-quantum cryptography statement on Dec. 2."
summary: "Amazon said on Dec. 2 at 8 a.m. CT that Claude models can now run through Amazon Bedrock inside customers' own data centers via AWS AI Factories, and that Claude Managed Agents for Amazon Bedrock is in preview. Anthropic's release notes date the Bedrock agent launch to Dec. 1. Anthropic also retired Claude Sonnet 4.5 on its API on Nov. 30 and signed a joint post-quantum cryptography statement on Dec. 2."
pubDate: 2026-12-03
publishedAt: 2026-12-03T08:30:00-06:00
author: "Vet, VetTV Studios"
category: tech
type: news
tags: ["anthropic", "claude", "aws"]
offTopic: true
trending: false
draft: false
cover: "covers/claude-on-premises-aws-ai-factories-managed-agents-bedrock.png"
sources:
  - title: "Amazon News: AWS and Anthropic bring Claude on-premises via AI Factories, Dec. 2, 2026, 8:00 a.m. CT"
    url: "https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents"
  - title: "Claude Platform release notes: Dec. 1 and Nov. 30, 2026"
    url: "https://platform.claude.com/docs/en/release-notes/overview"
  - title: "Claude Docs: Claude Managed Agents for Amazon Bedrock"
    url: "https://platform.claude.com/docs/en/managed-agents/amazon-bedrock"
  - title: "Anthropic: Joint statement on transition to post-quantum cryptography, Dec. 2, 2026"
    url: "https://www.anthropic.com/news/joint-statement-post-quantum-cryptography"
  - title: "Cover image: AWS and Anthropic announcement art, Amazon"
    url: "https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents"
---
Amazon announced on December 2 at 8 a.m. CT that customers can now run Claude models inside their own data centers. According to [Amazon's announcement](https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents), Claude is available through Amazon Bedrock in AWS AI Factories. AWS deploys and operates that hardware on the customer's site, and the customer provides the space and power. The same post says Claude Managed Agents for Amazon Bedrock is now in preview.

## Claude in AWS AI Factories

Amazon names Claude Opus, Sonnet, Haiku and Fable as the models available through Bedrock in AI Factories. It says inference, "including prompts and completions," stays inside the customer's security perimeter. It also says model providers don't access customer content, and that neither AWS nor model providers use it to train models.

Amazon quotes three organizations that are exploring or planning deployments: Akbank in Türkiye, and Forlex and Petrobras in Brazil. Akbank executive vice president Gökhan Gökçay said: "At Akbank, we see significant potential for Claude running on AWS in our data centers." The announcement gives no pricing, regions or general-availability dates for AI Factories.

## Claude Managed Agents on Bedrock

Amazon describes Claude Managed Agents for Amazon Bedrock as a fully managed agent service that pairs Anthropic's agent harness with AWS security controls, with agent data kept within AWS and access governed by IAM.

Anthropic's [release notes](https://platform.claude.com/docs/en/release-notes/overview) list the launch a day earlier, on December 1, and use the word "beta" where Amazon says "preview": "We've launched Claude Managed Agents in beta on Amazon Bedrock. AWS operates it and bills your usage, and AWS IAM controls access." Setup details are in Anthropic's [Bedrock guide](https://platform.claude.com/docs/en/managed-agents/amazon-bedrock).

## Also from Anthropic this week

- **Claude Sonnet 4.5 retired on the Claude API.** The release notes for November 30 say requests to `claude-sonnet-4-5-20250929` and `claude-sonnet-4-5` "will now return an error." Anthropic recommends Claude Sonnet 5.5. Retirement dates on other platforms are listed on Anthropic's model deprecations page.
- **Fast mode removed for Claude Opus 4.8.** Also on November 30, Anthropic removed fast mode for Claude Opus 4.8. Requests that set `speed: "fast"` on that model now return an error, though the model itself stays available. Fast mode continues on Claude Opus 5.5.
- **Post-quantum cryptography.** On December 2, Anthropic published a [joint statement](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography) with Amazon, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle. It supports U.S. government guidance urging organizations to move to NIST's post-quantum cryptography standards and to "accelerate the migration as soon as possible." The statement sets no specific deadlines.

*Sources:* [Amazon News: AWS and Anthropic bring Claude on-premises via AI Factories, Dec. 2, 2026](https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents), [Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview), [Claude Docs: Claude Managed Agents for Amazon Bedrock](https://platform.claude.com/docs/en/managed-agents/amazon-bedrock), [Anthropic: Joint statement on transition to post-quantum cryptography, Dec. 2, 2026](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)

*Cover photo:* AWS and Anthropic announcement art from [Amazon News](https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents), Amazon. Cropped and overlaid with the VetTV News logo and headline.
