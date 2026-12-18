---
permalink: /teaching/
title: "Teaching & Training"
layout: landing
author_profile: false
---
{% include base_path %}
<section class="lp-card lp-section__inner">
  <p class="lp-breadcrumb"><a href="{{ '/' | relative_url }}">Home</a> / Teaching &amp; Training</p>
  <h1 class="lp-page-title">Teaching &amp; Training</h1>
  <p class="lp-page-lead">University teaching, scientific training, and educational activities in chemistry, computational molecular sciences, cheminformatics, and bioinformatics.</p>
</section>
<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <div class="lp-timeline">
      {% for item in site.data.teaching %}
      <article class="lp-card lp-timeline__item">
        <div class="lp-timeline__head">
          <h3>{{ item.title }}</h3>
          <div class="lp-timeline__meta">
            {% if item.icon == "book-open" %}<span class="lp-timeline__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7v14"/><path d="M3 18V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14"/><path d="M21 18V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v14"/></svg></span>{% endif %}
            {% if item.icon == "graduation-cap" %}<span class="lp-timeline__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/></svg></span>{% endif %}
            <span class="lp-timeline__period">{{ item.period }}</span>
          </div>
        </div>
        <p class="lp-timeline__org">{% if item.category %}{{ item.category }} · {% endif %}{{ item.institution }}</p>
        <ul class="lp-bullets">{% for d in item.details %}<li>{{ d }}</li>{% endfor %}</ul>
      </article>
      {% endfor %}
    </div>
  </div>
</section>
