---
layout: post
nav: posts
title: "Child Safety in AI: Open Problems"
description: "A Retrospective on the NeurIPS 2026 Workshop on Child Safety in AI"
topic: "AI safety / Child safety"
date: 2026-12-19
author: Virginia Smith and Rebecca Portnoff
authors:
  - name: Virginia Smith
    url: https://www.cs.cmu.edu/~smithv/
  - name: Rebecca Portnoff
    url: https://rebeccasportnoff.com/
reading_time: "6 min read"
permalink: /blog/child-safety-open-problems.html
---

<div class="takeaway">
  <strong>TL;DR</strong>
  We explore open problems raised during the NeurIPS 2026 Workshop on Child Safety in AI, such as how to measure harm in realistic and restricted settings, which risks to children's safety and well-being deserve more attention, and how to design responsive safeguards across the AI ecosystem.
</div>

Last week, we held the inaugural [NeurIPS 2026 Workshop on Child Safety in AI](https://childsafety-ai.github.io/), bringing together AI researchers, child safety experts, and practitioners to discuss the technical and sociotechnical challenges of protecting children’s safety and well-being in a rapidly evolving AI ecosystem. Alongside a wonderful set of invited and contributed talks, poster presentations, and a panel discussion, we set aside time to collectively brainstorm open problems in the field.

We posed three broad questions to workshop attendees, inviting them to discuss ideas in small groups and contribute their reflections on sticky notes throughout the day. Below we highlight some of the themes that emerged and connect them to research presented at the workshop. While far from comprehensive, we hope these insights help identify promising directions for future research in this space.

<figure style="margin:30px 0;text-align:center">
  <a href="{{ '/assets/child-safety/child_safety_in_ai_open_problems.png' | relative_url }}"><img src="{{ '/assets/child-safety/child_safety_in_ai_open_problems.png' | relative_url }}" alt="Illustrated brainstorming boards from the workshop on evaluation, risks, and safeguards for child safety in AI." width="1122" height="1402" style="display:block;width:100%;height:auto" loading="lazy"></a>
  <figcaption class="meta" style="margin-top:12px;">
  Illustrated recreation of brainstorming boards 
  from the workshop; attendees' notes have been lightly 
  paraphrased for readability. Click to enlarge.
</figcaption>
</figure>

## 1. How do we know if an AI system is safe for children?

One recurring theme at the workshop was how challenging it can be to define and measure harm in the first place. Many existing AI safety evaluations focus on whether a model exhibits a particular undesirable behavior during a limited interaction. However, what we ultimately care about is the *downstream impact of that behavior on a child*, potentially over an extended period of time. For example, simply refusing to respond to a child seeking help might in fact be harmful. Or, seemingly innocuous responses might contribute to harm over repeated interactions.

Several talks explored the difficulty of evaluation. Robbie Torney (Common Sense Media) discussed the challenges of defining what constitutes an appropriate chatbot response to a child in crisis. Zuromski et al. (Crisis Text Line) and Yu et al. highlighted the importance of evaluating risks that emerge over time, rather than focusing on single interactions, with the former also emphasizing the need to understand whether chatbot referrals actually connect children to meaningful support. Finally, drawing on interviews with 19 child safety practitioners, Cha & Shukla et al. questioned common evaluation assumptions, such as treating refusals as inherently safe. Together, these works underscored the need for evaluations that are clinically grounded, context-sensitive, and connected to real-world / downstream outcomes.

Attendees identified several opportunities for future research:

- **Grounding evaluations in real-world outcomes**, rather than relying exclusively on proxies for harm based on model behavior.
- **Developing dynamic definitions and taxonomies of harm** that evolve alongside AI capabilities and patterns of use.
- **Drawing on existing clinical and developmental frameworks**, including clinically validated approaches to constructing synthetic evaluation data.
- **Understanding the generalizability of evaluations** across ages, cultures, and contexts.
- **Measuring the effectiveness of safeguards**, not simply the prevalence of unsafe behaviors.
- **Developing evaluation methods that can work in restricted settings**, whether due to ethical, legal, logistical, or privacy-related constraints (more on this below).

**Evaluation under restricted access.** An overarching challenge discussed at the workshop was how to generate meaningful empirical evidence of harm while navigating the ethical, legal, and privacy constraints that make child safety research particularly difficult. Compounding these challenges are restrictions that may be imposed by AI developers themselves: [work by Transluce presented at the workshop](https://openreview.net/pdf?id=ICD1mhwGHE), along with their [recent report](https://transluce.org/barriers), highlighted barriers to conducting rigorous independent evaluations of consumer-facing AI products. Echoing this concern, Vaishnavi J (Vys) noted during the panel that establishing safe harbors for independent safety evaluations would be one of the most impactful steps we could take to advance child safety in AI.

<div class="takeaway">
  <strong>Takeaway 1: Evaluate outcomes, not just model behavior</strong>
  Evaluations must account for downstream and cumulative harms, reflect clinical and developmental expertise, and measure whether safeguards are effective in practice. Safe harbors and evaluation methods for restricted settings can help make this research possible.
</div>

## 2. What risks within child safety should we pay more attention to?

The workshop covered a broad range of concerns related to child safety & well-being, from the illegal generation and continued misuse of synthetic child sexual abuse material, to longterm social or developmental impacts of everyday interactions with conversational AI, to the broader support infrastructure (such as crisis helplines) that operates within our current systems.

Miranda Wei's talk considered AI-generated child sexual abuse material (CSAM) within its broader sociotechnical context, emphasizing that understanding these risks requires looking beyond the capabilities of generative models to the social dynamics underlying abuse, the limitations of existing prevention and response mechanisms, and the roles of different stakeholders.

Many of the ideas raised during the brainstorming session concerned subtle, potentially cumulative harms. These included:

- **Cognitive and developmental risks:** cognitive offloading, diminished curiosity and creativity, changes in information-seeking habits, and reduced opportunities to develop social skills.
- **Social and emotional risks:** unhealthy emotional dependence, romantic relationships with AI companions, compulsive use, and the potential for AI interactions to contribute to psychological distress.
- **Privacy and security risks:** exposure of children's personal information, manipulation, and radicalization.
- **Risks arising from the surrounding ecosystem:** commercial incentives, peer pressure, limited technological literacy, and the burden placed on parents and other adults to manage AI-related risks.

**Safety & autonomy.** Notably, several attendees also raised concerns about harms that might arise from how safety interventions are constructed, such as excessive surveillance or missed opportunities to help children and their communities. For example, Yun Huang and Yang Wang's invited talk framed child safety as a design challenge involving not just children but also the protective community around them. Their broader [research](https://aisafety4kids.org/) spans identifying youth-specific risks, developing safeguards that account for children's unique developmental needs, and designing tools to support families. Sauvik Das's talk offered a complementary perspective, framing safety interventions as shifts in power that must be accountable to those they aim to protect. He encouraged reflecting on who gains power through a particular safety intervention, who loses it, and whether the intervention genuinely serves children's interests. Other discussions at the workshop noted that how these shifts in power are understood can itself be a point of contention, with different stakeholders weighing the benefits and risks of an intervention differently. Moreover, particularly for younger children, protecting their interests may require empowering others to act on their behalf. Stephen Casper and Rebecca Portnoff’s exchange on the panel highlighted a related question: *who actually has the power today to take meaningful protective action, and how must incentives shift to move them to act?*

<div class="takeaway">
  <strong>Takeaway 2: Broaden the scope of child safety</strong>
  Alongside acute harms, we should consider the cumulative effects of everyday AI use and the social contexts in which harms arise. We should also examine potential unintended consequences of safety interventions themselves, aiming to develop safeguards that both protect and empower children.
</div>

## 3. What safeguards would make the biggest difference in protecting children from AI-related harms?

A final theme at the workshop was the need to think broadly about where and how safeguards are implemented. Technical interventions at the model level remain important: For example, Ana-Maria Cretu presented work evaluating training data filtering as a defense against CSAM generation, and several of the [accepted papers](https://openreview.net/group?id=NeurIPS.cc/2026/Workshop/Child_Safety_in_AI) explored and evaluated safe model behavior.

However, many of the ideas raised during the workshop also concerned the design, maintenance, and resilience of the AI ecosystem more broadly. Kimberly Mai’s talk considered the problem of *model auditing* in restricted settings, exploring how to detect harmful model adaptations directly from their weights. [Passananti et al.’s work](https://openreview.net/pdf?id=PCu7IzM6lq) explored *victim-centered detection*, developing techniques to identify AI-generated non-consensual intimate imagery targeting specific individuals. Riana Pfefferkorn discussed *educational and legal guidance* for researchers who may inadvertently encounter CSAM in the course of their work. These talks illustrate the importance of developing safeguards and supporting infrastructure across the AI ecosystem, both to prevent harms and to enable effective responses when they occur. Mathilde Collin (KORA) reinforced this perspective during the panel, emphasizing that child safety is a whole-of-society problem and that meaningful progress will require deeper and more transparent collaboration across the AI ecosystem.

Open problems raised during the brainstorming session centered on how to make safeguards more responsive to children's individual needs and contexts, while also clarifying who is responsible for their design and implementation.

- **Developmentally appropriate safeguards.** Rather than treating children as a homogeneous group, how can safeguards account for different developmental stages, prior knowledge, and individual needs?
- **More contextual and personalized interventions.** Could AI systems better recognize when and how an interaction might pose a risk? Could smaller, more specialized models offer advantages over general-purpose systems?
- **Child-centered design and value-setting.** How can children have a meaningful voice in shaping the AI systems and safeguards that affect them?
- **Clearer standards and responsibilities.** What should constitute an adequate safeguard, and how should responsibilities be distributed across model developers, application providers, and other stakeholders?

Progress on these questions will require better research infrastructure. One exciting example presented at the workshop was [AYO (AI Youth Open Science)](https://arxiv.org/abs/2611.10054), a platform designed to enable the safe, privacy-preserving study of children's interactions with language models.

<div class="takeaway">
  <strong>Takeaway 3: Develop safeguards across the AI ecosystem</strong>
  Child safety requires protections that respond to children's developmental stages and individual contexts, as well as infrastructure, clear responsibilities, and collaboration across stakeholders to prevent and respond to harm.
</div>

## Looking ahead

One of the most encouraging aspects of the workshop was the breadth of perspectives represented. Child safety raises fundamental technical questions for AI researchers, but answering them requires engagement from those with expertise in areas such as developmental psychology, human-computer interaction, security, privacy, frontline safety operations, clinical practice, education, and policy, among other areas.

In many ways, child safety serves as a high-stakes proving ground for AI safety more broadly. It forces us to grapple with harms that can be difficult to define and measure; build out interventions at and beyond the model-level; holistically address children’s rights (the right to safety, the right to learn, the right to play) ; and coordinate safeguards across an entire ecosystem.

There is a tremendous amount of work to be done in this space, and we hope the workshop helps catalyze new research directions and collaborations across these communities.

Thank you to everyone who attended the workshop & contributed to the discussion, as well as our fellow co-organizers! We encourage those interested in learning more to explore the [workshop program](https://childsafety-ai.github.io/#schedule) and [accepted papers](https://openreview.net/group?id=NeurIPS.cc/2026/Workshop/Child_Safety_in_AI).
