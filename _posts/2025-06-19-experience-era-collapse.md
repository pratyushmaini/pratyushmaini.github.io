---
layout: distill
citation: true
title: "Risks of Synthetic Data in the Era of Experience"
description: "As AI transitions from training on static datasets to learning from continuous streams of experience, we face evolving failure modes, both societal and technical. This blog examines some emerging challenges with such lifelong learning systems."
date: 2025-06-11
authors:
  - name: Pratyush Maini
    url: "https://pratyushmaini.github.io/"
    affiliations:
      name: DatologyAI & Carnegie Mellon University
bibliography: 2025-06-19-collapse-to-hallucination.bib
toc:
  - name: Emerging Risks in the Era of Experience
    subsections:
      - name: The Risk of Rewards
      - name: The Risk of Exploration
      - name: The Risk of Model Collapse
  - name: Introduction
  - name: From Synthetic Data to "Model Collapse"
  - name: Hallucinations via Mode Interpolation
  - name: Conclusion
---

## Emerging Risks in the Era of Experience

Earlier this year, Rich Sutton and David Silver wrote a position piece suggesting that we are *"on the threshold of a new era in AI"*, the **Era of Experience**. They described how this era will be characterized by agents that learn not from static datasets curated by humans, but from their *own continuous interactions* with the world<d-cite key="SilverSutton2025experience"></d-cite>. In their vision, future AI systems will receive a stream of inputs and feedback from the environment, analogous to how animals or humans learn from life experience rather than from textbooks alone.

<!-- insert image era-experience.png -->
<figure>
    <img src="/assets/img/2025-06-19-experience-era-collapse/era-experience.png" alt="Paper Screenshot: Era of Experience"/>
</figure>

This exciting vision, however, introduces new ways in which models may fail. In the Era of Experience, models will be partially trained on data emanating from *themselves*—their actions, dialogues, and decisions—as well as from other agents in their environment, not solely on a corpus of verified human knowledge. We are, in essence, removing the human "pre-judgment" filter from the training process. With static datasets, human curators and dataset engineers have the luxury of vetting and refining training data before models ever encounter it.

I will explore three critical risks that this new era poses, each representing a different facet of the challenges ahead.

### The Risk of Rewards

<figure>
    <img src="/assets/img/2025-06-19-experience-era-collapse/risk-reward.png" alt="Illustration of reward risks in continuous learning"/>
    <figcaption>*The challenges of reward design in continuous learning systems: (1) Long-horizon rewards may be delayed or unclear, (2) Immediate rewards may conflict with long-term goals, (3) Personalization vs generalization tradeoffs in reward design.*</figcaption>
</figure>

The first risk lies in the treacherous nature of reward signals themselves. Unlike the formal proof systems in AlphaProof, which provided verifiable, objective rewards, real-world exploration operates in a fog of uncertainty. As Sutton and Silver note, *"In each case, the agent takes a sequence of steps so as to maximize long-term success with respect to the specified goal."* But herein lies the caveat: the definition of "success" is often scarily hazy.

Consider the temporal challenge: rewards in the real world are frequently separated from actions by vast stretches of time. Have you heard of the fascinating story about the cigarette smoking paradox? the immediate reward is positive and tangible, while the negative consequences are so distant that governments had to intervene with regulations and warnings. When AI systems optimize for immediate feedback, they may inadvertently chart a course toward long-term catastrophe.

The authors suggest that *"grounded rewards may arise from humans that are part of the agent's environment."* This introduces a second layer of complexity: the personalization paradox. As these systems become increasingly tailored to individual users—imagine your personal AI assistant learning your preferences and quirks—their mistakes may become similarly localized. Unlike traditional machine learning, where errors in one deployment can inform improvements across all instances, personalized agents risk creating isolated pockets of dysfunction that don't benefit from collective learning (think echo chambers). I really like the movie M3GAN in this regard.

This tension between personalization and generalization will be one of the defining challenges of the Era of Experience. Much like autonomous vehicles, which must balance individual driving patterns with universal safety principles, AI agents will need sophisticated coordination mechanisms to learn from rare but critical events across the entire swarm of deployed systems.

### The Risk of Exploration: From Cave Man to Lab Man

