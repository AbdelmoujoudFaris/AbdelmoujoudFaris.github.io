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
  <p class="lp-page-lead">Science communication activities, public-facing research presentations, and training/outreach materials. Only verified details are presented as facts.</p>
</section>

{% assign mt180 = site.data.outreach | where: "id", "mt180-paris" | first %}
<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <p class="lp-eyebrow">Featured</p>
    <h2 class="lp-section__heading"><span aria-hidden="true"><i class="fa-solid fa-microphone-lines"></i></span> {{ mt180.title }}</h2>
    <p style="color:var(--muted);line-height:1.8;margin-top:0;">{{ mt180.summary }}</p>
    <div class="lp-empty-note"><strong>Status:</strong> {{ mt180.status }}. No prize, ranking, date, venue, or distinction is claimed without supporting evidence.</div>
    <ul class="lp-bullets" style="margin-top:16px;">
      {% for d in mt180.details %}<li>{{ d }}</li>{% endfor %}
    </ul>
  </div>
</section>

<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <h2 class="lp-section__heading"><span aria-hidden="true"><i class="fa-solid fa-chalkboard-user"></i></span> Outreach &amp; Training Material</h2>
    <div class="lp-timeline">
      <article class="lp-card lp-timeline__item">
        <div class="lp-timeline__head"><h3>CHEMINFORMATICS — The Fundamental BASES</h3><span class="lp-timeline__period">To verify</span></div>
        <p class="lp-timeline__org">Training material featuring Prof. Adnane Aouidate and Dr. Abdelmoujoud Faris.</p>
        <ul class="lp-bullets"><li>Dr. Faris' contribution (as reported): molecular descriptors, molecular fingerprints, QSAR, and drug discovery applications.</li><li>Supporting file/certificate/date to be added after verification.</li></ul>
      </article>
    </div>
  </div>
</section>
