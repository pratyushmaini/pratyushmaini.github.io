## Task: Refactor Publications to 3 Tabs with One Source of Truth

**Repo:** `pratyushmaini.github.io` (al-folio fork)
**Goal:** Drive publications from a single BibTeX file and render three tabs — **Selected**, **Memorization**, **Data Curation** — with badges and links pulled from custom BibTeX fields. Keep everything fast, simple, and buildable on GitHub Pages.

---

## Branch & Commit Plan

1. **Create a feature branch**

```bash
git checkout -b feat/publications-tabs
```

2. Make small, reviewable commits after each step (use the suggested messages below).
3. Open a PR into `main` when done; include screenshots and a checklist (provided at the end).

---

## Acceptance Criteria (what “done” means)

* Only one bibliography file exists: `_bibliography/papers.bib`.
* All papers render from that file; no hand-written HTML publication entries.
* Publications page shows exactly three tabs: **Selected**, **Memorization**, **Data Curation**.
* Badges (awards/oral/spotlight), multi-venue notes, TLDR, and artifact links (code/data/project/slides/poster/blog) are read from **custom BibTeX fields**.
* The search box filters the visible tab client-side.
* My name is bolded in author lists (al-folio feature).
* Local `bundle exec jekyll serve` succeeds; GitHub Pages build passes.

---

## Step 0 — Repo hygiene (single .bib)

**Do**

* Ensure there is **only** `_bibliography/papers.bib`.
* If duplicates exist elsewhere, delete them (preserving content by merging into the canonical file).

**Commit**

```bash
git add _bibliography/papers.bib
git rm <any other duplicate bib paths>
git commit -m "chore(bib): dedupe to single _bibliography/papers.bib"
```

---

## Step 1 — Configure al-folio to use the single .bib

Edit `_config.yml` (or add if missing):

```yaml
scholar:
  source: _bibliography
  bibliography: papers.bib
  style: _bibliography/ieee-with-url.csl
  sort_by: year, month
  order: descending

owner:
  name: "Pratyush Maini"   # ensures my name appears bold in author lists
```

**Commit**

```bash
git add _config.yml
git commit -m "config: point jekyll-scholar to _bibliography/papers.bib and bold owner name"
```

---

## Step 2 — Add custom BibTeX fields (single source of truth)

For each entry in `_bibliography/papers.bib`, support these **optional** fields (unknown fields are safe in BibTeX):

* `selected = {true}` → appears in **Selected** tab
* `keywords = {Memorization}` **or** `{Data Curation}` (choose exactly one of these two)
* `tldr = {...}` → short one-liner
* `abbr = {NeurIPS}` → venue badge (al-folio renders)
* `awards = {Best Paper; Oral; Spotlight}` → semicolon-separated badges
* `links = {code:https://...;data:https://...;project:https://...;slides:...;poster:...;blog:...}` → semicolon-separated `key:value`
* `venues = {NeurIPS 2024; Private-NLP @ ACL 2024 (Oral)}` → multi-venue display

**Example**

```bibtex
@inproceedings{maini2024llm,
  title     = {LLM Dataset Inference: Did you train on my dataset?},
  author    = {Maini, Pratyush and Jia, Hengrui and Papernot, Nicolas and Dziedzic, Adam},
  year      = {2024},
  booktitle = {NeurIPS},
  abbr      = {NeurIPS},
  arxiv     = {2406.06443},
  url       = {https://openreview.net/forum?id=Fr9d1UMc37},
  pdf       = {https://arxiv.org/pdf/2406.06443},
  keywords  = {Memorization},
  selected  = {true},
  tldr      = {Black-box detection of whether a dataset was used to train an LLM.},
  awards    = {Oral},
  links     = {project:https://...;code:https://...},
  venues    = {NeurIPS 2024; Private-NLP @ ACL 2024 (Oral)}
}
```

**Commit**

```bash
git add _bibliography/papers.bib
git commit -m "data(bib): add custom fields (selected/keywords/tldr/awards/links/venues)"
```

---

## Step 3 — Custom bibliography item template

Create `_includes/custom_bib.html`:

