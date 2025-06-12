---
layout: distill
citation: true
title: "Risks of Synthetic Data in the Era of Experience"
description: "As AI transitions from training on static datasets to learning from continuous streams of experience, we face evolving failure modes, both societal and technical. This blog examines some emerging challenges with such lifelong learning systems."
date: 2025-06-19
future: true
htmlwidgets: true
hidden: false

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

Depending on where
However, this exciting vision raises the stakes for model failure modes. In the Era of Experience, models will be partly trained on data coming from *themselves* (their actions, dialogues, decisions) and from other agents in the environment – not solely on a corpus of verified human knowledge. We are, in effect, removing the human "pre-judgment" filter on the training process. With static datasets, human curators and dataset engineers have an opportunity to vet and improve the training data before the model sees it.

I will discuss three risks that this era poses



### The Risk of Rewards
<figure>
    <img src="/assets/img/2025-06-19-experience-era-collapse/risk-reward.png" alt="Illustration of reward risks in continuous learning"/>
    <figcaption>*The challenges of reward design in continuous learning systems: (1) Long-horizon rewards may be delayed or unclear, (2) Immediate rewards may conflict with long-term goals, (3) Personalization vs generalization tradeoffs in reward design.*</figcaption>
</figure>

1. Rewards are not verifiable: The formal proof system in Alphaproof was a verifiable, objective reward. Real world exploration will never be so. "In each case, the agent takes a sequence of steps so as to maximise long-term success with respect to the specified goal" The definition of success is hazy
2. Rewards are extremeley long horizon: 
"Grounded rewards may arise from humans that are part of the agent's environment."
This is similar to the cigarette smoking problem. The immediate reward is positive, and the negative rewaard is so long. 
horizon that the government had to make interventions.
The belief that these systems will become more personalized (such as your personal assiatnt) makes it risky that the mistakes may also be localized and such agents do not grow from other user's mistakes. Hence, coordination between a swarm agents will be a critical goal in order to be able to learn from rare events. This is kinda like self driving cars, but this era will face a constant tension between personalization and generalization.


### The Risk of Exploration (From Cave Man to Lab Man)

<figure>
    <img src="/assets/img/2025-06-19-experience-era-collapse/risk-explore.png" alt="Illustration of exploration risks in continuous learning"/>
    <figcaption>*The evolution of exploration in AI systems: (1) From controlled lab environments to real-world deployment, (2) The role of human feedback in exploration, (3) The transition from "lab humans" to widespread adoption.*</figcaption>
</figure>

1. Furthermore, users could provide feedback during the learning process, such as their satisfaction level, which could be used to fine-tune the reward function": Mistake in the reward function is "human lives". In science, we did experiments on labs, this almost feels like humans being the lab "rats" for the AI agents exploring the world?
2. A new kind of mturk? they are already being paid bad. but now it might be about "follow an agents recommendatons for 5 years" and continuously give feedback. initially the rich humans will put the poor himans on this.
3. Finally evolve ro every singl;e himan is doing this... we will naturally incorporate them into our lives after the "lab humans" (TODO: is there a more catchy word for this that has a ring aking to lab rats?) have vetted them


While the two risks until now are quite significant, they are as speculative, as the idea of data acquistion in the era of experience. The next risk is something I have more concrete thouights based on experimental evidence.


### The Risk of Model Collpase

As AI training paradigms shift from static web data to continuous interaction data – an "Era of Experience" – our understanding of model failure modes must evolve. Early warnings about *model collapse* stemmed from training on model-generated data, where models fed on their own outputs and gradually forgot the tails of the data distribution<d-cite key="Shumailov2023curse"></d-cite>. Canonical work by Shumailov et al. characterized this degenerative process and cautioned that future generative models might "forget" improbable events if their training sets are polluted with synthetic content<d-cite key="Shumailov2023curse"></d-cite>.

Since then the community has long rejected these ideas in way too many papers.
A recent position paper by Schaeffer et. al. can be used as a summary of the discourse in the field on the initial idea of  collapse: *model collapse* is not a monolith but encompasses *eight distinct definitions*<d-cite key="Schaeffer2025collapse"></d-cite> – many of which rely on unrealistic conditions and are *readily avoidable* in practice. Meanwhile, new failure modes have emerged. In text-to-image *diffusion models*, researchers discovered *hallucinations* arising not from loss of diversity, but from smooth **mode interpolation** between disjoint regions of the data manifold<d-cite key="Aithal2024modeinterp"></d-cite>, leading models to generate *novel artifacts outside the support of the training data* (e.g. images with extra fingers) – a stark contrast to collapse.

