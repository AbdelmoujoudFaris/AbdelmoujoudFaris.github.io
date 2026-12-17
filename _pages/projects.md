---
permalink: /projects/
title: "Projects"
layout: landing
author_profile: false
---
{% include base_path %}
<section class="lp-card lp-section__inner">
  <p class="lp-breadcrumb"><a href="{{ '/' | relative_url }}">Home</a> / Projects &amp; Software</p>
  <h1 class="lp-page-title">Projects &amp; Scientific Software</h1>
  <p class="lp-page-lead">Public/declared software and computational workflows in molecular AI, drug discovery, structural bioinformatics, and multi-omics. Confidential or unpublished research assets are not exposed.</p>
</section>

<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <div class="lp-section-head">
      <h2 class="lp-section__heading"><span aria-hidden="true"><i class="fa-solid fa-code"></i></span> Featured / Public Projects</h2>
      <a class="lp-inline-link" href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener">GitHub profile <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>
    </div>
    <div class="lp-grid">
      {% for project in site.data.projects %}
      <article class="lp-card lp-project-card{% if project.featured %} lp-project-card--featured{% endif %}">
        {% assign purl = project.url %}
        {% if project.internal %}
          {% assign purl = project.url | relative_url %}
        {% endif %}
        {% if project.image and project.image != "" %}
        <a class="lp-project-cover" href="{{ purl }}"{% unless project.internal %} target="_blank" rel="noopener"{% endunless %} aria-label="Open {{ project.name }}">
          <img src="{{ project.image | relative_url }}" alt="{{ project.image_alt | default: project.name }}" loading="lazy" width="1600" height="900" />
        </a>
        {% endif %}
        <div class="lp-project-card__body">
          <div style="display:flex;gap:10px;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;">
            <h3 style="margin:0;">{% if project.internal %}<a href="{{ project.url | relative_url }}" style="color:inherit;">{{ project.name }}</a>{% else %}<a href="{{ project.url }}" target="_blank" rel="noopener" style="color:inherit;">{{ project.name }}</a>{% endif %}</h3>
            {% if project.status %}<span class="lp-status" style="color:var(--red);">{{ project.status }}</span>{% endif %}
          </div>
          <p style="margin-top:10px;">{{ project.description }}</p>
          <div class="lp-tag-row">{% for tag in project.tags %}<span class="lp-tag lp-tag--sm">{{ tag }}</span>{% endfor %}</div>
          <div class="lp-project-meta">
            <span class="lp-status">{% if project.internal %}Project page{% else %}Open source{% endif %}</span>
            <div style="display:flex;gap:12px;flex-wrap:wrap;">
              {% if project.internal %}
              <a class="lp-inline-link" href="{{ project.url | relative_url }}">{{ project.cta | default: 'Learn more' }} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
              {% if project.repo_url %}<a class="lp-inline-link" href="{{ project.repo_url }}" target="_blank" rel="noopener">GitHub <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>{% endif %}
              {% else %}
              <a class="lp-inline-link" href="{{ project.url }}" target="_blank" rel="noopener">{{ project.cta | default: 'Repository' }} <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>
              {% endif %}
            </div>
          </div>
        </div>
      </article>
      {% endfor %}
    </div>
    <div class="lp-empty-note" style="margin-top:20px;"><strong>Transparency note.</strong> PocketDiffuGEN is described as a research framework under active development. Only high-level, non-confidential capabilities are listed; no unpublished performance claims, private code, or confidential datasets are shown.</div>
  </div>
</section>
