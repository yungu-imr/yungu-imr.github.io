---
title: Publications
permalink: /publications/
layout: splash
excerpt: Journal and conference papers by Yun Gu, with paper links, code and BibTeX.
---

<div class="publications">
  <header class="pub-header">
    <h1>Publications <span>2024–2026</span></h1>
    <nav aria-label="Publications">
      {% for category in site.data.publications %}
        <a href="#{{ category.section | slugify }}">{{ category.section }}</a>
      {% endfor %}
    </nav>
  </header>

  {% for category in site.data.publications %}
    {% assign section_id = category.section | slugify %}
    <section class="pub-section" aria-labelledby="{{ section_id }}">
      <h2 id="{{ section_id }}">{{ category.section }}</h2>
      {% for group in category.years %}
        <div class="pub-group">
          <h3 id="{{ section_id }}-{{ group.status | default: group.year | append: '' | slugify }}">{{ group.status | default: group.year }}</h3>
          <ol role="list">
            {% for paper in group.papers %}
              {% include publication.html %}
            {% endfor %}
          </ol>
        </div>
      {% endfor %}
    </section>
  {% endfor %}

  <dialog class="pub-dialog" aria-labelledby="pub-caption">
    <form method="dialog"><button aria-label="Close preview">×</button></form>
    <img alt="">
    <div id="pub-caption"></div>
    <a class="pub-source">Source</a>
  </dialog>

  <footer class="pub-scholar">
    <a href="{{ site.author.googlescholar | escape }}">View all publications on Google Scholar</a>
  </footer>
</div>

<script defer src="{{ '/assets/js/publications.js' | relative_url }}"></script>
