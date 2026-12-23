---
layout: site
permalink: /
title: "Home"
redirect_from:
  - /about/
  - /about.html
  - /cv/
  - /resume
---
<section class="hero">
<canvas id="neurons" aria-hidden="true"></canvas>
<div class="wrap">
<div class="hero-text">
<h1>Jiahui Geng</h1>
<p class="role">Assistant Professor, Linköping University, Sweden<br>Guest Researcher, University of Amsterdam</p>
<p class="pitch">My research concerns trustworthy and autonomous AI systems. I focus on AI alignment and interpretability, AI auditing, agentic AI, and embodied AI safety. The main application areas are software engineering and cybersecurity.</p>
<p class="links"><span>jiahui.geng-at-liu.se</span> <a href="https://scholar.google.com/citations?hl=en&amp;user=eMC-gQUAAAAJ">Google Scholar</a> <a href="https://github.com/jiahuigeng">GitHub</a></p>
</div>
<img src="/images/portrait.jpg" width="480" height="600" alt="Jiahui Geng standing by a pond in front of palm trees">
</div>
</section>

<section class="wrap sec">
<h2>About</h2>
<div class="prose">
<p>I am an Assistant Professor in the Department of Computer and Information Science at <a href="https://liu.se/en">Linköping University</a>. I am a member of the <a href="https://srg.gitlab-pages.liu.se/">ReaL Lab</a>, led by <a href="https://liu.se/en/employee/frehe08">Fredrik Heintz</a>. My Vinnova project on secure and resource-efficient multimodal AI models is a collaboration with <a href="https://liu.se/en/employee/matti23">Mattias Tiger</a>. Since October 2026, I have also been a guest researcher in the Multiscale Networked Systems group at the University of Amsterdam. There I collaborate with <a href="https://www.uva.nl/en/profile/z.zhao">Zhiming Zhao</a>. I also collaborate closely with <a href="https://cs.seu.edu.cn/gqi/main.htm">Guilin Qi</a> at Southeast University and <a href="https://zhoufeng6288.github.io/">Feng Zhou</a> at Renmin University of China.</p>
<p>From 2023 to 2025, I was a postdoctoral researcher at <a href="https://mbzuai.ac.ae/">MBZUAI</a>. My advisors were <a href="https://mbzuai.ac.ae/study/faculty/professor-fakhreddine-fakhri-karray/">Fakhri Karray</a>, <a href="https://www.informatik.tu-darmstadt.de/ukp/ukp_home/head_ukp/index.en.jsp">Iryna Gurevych</a>, and <a href="https://mbzuai.ac.ae/study/faculty/preslav-nakov/">Preslav Nakov</a>. I received my Ph.D. from the University of Stavanger as a Marie Skłodowska-Curie doctoral fellow. My doctoral advisors were <a href="https://www.uis.no/en/profile/rong-chunming">Chunming Rong</a> and <a href="https://www.sintef.no/en/all-employees/employee/martin.g.jaatun/">Martin Gilje Jaatun</a>.</p>
<p>I hold an M.Sc. from RWTH Aachen University and a B.Sc. from Southeast University. Before my Ph.D., I worked on neural machine translation as a Senior NLP Engineer at Trip.com Group.</p>
</div>
</section>

<section class="wrap sec">
<h2>Research</h2>
<div class="themes">
<div><h3>AI alignment and interpretability</h3><p>I analyze the internal representations of large language and vision-language models to explain and predict their failures. Based on these analyses, I develop methods for uncertainty quantification, safety alignment, and machine unlearning. I also study adversarial attacks that expose the limits of current alignment methods.</p></div>
<div><h3>AI auditing and oversight</h3><p>I develop benchmarks and methods to audit the behavior of AI models. PrivAuditor evaluates data protection risks in adapted language models, and VSCBench evaluates the safety calibration of vision-language models. I also study the oversight of autonomous agents.</p></div>
<div><h3>Agentic AI for software engineering and cybersecurity</h3><p>I study retrieval-augmented and multi-agent systems that generate, test, and evaluate software. I am interested in agents that operate in security-critical settings. In the RESIST project, I work on the security and resilience of future AI systems.</p></div>
<div><h3>Multimodal and embodied AI safety</h3><p>I study the safety of models that combine language, vision, and physical action. This work also covers multimodal fact-checking across languages and cultures. I co-organized the E-SARS workshop on embodied and safe-assured robotic systems at NeurIPS 2025.</p></div>
</div>
</section>

