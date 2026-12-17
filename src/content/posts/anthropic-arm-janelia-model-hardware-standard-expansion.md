---
title: "Anthropic, Arm and HHMI Janelia Extend the Model Hardware Standard to Robots, Sensors and Device Fleets"
description: "Anthropic and Arm said on December 16 that the Model Hardware Standard, a research-preview spec that lets AI agents safely operate physical devices, now scales from single instruments to networked fleets and tiny sensor chips. AWS, Infineon, NXP, Oracle and Universal Robots are early partners, and Arm says open-source details are due in the first half of 2027."
summary: "Anthropic and Arm said on December 16 that the Model Hardware Standard, a research-preview spec that lets AI agents safely operate physical devices, now scales from single instruments to networked fleets and tiny sensor chips. AWS, Infineon, NXP, Oracle and Universal Robots are early partners, and Arm says open-source details are due in the first half of 2027."
pubDate: 2026-12-17
publishedAt: 2026-12-17T08:35:00-06:00
author: "Vet, VetTV Studios"
category: tech
type: news
tags: ["anthropic", "arm", "robotics"]
offTopic: true
trending: false
draft: false
cover: "covers/anthropic-arm-janelia-model-hardware-standard-expansion.png"
sources:
  - title: "Advancing the Model Hardware Standard with Arm (Anthropic, Dec. 16, 2026)"
    url: "https://www.anthropic.com/news/model-hardware-standard-arm"
  - title: "Arm, Anthropic and HHMI Janelia extend the Model Hardware Standard (Arm Newsroom, Dec. 16, 2026)"
    url: "https://newsroom.arm.com/news/arm-anthropic-model-hardware-standard"
  - title: "Model Hardware Standard research preview (Anthropic)"
    url: "https://www.anthropic.com/news/model-hardware-standard-research-preview"
  - title: "Cover photo: Model Hardware Standard article artwork, by Anthropic, anthropic.com"
    url: "https://www.anthropic.com/news/model-hardware-standard-arm"
---
Anthropic and Arm announced on **December 16** that the **Model Hardware Standard (MHS)** now reaches well beyond the lab instruments it started with. In [Anthropic's post](https://www.anthropic.com/news/model-hardware-standard-arm), the company says it and **HHMI Janelia Research Campus** spent the past year working with Arm to extend MHS "to a wider range of equipment, from sensors to robots." Arm published a [matching announcement](https://newsroom.arm.com/news/arm-anthropic-model-hardware-standard) the same day.

Anthropic describes MHS as "a specification that allows AI agents to safely operate physical devices." Agents control different devices through one interface, and each device carries its own safety limits. MHS remains a [research preview](https://www.anthropic.com/news/model-hardware-standard-research-preview).

## What changed

- **Fleets, not just single devices.** Arm helped extend MHS so authorized agents can find and operate many devices across a network. Anthropic gives the example of an agent coordinating robots and cameras from different manufacturers on a factory floor.
- **Very small hardware.** Anthropic says MHS can now run on the chip inside a temperature sensor, so an agent can take readings without a separate computer relaying them.
- **Arm's Device Connect.** Arm says it contributed Device Connect to MHS and that it is designed to work across AI models. Equipment owners decide which agents can connect and what they can request.

"Operators decide what agents can ask each device to do, and each device enforces its own safety limits," said **Drew Henry**, Arm's EVP of Physical AI, in Arm's announcement.

## Early partners

According to the two announcements:

- **AWS** is adding MHS support to Strands Agents, its open-source agent toolkit.
- **Infineon** is making its chips MHS-compatible, and Arm names smart homes, robotics and mobility as target uses.
- **NXP Semiconductors** is exploring building MHS into its eIQ AI software.
- **Oracle** joined the research preview to explore letting agents on Oracle Cloud Infrastructure coordinate robots in data centers and automated labs.
- **Universal Robots** (Teradyne Robotics) has used MHS to let AI agents program its collaborative robot arms with each robot's safety limits in place, and Arm says it plans agentic control in its PolyScope X software.

## What's next

Anthropic says it is testing and refining MHS with partners during the research preview and, with Arm and HHMI Janelia, "preparing to make the standard open source." Arm says more details on open-sourcing will come in the **first half of 2027**. Neither company has given a date for MHS leaving research preview.

VetTV News [first mentioned MHS](/posts/claude-meetings-manufacturing-november-12/) when Anthropic noted it alongside Claude for Manufacturing in November.

*Sources: [Anthropic: Advancing the Model Hardware Standard with Arm](https://www.anthropic.com/news/model-hardware-standard-arm), [Arm Newsroom announcement](https://newsroom.arm.com/news/arm-anthropic-model-hardware-standard), [Anthropic: MHS research preview](https://www.anthropic.com/news/model-hardware-standard-research-preview).*

*Cover photo: Article artwork by Anthropic, from [anthropic.com](https://www.anthropic.com/news/model-hardware-standard-arm).*
