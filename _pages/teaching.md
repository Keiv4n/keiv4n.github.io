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
    margin: 1.75rem 0 0;
  }
  .teaching-content .teaching-university {
    display: grid;
    grid-template-columns: minmax(0, 160px) minmax(0, 1fr);
    column-gap: 1.75rem;
    align-items: start;
    padding: 1.65rem 0;
    border-top: 1px solid var(--global-divider-color);
  }
  .teaching-content .teaching-university:first-of-type {
    border-top: 0;
    padding-top: 1.25rem;
  }
  .teaching-content .teaching-university-header {
    text-align: center;
  }
  .teaching-content .teaching-logo {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 130px;
    height: 90px;
    margin: 0 auto .65rem;
  }
  .teaching-content .teaching-logo img {
    display: block;
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: 82px;
    object-fit: contain;
    background: #fff;
  }
  .teaching-content .teaching-logo img[hidden] {
    display: none;
  }
  .teaching-content .teaching-epfl .teaching-logo img {
    width: 130px;
    max-height: none;
  }
  .teaching-content .teaching-university-header h3 {
    font-size: 1.02rem;
    font-weight: 500;
    line-height: 1.4;
    margin: 0 0 .25rem;
    color: var(--global-text-color);
  }
  .teaching-content .teaching-meta {
    color: #666666;
    font-size: .875rem;
    font-weight: 400;
    line-height: 1.5;
    margin: 0;
    text-align: left;
  }
  html[data-theme='dark'] .teaching-content .teaching-meta {
    color: var(--global-text-color-light);
  }
  .teaching-content .teaching-university-header .teaching-meta {
    text-align: center;
  }
  .teaching-content .teaching-courses {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }
  .teaching-content .teaching-course h4 {
    font-size: 1em;
    font-weight: 700;
    line-height: 1.45;
    margin: 0 0 .2rem;
  }
  .teaching-content .teaching-course p:last-child {
    margin: .4rem 0 0;
  }
  @media (max-width: 767.98px) {
    .teaching-content .teaching-university {
      grid-template-columns: minmax(0, 1fr);
      row-gap: 1.25rem;
    }
    .teaching-content .teaching-university-header {
      display: grid;
      grid-template-columns: 90px minmax(0, 1fr);
      column-gap: 1rem;
      align-items: center;
      text-align: left;
    }
    .teaching-content .teaching-logo {
      width: 90px;
      height: 70px;
      margin: 0;
      grid-row: 1 / 3;
    }
    .teaching-content .teaching-logo img {
      max-height: 65px;
    }
    .teaching-content .teaching-epfl .teaching-logo img {
      width: 90px;
    }
    .teaching-content .teaching-university-header h3 {
      font-size: 1.12rem;
      align-self: end;
      margin-bottom: .15rem;
    }
    .teaching-content .teaching-university-header .teaching-meta {
      text-align: left;
      align-self: start;
    }
  }
  @media (max-width: 575.98px) {
    .teaching-content {
      font-size: 16.17px;
    }
  }
</style>

<div class="teaching-content">
  <p>My teaching experience bridges mathematical foundations, computational methods, and engineering applications. I have contributed to undergraduate and graduate education at universities in Switzerland, Taiwan, and Iran, covering topics in mathematical analysis, convex optimization, circuit theory, signal processing, data science, and machine learning. My teaching spans diverse academic disciplines, including electrical and computer engineering, civil and mechanical engineering, robotics, computer science, and mathematics.</p>

  <h2>Teaching Assistant Experience</h2>

  <section class="teaching-university teaching-epfl">
    <header class="teaching-university-header">
      <div class="teaching-logo">
        <img src="https://www.epfl.ch/about/overview/wp-content/uploads/2020/07/logo-epfl-1024x576.png" alt="EPFL logo" loading="lazy" decoding="async" onerror="this.hidden=true;">
      </div>
      <h3>École Polytechnique Fédérale de Lausanne (EPFL)</h3>
      <p class="teaching-meta">Switzerland</p>
    </header>
    <div class="teaching-courses">

      <div class="teaching-course">
        <h4>Data Science for Infrastructure Condition Monitoring</h4>
        <p class="teaching-meta">Spring 2023, 2024, 2025, 2026</p>
        <p>Signal processing, feature extraction, anomaly detection, classification, and explainable machine learning for infrastructure condition monitoring.</p>
      </div>

      <div class="teaching-course">
        <h4>Machine Learning for Predictive Maintenance Applications</h4>
        <p class="teaching-meta">Fall 2023, 2024, 2026</p>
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
    </div>
  </section>

  <section class="teaching-university teaching-nthu">
    <header class="teaching-university-header">
      <div class="teaching-logo">
        <img src="{{ '/assets/img/teaching/nthu-round-seal.svg' | relative_url }}" alt="National Tsing Hua University round emblem" loading="lazy" decoding="async" onerror="this.hidden=true;">
      </div>
      <h3>National Tsing Hua University (NTHU)</h3>
      <p class="teaching-meta">Taiwan</p>
    </header>
    <div class="teaching-courses">

      <div class="teaching-course">
        <h4>Introduction to Convex Optimization</h4>
        <p class="teaching-meta">Spring 2021, 2022</p>
        <p>Convex sets and functions, convex optimization problems, duality theory, and applications in signal processing, communications, and machine learning.</p>
      </div>
    </div>
  </section>

  <section class="teaching-university teaching-guilan">
    <header class="teaching-university-header">
      <div class="teaching-logo">
        <img src="https://ymgrad.com/media/logo/University_of_Guilan_Logo.png" alt="University of Guilan Persian emblem and wordmark" loading="lazy" decoding="async" onerror="this.hidden=true;">
      </div>
      <h3>University of Guilan</h3>
      <p class="teaching-meta">Iran</p>
    </header>
    <div class="teaching-courses">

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
    </div>
  </section>
</div>