<section class="wrap sec">
<h2>News</h2>
<ul class="rows">
<li class="row"><span class="when">Dec 2026</span><p>I gave an invited talk on interpreting and safeguarding AI systems at New York University Abu Dhabi.</p></li>
<li class="row"><span class="when">AAAI 2027</span><p>Two papers on entity linking and multimodal retrieval were accepted to AAAI 2027.</p></li>
<li class="row"><span class="when">AAAI 2027</span><p>I am Workshop Chair of <a href="https://frontier-ir-workshop.github.io/">FrontierIR</a>, which takes place at AAAI-27 in Montréal.</p></li>
<li class="row"><span class="when">Nov 2026</span><p>Our Vinnova project on secure and resource-efficient multimodal AI models started, with me as principal investigator.</p></li>
<li class="row"><span class="when">NeurIPS 2026</span><p>Our paper on predicting reasoning failures from hidden-state trajectories was accepted. Congratulations to Hoda!</p></li>
<li class="row"><span class="when">ACL 2026</span><p><a href="https://arxiv.org/abs/2506.11066">CoQuIR</a> was a <span class="award">Best Paper Candidate</span> and received a <span class="award">SAC Highlight Award</span>.</p></li>
</ul>
</section>

<section class="wrap sec">
<h2>Selected publications</h2>
<div>
<ul class="rows">
{% for p in site.data.publications %}{% if p.selected %}{% include site/pub.html p=p %}{% endif %}{% endfor %}
</ul>
<p class="more"><a href="/publications/">All publications</a></p>
</div>
</section>

<section class="wrap sec">
<h2>Projects</h2>
<ul class="rows">
{% for p in site.data.projects %}{% include site/project.html p=p %}{% endfor %}
</ul>
</section>

<section class="wrap sec">
<h2>Service</h2>
<div class="groups">
<h3>Conference organization</h3>
<ul class="rows tight">
<li class="row"><span class="when">2027</span><p>Workshop Chair, <a href="https://frontier-ir-workshop.github.io/">FrontierIR</a> at AAAI-27</p></li>
<li class="row"><span class="when">2027</span><p>Conference Workshop Chair, <a href="https://e-nns.org/icann2027/">ICANN 2027</a></p></li>
<li class="row"><span class="when">2027</span><p>Poster Chair, IEEE CloudCom 2027</p></li>
<li class="row"><span class="when">2026</span><p>Conference Workshop Chair, BCRA 2026</p></li>
<li class="row"><span class="when">2026</span><p>Organizer, FinMMEval Lab at CLEF 2026</p></li>
<li class="row"><span class="when">2025</span><p>Co-organizer, E-SARS workshop at NeurIPS 2025</p></li>
<li class="row"><span class="when">2025</span><p>Organizer, COLING Workshop on Machine-Generated Content Detection</p></li>
</ul>
<h3>Editorial roles</h3>
<ul class="rows tight">
<li class="row"><span class="when">2026–present</span><p>Associate Editor, <a href="https://www.sciencedirect.com/journal/blockchain-research-and-applications"><em>Blockchain: Research and Applications</em></a></p></li>
<li class="row"><span class="when">2024–present</span><p>Associate Editor, <a href="https://link.springer.com/journal/13677"><em>Journal of Cloud Computing</em></a></p></li>
<li class="row"><span class="when">2024–present</span><p>Associate Editor, <a href="https://www.maxapress.com/ker"><em>The Knowledge Engineering Review</em></a></p></li>
<li class="row"><span class="when">2024–present</span><p>Area Chair, ACL Rolling Review</p></li>
</ul>
<h3>Reviewing</h3>
<ul class="rows tight">
<li class="row"><span class="when">Conferences</span><p>NeurIPS, ICML, ICLR, ACL, AAAI, CVPR, ICCV, and ECCV</p></li>
<li class="row"><span class="when">Journals</span><p>Nature Communications, JMLR, IEEE TSE, ACM TOSEM, IEEE TNNLS, IEEE TBD, ACM TOIS, and IEEE TII</p></li>
<li class="row"><span class="when">Proposals</span><p>National Science Centre, Poland</p></li>
</ul>
</div>
</section>

<section class="wrap sec">
<h2>Contact</h2>
<div class="prose">
<p>I welcome inquiries from students and researchers interested in AI alignment, AI auditing, agentic AI, or embodied AI. Please include your CV, your research interests, and any relevant papers or projects in an email to <strong>jiahui.geng-at-liu.se</strong>.</p>
</div>
</section>
