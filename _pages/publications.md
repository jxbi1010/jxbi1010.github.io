---
layout: page
permalink: /publications/
title: Publications
description: >
nav: true
nav_order: 1
---

<!-- _pages/publications.md -->

<!-- Bibsearch Feature -->

<!-- {% include bib_search.liquid %} -->

<div class="publications">

<h2 class="pub-category" id="imitation-learning">Imitation Learning</h2>
{% bibliography --group_by none --query @*[category=imitation]* %}

<h2 class="pub-category" id="tactile">Tactile Sensing &amp; Contact-Rich Manipulation</h2>
{% bibliography --group_by none --query @*[category=tactile]* %}

<h2 class="pub-category" id="agentic-robot">Agentic Robot</h2>
{% bibliography --group_by none --query @*[category=agentic]* %}

<h2 class="pub-category" id="constrained-decision-making">Constrained Decision Making</h2>
{% bibliography --group_by none --query @*[category=constrained]* %}

</div>

<style>
  .publications h2.pub-category {
    font-size: 1.35rem;
    font-weight: 600;
    margin-top: 2.5rem;
    margin-bottom: 0.75rem;
    padding-bottom: 0.35rem;
    border-bottom: 1px solid var(--global-divider-color);
    color: var(--global-theme-color);
  }
  .publications h2.pub-category:first-of-type { margin-top: 0.5rem; }
</style>
