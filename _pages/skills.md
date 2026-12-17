---
permalink: /skills/
title: "Skills"
layout: landing
author_profile: false
---
{% include base_path %}
<section class="lp-card lp-section__inner">
  <p class="lp-breadcrumb"><a href="{{ '/' | relative_url }}">Home</a> / Skills</p>
  <h1 class="lp-page-title">Skills</h1>
  <p class="lp-page-lead">Technical competencies across computational chemistry, molecular modelling, bioinformatics, AI/ML, and scientific software engineering.</p>
</section>

<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <div class="lp-grid">
      {% for group in site.data.profile.skills %}
      <div class="lp-card lp-skill-card">
        <h3>{{ group.category }}</h3>
        <div class="lp-tag-row">{% for item in group.items %}<span class="lp-tag">{{ item }}</span>{% endfor %}</div>
      </div>
      {% endfor %}
    </div>
  </div>
</section>
