---
layout: page
title: Publications
permalink: /publications/
nav: true
nav_order: 2
---
<style>
.publication-tabs {
  display: flex !important;
  flex-direction: row !important;
  flex-wrap: nowrap !important;
  gap: 0.6rem !important;
  margin: 2rem 0 2rem 0 !important;
  overflow-x: auto !important;
  overflow-y: hidden !important;
  -webkit-overflow-scrolling: touch;
  padding-bottom: 0.5rem !important;
  list-style: none !important;
  padding-left: 0 !important;
  margin-left: 0 !important;
  align-items: center !important;
}
.publication-tabs p {
  display: contents !important;
  margin: 0 !important;
  padding: 0 !important;
}
.publication-tabs .publication-tab {
  display: inline-block !important;
  flex: 0 0 auto !important;
  flex-shrink: 0 !important;
  padding: 0.5rem 1rem !important;
  border: 1px solid rgba(0, 0, 0, 0.08) !important;
  border-radius: 999px !important;
  cursor: pointer !important;
  background: var(--global-card-bg-color) !important;
  color: var(--global-text-color) !important;
  font-size: 0.9rem !important;
  transition: all 0.2s ease !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04) !important;
  white-space: nowrap !important;
  margin: 0 !important;
  margin-left: 0 !important;
  padding-left: 0.5rem !important;
  padding-right: 1rem !important;
  position: static !important;
}
.publication-tabs .publication-tab > * {
  padding-left: 0 !important;
  margin-left: 0 !important;
}
.publication-tab:hover {
  border-color: var(--global-theme-color) !important;
  color: var(--global-theme-color) !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08) !important;
}
.publication-tab.active {
  background: var(--global-theme-color) !important;
  color: white !important;
  border-color: var(--global-theme-color) !important;
  font-weight: 600 !important;
}
.tab-content { display: none; }
.tab-content.active { display: block; }
</style>

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="publication-tabs" id="topic-tabs" markdown="0">
<span class="publication-tab active" data-target="tab-selected">Selected Publications</span>
<span class="publication-tab" data-target="tab-mem">Memorization</span>
<span class="publication-tab" data-target="tab-cur">Data Curation</span>
<span class="publication-tab" data-target="tab-others">Others</span>
<span class="publication-tab" data-target="tab-all">All</span>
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
const tabs=[...document.querySelectorAll('.publication-tab')];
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