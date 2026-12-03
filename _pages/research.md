---
layout: page
title: Research
permalink: /research/
nav: true
nav_order: 2
---

<div style="text-align: justify;" markdown="1">

My research lies at the intersection of machine learning, signal processing, and computational sensing. I develop data-driven methods that exploit structure in physical systems, sensor networks, and time-varying signals. The goal is to make sensing systems more accurate, reliable, and interpretable, especially when measurements are sparse, noisy, biased, or expensive to obtain.
<br><br>

</div>

<div class="row mt-3 mb-4">
  <div class="col-sm-12">
    <img src="/assets/img/computational_sensing_four_systems_web_400w_6fps.gif"
         class="img-fluid rounded z-depth-1"
         alt="Computational sensing animation"
         style="width: 100%; height: auto;">
  </div>
</div>

<style>
.research-directions {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:start;margin:16px 0 32px;}
.research-direction-card {min-width:0;border:1px solid var(--global-divider-color,#e4e9ed);border-radius:10px;padding:10px;background:var(--global-card-bg-color,transparent);}
.research-direction-card img {display:block;width:100%;height:auto;border-radius:6px;}
.research-direction-card h3 {font-size:1rem;font-weight:600;line-height:1.35;letter-spacing:-.02em;margin:14px 2px 6px;}
.research-direction-card p {font-size:.87rem;line-height:1.55;margin:0 2px 10px;text-align:left;}
.research-direction-card details {font-size:.8rem;margin:0 2px 2px;}
.research-direction-card summary {color:var(--global-theme-color,#477c92);cursor:pointer;line-height:1.5;}
.research-direction-card details p {font-size:.82rem;margin:10px 0 3px;line-height:1.6;}
@media(max-width:760px){.research-directions{grid-template-columns:repeat(2,minmax(0,1fr));}}
@media(max-width:480px){.research-directions{grid-template-columns:1fr;gap:12px;}.research-direction-card img{max-width:320px;margin:0 auto;}}
</style>

<h2 style="font-size:1.35rem;font-weight:600;margin:1.5rem 0 .6rem;">Research directions</h2>

<div class="research-directions">
  <article class="research-direction-card">
    <img src="/assets/img/research-virtual-sensing.svg?v=2" alt="Computational sensing animated illustration" width="320" height="172" loading="lazy" decoding="async">
    <h3>Computational sensing</h3>
    <p>Virtual sensing, sensor fusion and monitoring in networked systems.</p>
    <details><summary>Research focus</summary><p>Modern engineering infrastructures are monitored by distributed sensors whose measurements are coupled through physical and temporal dependencies. I develop graph-based and physics-informed learning methods that exploit these interactions for virtual sensing, sensor fusion, calibration, and fault detection. My applications include industrial IoT, district heating networks, air-pollution monitoring, and structural health monitoring, particularly where direct measurements are sparse or expensive.</p></details>
  </article>
  <article class="research-direction-card">
    <img src="/assets/img/research-graph-signal-processing.svg?v=2" alt="Graph signal processing animated illustration" width="320" height="172" loading="lazy" decoding="async">
    <h3>Graph signal processing</h3>
    <p>Signal recovery, graph learning and sampling over irregular domains.</p>
    <details><summary>Research focus</summary><p>Signals in sensor networks evolve over time and often reside on irregular structures rather than conventional grids. I investigate how to infer and exploit these relationships using graph signal processing and machine learning. My work includes graph inference, signal separation and reconstruction, spectral filtering, sampling, sensor placement, and joint time-vertex analysis. These methods aim to recover useful information from limited measurements while leveraging the underlying relational structure.</p></details>
  </article>
  <article class="research-direction-card">
    <img src="/assets/img/research-reliable-learning.svg?v=2" alt="Reliable machine learning animated illustration" width="320" height="172" loading="lazy" decoding="async">
    <h3>Reliable machine learning</h3>
    <p>Inverse problems, uncertainty quantification and conformal inference.</p>
    <details><summary>Research focus</summary><p>Real-world sensing is challenged by noise, missing observations, changing operating conditions, and uncertainty. I develop robust learning methods that combine inverse problem solving, optimization, domain adaptation, and uncertainty quantification to recover meaningful signals and improve the reliability of predictions. I also investigate conformal inference for uncertainty assessment, with attention to the assumptions needed for reliable coverage.</p></details>
  </article>
</div>
