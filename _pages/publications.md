---
layout: page
title: Publications
permalink: /publications/
---

<script>
  function dropdown(divID) {
      var item = document.getElementById(divID);
      if (item) {
          item.classList.toggle('hidden');
      }
  }
</script>

<style>
.tabs { display:flex; flex-wrap:wrap; gap:.5rem; margin:0 0 1rem 0; }
.tab { padding:.4rem .8rem; border:1px solid var(--global-border-color); border-radius:999px; cursor:pointer; }
.tab.active { font-weight:700; text-decoration:underline; }
.section { display:none; }
.section.active { display:block; }
.search-wrap { margin:.5rem 0 1rem 0; }
#pub-search { width:100%; padding:.6rem .8rem; }
</style>

<div class="search-wrap">
  <input id="pub-search" type="search" placeholder="Search title/author/venue…" />
</div>

<div class="tabs" id="topic-tabs">
  <span class="tab active" data-target="tab-selected">Selected Publications</span>
  <span class="tab" data-target="tab-mem">Memorization</span>
  <span class="tab" data-target="tab-cur">Data Curation</span>
</div>

<div id="tab-selected" class="section active">

## Selected Publications

(14) [LLM Dataset Inference: Did you train on my dataset?](https://arxiv.org/abs/2406.06443){:target="\_blank"}  
_Pratyush Maini\*, Hengrui Jia\*, Nicolas Papernot, Adam Dziedzic_  
Conference on Neural Information Processing Systems (**NeurIPS**) 2024 ![](https://img.shields.io/badge/-conference-brightgreen)  
Oral @ Private NLP Workshop, ACL 2024 ![](https://img.shields.io/badge/-workshop-blue) ![](https://img.shields.io/badge/-oral-red)  
<a href="javascript:dropdown('llm-inference-tldr');">TLDR</a> | [Paper](https://arxiv.org/abs/2406.06443){:target="\_blank"} | <a href="javascript:dropdown('llm-inference-cite');">Citation</a>

<div id="llm-inference-tldr" class="hidden"><b>TLDR:</b> We detect if a given set of texts was used to train an LLM using the dataset inference technique.<br><br>
</div>

<div id="llm-inference-cite" class="hidden">
<pre>@inproceedings{
maini2024llm,
title={LLM Dataset Inference: Did you train on my dataset?},
author={Pratyush Maini and Hengrui Jia and Nicolas Papernot and Adam Dziedzic},
booktitle={The Thirty-eighth Annual Conference on Neural Information Processing Systems},
year={2024},
url={https://openreview.net/forum?id=Fr9d1UMc37}
}</pre></div>

(12) [TOFU: A Task of Fictitious Unlearning for LLMs](https://locuslab.github.io/tofu/){:target="\_blank"}  
_Pratyush Maini\*, Zhili Feng\*, Avi Schwarzschild\*, Zack Lipton, Zico Kolter_  
Set-LLM @ ICLR 2024 ![](https://img.shields.io/badge/-workshop-blue) ![](https://img.shields.io/badge/-oral-red)  
Conference on Language Modeling (**COLM**) 2024 ![](https://img.shields.io/badge/-conference-brightgreen)  
<a href="javascript:dropdown('tofu-tldr');">TLDR</a> | [Paper](https://arxiv.org/abs/2401.06121){:target="\_blank"} | [Website](https://locuslab.github.io/tofu/){:target="\_blank"} | <a href="javascript:dropdown('tofu-cite');">Citation</a>

<div id="tofu-tldr" class="hidden"><b>TLDR:</b> We introduce TOFU, a synthetic data benchmark designed to facilitate unlearning tasks in large language models (LLMs).<br><br>
</div>

<div id="tofu-cite" class="hidden">
<pre>@inproceedings{maini2024tofu,
  title={TOFU: A Task of Fictitious Unlearning for LLMs},
  author={Maini, Pratyush and Feng, Zhili and Schwarzschild, Avi and Lipton, Zachary C and Kolter, J Zico},
  booktitle={Conference on Language Modeling},
  year={2024}
}</pre></div>

(11) [Scaling Laws for Data Filtering—Data Curation cannot be Compute Agnostic](https://arxiv.org/abs/2404.07177){:target="\_blank"}  
_Sachin Goyal\*, Pratyush Maini\*, Zachary C. Lipton, Aditi Raghunathan, J. Zico Kolter_  
Conference on Computer Vision and Pattern Recognition (**CVPR**) 2024 ![](https://img.shields.io/badge/-conference-brightgreen)  
Best Paper @ Data Problems for Foundation Models (**ICLR**) 2024 Workshop ![](https://img.shields.io/badge/-workshop-blue) ![](https://img.shields.io/badge/-best_paper_award-red)  
<a href="javascript:dropdown('fadu-tldr');">TLDR</a> | [Paper](https://arxiv.org/abs/2404.07177){:target="\_blank"} | <a href="javascript:dropdown('fadu-cite');">Citation</a>

<div id="fadu-tldr" class="hidden"><b>TLDR:</b> We show that data curation decisions must consider the total compute a model is being trained for; data filtering is not compute agnostic.<br><br>
</div>

<div id="fadu-cite" class="hidden">
<pre>@inproceedings{goyal2024scaling,
  title={Scaling Laws for Data Filtering—Data Curation cannot be Compute Agnostic},
  author={Goyal, Sachin and Maini, Pratyush and Lipton, Zachary C and Raghunathan, Aditi and Kolter, J Zico},
  booktitle={Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition},
  year={2024}
}</pre></div>

(10) [Rephrasing the Web: A Recipe for Compute & Data-Efficient Language Modeling](https://arxiv.org/abs/2401.16380){:target="\_blank"}  
_Pratyush Maini\*, Skyler Seto\*, He Bai, David Grangier, Yizhe Zhang, Navdeep Jaitly_  
Association for Computational Linguistics (**ACL**) 2024 ![](https://img.shields.io/badge/-conference-brightgreen)  
<a href="javascript:dropdown('rephrase-tldr');">TLDR</a> | [Paper](https://arxiv.org/abs/2401.16380){:target="\_blank"} | <a href="javascript:dropdown('rephrase-cite');">Citation</a>

<div id="rephrase-tldr" class="hidden"><b>TLDR:</b> You can train 3x faster and with up to 10x less data using synthetic rephrases of the web!<br><br>
</div>

<div id="rephrase-cite" class="hidden">
<pre>@inproceedings{maini2024rephrasing,
  title={Rephrasing the Web: A Recipe for Compute \& Data-Efficient Language Modeling},
  author={Maini, Pratyush and Seto, Skyler and Bai, He and Grangier, David and Zhang, Yizhe and Jaitly, Navdeep},
  booktitle={Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics},
  year={2024}
}</pre></div>

(9) [Can Neural Network Memorization be Localized?](https://pratyushmaini.github.io/mem_web/){:target="\_blank"}  
_Pratyush Maini, Michael Curtis Mozer, Hanie Sedghi, Zachary Chase Lipton, J Zico Kolter, Chiyuan Zhang_  
International Conference on Machine Learning (**ICML**) 2023 ![](https://img.shields.io/badge/-conference-brightgreen)  
<a href="javascript:dropdown('mem-drop-tldr');">TLDR</a> | [Paper](https://arxiv.org/abs/2307.09542){:target="\_blank"} | [Website](https://pratyushmaini.github.io/mem_web/){:target="\_blank"} | [Slides](files/mem_drop/mem_drop_Slides.pdf){:target="\_blank"} | [Poster](files/mem_drop/mem_drop_poster.pdf){:target="\_blank"} | <a href="javascript:dropdown('mem-drop');">Citation</a>

<div id="mem-drop-tldr" class="hidden"><b>TLDR:</b><ol>
		<li>We show that memorization is typically not localized to specific model layers, rather it is confined to a small fraction of neurons dispersed across the model.</li>
		<li>We propose Example-Tied Dropout that can confine memorization to a pre-defined set of neurons, which can then be discarded at test time.
</li>
	</ol>
<br><br> </div>

<div id="mem-drop" class="hidden">
<pre>@inproceedings{maini2023memorization,
  title={Can Neural Network Memorization Be Localized?},
  author={Maini, Pratyush and Mozer, Michael C and Sedghi, Hanie and Lipton, Zachary C and Kolter, J Zico and Zhang, Chiyuan},
  booktitle={Proceedings of the 40th International Conference on Machine Learning},
  year={2023}
}</pre></div>

(6) [Characterizing Datapoints via Second-Split Forgetting](https://openreview.net/forum?id=bCdztvpaEUG){:target="\_blank"}  
_Pratyush Maini, Saurabh Garg, Zachary C. Lipton, Zico Kolter_  
Advances in Neural Information Processing Systems (**NeurIPS**) 2022 ![](https://img.shields.io/badge/-conference-brightgreen) ![](https://img.shields.io/badge/-best_paper_nomination-red)  
SCIS @ International Conference on Machine Learning (**ICML**) 2022 ![](https://img.shields.io/badge/-workshop-blue) ![](https://img.shields.io/badge/-oral-red)  
<a href="javascript:dropdown('ssft-tldr');">TLDR</a> | [Paper](https://openreview.net/forum?id=bCdztvpaEUG){:target="\_blank"} | [Slides](files/SSFT/SSFT_Slides.pdf){:target="\_blank"} | [Poster](files/SSFT/SSFT_Poster.pdf){:target="\_blank"} | <a href="javascript:dropdown('ssft-cite');">Citation</a>

<div id="ssft-tldr" class="hidden"><b>TLDR:</b><ol>
		<li>We analyze the forgetting and learning dynamics of neural networks to characterize different types of hard examples as belonging to mislabeled, rare, and complex categories.</li>
		<li>Mislabeled Examples: Learned Late, Forgotten Early</li>
		<li>Rare Examples: Learned Late, Forgotten Late</li>
		<li>Complex Examples: Learned Late, Never Forgotten</li>
	</ol>
<br><br> </div>

<div id="ssft-cite" class="hidden">
<pre>@inproceedings{
	maini2022characterizing,
	title={Characterizing Datapoints via Second-Split Forgetting},
	author={Maini, Pratyush and Garg, Saurabh and Lipton, Zachary C and Kolter, J Zico},
	booktitle={Advances in Neural Information Processing Systems},
	year={2022},
	url={https://openreview.net/forum?id=bCdztvpaEUG}
}</pre></div>

(5) [Dataset Inference: Ownership Resolution in Machine Learning](https://openreview.net/forum?id=hvdKKV2yt7T){:target="\_blank"}  
_Pratyush Maini, Mohammad Yaghini, Nicolas Papernot_  
International Conference on Learning Representations (**ICLR**) 2021 ![](https://img.shields.io/badge/-conference-brightgreen) ![](https://img.shields.io/badge/-spotlight-yellow)  
Privacy Preserving Machine Learning (**PPML**) Workshop at **NeurIPS** 2020 ![](https://img.shields.io/badge/-workshop-blue)  
Workshop on Dataset Curation and Security (**WDCS**) at **NeurIPS** 2020 ![](https://img.shields.io/badge/-workshop-blue)  
<a href="javascript:dropdown('di-tldr');">TLDR</a> | [Paper](https://openreview.net/forum?id=hvdKKV2yt7T){:target="\_blank"} | [Video](https://slideslive.com/38940925/dataset-inference-ownership-resolution-in-machine-learning){:target="\_blank"} | [Slides](files/DI/DI_Slides.pdf){:target="\_blank"} | [Poster](files/DI/DI_Poster.pdf){:target="\_blank"} | <a href="javascript:dropdown('di-cite');">Citation</a>

<div id="di-tldr" class="hidden"><b>TLDR:</b><ol>
		<li>Dataset Inference (DI) resolves model ownership without the need for retraining and does not trade off with task accuracy.</li>
		<li>We prove that the success of Membership Inference decreases as overfitting reduces, whereas DI is independent of overfitting.</li>
		<li>We introduce a new method for black-box ownership resolution that requires less than 50 private training points from the victim's dataset.</li>
	</ol>
<br><br> </div>

<div id="di-cite" class="hidden">
<pre>@inproceedings{maini2021dataset,
	title={Dataset Inference: Ownership Resolution in Machine Learning},
	author={Maini, Pratyush and Yaghini, Mohammad and Papernot, Nicolas},
	booktitle={International Conference on Learning Representations},
	year={2021},
	url={https://openreview.net/forum?id=hvdKKV2yt7T},
	note={Spotlight at ICLR 2021}
}</pre></div>

</div>

<div id="tab-mem" class="section">

## Memorization Research

(14) [LLM Dataset Inference: Did you train on my dataset?](https://arxiv.org/abs/2406.06443){:target="\_blank"}  
_Pratyush Maini\*, Hengrui Jia\*, Nicolas Papernot, Adam Dziedzic_  
Conference on Neural Information Processing Systems (**NeurIPS**) 2024 ![](https://img.shields.io/badge/-conference-brightgreen)  
Oral @ Private NLP Workshop, ACL 2024 ![](https://img.shields.io/badge/-workshop-blue) ![](https://img.shields.io/badge/-oral-red)  
<a href="javascript:dropdown('mem-llm-inference-tldr');">TLDR</a> | [Paper](https://arxiv.org/abs/2406.06443){:target="\_blank"} | <a href="javascript:dropdown('mem-llm-inference-cite');">Citation</a>

<div id="mem-llm-inference-tldr" class="hidden"><b>TLDR:</b> We detect if a given set of texts was used to train an LLM using the dataset inference technique.<br><br>
</div>

<div id="mem-llm-inference-cite" class="hidden">
<pre>@inproceedings{
maini2024llm,
title={LLM Dataset Inference: Did you train on my dataset?},
author={Pratyush Maini and Hengrui Jia and Nicolas Papernot and Adam Dziedzic},
booktitle={The Thirty-eighth Annual Conference on Neural Information Processing Systems},
year={2024},
url={https://openreview.net/forum?id=Fr9d1UMc37}
}</pre></div>

(13) [Rethinking LLM Memorization through the Lens of Adversarial Compression](https://arxiv.org/abs/2404.15146){:target="\_blank"}  
_Avi Schwarzschild\*, Zhili Feng\*, Pratyush Maini, Zack Lipton, Zico Kolter_  
Conference on Neural Information Processing Systems (**NeurIPS**) 2024 ![](https://img.shields.io/badge/-conference-brightgreen)  
Best Paper @ Data Contamination Detection and Auditing Workshop, ACL 2024 ![](https://img.shields.io/badge/-workshop-blue) ![](https://img.shields.io/badge/-best_paper_award-red)  
<a href="javascript:dropdown('mem-llm-mem-tldr');">TLDR</a> | [Paper](https://arxiv.org/abs/2404.15146){:target="\_blank"} | <a href="javascript:dropdown('mem-llm-mem-cite');">Citation</a>

<div id="mem-llm-mem-tldr" class="hidden"><b>TLDR:</b> We propose the Adversarial Compression Ratio (ACR) to assess LLM memorization by checking if a model can reproduce a string from training data with a prompt shorter than itself; useful for monitoring unlearning and compliance.<br><br>
</div>

<div id="mem-llm-mem-cite" class="hidden">
<pre>@inproceedings{
schwarzschild2024rethinking,
title={Rethinking {LLM} Memorization through the Lens of Adversarial Compression},
author={Avi Schwarzschild and Zhili Feng and Pratyush Maini and Zachary Chase Lipton and J Zico Kolter},
booktitle={The Thirty-eighth Annual Conference on Neural Information Processing Systems},
year={2024},
url={https://openreview.net/forum?id=KFmRMvzAZy}
}</pre></div>

(15) [Understanding Hallucinations in Diffusion Models through Mode Interpolation](https://arxiv.org/abs/2406.09358){:target="\_blank"}  
_Sumukh Aithal, Pratyush Maini, Zack Lipton, Zico Kolter_  
Conference on Neural Information Processing Systems (**NeurIPS**) 2024 ![](https://img.shields.io/badge/-conference-brightgreen)  
DMLR @ International Conference on Machine Learning (**ICML**) 2024 ![](https://img.shields.io/badge/-workshop-blue)  
<a href="javascript:dropdown('mem-hallucinations-tldr');">TLDR</a> | [Paper](https://arxiv.org/abs/2406.09358){:target="\_blank"} | <a href="javascript:dropdown('mem-hallucinations-cite');">Citation</a>

<div id="mem-hallucinations-tldr" class="hidden"><b>TLDR:</b> This paper investigates hallucinations in diffusion models, specifically by showing how they emerge as a consequence of interpolation between disjoint modes of the training data.<br><br>
</div>

<div id="mem-hallucinations-cite" class="hidden">
<pre>@inproceedings{aithal2024understanding,
  title={Understanding Hallucinations in Diffusion Models through Mode Interpolation},
  author={Aithal, Sumukh and Maini, Pratyush and Lipton, Zachary C and Kolter, J Zico},
  booktitle={Advances in Neural Information Processing Systems},
  year={2024}
}</pre></div>

(12) [TOFU: A Task of Fictitious Unlearning for LLMs](https://locuslab.github.io/tofu/){:target="\_blank"}  
_Pratyush Maini\*, Zhili Feng\*, Avi Schwarzschild\*, Zack Lipton, Zico Kolter_  
Set-LLM @ ICLR 2024 ![](https://img.shields.io/badge/-workshop-blue) ![](https://img.shields.io/badge/-oral-red)  
Conference on Language Modeling (**COLM**) 2024 ![](https://img.shields.io/badge/-conference-brightgreen)  
<a href="javascript:dropdown('mem-tofu-tldr');">TLDR</a> | [Paper](https://arxiv.org/abs/2401.06121){:target="\_blank"} | [Website](https://locuslab.github.io/tofu/){:target="\_blank"} | <a href="javascript:dropdown('mem-tofu-cite');">Citation</a>

<div id="mem-tofu-tldr" class="hidden"><b>TLDR:</b> We introduce TOFU, a synthetic data benchmark designed to facilitate unlearning tasks in large language models (LLMs).<br><br>
</div>

<div id="mem-tofu-cite" class="hidden">
<pre>@inproceedings{maini2024tofu,
  title={TOFU: A Task of Fictitious Unlearning for LLMs},
  author={Maini, Pratyush and Feng, Zhili and Schwarzschild, Avi and Lipton, Zachary C and Kolter, J Zico},
  booktitle={Conference on Language Modeling},
  year={2024}
}</pre></div>

(9) [Can Neural Network Memorization be Localized?](https://pratyushmaini.github.io/mem_web/){:target="\_blank"}  
_Pratyush Maini, Michael Curtis Mozer, Hanie Sedghi, Zachary Chase Lipton, J Zico Kolter, Chiyuan Zhang_  
International Conference on Machine Learning (**ICML**) 2023 ![](https://img.shields.io/badge/-conference-brightgreen)  
<a href="javascript:dropdown('mem-mem-drop-tldr');">TLDR</a> | [Paper](https://arxiv.org/abs/2307.09542){:target="\_blank"} | [Website](https://pratyushmaini.github.io/mem_web/){:target="\_blank"} | [Slides](files/mem_drop/mem_drop_Slides.pdf){:target="\_blank"} | [Poster](files/mem_drop/mem_drop_poster.pdf){:target="\_blank"} | <a href="javascript:dropdown('mem-mem-drop');">Citation</a>

<div id="mem-mem-drop-tldr" class="hidden"><b>TLDR:</b><ol>
		<li>We show that memorization is typically not localized to specific model layers, rather it is confined to a small fraction of neurons dispersed across the model.</li>
		<li>We propose Example-Tied Dropout that can confine memorization to a pre-defined set of neurons, which can then be discarded at test time.
</li>
	</ol>
<br><br> </div>

<div id="mem-mem-drop" class="hidden">
<pre>@inproceedings{maini2023memorization,
  title={Can Neural Network Memorization Be Localized?},
  author={Maini, Pratyush and Mozer, Michael C and Sedghi, Hanie and Lipton, Zachary C and Kolter, J Zico and Zhang, Chiyuan},
  booktitle={Proceedings of the 40th International Conference on Machine Learning},
  year={2023}
}</pre></div>

(5) [Dataset Inference: Ownership Resolution in Machine Learning](https://openreview.net/forum?id=hvdKKV2yt7T){:target="\_blank"}  
_Pratyush Maini, Mohammad Yaghini, Nicolas Papernot_  
International Conference on Learning Representations (**ICLR**) 2021 ![](https://img.shields.io/badge/-conference-brightgreen) ![](https://img.shields.io/badge/-spotlight-yellow)  
Privacy Preserving Machine Learning (**PPML**) Workshop at **NeurIPS** 2020 ![](https://img.shields.io/badge/-workshop-blue)  
Workshop on Dataset Curation and Security (**WDCS**) at **NeurIPS** 2020 ![](https://img.shields.io/badge/-workshop-blue)  
<a href="javascript:dropdown('mem-di-tldr');">TLDR</a> | [Paper](https://openreview.net/forum?id=hvdKKV2yt7T){:target="\_blank"} | [Video](https://slideslive.com/38940925/dataset-inference-ownership-resolution-in-machine-learning){:target="\_blank"} | [Slides](files/DI/DI_Slides.pdf){:target="\_blank"} | [Poster](files/DI/DI_Poster.pdf){:target="\_blank"} | <a href="javascript:dropdown('mem-di-cite');">Citation</a>

<div id="mem-di-tldr" class="hidden"><b>TLDR:</b><ol>
		<li>Dataset Inference (DI) resolves model ownership without the need for retraining and does not trade off with task accuracy.</li>
		<li>We prove that the success of Membership Inference decreases as overfitting reduces, whereas DI is independent of overfitting.</li>
		<li>We introduce a new method for black-box ownership resolution that requires less than 50 private training points from the victim's dataset.</li>
	</ol>
<br><br> </div>

<div id="mem-di-cite" class="hidden">
<pre>@inproceedings{maini2021dataset,
	title={Dataset Inference: Ownership Resolution in Machine Learning},
	author={Maini, Pratyush and Yaghini, Mohammad and Papernot, Nicolas},
	booktitle={International Conference on Learning Representations},
	year={2021},
	url={https://openreview.net/forum?id=hvdKKV2yt7T},
	note={Spotlight at ICLR 2021}
}</pre></div>

</div>

<div id="tab-cur" class="section">

## Data Curation Research

(11) [Scaling Laws for Data Filtering—Data Curation cannot be Compute Agnostic](https://arxiv.org/abs/2404.07177){:target="\_blank"}  
_Sachin Goyal\*, Pratyush Maini\*, Zachary C. Lipton, Aditi Raghunathan, J. Zico Kolter_  
Conference on Computer Vision and Pattern Recognition (**CVPR**) 2024 ![](https://img.shields.io/badge/-conference-brightgreen)  
Best Paper @ Data Problems for Foundation Models (**ICLR**) 2024 Workshop ![](https://img.shields.io/badge/-workshop-blue) ![](https://img.shields.io/badge/-best_paper_award-red)  
<a href="javascript:dropdown('cur-fadu-tldr');">TLDR</a> | [Paper](https://arxiv.org/abs/2404.07177){:target="\_blank"} | <a href="javascript:dropdown('cur-fadu-cite');">Citation</a>

<div id="cur-fadu-tldr" class="hidden"><b>TLDR:</b> We show that data curation decisions must consider the total compute a model is being trained for; data filtering is not compute agnostic.<br><br>
</div>

<div id="cur-fadu-cite" class="hidden">
<pre>@inproceedings{goyal2024scaling,
  title={Scaling Laws for Data Filtering—Data Curation cannot be Compute Agnostic},
  author={Goyal, Sachin and Maini, Pratyush and Lipton, Zachary C and Raghunathan, Aditi and Kolter, J Zico},
  booktitle={Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition},
  year={2024}
}</pre></div>

(10) [Rephrasing the Web: A Recipe for Compute & Data-Efficient Language Modeling](https://arxiv.org/abs/2401.16380){:target="\_blank"}  
_Pratyush Maini\*, Skyler Seto\*, He Bai, David Grangier, Yizhe Zhang, Navdeep Jaitly_  
Association for Computational Linguistics (**ACL**) 2024 ![](https://img.shields.io/badge/-conference-brightgreen)  
<a href="javascript:dropdown('cur-rephrase-tldr');">TLDR</a> | [Paper](https://arxiv.org/abs/2401.16380){:target="\_blank"} | <a href="javascript:dropdown('cur-rephrase-cite');">Citation</a>

<div id="cur-rephrase-tldr" class="hidden"><b>TLDR:</b> You can train 3x faster and with up to 10x less data using synthetic rephrases of the web!<br><br>
</div>

<div id="cur-rephrase-cite" class="hidden">
<pre>@inproceedings{maini2024rephrasing,
  title={Rephrasing the Web: A Recipe for Compute \& Data-Efficient Language Modeling},
  author={Maini, Pratyush and Seto, Skyler and Bai, He and Grangier, David and Zhang, Yizhe and Jaitly, Navdeep},
  booktitle={Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics},
  year={2024}
}</pre></div>

(8) [T-MARS: Improving Visual Representations by Circumventing Text Feature Learning](https://arxiv.org/abs/2307.03132){:target="\_blank"}  
_Pratyush Maini\*, Sachin Goyal\*, Zachary C. Lipton, Zico Kolter, Aditi Raghunathan_  
International Conference on Learning Representations (**ICLR**) 2024 ![](https://img.shields.io/badge/-conference-brightgreen)  
DMLR @ International Conference on Machine Learning (**ICML**) 2023 ![](https://img.shields.io/badge/-workshop-blue)  
Datacomp Workshop @ **ICCV** 2023 ![](https://img.shields.io/badge/-workshop-blue) ![](https://img.shields.io/badge/-contributed_oral-red)  
<a href="javascript:dropdown('cur-tmars-tldr');">TLDR</a> | [Paper](https://arxiv.org/abs/2307.03132){:target="\_blank"} | [Website](https://tmars-clip.github.io/){:target="\_blank"} | [Poster](files/t-mars/t-mars_Poster.pdf){:target="\_blank"} | <a href="javascript:dropdown('cur-tmars');">Citation</a>

<div id="cur-tmars-tldr" class="hidden"><b>TLDR:</b>
		We propose an algorithm to filter web datasets used for training CLIP in order to learn better visual representations, achieving state-of-the-art zero-shot accuracy on vision tasks.
<br><br> </div>

<div id="cur-tmars" class="hidden">
<pre>@inproceedings{maini2024tmars,
  title={T-MARS: Improving Visual Representations by Circumventing Text Feature Learning},
  author={Maini, Pratyush and Goyal, Sachin and Lipton, Zachary C and Kolter, J Zico and Raghunathan, Aditi},
  booktitle={International Conference on Learning Representations},
  year={2024}
}</pre></div>

</div>

<script>
const tabs=[...document.querySelectorAll('.tab')];
const secs=[...document.querySelectorAll('.section')];
function show(id){
  tabs.forEach(t=>t.classList.toggle('active', t.dataset.target===id));
  secs.forEach(s=>s.classList.toggle('active', s.id===id));
  history.replaceState(null,'',`?tab=${id}`);
}
tabs.forEach(t=>t.addEventListener('click',()=>show(t.dataset.target)));
const p=new URLSearchParams(location.search).get('tab'); if(p) show(p);

const q=document.getElementById('pub-search');
q.addEventListener('input',()=>{
  const s=q.value.toLowerCase();
  document.querySelectorAll('.section.active').forEach(section=>{
    const papers = section.querySelectorAll('h2 ~ p, h2 ~ div:not(.hidden)');
    papers.forEach(paper=>{
      const isVisible = paper.innerText.toLowerCase().includes(s);
      paper.style.display = isVisible ? '' : 'none';
      // Also handle the next sibling elements (TLDR/Citation divs)
      let next = paper.nextElementSibling;
      while(next && (next.classList.contains('hidden') || next.tagName === 'DIV')) {
        next.style.display = isVisible ? '' : 'none';
        next = next.nextElementSibling;
      }
    });
  });
});
</script>