<figure>
    <img src="/assets/img/2025-06-19-experience-era-collapse/risk-explore.png" alt="Illustration of exploration risks in continuous learning"/>
    <figcaption>*The evolution of exploration in AI systems: (1) From controlled lab environments to real-world deployment, (2) The role of human feedback in exploration, (3) The transition from "beta testers" to widespread adoption.*</figcaption>
</figure>

The second risk emerges from the very nature of experiential learning: exploration requires subjects, and in the Era of Experience, those subjects are us.

Sutton and Silver note that *"users could provide feedback during the learning process, such as their satisfaction level, which could be used to fine-tune the reward function."* This seemingly innocuous statement masks a profound ethical concern. When the reward function involves real human lives and livelihoods, mistakes carry genuine consequences. In traditional scientific research, we conduct experiments in controlled laboratory settings before human trials. The Era of Experience threatens to invert this paradigm, turning society into a vast experimental apparatus.

This creates what we might call the "beta tester stratification" problem. Initially, wealthy early adopters will likely serve as the primary feedback providers for these systems—essentially becoming paid beta testers for AI agents. They'll endure the bugs, inconsistencies, and occasional failures while the systems learn and improve. But as these technologies mature and become ubiquitous, the burden of being experimental subjects will inevitably spread to everyone.

The economic implications are troubling. We're already witnessing the exploitation of human feedback providers in current AI training pipelines, where workers are poorly compensated for the critical task of rating and refining model outputs. The Era of Experience threatens to expand this dynamic dramatically—imagine contracts for "following an agent's recommendations for five years while providing continuous feedback." The power dynamics are stark: those with resources will shape the systems, while those without will bear the risks of their imperfect early iterations.

Eventually, as these systems become woven into the fabric of daily life, every human interaction becomes a training signal. We'll all become unwitting participants in the grand experiment of AI development, with little choice but to provide the feedback that shapes these increasingly powerful systems.

### The Risk of Model Collapse

While the first two risks are speculative (tied to the still-emerging paradigm of experiential learning) the third risk is grounded in concrete experimental evidence and represents an evolution of challenges we're already grappling with.

As AI training paradigms shift from static web data to continuous interaction streams, our understanding of model failure modes must evolve accordingly. Early warnings about *model collapse* emerged from studies of training on model-generated data, where models fed on their own outputs gradually forgot the tails of the data distribution<d-cite key="Shumailov2023curse"></d-cite>. The seminal work by Shumailov et al. characterized this degenerative process and cautioned that future generative models might systematically "forget" improbable events if their training sets became polluted with synthetic content<d-cite key="Shumailov2023curse"></d-cite>.

However, the research community has since developed a more nuanced understanding of these phenomena. A recent comprehensive analysis by Schaeffer et al. revealed that *model collapse* is not a monolithic threat but encompasses *eight distinct definitions*<d-cite key="Schaeffer2025collapse"></d-cite>—many of which rely on unrealistic conditions and are *readily avoidable* in practice. Meanwhile, new failure modes have emerged that present different challenges entirely.

In text-to-image diffusion models, researchers discovered *hallucinations* arising not from loss of diversity, but from smooth **mode interpolation** between disjoint regions of the data manifold<d-cite key="Aithal2024modeinterp"></d-cite>. This leads models to generate *novel artifacts outside the support of the training data*—the infamous extra fingers in generated images—representing a stark contrast to traditional collapse scenarios.

As we transition into the Era of Experience, where models learn from ongoing streams of interactions rather than one-off web scrapes, a critical question emerges: which failure mode will dominate? Drawing from my research contributions to both model collapse taxonomy<d-cite key="Schaeffer2025collapse"></d-cite> and understanding hallucinations through mode interpolation<d-cite key="Aithal2024modeinterp"></d-cite>, I argue that as tasks grow more abstract and ground truth becomes harder to verify, *hallucinations* may eclipse collapse as the primary failure mode we must address. This shift will demand new strategies for continuous verification in experiential learning systems.

## From Synthetic Data to "Model Collapse"

The genesis of concern about model collapse can be traced to a fundamental question: what happens when AI models are trained on data *generated by earlier AI models*? Shumailov et al. (2023) explored this recursive scenario and observed that *"use of model-generated content in training causes irreversible defects in the resulting models, where tails of the original content distribution disappear"*<d-cite key="Shumailov2023curse"></d-cite>. They coined the term **Model Collapse** to describe this degenerative process, wherein a model, after several generations of training on its own outputs, systematically *forgets* rarer events and converges to an increasingly narrow distribution.

