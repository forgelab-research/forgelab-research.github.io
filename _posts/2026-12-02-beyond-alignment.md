---
title: 'Beyond alignment: thinking about AI safety at the system level'
description: Why safe models are only one part of building safe AI systems.
author: Forge Lab
topic: AI safety / Research notes
example: true
reading_time: 4 min read
permalink: /blog/beyond-alignment.html
---
Much of AI safety research focuses on the behavior of individual models. But increasingly, the models we study are components of larger systems: they interact with tools, other agents, and people. What changes when we take the system, rather than the model, as our starting point?

{% include takeaway.html text="Model alignment is important, but safety also depends on how models are deployed, what they can access, and who is affected by their actions." %}

## Safe models are not enough
{: #models }

Consider a personal assistant that has access to a user's messages and calendar. Even when it follows the user's instructions, it may expose information about someone who never chose to use the assistant. A model-level evaluation might not capture this risk, because it arises from the relationships between people, data, and the system.

This suggests that we should distinguish between whether an individual response is appropriate and whether the overall system is operating safely.

## The system as a unit of analysis
{: #systems }

Rather than looking only at prompts and responses, we can ask which information flows through the system, which actions are permitted, and which parties can observe or intervene in those actions.

<figure class="diagram"><div class="diagram-row"><div class="node">User</div><span aria-hidden="true">→</span><div class="node">AI assistant</div><span aria-hidden="true">→</span><div class="node">Tools &amp; data</div><span aria-hidden="true">→</span><div class="node">Other people</div></div><figcaption>Illustrative information flow: the effects of an assistant can extend beyond its user.</figcaption></figure>

{% include takeaway.html text="Safety evaluations should account for affected parties who are not directly interacting with the AI system." %}

## Designing for resilience
{: #resilience }

It is useful to consider mechanisms outside the model itself: limiting permissions, monitoring consequential actions, and making mistakes reversible where possible. These mechanisms can help reduce the impact of failures even when we cannot eliminate them entirely.

One important question is how to evaluate these safeguards together, rather than assuming that improvements to any single component translate directly to improvements in the deployed system.

## Open research questions
{: #questions }

* How should we evaluate risks to people who never directly interact with a model?
* What information does a monitor need to identify consequential failures?
* How can we design safeguards that remain useful as models and deployment conditions change?

We see these as examples of a broader research agenda: developing methods to measure and improve safety in the settings where AI systems are actually used.
