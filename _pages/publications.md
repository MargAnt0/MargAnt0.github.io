---
layout: page
permalink: /publications/
title: publications
description: Journal articles, book chapters, conference papers and abstracts, newest first in each group.
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="publications">

<h2>Journal articles</h2>

{% bibliography --query @article %}

<h2>Book chapters</h2>

{% bibliography --query @incollection %}

<h2>Conference papers and abstracts</h2>

{% bibliography --query @inproceedings %}

</div>
