---
permalink: /education/
title: "Education"
layout: landing
author_profile: false
---
{% include base_path %}
<section class="lp-card lp-section__inner">
  <p class="lp-breadcrumb"><a href="{{ '/' | relative_url }}">Home</a> / Education</p>
  <h1 class="lp-page-title">Education</h1>
  <p class="lp-page-lead">Academic training in physical chemistry, computational/structural chemistry, and molecular modelling for drug discovery.</p>
</section>

<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <div class="lp-timeline">
      {% for item in site.data.education %}
      <article class="lp-card lp-timeline__item">
        <div class="lp-timeline__head">
          <h3>{{ item.degree }}</h3>
          <div class="lp-timeline__meta">
            {% if item.logo and item.logo != "" %}<span class="lp-timeline__logo"><img src="{{ item.logo | relative_url }}" alt="{{ item.institution }} logo" loading="lazy" /></span>{% endif %}
            <span class="lp-timeline__period">{{ item.period }}</span>
          </div>
        </div>
        <p class="lp-timeline__org">{{ item.institution }}{% if item.details and item.details != "" %} {{ item.details }}{% endif %}</p>
      </article>
      {% endfor %}
    </div>
  </div>
</section>
