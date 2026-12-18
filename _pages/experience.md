---
permalink: /experience/
title: "Experience"
layout: landing
author_profile: false
---
{% include base_path %}
<section class="lp-card lp-section__inner">
  <p class="lp-breadcrumb"><a href="{{ '/' | relative_url }}">Home</a> / Experience</p>
  <h1 class="lp-page-title">Professional Experience</h1>
  <p class="lp-page-lead">Research and engineering roles across CNRS and university laboratories, combining molecular modelling, structural bioinformatics, cheminformatics, AI, and reproducible scientific software.</p>
</section>

<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <div class="lp-timeline">
      {% for item in site.data.experience %}
      <article class="lp-card lp-timeline__item">
        <div class="lp-timeline__head">
          <h3>{{ item.role }}</h3>
          <div class="lp-timeline__meta">
            {% if item.logo and item.logo != "" %}<span class="lp-timeline__logo"><img src="{{ item.logo | relative_url }}" alt="{{ item.org }} logo" loading="lazy" /></span>{% endif %}
            {% if item.icon == "graduation-cap" %}<span class="lp-timeline__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/></svg></span>{% endif %}
            <span class="lp-timeline__period">{{ item.period }}</span>
          </div>
        </div>
        <p class="lp-timeline__org">{{ item.org }}{% if item.location %} — {{ item.location }}{% endif %}</p>
        <ul class="lp-bullets">{% for p in item.points %}<li>{{ p }}</li>{% endfor %}</ul>
      </article>
      {% endfor %}
    </div>
  </div>
</section>
