---
permalink: /awards/
title: "Awards & Achievements"
layout: landing
author_profile: false
---
{% include base_path %}
<section class="lp-card lp-section__inner">
  <p class="lp-breadcrumb"><a href="{{ '/' | relative_url }}">Home</a> / Awards &amp; Achievements</p>
  <h1 class="lp-page-title">Awards &amp; Achievements</h1>
  <p class="lp-page-lead">Verified academic distinctions and achievements. Unverified items are not presented as awarded.</p>
</section>
<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <div class="lp-timeline">
      {% for item in site.data.awards %}
      <article class="lp-card lp-timeline__item">
        <div class="lp-timeline__head">
          <h3>{{ item.title }}</h3>
          <div class="lp-timeline__meta"><span class="lp-timeline__period">{{ item.date }}</span></div>
        </div>
        <p class="lp-timeline__org">{{ item.organization }}</p>
        <p style="margin:0;color:var(--muted);line-height:1.75;">{{ item.details }}{% unless item.verified %} <em>(Pending verification.)</em>{% endunless %}</p>
      </article>
      {% endfor %}
    </div>
  </div>
</section>
