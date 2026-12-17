---
permalink: /conferences/
title: "Conferences & Scientific Communications"
layout: landing
author_profile: false
---
{% include base_path %}
<section class="lp-card lp-section__inner">
  <p class="lp-breadcrumb"><a href="{{ '/' | relative_url }}">Home</a> / Conferences &amp; Scientific Communications</p>
  <h1 class="lp-page-title">Conferences &amp; Scientific Communications</h1>
  <p class="lp-page-lead">Documented scientific communications listed from the PhD thesis record. Presentation type, authorship role, physical attendance, dates, locations, certificates, abstracts, posters, and photos are shown only when verified.</p>
  <div class="lp-empty-note" style="margin-top:16px;"><strong>Evidence rule.</strong> Co-authorship is not presented as proof of physical attendance. Items marked “To verify” require certificate/programme/abstract confirmation.</div>
</section>

<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <div class="lp-timeline">
      {% for conf in site.data.conferences %}
      <article class="lp-card lp-timeline__item" id="{{ conf.id }}">
        <div class="lp-timeline__head">
          <div>
            <h3>{{ conf.event }}</h3>
            <p class="lp-timeline__org">{{ conf.organizer }}{% if conf.location and conf.location != 'To verify' %} · {{ conf.location }}{% endif %}</p>
          </div>
          <div class="lp-timeline__meta">
            <span class="lp-timeline__period">{{ conf.date | default: "Date to verify" }}</span>
          </div>
        </div>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.9rem;line-height:1.7;"><strong>Participation:</strong> {{ conf.participation_type }}</p>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.88rem;line-height:1.7;"><strong>Evidence:</strong> {{ conf.evidence_note }}</p>
        {% if conf.website and conf.website != '' %}<p style="margin:0 0 12px;"><a class="lp-inline-link" href="{{ conf.website }}" target="_blank" rel="noopener">Event website <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a></p>{% endif %}
        <div style="display:grid;gap:10px;">
          {% for work in conf.works %}
          <div style="padding:12px 14px;border:1px solid var(--card-border);border-radius:12px;background:var(--bg);">
            <p style="margin:0 0 6px;font-weight:700;color:var(--text);line-height:1.55;">{{ work.title }}</p>
            <p style="margin:0;color:var(--muted);font-size:0.84rem;line-height:1.65;"><strong>Authors:</strong> {{ work.authors }} · <strong>Type:</strong> {{ work.type }}</p>
          </div>
          {% endfor %}
        </div>
      </article>
      {% endfor %}
    </div>
  </div>
</section>
