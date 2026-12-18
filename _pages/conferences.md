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
  <p class="lp-page-lead">Selected scientific communications listed in the doctoral portfolio, with event details where documented.</p>
</section>

<section class="lp-section">
  <div class="lp-card lp-section__inner">
    <div class="lp-timeline">
      {% for conf in site.data.conferences %}
      <article class="lp-card lp-timeline__item" id="{{ conf.id }}">
        <div class="lp-timeline__head">
          <div>
            <h3>{{ conf.event }}</h3>
            <p class="lp-timeline__org">{{ conf.organizer }}{% if conf.location %} · {{ conf.location }}{% endif %}{% if conf.venue %} · {{ conf.venue }}{% endif %}</p>
          </div>
          {% if conf.date %}<div class="lp-timeline__meta"><span class="lp-timeline__period">{{ conf.date }}</span></div>{% endif %}
        </div>
        {% if conf.website and conf.website != '' %}<p style="margin:0 0 12px;"><a class="lp-inline-link" href="{{ conf.website }}" target="_blank" rel="noopener">Event details <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a></p>{% endif %}
        <div style="display:grid;gap:10px;">
          {% for work in conf.works %}
          <div style="padding:12px 14px;border:1px solid var(--card-border);border-radius:12px;background:var(--bg);">
            <p style="margin:0;color:var(--text);line-height:1.55;">{{ work.title }}</p>
          </div>
          {% endfor %}
        </div>
      </article>
      {% endfor %}
    </div>
  </div>
</section>
