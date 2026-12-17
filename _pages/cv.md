---
layout: landing
title: "CV"
permalink: /cv/
author_profile: false
---
{% include base_path %}
<section class="lp-card lp-section__inner">
  <p class="lp-breadcrumb"><a href="{{ '/' | relative_url }}">Home</a> / CV</p>
  <div class="lp-section-head">
    <div>
      <h1 class="lp-page-title">Curriculum Vitae</h1>
      <p class="lp-page-lead">Academic and professional summary. A public-safe PDF can be placed at <code>files/CV_Faris.pdf</code> to enable direct download/preview.</p>
    </div>
    <a class="lp-contact__btn lp-contact__btn--primary" href="{{ '/files/CV_Faris.pdf' | relative_url }}" download><i class="fa-solid fa-download" aria-hidden="true"></i>Download CV</a>
  </div>
</section>

<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <h2 class="lp-section__heading"><span aria-hidden="true"><i class="fa-solid fa-file-pdf"></i></span> PDF Preview</h2>
    <div class="lp-empty-note">If the PDF is not available yet, add a public-safe file named <code>CV_Faris.pdf</code> inside <code>files/</code>. The download button and embed below will use it automatically.</div>
    <div style="margin-top:16px;">
      <iframe class="lp-cv-frame" src="{{ '/files/CV_Faris.pdf' | relative_url }}" title="CV preview"></iframe>
    </div>
  </div>
</section>

<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <h2 class="lp-section__heading"><span aria-hidden="true"><i class="fa-solid fa-graduation-cap"></i></span> Education</h2>
    <div class="lp-timeline">
      <article class="lp-card lp-timeline__item"><div class="lp-timeline__head"><h3>PhD, Computational Chemistry — Molecular Modelling &amp; Drug Discovery</h3><span class="lp-timeline__period">2021 — 2025</span></div><p class="lp-timeline__org">Université Sidi Mohamed Ben Abdellah, Fez, Morocco.</p></article>
      <article class="lp-card lp-timeline__item"><div class="lp-timeline__head"><h3>MSc, Computational &amp; Structural Chemistry</h3><span class="lp-timeline__period">2019 — 2021</span></div><p class="lp-timeline__org">Université Sidi Mohamed Ben Abdellah, Fez, Morocco.</p></article>
      <article class="lp-card lp-timeline__item"><div class="lp-timeline__head"><h3>BSc, Physical Chemistry</h3><span class="lp-timeline__period">2014 — 2018</span></div><p class="lp-timeline__org">Université Ibn Zohr, Agadir, Morocco.</p></article>
    </div>
  </div>
</section>

<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <h2 class="lp-section__heading"><span aria-hidden="true"><i class="fa-solid fa-briefcase"></i></span> Experience</h2>
    <div class="lp-timeline">
      <article class="lp-card lp-timeline__item"><div class="lp-timeline__head"><h3>Structural Bioinformatics Research Engineer</h3><span class="lp-timeline__period">Nov. 2025 · Jun. 2026</span></div><p class="lp-timeline__org">CNRS / BioCampus Montpellier · BacFly</p></article>
      <article class="lp-card lp-timeline__item"><div class="lp-timeline__head"><h3>Bioinformatics &amp; Cheminformatics Research Engineer</h3><span class="lp-timeline__period">Oct. 2024 — Nov. 2025</span></div><p class="lp-timeline__org">Université d'Angers — SONAS</p></article>
      <article class="lp-card lp-timeline__item"><div class="lp-timeline__head"><h3>Research Intern — Molecular Modelling &amp; Structural Bioinformatics</h3><span class="lp-timeline__period">Mar. 2024 — Sep. 2024</span></div><p class="lp-timeline__org">CNRS / Université Paris Cité · Unité BFA</p></article>
      <article class="lp-card lp-timeline__item"><div class="lp-timeline__head"><h3>Doctoral Researcher &amp; University Teaching (ATER)</h3><span class="lp-timeline__period">2021 — 2025</span></div><p class="lp-timeline__org">Université Sidi Mohamed Ben Abdellah — LIMAS</p></article>
    </div>
  </div>
</section>

<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <h2 class="lp-section__heading"><span aria-hidden="true"><i class="fa-solid fa-book-open"></i></span> Selected Publication Links</h2>
    <p style="margin:0;color:var(--muted);line-height:1.75;">Full publication list: <a href="{{ '/publications/' | relative_url }}">Publications page</a> · <a href="{{ site.author.googlescholar }}" target="_blank" rel="noopener">Google Scholar</a> · <a href="{{ site.author.orcid }}" target="_blank" rel="noopener">ORCID</a>.</p>
  </div>
</section>