In this post, I analyze an new evolving notion of model collapse, and ask: In the Era of Experience – where models learn from an ongoing stream of interactions rather than one-off web scrapes – which failure mode dominates? From my perspective as a researcher who has contributed to both model collapse taxonomy<d-cite key="Schaeffer2025collapse"></d-cite> and understanding hallucinations through mode interpolation<d-cite key="Aithal2024modeinterp"></d-cite>, I posit that as tasks grow more abstract and ground truth harder to verify, *hallucinations* may overshadow collapse as the key failure mode to address, requiring new strategies for continuous verification in learning from experience.

## From Synthetic Data to "Model Collapse"

Early large-scale generative models trained on web data sparked concerns about a feedback-loop failure: what happens when AI models are trained on data *generated by earlier AI models*? Shumailov et al. (2023) explored this scenario and observed that *"use of model-generated content in training causes irreversible defects in the resulting models, where tails of the original content distribution disappear"*<d-cite key="Shumailov2023curse"></d-cite>. They termed this effect **Model Collapse** – a degenerative process in which a model, after several generations of training on its own outputs, *forgets* the rarer events and converges to a narrower distribution. In other words, each iteration loses a bit of the original data's richness, until eventually the model can "spew nonsense" detached from the true data manifold<d-cite key="Shumailov2023curse"></d-cite>.

Yet, as alarm around model collapse spread (even attracting popular science coverage prophesying *"catastrophic"* outcomes), researchers began dissecting the term. Schaeffer et al. (2025) compiled a taxonomy showing that *"research on model collapse actually encompasses eight distinct and at times conflicting definitions"*<d-cite key="Schaeffer2025collapse"></d-cite>. When assessing each definition under *realistic conditions*, they found that many collapse scenarios rely on extreme or recursive training setups that *poorly match real-world training pipelines*. For example, fully **replacing** all real data with model outputs each generation is far more damaging than **augmenting** or mixing data. Indeed, subsequent studies showed that *accumulating* synthetic data while retaining original data can avoid the sharp performance drop (the "curse of recursion") that occurs when repeatedly overwriting the training set.

Empirical evidence from *generator-driven training paradigms* supports this nuanced view. For instance, **TinyStories**<d-cite key="Eldan2023tinystories"></d-cite> introduced a purely synthetic dataset of 2.2 million short stories (≈200 words each) generated by GPT-3.5/4, used to successfully train and evaluate *tiny* language models (<5 million parameters). Despite being exclusively model-generated, TinyStories enabled these miniature LMs to produce *fluent, grammatically correct* multi-paragraph stories. Similarly, Hugging Face's **Cosmopedia** project<d-cite key="BenAllal2024cosmopedia"></d-cite> created a massive 25-billion-token pre-training corpus composed *entirely of synthetic text* – including simulated textbooks, dialogues, wiki articles, and more – generated by strong base LLMs. With careful prompt design and curation, the resulting dataset achieved a breadth and style balance comparable to real web data. Early results showed that models trained on Cosmopedia *outperformed larger models trained on purely real data* in certain benchmarks.

These successes illustrate that synthetic data is a double-edged sword: **high-quality, diverse synthetic data can expand capabilities**, whereas unbridled recursive use of model outputs can degrade them. In practice, large-scale training runs have already embraced mitigations (mixing real and synthetic, using multiple source models, filtering out low-confidence outputs) to reap the benefits of synthetic data without succumbing to collapse<d-cite key="Schaeffer2025collapse"></d-cite>.

## Hallucinations via Mode Interpolation

A striking example of a failure mode beyond collapse comes from diffusion-based image generators. Diffusion models have achieved remarkable fidelity in mimicking complex data distributions – yet users and researchers noticed a tendency for these models to produce *bizarre anomalies* (extra limbs, surreal blends of objects) that never appeared in the training data. Aithal, Maini et al. investigated this phenomenon in depth, formalizing it as **hallucination via mode interpolation**<d-cite key="Aithal2024modeinterp"></d-cite>.

Unlike model collapse, which reduces diversity, this failure mode *introduces* novel artifacts. The core idea: if a training dataset contains several **distinct modes** – say, images of triangles and images of squares, but never both together – a diffusion model may *smoothly interpolate* between these modes during generation, yielding an output that lies *between* the real data modes and thus *outside the support* of the true distribution.