The metaphor is striking: each iteration loses a fragment of the original data's richness, like a photocopy of a photocopy, until eventually the model can only "spew nonsense" detached from the true data manifold<d-cite key="Shumailov2023curse"></d-cite>. The implications seemed dire—a future where AI systems, cut off from fresh human-generated content, would spiral into irrelevance.

Yet as alarm around model collapse spread through both academic circles and popular science coverage (with some prophesying *"catastrophic"* outcomes), researchers began dissecting the phenomenon more carefully. Schaeffer et al. (2025) compiled a comprehensive taxonomy revealing that *"research on model collapse actually encompasses eight distinct and at times conflicting definitions"*<d-cite key="Schaeffer2025collapse"></d-cite>. When each definition was assessed under *realistic conditions*, many collapse scenarios proved to rely on extreme or recursive training setups that *poorly match real-world training pipelines*.

The key insight: fully **replacing** all real data with model outputs each generation is far more damaging than **augmenting** or mixing data sources. Subsequent studies demonstrated that *accumulating* synthetic data while retaining original data can sidestep the sharp performance drops (the "curse of recursion") that occur when repeatedly overwriting the training set.

Empirical evidence from generator-driven training paradigms supports this more optimistic view. Consider **TinyStories**<d-cite key="Eldan2023tinystories"></d-cite>, which introduced a purely synthetic dataset of 2.2 million short stories (≈200 words each) generated by GPT-3.5/4. Despite being exclusively model-generated, TinyStories enabled tiny language models (<5 million parameters) to produce *fluent, grammatically correct* multi-paragraph narratives. Similarly, Hugging Face's ambitious **Cosmopedia** project<d-cite key="BenAllal2024cosmopedia"></d-cite> created a massive 25-billion-token pre-training corpus composed *entirely of synthetic text*—simulated textbooks, dialogues, wiki articles, and more—generated by strong base LLMs. Through careful prompt design and curation, the resulting dataset achieved breadth and stylistic balance comparable to real web data, with early results showing that Cosmopedia-trained models *outperformed larger models trained on purely real data* in certain benchmarks.

These successes illuminate synthetic data's dual nature: **high-quality, diverse synthetic data can expand capabilities**, while unbridled recursive use of model outputs can degrade them. In practice, large-scale training runs have already embraced effective mitigations—mixing real and synthetic data, using multiple source models, filtering low-confidence outputs—to harness synthetic data's benefits without succumbing to collapse<d-cite key="Schaeffer2025collapse"></d-cite>.

## Hallucinations via Mode Interpolation

A particularly striking example of failure modes beyond traditional collapse emerges from diffusion-based image generators. Despite achieving remarkable fidelity in mimicking complex data distributions, these models exhibit a peculiar tendency to produce *bizarre anomalies*—extra limbs, surreal object blends—that never appeared in their training data. Aithal, Maini et al. investigated this phenomenon systematically, formalizing it as **hallucination via mode interpolation**<d-cite key="Aithal2024modeinterp"></d-cite>.

Unlike model collapse, which reduces diversity, this failure mode *introduces* novel artifacts through an unexpected mechanism. The core insight: when a training dataset contains several **distinct modes**—say, images of triangles and images of squares, but never both together—a diffusion model may *smoothly interpolate* between these modes during generation, yielding outputs that lie *between* real data modes and thus *outside the support* of the true distribution.

<figure>
    <img src="/assets/img/2025-06-19-experience-era-collapse/risk-interpolation.png" alt="Conceptual illustration of collapse vs hallucination"/>
    <figcaption>*Conceptual illustration of three regimes: (1) **Model Collapse** – over generations of training on its own outputs, a model's output distribution (red X's) narrows and forgets modes that were present in the original data (gray points). (2) **Real Multi-Modal Data** – a true dataset may have multiple distinct modes with no samples in between. (3) **Hallucination via Mode Interpolation** – a generative model produces samples (purple ▲) that bridge between real modes where no actual data exists.*</figcaption>
</figure>

In **diffusion models**, which generate data through iterative refinement, mode interpolation arises from the model's attempt to approximate a *discontinuous* data distribution with a continuous denoising process<d-cite key="Aithal2024modeinterp"></d-cite>. When trained on high-quality datasets of human hands (each image showing a normal five-fingered hand), the model occasionally generates hands with *six or more fingers*—a classic diffusion oddity. These extra digits are *hallucinations*: the model isn't simply adding noise, but rather interpolating between learned modes to produce anatomically impossible outcomes.

