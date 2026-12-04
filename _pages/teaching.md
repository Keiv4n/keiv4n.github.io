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
  .teaching-content h2,
  .teaching-content h3 {
    font-weight: 500;
  }
  .teaching-content h2 {
    margin-top: 1.75rem;
    margin-bottom: 1.25rem;
  }
  .teaching-content .teaching-university {
    margin-top: 1.75rem;
    padding-top: 1.25rem;
    border-top: 1px solid var(--global-divider-color);
  }
  .teaching-content .teaching-university:first-of-type {
    margin-top: 0;
    padding-top: 0;
    border-top: 0;
  }
  .teaching-content h3 {
    font-size: 1.25rem;
    margin: 0 0 .2rem;
    line-height: 1.4;
  }
  .teaching-content .teaching-epfl > h3 {
    color: #E1001A;
  }
  .teaching-content .teaching-nthu > h3 {
    color: #713B91;
  }
  .teaching-content .teaching-guilan > h3 {
    color: #197044;
  }
  html[data-theme='dark'] .teaching-content .teaching-epfl > h3 {
    color: #FF6B79;
  }
  html[data-theme='dark'] .teaching-content .teaching-nthu > h3 {
    color: #C5A1EB;
  }
  html[data-theme='dark'] .teaching-content .teaching-guilan > h3 {
    color: #70C99B;
  }
  .teaching-content .teaching-meta {
    font-size: .9rem;
    font-weight: 400;
    color: var(--global-text-color-light);
    text-align: left;
    line-height: 1.5;
    margin: 0 0 .85rem;
  }
  .teaching-content .teaching-course {
    margin-bottom: 1.25rem;
  }
  .teaching-content .teaching-course h4 {
    font-size: 1em;
    font-weight: 700;
    line-height: 1.45;
    margin: 0 0 .2rem;
  }
  .teaching-content .teaching-course .teaching-meta {
    margin-bottom: .35rem;
  }
  .teaching-content .teaching-course p:last-child {
    margin-bottom: 0;
  }
  @media (max-width: 575.98px) {
    .teaching-content {
      font-size: 16.17px;
    }
  }
</style>

<div class="teaching-content">
  <p>My teaching experience spans machine learning, data science, signal processing, applied mathematics, optimization, and electrical engineering. I have contributed to undergraduate and graduate education across several international universities, covering both mathematical foundations and practical engineering applications.</p>

  <h2>Teaching Experience</h2>

  <section class="teaching-university teaching-epfl">
    <h3>École Polytechnique Fédérale de Lausanne (EPFL)</h3>
    <p class="teaching-meta">Switzerland · Teaching Assistant</p>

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
    <h3>National Tsing Hua University (NTHU)</h3>
    <p class="teaching-meta">Taiwan · Teaching Assistant</p>

    <div class="teaching-course">
      <h4>Introduction to Convex Optimization</h4>
      <p class="teaching-meta">Spring 2021, 2022</p>
      <p>Convex sets and functions, convex optimization problems, duality theory, and applications in signal processing, communications, and machine learning.</p>
    </div>
  </section>

  <section class="teaching-university teaching-guilan">
    <h3>University of Guilan</h3>
    <p class="teaching-meta">Iran · Teaching Assistant</p>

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
