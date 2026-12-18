---
permalink: /gallery/
title: "Gallery"
layout: landing
author_profile: false
---
{% include base_path %}
<section class="lp-card lp-section__inner">
  <p class="lp-breadcrumb"><a href="{{ '/' | relative_url }}">Home</a> / Gallery</p>
  <h1 class="lp-page-title">Scientific Gallery</h1>
  <p class="lp-page-lead">Academic and scientific visuals from research projects, workshops, teaching, and scientific communication. No AI-generated images are used to represent real events.</p>
</section>
<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <h2 class="lp-section__heading"><span aria-hidden="true"><i class="fa-solid fa-images"></i></span> Available visual assets</h2>
    <div class="lp-grid">
      <article class="lp-card lp-project-card">
        <a class="lp-project-cover" href="{{ '/projects/pocketdiffugen/' | relative_url }}"><img src="{{ '/assets/images/projects/pocketdiffugen.webp' | relative_url }}" alt="PocketDiffuGEN scientific cover illustration" loading="lazy" width="1600" height="900"></a>
        <div class="lp-project-card__body"><h3>PocketDiffuGEN visual</h3><p>Project cover illustration used for scientific software communication.</p></div>
      </article>
      <article class="lp-card lp-project-card">
        <a class="lp-project-cover" href="{{ '/projects/' | relative_url }}"><img src="{{ '/assets/images/projects/kinasepocket-ai.webp' | relative_url }}" alt="KinasePocket AI scientific cover illustration" loading="lazy" width="1600" height="900"></a>
        <div class="lp-project-card__body"><h3>KinasePocket AI visual</h3><p>Project cover illustration for computational drug discovery.</p></div>
      </article>
    </div>
  </div>
</section>
