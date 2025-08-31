---
layout: page
title: Publications
permalink: /publications/
---

<style>
.tabs { display:flex; flex-wrap:wrap; gap:.5rem; margin:0 0 1rem 0; }
.tab { padding:.4rem .8rem; border:1px solid var(--global-border-color); border-radius:999px; cursor:pointer; }
.tab.active { font-weight:700; text-decoration:underline; }
.section { display:none; }
.section.active { display:block; }
.search-wrap { margin:.5rem 0 1rem 0; }
#pub-search { width:100%; padding:.6rem .8rem; }
.badges { display:inline-flex; gap:.25rem; flex-wrap:wrap; margin-left:.4rem; }
.badge { font-size:.75rem; padding:.1rem .4rem; border:1px solid var(--global-border-color); border-radius:6px; }
.meta { opacity:.8; }
.tldr { display:block; margin:.25rem 0 0 0; }
.links a { margin-right:.5rem; }
.venues { display:block; font-size:.85em; opacity:.8; }
</style>

<div class="search-wrap">
  <input id="pub-search" type="search" placeholder="Search title/author/venue…" />
</div>

<div class="tabs" id="topic-tabs">
  <span class="tab active" data-target="tab-selected">Selected</span>
  <span class="tab" data-target="tab-mem">Memorization</span>
  <span class="tab" data-target="tab-cur">Data Curation</span>
</div>

<div id="tab-selected" class="section active">
  {% bibliography --query @*[selected=true] --template custom_bib %}
</div>

<div id="tab-mem" class="section">
  {% bibliography --query @*[keywords~=Memorization] --template custom_bib %}
</div>

<div id="tab-cur" class="section">
  {% bibliography --query @*[keywords~=Data\ Curation] --template custom_bib %}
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
  document.querySelectorAll('.section.active li').forEach(li=>{
    li.style.display = li.innerText.toLowerCase().includes(s) ? '' : 'none';
  });
});
</script>
