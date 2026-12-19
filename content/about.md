---
title: "About"
layout: "single"
url: "/about/"
ShowToc: false
ShowReadingTime: false
ShowWordCount: false
ShowBreadCrumbs: false
hidemeta: true
---

<div class="v2 v2-inner v2-about">

<p class="v2-kicker mono">// the longer version</p>

<p class="v2-lede">I'm an Engineering Analyst on the NLP team at <b>Goldman Sachs</b>. Before that I did a dual degree, a B.Tech and an MS by Research in Computer Science, at <b>IIIT Hyderabad</b>, where I worked at <b>CVIT</b> with Prof. C. V. Jawahar and Dr. Vinay P. Namboodiri.</p>

<h2>Research</h2>

<p>My research is on generating human motion, mostly through sign language. Sign language is a hard and useful test case: meaning lives in the hands, the face and the timing between signs, and small mistakes are easy for a Deaf viewer to spot.</p>

<p>My MS thesis, <i>Towards Natural Sign Language Generation: Scalable and Fluid Sign Synthesis for Inclusive Communication</i>, went from 2D video to 3D motion:</p>

<ul class="v2-bullets">
<li><b>Data.</b> SanketVaani-1K, 1,000 Indian Sign Language sentences recorded with a certified interpreter and a Deaf signer.</li>
<li><b>Video.</b> Retrieve signs from a co-articulated dictionary and let a video diffusion model fill in the transitions (ICVGIP 2025).</li>
<li><b>3D and question answering.</b> Fit SMPL-X and FLAME to monocular video to build a 13K+ gloss dictionary, then answer signed questions with an LLM and a signing avatar (Gloss-SLQA).</li>
<li><b>Co-articulation.</b> Generate the motion between signs with a diffusion transformer, since stitching or rotation interpolation looks mechanical (SignWeave-3D).</li>
</ul>

<div class="v2-chips mono">
<span>3D human motion generation</span><span>sign language</span><span>diffusion models</span><span>vision-language models</span><span>SMPL-X · FLAME</span><span>Gaussian avatars</span>
</div>

<h2>At Goldman Sachs</h2>

<ul class="v2-bullets">
<li>Retrained and deployed a transformer that classifies trade-inquiry messages by asset class, doubling the number of supported classes.</li>
<li>Built an LLM pipeline that turns each day's conversations into structured summaries, running asynchronously on Kubernetes with prompt caching.</li>
<li>Made a workbench for tuning and evaluating prompts, with versioning, test suites, and scoring by semantic similarity and LLM-as-a-judge.</li>
<li>Built a Python NLP and parsing engine that converts unstructured financial documents into structured trade data.</li>
<li>Owned orchestration and reliability for a real-time Flink and Kafka platform that processes about 300K messages a day.</li>
</ul>

<h2>Side projects</h2>

<div class="v2-proj">
<div><b>Animatable 3D avatar</b><span class="mono">2024 · SMPL-X, Blender</span><p>Motion transfer to animate 3D avatars, placed inside reconstructed 3D scenes.</p></div>
<div><b>Text-conditioned 3D scene editing</b><span class="mono">2023 · NeRF, segmentation</span><p>Edit a video consistently from a text prompt, then rebuild the scene from it.</p></div>
<div><b><a href="https://github.com/AparnaAgrawal02/Code-mix">CodeMix generation</a></b><span class="mono">2023 · mBART, mT5</span><p>Fine-tuned multilingual models to generate Hinglish code-mixed text.</p></div>
<div><b><a href="https://github.com/AparnaAgrawal02/Dip-project--Style-Trasfer/tree/main">Headshot style transfer</a></b><span class="mono">2022 · image processing</span><p>Transfer the style of an example portrait onto a new headshot. A team project for our DIP course.</p></div>
<div><b><a href="https://gitlab.com/AgrawalAmey/covid-hospital-app">Covid Central, Yavatmal</a></b><span class="mono">2021 · Python, Dash, PostgreSQL</span><p>A team of four built a system to manage Covid-19 patients, given free to regional hospitals.</p></div>
</div>

<h2>Service</h2>

<p>Reviewer for CVPR 2025, ECCV 2026, BMVC 2026 and ICLR 2027, on papers about sign language generation and 3D human motion. Selected to attend Google Research Week in 2024, and on the Dean's List at IIIT Hyderabad in Monsoon 2023.</p>

<h2>Catch the Snitch</h2>

{{< snitches >}}

<h2>Get in touch</h2>

<p>Email is best: <a href="mailto:aparna.agrawal20@gmail.com">aparna.agrawal20@gmail.com</a>. I'm happy to talk about motion generation, sign language, or anything where vision meets language.</p>

</div>
