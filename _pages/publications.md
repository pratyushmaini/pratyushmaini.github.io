---
layout: page
title: Publications
permalink: /publications/
nav: true
nav_order: 2
---

<style>
.tabs { display:flex; flex-wrap:wrap; gap:.5rem; margin:0 0 1rem 0; }
.tab { padding:.4rem .8rem; border:1px solid var(--global-border-color); border-radius:999px; cursor:pointer; }
.tab.active { font-weight:700; text-decoration:underline; }
.tab-content { display:none; }
.tab-content.active { display:block; }
</style>

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="tabs" id="topic-tabs">
  <span class="tab active" data-target="tab-selected">Selected Publications</span>
  <span class="tab" data-target="tab-mem">Memorization</span>
  <span class="tab" data-target="tab-cur">Data Curation</span>
  <span class="tab" data-target="tab-others">Others</span>
  <span class="tab" data-target="tab-all">All</span>
</div>

<div class="publications">

<div id="tab-selected" class="tab-content active">
{% bibliography --query @*[selected=true] %}
</div>

<div id="tab-mem" class="tab-content">
{% bibliography --query @*[keywords~=Memorization] %}
</div>

<div id="tab-cur" class="tab-content">
{% bibliography --query @*[keywords~=Data\ Curation] %}
</div>

<div id="tab-others" class="tab-content">
{% bibliography --query @*[keywords!~=Memorization][keywords!~=Data\ Curation][selected!=true] %}
</div>

<div id="tab-all" class="tab-content">
{% bibliography %}
</div>

</div>

<script>
const tabs=[...document.querySelectorAll('.tab')];
const secs=[...document.querySelectorAll('.tab-content')];
function show(id){
  tabs.forEach(t=>t.classList.toggle('active', t.dataset.target===id));
  secs.forEach(s=>s.classList.toggle('active', s.id===id));
  history.replaceState(null,'',`?tab=${id}`);
}
tabs.forEach(t=>t.addEventListener('click',()=>show(t.dataset.target)));
const p=new URLSearchParams(location.search).get('tab'); if(p) show(p);

// Dropdown functionality for TLDR, Citation, etc.
function toggleDropdown(id) {
  const element = document.getElementById(id);
  if (element) {
    element.style.display = element.style.display === 'none' ? 'block' : 'none';
  }
}
</script>
