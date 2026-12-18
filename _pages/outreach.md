---
permalink: /outreach/
title: "Scientific Outreach"
layout: landing
author_profile: false
---
{% include base_path %}
<section class="lp-card lp-section__inner">
  <p class="lp-breadcrumb"><a href="{{ '/' | relative_url }}">Home</a> / Scientific Outreach</p>
  <h1 class="lp-page-title">Scientific Outreach</h1>
  <p class="lp-page-lead">Scientific communication and outreach activities dedicated to making computational chemistry, molecular modelling, artificial intelligence, and drug discovery accessible to a wider audience.</p>
</section>

{% for item in site.data.outreach %}
<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <p class="lp-eyebrow">{{ item.category }}</p>
    <h2 class="lp-section__heading"><span aria-hidden="true"><i class="fa-solid fa-microphone-lines"></i></span> {{ item.title }}</h2>
    <p style="color:var(--muted);line-height:1.8;margin-top:0;">{{ item.summary }}</p>
    {% if item.event %}<p class="lp-timeline__org">{{ item.event }}{% if item.organizer %} · {{ item.organizer }}{% endif %}</p>{% endif %}
    {% if item.date or item.venue %}<div class="lp-timeline__meta">{% if item.date %}<span class="lp-timeline__period">{{ item.date }}</span>{% endif %}{% if item.venue %}<span class="lp-timeline__org">{{ item.venue }}</span>{% endif %}</div>{% endif %}
    {% if item.details %}<ul class="lp-bullets" style="margin-top:16px;">{% for d in item.details %}<li>{{ d }}</li>{% endfor %}</ul>{% endif %}
  </div>
</section>
{% endfor %}
