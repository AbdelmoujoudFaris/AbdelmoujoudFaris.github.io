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
  <p class="lp-page-lead">Authentic academic and scientific images (conferences, workshops, MT180, PhD defence, lab activities, posters, teaching, collaborations). No AI-generated images are used to represent real events.</p>
  <div class="lp-empty-note" style="margin-top:16px;"><strong>Gallery status:</strong> No verified event photographs were added automatically in this pass to avoid mislabeling. Place approved images in <code>assets/images/gallery/</code> and add entries to <code>_data/gallery.yml</code> (path, caption, date, location, credit) to publish them.</div>
</section>
<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <h2 class="lp-section__heading"><span aria-hidden="true"><i class="fa-solid fa-images"></i></span> Available visual assets</h2>
    <div class="lp-grid">
      <article class="lp-card lp-project-card">
        <a class="lp-project-cover" href="{{ '/projects/pocketdiffugen/' | relative_url }}"><img src="{{ '/assets/images/projects/pocketdiffugen.webp' | relative_url }}" alt="PocketDiffuGEN scientific cover illustration" loading="lazy" width="1600" height="900"></a>
        <div class="lp-project-card__body"><h3>PocketDiffuGEN visual</h3><p>Project cover illustration used for scientific software communication (not an event photograph).</p></div>
      </article>
      <article class="lp-card lp-project-card">
        <a class="lp-project-cover" href="{{ '/projects/' | relative_url }}"><img src="{{ '/assets/images/projects/kinasepocket-ai.webp' | relative_url }}" alt="KinasePocket AI scientific cover illustration" loading="lazy" width="1600" height="900"></a>
        <div class="lp-project-card__body"><h3>KinasePocket AI visual</h3><p>Project cover illustration (not an event photograph).</p></div>
      </article>
    </div>
  </div>
</section>
