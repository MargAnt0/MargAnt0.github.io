---
layout: page
title: projects
permalink: /projects/
description: Research projects I have worked on.
nav: true
nav_order: 4
horizontal: false
---

<!-- pages/projects.md -->
<div class="projects">
  <div class="row row-cols-1 row-cols-md-2">
    {% assign sorted_projects = site.projects | sort: "importance" %}
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
</div>