<figure>
    <img src="/assets/img/2025-06-19-experience-era-collapse/risk-interpolation.png" alt="Conceptual illustration of collapse vs hallucination"/>
    <figcaption>*Conceptual illustration of three regimes: (1) **Model Collapse** – over generations of training on its own outputs, a model's output distribution (red X's) narrows and forgets modes that were present in the original data (gray points). (2) **Real Multi-Modal Data** – a true dataset may have multiple distinct modes with no samples in between. (3) **Hallucination via Mode Interpolation** – a generative model produces samples (purple ▲) that bridge between real modes where no actual data exists.*</figcaption>
</figure>

In **diffusion models**, which generate data by iterative refinement, mode interpolation arises from the model's attempt to approximate a *discontinuous* data distribution with a continuous denoising process<d-cite key="Aithal2024modeinterp"></d-cite>. When trained on a high-quality dataset of human hands (each image showing a normal five-fingered hand), the model occasionally generated hands with *six or more fingers* – a classic diffusion oddity. These extra fingers are *hallucinations*: the model is not simply mixing noise, but rather interpolating between learned modes to produce an anatomically impossible outcome.

Critically, these hallucinated outputs are accompanied by an internal warning signal from the model itself. Aithal et al. found that when a diffusion model is generating a sample that goes out-of-distribution, the *variance of the model's predictions spikes* in the final timesteps of the reverse diffusion process. By measuring the trajectory variance as a proxy for the model's confidence, the researchers showed one can *detect* hallucinations fairly reliably: over **95%** of hallucinated images can be eliminated, while retaining ~96% of the valid (in-distribution) samples<d-cite key="Aithal2024modeinterp"></d-cite>.

**Hallucination vs. Collapse:** To crystallize the distinction – in a collapse scenario, the model's *world shrinks*: it starts repeating the same few patterns and fails to produce the full variety of realistic outputs. In a hallucination scenario, the model's *world dilates in the wrong direction*: it produces new combinations or facts that *look plausible* to the model but are not grounded in reality. Collapse is a failure of *recall* (not remembering rare truths), whereas hallucination is a failure of *precision* or *groundedness* (producing false content that wasn't in the training data).

Let's make this concrete with the example of large language models (LLMs) deployed in specialized domains like law. Already today, we've seen how LLMs can **hallucinate** confidently in these areas, with serious consequences. In a now-famous incident, a lawyer used ChatGPT to help write a legal brief, and the model produced several official-sounding case citations. The problem? *None of those cases were real.* The model had fabricated them, blending legal jargon and names into fake references that fooled the lawyer, who then submitted them to a federal court.

Now, project this scenario into a future where an AI legal assistant continuously learns from its interactions with lawyers and case data. If it hallucinates a law or precedent and the human user doesn't catch the error, that misinformation could make it into a brief or internal knowledge repository. If the AI is set up to learn from confirmed successful outcomes, it might incorrectly reinforce that its fabricated citation was valid. Over time, the AI could build up a whole internal library of spurious "legal facts" that never came from real human-authored law. This is not collapse – the AI isn't failing to produce output; on the contrary, it's prolifically generating content – but the content is increasingly unmoored from reality.

This suggests that in the Era of Experience, *hallucination is poised to be a more persistent problem than collapse*. Classic collapse is easier to diagnose and prevent – you notice the model getting worse, you mix in some real data or regularization and fix it. Hallucinations, on the other hand, can hide in the model's outputs which otherwise appear fluent and confident. The model can continue to perform *well on average*, even as it accumulates a pocket of fantastical beliefs.

What can be done? Research is now turning to techniques for continual verification and grounding. One idea is to integrate retrieval-based checks into the model's workflow. Another approach is to have AI agents critique or cross-examine each other's outputs. Human oversight remains critical: ultimately, experienced humans need to remain in the loop to provide ground truth correction.

## Conclusion

The evolving story of generative model failures is a microcosm of AI's progress: we solve one problem and uncover new ones. *Model collapse* was a wake-up call about the naïve use of endless synthetic data, and it spurred important safeguards and understanding. We now appreciate that collapse is avoidable with careful curation and data mixing<d-cite key="Schaeffer2025collapse"></d-cite>. 

The focus thus shifts to *hallucinations*: the kind of subtle, hard-to-detect errors that arise even when models are trained well and performing seemingly well. Especially as we embrace interactive, lifelong learning for AI, hallucinations represent a shadow that follows models into uncharted territory. In the Era of Experience, the measure of success will be not just how well models can learn from their own stream of data, but how well they can *discern truth from the figments of their own imagination*. 

By confronting hallucinations head-on – developing better detection metrics, enforcing consistency with known facts, and instilling a healthy doubt in our agents – we can hope to unlock the tremendous potential of experiential AI without losing our grip on reality. The next era of AI will belong to those who can keep their models *grounded*, even as they learn to fly.