```liquid
{% raw %}
<li>
  <span class="title">
    {% if entry.pdf %}<a href="{{ entry.pdf }}">{% elsif entry.url %}<a href="{{ entry.url }}">{% endif %}
      {{ entry.title }}
    {% if entry.pdf or entry.url %}</a>{% endif %}
  </span>
  {% if entry.abbr or entry.year %}
    <span class="meta"> — {% if entry.abbr %}<strong>{{ entry.abbr }}</strong>{% endif %}{% if entry.year %} {{ entry.year }}{% endif %}</span>
  {% endif %}

  {% assign awards = entry.awards | to_s | split: ';' | map: 'strip' | reject: '' %}
  {% if awards.size > 0 %}
    <span class="badges">
      {% for a in awards %}<span class="badge">{{ a }}</span>{% endfor %}
    </span>
  {% endif %}

  <div class="authors">{{ entry.author }}</div>

  {% assign venues = entry.venues | to_s | split: ';' | map: 'strip' | reject: '' %}
  {% if venues.size > 0 %}
    <span class="venues">{{ venues | join: ' · ' }}</span>
  {% endif %}

  {% if entry.tldr %}<span class="tldr">{{ entry.tldr }}</span>{% endif %}

  {% assign linkpairs = entry.links | to_s | split: ';' | map: 'strip' | reject: '' %}
  {% if linkpairs.size > 0 %}
    <div class="links">
      {% for L in linkpairs %}
        {% assign kv = L | split: ':' %}
        <a href="{{ kv[1] }}" target="_blank">{{ kv[0] | upcase }}</a>
      {% endfor %}
    </div>
  {% endif %}
</li>
{% endraw %}
```

**Commit**

```bash
git add _includes/custom_bib.html
git commit -m "feat(pub): custom bib template rendering awards/links/venues/tldr"
```

---

## Step 4 — Publications page with 3 tabs + search

Replace or create `/_pages/publications.md`:

```markdown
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
```

**Commit**

```bash
git add _pages/publications.md
git commit -m "feat(pub): 3-tab publications page (Selected/Memorization/Data Curation) with search"
```

---

## Step 5 — Local test

```bash
bundle install
bundle exec jekyll serve
# open http://127.0.0.1:4000/publications/
```

Verify:

* Tabs switch instantly (no reload)
* Search filters the visible tab
* Awards/links/tldr/venues render from BibTeX

**Commit (if you tweak styles or minor fixes)**

```bash
git add -A
git commit -m "fix(pub): polish styles and template edge cases after local test"
```

---

## Step 6 — Optional helpers (scripts)

If scripting is desired, add:

* `bin/validate_bib.py` — checks duplicates (normalized titles), missing `year/keywords` for `selected=true`, and warns on missing `abbr`.
* `bin/sync_scholar.py` — (optional) ingest missing works from Scholar; create minimal entries with `keywords={Memorization}` or `{Data Curation}` defaulting to none (log TODOs instead of guessing topics).

**Commit**

```bash
git add bin/validate_bib.py bin/sync_scholar.py
git commit -m "chore(pub): add bib validator (+ optional scholar sync scaffold)"
```

---

## Step 7 — Navigation & CV button (optional but recommended)

* Add a **Publications** item to the top nav if not already present (usually via `_config.yml` / `navigation:` in al-folio).
* Add a “Download CV (PDF)” button to `/` and/or `/publications` if desired.

**Commit**

```bash
git add _config.yml _pages/about.md _includes/*
git commit -m "feat(nav): ensure Publications in nav and optional CV button"
```

---

## Step 8 — Open PR

```bash
git push -u origin feat/publications-tabs
```

Create PR with title:

> **Publications: 3-tab refactor + single BibTeX source (Selected/Memorization/Data Curation)**

**PR Checklist**

* [ ] Only `_bibliography/papers.bib` exists (no duplicate .bib files)
* [ ] `_config.yml` jekyll-scholar points to `papers.bib`
* [ ] `_includes/custom_bib.html` added
* [ ] `/_pages/publications.md` renders 3 tabs + search
* [ ] All desired papers show up; my name bolded
* [ ] Awards/links/venues/tldr visible where provided
* [ ] `bundle exec jekyll serve` works locally

---

## Notes / Constraints

* Do **not** introduce heavy JS frameworks; keep vanilla JS/Liquid for GitHub Pages compatibility.
* Keep page size small; all filtering is client-side on pre-rendered lists.
* If a paper belongs to neither Memorization nor Data Curation, it will appear only if `selected=true` (which is fine).

---

## Rollback

If anything breaks production, revert the PR or:

```bash
git checkout main
git revert <merge-commit-sha>
git push
```


