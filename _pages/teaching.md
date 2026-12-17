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
  <p class="lp-page-lead">University teaching, mentoring, and scientific training activities. Details marked for verification are pending CV/certificate confirmation.</p>
</section>
<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <div class="lp-timeline">
      {% for item in site.data.teaching %}
      <article class="lp-card lp-timeline__item">
        <div class="lp-timeline__head">
          <h3>{{ item.title }}</h3>
          <div class="lp-timeline__meta"><span class="lp-timeline__period">{{ item.period }}</span></div>
        </div>
        <p class="lp-timeline__org">{{ item.institution }}</p>
        <ul class="lp-bullets">{% for d in item.details %}<li>{{ d }}</li>{% endfor %}</ul>
      </article>
      {% endfor %}
    </div>
  </div>
</section>
