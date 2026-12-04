---
layout: page
title: Teaching
permalink: /teaching/
nav: true
nav_order: 4
---

<style>
  .teaching-content {
    font-family: Roboto, sans-serif;
    font-size: 17px;
    font-weight: 400;
    line-height: 1.65;
    color: var(--global-text-color);
  }
  .teaching-content p {
    text-align: justify;
  }
  .teaching-content h2 {
    font-weight: 500;
    margin: 1.75rem 0 1.15rem;
  }
  .teaching-university {
    --teaching-accent: #E1001A;
    --teaching-tint: rgba(225, 0, 26, .045);
    --teaching-secondary: #666666;
    margin: 0 0 2rem;
  }
  .teaching-nthu {
    --teaching-accent: #713B91;
    --teaching-tint: rgba(113, 59, 145, .055);
  }
  .teaching-guilan {
    --teaching-accent: #197044;
    --teaching-tint: rgba(25, 112, 68, .05);
  }
  html[data-theme='dark'] .teaching-university {
    --teaching-accent: #FF6B79;
    --teaching-tint: rgba(255, 107, 121, .065);
    --teaching-secondary: var(--global-text-color-light);
  }
  html[data-theme='dark'] .teaching-nthu {
    --teaching-accent: #C5A1EB;
    --teaching-tint: rgba(197, 161, 235, .07);
  }
  html[data-theme='dark'] .teaching-guilan {
    --teaching-accent: #70C99B;
    --teaching-tint: rgba(112, 201, 155, .065);
  }
  .teaching-content .teaching-university-header {
    border-left: 3px solid var(--teaching-accent);
    background-color: var(--teaching-tint);
    padding: .75rem 1rem;
    margin-bottom: .15rem;
  }
  .teaching-content .teaching-university-header h3 {
    font-size: 1.3rem;
    font-weight: 700;
    color: var(--teaching-accent);
    line-height: 1.35;
    margin: 0 0 .2rem;
  }
  .teaching-content .teaching-meta {
    color: var(--teaching-secondary);
    font-size: .875rem;
    font-weight: 400;
    line-height: 1.5;
    text-align: left;
    margin: 0;
  }
  .teaching-content .teaching-course {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    row-gap: .3rem;
    padding: 1rem .9rem;
  }
  .teaching-content .teaching-course + .teaching-course {
    border-top: 1px solid var(--global-divider-color);
  }
  .teaching-content .teaching-course h4 {
    font-size: 1em;
    font-weight: 700;
    line-height: 1.45;
    margin: 0;
  }
  .teaching-content .teaching-course p:last-child {
    margin: .1rem 0 0;
  }
  @media (min-width: 768px) {
    .teaching-content .teaching-course {
      grid-template-columns: minmax(0, 1fr) minmax(0, 12rem);
      column-gap: 1rem;
      align-items: start;
    }
    .teaching-content .teaching-course .teaching-meta {
      text-align: right;
    }
    .teaching-content .teaching-course p:last-child {
      grid-column: 1 / -1;
    }
  }
  @media (max-width: 575.98px) {
    .teaching-content {
      font-size: 16.17px;
    }
    .teaching-content .teaching-university-header {
      padding: .7rem .8rem;
    }
    .teaching-content .teaching-university-header h3 {
      font-size: 1.2rem;
    }
    .teaching-content .teaching-course {
      padding: .85rem .5rem;
    }
  }
</style>

<div class="teaching-content">
  <p>My teaching experience spans machine learning, data science, signal processing, applied mathematics, optimization, and electrical engineering. I have contributed to undergraduate and graduate education across several international universities, covering both mathematical foundations and practical engineering applications.</p>

  <h2>Teaching Experience</h2>

  <section class="teaching-university teaching-epfl">
    <header class="teaching-university-header">
      <h3>École Polytechnique Fédérale de Lausanne (EPFL)</h3>
      <p class="teaching-meta">Switzerland · Teaching Assistant</p>
    </header>

    <div class="teaching-course">
      <h4>Data Science for Infrastructure Condition Monitoring</h4>
      <p class="teaching-meta">CIVIL-332 · Spring 2023, 2024, 2025, 2026</p>
      <p>Signal processing, feature extraction, anomaly detection, classification, and explainable machine learning for infrastructure condition monitoring.</p>
    </div>

    <div class="teaching-course">
      <h4>Machine Learning for Predictive Maintenance Applications</h4>
      <p class="teaching-meta">CIVIL-426 · Fall 2023, 2024, 2026</p>
      <p>Machine learning for fault detection, fault diagnosis, prognostics, and remaining useful lifetime prediction in engineered systems.</p>
    </div>

    <div class="teaching-course">
      <h4>Analysis I</h4>
      <p class="teaching-meta">Fall 2024</p>
      <p>Foundations of mathematical analysis, sequences and series, limits, continuity, and single-variable differential and integral calculus.</p>
    </div>

    <div class="teaching-course">
      <h4>Analysis II</h4>
      <p class="teaching-meta">Spring 2025</p>
      <p>Multivariable calculus, vector functions, partial differentiation, multiple integrals, and ordinary differential equations.</p>
    </div>
  </section>

  <section class="teaching-university teaching-nthu">
    <header class="teaching-university-header">
      <h3>National Tsing Hua University (NTHU)</h3>
      <p class="teaching-meta">Taiwan · Teaching Assistant</p>
    </header>

    <div class="teaching-course">
      <h4>Introduction to Convex Optimization</h4>
      <p class="teaching-meta">Spring 2021, 2022</p>
      <p>Convex sets and functions, convex optimization problems, duality theory, and applications in signal processing, communications, and machine learning.</p>
    </div>
  </section>

  <section class="teaching-university teaching-guilan">
    <header class="teaching-university-header">
      <h3>University of Guilan</h3>
      <p class="teaching-meta">Iran · Teaching Assistant</p>
    </header>

    <div class="teaching-course">
      <h4>Electrical Circuits I</h4>
      <p class="teaching-meta">Spring 2018, Fall 2018, Spring 2019</p>
      <p>Fundamental circuit laws, nodal and mesh analysis, circuit theorems, transient responses, and steady-state circuit analysis.</p>
    </div>

    <div class="teaching-course">
      <h4>Communications Circuits</h4>
      <p class="teaching-meta">Spring 2019</p>
      <p>Analysis and design of electronic circuits for communication systems, including frequency-selective amplifiers, oscillators, mixers, modulators, and demodulators.</p>
    </div>
  </section>
</div>