Crucially, these hallucinated outputs come with an internal warning signal. Aithal et al. discovered that when a diffusion model generates out-of-distribution samples, the *variance of the model's predictions spikes* in the final timesteps of the reverse diffusion process. By measuring trajectory variance as a proxy for model confidence, researchers demonstrated that hallucinations can be detected with remarkable reliability: over **95%** of hallucinated images can be eliminated while retaining ~96% of valid (in-distribution) samples<d-cite key="Aithal2024modeinterp"></d-cite>.

**Hallucination vs. Collapse: A Tale of Two Failures**

To crystallize the distinction: in a collapse scenario, the model's *world shrinks*—it begins repeating the same few patterns and fails to produce the full spectrum of realistic outputs. In a hallucination scenario, the model's *world expands in the wrong direction*—it produces novel combinations or facts that *appear plausible* but lack grounding in reality. Collapse represents a failure of *recall* (forgetting rare truths), while hallucination represents a failure of *precision* or *groundedness* (generating false content absent from training data).

Consider a concrete example from large language models (LLMs) deployed in specialized domains like law. We've already witnessed how LLMs can **hallucinate** with dangerous confidence in these areas. In a now-infamous incident, a lawyer used ChatGPT to help draft a legal brief, and the model produced several official-sounding case citations. The problem? *None of those cases existed.* The model had fabricated them, weaving legal jargon and names into fake references that fooled the lawyer, who subsequently submitted them to a federal court.

Now project this scenario into a future where an AI legal assistant continuously learns from its interactions with lawyers and case data. If it hallucinates a law or precedent and the human user fails to catch the error, that misinformation could infiltrate briefs or internal knowledge repositories. If the AI is configured to learn from confirmed successful outcomes, it might incorrectly reinforce that its fabricated citation was valid. Over time, the AI could construct an entire internal library of spurious "legal facts" that never originated from real human-authored law.

This is not collapse—the AI isn't failing to produce output; rather, it's prolifically generating content that becomes increasingly unmoored from reality. The model continues performing *well on average*, even as it accumulates pockets of fantastical beliefs.

This suggests that in the Era of Experience, *hallucination is poised to be a more persistent and insidious problem than collapse*. Classic collapse is relatively straightforward to diagnose and prevent—you notice degraded performance, introduce real data or regularization, and restore functionality. Hallucinations, conversely, can lurk within outputs that otherwise appear fluent and confident, making them far more dangerous in high-stakes applications.

What remedies exist? Research is increasingly focused on techniques for continual verification and grounding. One promising approach involves integrating retrieval-based fact-checking into the model's workflow. Another strategy employs AI agents that critique or cross-examine each other's outputs. However, human oversight remains indispensable: ultimately, experienced domain experts must remain in the loop to provide authoritative ground truth corrections and catch the subtle fabrications that automated systems might miss.

## Conclusion

The evolving narrative of generative model failures serves as a microcosm of AI's relentless progress: we solve one problem only to uncover new, more sophisticated challenges. *Model collapse* served as a crucial wake-up call about the naive use of endless synthetic data, spurring important safeguards and deeper understanding. We now appreciate that collapse is largely avoidable through careful curation and thoughtful data mixing<d-cite key="Schaeffer2025collapse"></d-cite>.

The spotlight thus shifts to *hallucinations*—those subtle, hard-to-detect errors that persist even when models are well-trained and performing admirably by most metrics. As we embrace interactive, lifelong learning paradigms for AI, hallucinations represent a shadow that follows models into uncharted territory. In the Era of Experience, success will be measured not merely by how well models learn from their continuous data streams, but by how effectively they can *distinguish truth from the figments of their own imagination*.

The path forward requires confronting hallucinations head-on—developing more sophisticated detection metrics, enforcing consistency with verified facts, and instilling a healthy skepticism in our agents. By doing so, we can hope to unlock the tremendous potential of experiential AI without losing our grip on reality.

The next era of AI will belong to those who can keep their models *grounded*, even as they learn to soar. In this delicate balance between exploration and verification, between learning and truth-telling, lies the future of artificial intelligence that we can trust to navigate an increasingly complex world alongside us.



