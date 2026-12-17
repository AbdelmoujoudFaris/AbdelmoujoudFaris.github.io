---
permalink: /projects/pocketdiffugen/
title: "PocketDiffuGEN"
layout: landing
author_profile: false
---
{% include base_path %}
<section class="lp-card lp-section__inner">
  <p class="lp-breadcrumb"><a href="{{ '/' | relative_url }}">Home</a> / <a href="{{ '/projects/' | relative_url }}">Projects</a> / PocketDiffuGEN</p>
  <div class="lp-section-head">
    <div>
      <p class="lp-eyebrow">Featured Scientific Software Project</p>
      <h1 class="lp-page-title">PocketDiffuGEN</h1>
      <p class="lp-page-lead">PocketDiffuGEN is a research framework for structure-based drug design using E(3)-equivariant diffusion models to generate three-dimensional molecules conditioned on protein binding pockets. <strong>Status: under active development.</strong></p>
    </div>
    <div class="lp-actions">
      <a class="lp-btn lp-btn--primary" href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener"><i class="fab fa-github" aria-hidden="true"></i> GitHub profile</a>
      <a class="lp-btn lp-btn--ghost" href="{{ '/contact/' | relative_url }}"><i class="fa-solid fa-envelope" aria-hidden="true"></i> Request details</a>
    </div>
  </div>
  <div class="lp-tag-row" style="margin-top:14px;">
    <span class="lp-tag">Python</span><span class="lp-tag">PyTorch</span><span class="lp-tag">PyTorch Geometric</span><span class="lp-tag">RDKit</span><span class="lp-tag">GNINA</span><span class="lp-tag">AutoDock Vina</span><span class="lp-tag">PLIP</span><span class="lp-tag">GROMACS</span>
  </div>
  <figure style="margin:22px 0 0;">
    <img src="{{ '/assets/images/projects/pocketdiffugen.webp' | relative_url }}" alt="Cover illustration for PocketDiffuGEN showing a protein pocket guiding 3D drug discovery" width="1600" height="900" loading="eager" style="width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:14px;border:1px solid var(--card-border);display:block;" />
  </figure>
</section>

<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <h2 class="lp-section__heading"><span aria-hidden="true"><i class="fa-solid fa-diagram-project"></i></span> Scientific workflow (schematic)</h2>
    <p style="color:var(--muted);line-height:1.75;margin-top:0;">This diagram summarizes the intended/active research workflow at a high level. It is a documentation schematic (not a benchmark claim).</p>
    <figure style="margin:0;">
      <img src="{{ '/images/projects/pocketdiffugen-architecture.svg' | relative_url }}" alt="PocketDiffuGEN workflow schematic showing pocket preparation, E(3)-equivariant diffusion generation, cheminformatics checks, docking, interaction analysis, ADMET, and molecular dynamics validation" style="width:100%;height:auto;border:1px solid var(--card-border);border-radius:14px;background:#fff;" loading="lazy" />
      <figcaption style="margin-top:10px;color:var(--muted-2);font-size:0.84rem;line-height:1.6;">Schematic architecture/workflow for PocketDiffuGEN. Module maturity may vary; no performance metrics are claimed.</figcaption>
    </figure>
  </div>
</section>

<section class="lp-section">
  <div class="lp-grid">
    <article class="lp-card lp-section__inner">
      <h2 class="lp-section__heading"><span aria-hidden="true"><i class="fa-solid fa-bullseye"></i></span> Main capabilities</h2>
      <ul class="lp-bullets">
        <li>Protein pocket detection and preparation.</li>
        <li>Pocket-conditioned 3D molecular generation.</li>
        <li>E(3)-equivariant diffusion architecture for 3D geometry-aware generation.</li>
        <li>Molecular geometry and chemical validity assessment.</li>
        <li>Molecular docking with AutoDock Vina and GNINA.</li>
        <li>Protein?ligand interaction analysis using PLIP.</li>
        <li>ADMET and drug-likeness prediction.</li>
        <li>Synthetic accessibility assessment.</li>
        <li>Retrosynthesis analysis.</li>
        <li>Reinforcement learning-based molecular optimisation (research/experimental module).</li>
        <li>Molecular dynamics validation workflows (GROMACS).</li>
      </ul>
    </article>
    <article class="lp-card lp-section__inner">
      <h2 class="lp-section__heading"><span aria-hidden="true"><i class="fa-solid fa-circle-check"></i></span> Development status (transparent)</h2>
      <div class="lp-bullets" style="display:grid;gap:10px;">
        <p style="margin:0;"><span class="lp-tag">Implemented / in active development</span> Core pocket-conditioned 3D generation framework, evaluation scripts, and research workflow components.</p>
        <p style="margin:0;"><span class="lp-tag">Experimental</span> RL-based optimization and some downstream prioritization loops (module-level maturity may vary).</p>
        <p style="margin:0;"><span class="lp-tag">Planned / ongoing</span> Additional validation, packaging, documentation hardening, and public release materials.</p>
      </div>
      <div class="lp-empty-note" style="margin-top:16px;"><strong>Confidentiality / scientific integrity.</strong> This page intentionally avoids unpublished results, private repository links, private datasets, and fabricated performance metrics. Public code/documentation links will be added only when verified.</div>
    </article>
  </div>
</section>

<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <h2 class="lp-section__heading"><span aria-hidden="true"><i class="fa-solid fa-flask"></i></span> Scientific positioning</h2>
    <p style="margin:0;color:var(--muted);line-height:1.8;">PocketDiffuGEN sits at the interface of structural bioinformatics, generative molecular AI, and computational drug discovery. The goal is to connect target-pocket structure to 3D ligand generation and downstream computational evaluation in a reproducible research workflow.</p>
  </div>
</section>
