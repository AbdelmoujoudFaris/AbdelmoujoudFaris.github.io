---
permalink: /contact/
title: "Contact"
layout: landing
author_profile: false
---
{% include base_path %}
<section class="lp-card lp-section__inner">
  <p class="lp-breadcrumb"><a href="{{ '/' | relative_url }}">Home</a> / Contact</p>
  <h1 class="lp-page-title">Contact</h1>
  <p class="lp-page-lead">Open to postdoctoral, computational scientist, and research software opportunities in molecular AI, drug discovery, structural bioinformatics, and bioinformatics.</p>
</section>

<section class="lp-section">
  <div class="lp-card lp-contact">
    <div>
      <h2 class="lp-section__heading" style="margin-bottom:8px;"><span aria-hidden="true"><i class="fa-solid fa-paper-plane"></i></span> Get in touch</h2>
      <p style="margin:0;color:var(--muted);line-height:1.75;">For collaborations, research opportunities, or scientific software discussions, email is the best channel.</p>
    </div>
    <div class="lp-contact__links">
      <a class="lp-contact__btn lp-contact__btn--primary" href="mailto:{{ site.author.email }}"><i class="fa-solid fa-envelope" aria-hidden="true"></i>Email</a>
      <a class="lp-contact__btn" href="{{ site.author.linkedin }}" target="_blank" rel="noopener"><i class="fab fa-linkedin" aria-hidden="true"></i>LinkedIn</a>
      <a class="lp-contact__btn" href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener"><i class="fab fa-github" aria-hidden="true"></i>GitHub</a>
      <a class="lp-contact__btn" href="{{ site.author.googlescholar }}" target="_blank" rel="noopener"><i class="ai ai-google-scholar" aria-hidden="true"></i>Scholar</a>
    </div>
  </div>
</section>
