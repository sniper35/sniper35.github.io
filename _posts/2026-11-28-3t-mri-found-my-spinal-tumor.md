---
layout: post
title: 'My "sciatica" was a tumor the whole time'
date: 2026-11-28 01:00:00-0800
description: 3 years of leg pain, an epidural shot on the calendar, and how dumping my records into Claude got me the 3T MRI that found a tumor.
tags: health claude ai personal
categories: personal
keywords: sciatica, schwannoma, spinal tumor, L5 radiculopathy, 3T MRI, EMG, Claude, AI
og_image: assets/img/posts/3t-mri-schwannoma/mri-3t-contrast-original.jpg
giscus_comments: false
related_posts: false
toc:
  sidebar: left
_styles: |
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&display=swap');

  :root {
    --sp-bg: #faf7f0;
    --sp-surface: #fffdf9;
    --sp-ink: #161513;
    --sp-muted: #5e5951;
    --sp-line: #ddd5c7;
    --sp-accent: #176b64;
    --sp-accent-soft: rgba(23, 107, 100, 0.1);
    --sp-amber: #b06319;
    --sp-warn: #b8421b;
    --sp-warn-soft: rgba(184, 66, 27, 0.09);
    --sp-green: #2b7552;
    --sp-green-soft: rgba(43, 117, 82, 0.1);
  }

  html[data-theme="dark"] {
    --sp-bg: #1e1e24;
    --sp-surface: #25252c;
    --sp-ink: #eeeae4;
    --sp-muted: #b3afb9;
    --sp-line: #3a3a44;
    --sp-accent: #7ec8be;
    --sp-accent-soft: rgba(126, 200, 190, 0.13);
    --sp-amber: #e6a868;
    --sp-warn: #eb8461;
    --sp-warn-soft: rgba(235, 132, 97, 0.13);
    --sp-green: #7bc49f;
    --sp-green-soft: rgba(123, 196, 159, 0.13);
  }

  @media (min-width: 992px) {
    .container[role="main"] {
      max-width: 1040px;
    }
  }

  .post {
    font-family: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    color: var(--sp-ink);
  }

  .post .post-header {
    margin-bottom: 2rem;
    padding-bottom: 1.2rem;
    border-bottom: 1px solid var(--sp-line);
  }

  .post .post-title {
    font-family: "Newsreader", Georgia, serif;
    font-weight: 500;
    font-size: clamp(2rem, 4vw, 2.85rem);
    line-height: 1.1;
    letter-spacing: -0.02em;
    margin-bottom: 0.6rem;
    color: var(--sp-ink);
  }

  .post .post-meta,
  .post .post-tags {
    color: var(--sp-muted);
    font-size: 0.9rem;
  }

  #toc-sidebar {
    font-family: "Inter", system-ui, sans-serif;
    font-size: 0.85rem;
    top: 4.75rem;
  }

  #toc-sidebar .nav > li > a {
    color: var(--sp-muted);
    font-size: 0.83rem;
    line-height: 1.45;
    padding-top: 0.28rem;
    padding-bottom: 0.28rem;
  }

  #toc-sidebar .nav > li > a:hover,
  #toc-sidebar .nav-link.active {
    color: var(--sp-accent);
    border-left-color: var(--sp-accent);
  }

  .sp-mobile-toc {
    display: none;
    margin: 0 0 1.5rem;
    padding: 0.85rem 1rem;
    border: 1px solid var(--sp-line);
    border-radius: 8px;
    background: var(--sp-bg);
    max-width: 65ch;
  }

  .sp-mobile-toc-title {
    font-size: 0.76rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--sp-muted);
    margin: 0 0 0.5rem;
  }

  .sp-mobile-toc ol {
    margin: 0;
    padding-left: 1.15rem;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.28rem 1rem;
    font-size: 0.88rem;
    line-height: 1.4;
  }

  .sp-mobile-toc a {
    color: var(--sp-ink);
    text-decoration: none;
  }

  .sp-mobile-toc a:hover {
    color: var(--sp-accent);
    text-decoration: underline;
  }

  @media (max-width: 767.98px) {
    #toc-sidebar,
    .col-sm-3:has(#toc-sidebar) {
      display: none !important;
    }

    .row > .col-sm-9 {
      flex: 0 0 100%;
      max-width: 100%;
    }

    .sp-mobile-toc {
      display: block;
    }
  }

  @media (max-width: 460px) {
    .sp-mobile-toc ol {
      grid-template-columns: 1fr;
    }
  }

  #markdown-content h2 {
    font-family: "Newsreader", Georgia, serif;
    font-weight: 500;
    font-size: 1.65rem;
    line-height: 1.24;
    letter-spacing: -0.015em;
    margin-top: 2.6rem;
    margin-bottom: 0.9rem;
    scroll-margin-top: 4.5rem;
    color: var(--sp-ink);
  }

  #markdown-content > p,
  #markdown-content > ul,
  #markdown-content > ol,
  #markdown-content > blockquote,
  #markdown-content > details {
    max-width: 65ch;
  }

  #markdown-content > p,
  #markdown-content > ul,
  #markdown-content > ol {
    font-size: 1.02rem;
    line-height: 1.74;
    color: var(--sp-ink);
  }

  #markdown-content > ul li,
  #markdown-content > ol li {
    margin-bottom: 0.45rem;
  }

  #markdown-content blockquote {
    background: var(--sp-bg);
    border-left: 3px solid var(--sp-accent);
    border-radius: 0 6px 6px 0;
    margin: 1.35rem 0;
    padding: 0.85rem 1.1rem;
    font-size: 0.98rem;
    line-height: 1.65;
    color: var(--sp-ink);
  }

  #markdown-content figure {
    margin: 1.5rem 0;
  }

  #markdown-content figcaption.caption {
    font-size: 0.86rem;
    line-height: 1.5;
    color: var(--sp-muted);
    margin-top: 0.65rem;
    margin-bottom: 0.25rem;
    text-align: left;
  }

  .sp-portrait {
    margin: 1.5rem 0;
  }

  .sp-portrait img {
    width: auto !important;
    max-width: 100%;
    max-height: 520px;
    display: block;
    margin: 0 auto;
  }

  .sp-portrait figcaption.caption {
    text-align: center !important;
    max-width: 60ch;
    margin-left: auto;
    margin-right: auto;
  }

  details.sp-receipt {
    margin: 1.15rem 0;
    border: 1px solid var(--sp-line);
    border-radius: 8px;
    background: var(--sp-bg);
    overflow: hidden;
  }

  details.sp-receipt.sp-wide {
    max-width: 100%;
  }

  details.sp-receipt > summary {
    list-style: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.72rem 1rem;
    font-size: 0.92rem;
    font-weight: 500;
    color: var(--sp-ink);
    cursor: pointer;
    user-select: none;
    transition: background-color 140ms ease;
  }

  details.sp-receipt > summary::-webkit-details-marker {
    display: none;
  }

  details.sp-receipt > summary::after {
    content: "";
    flex: 0 0 auto;
    width: 0.5rem;
    height: 0.5rem;
    border-right: 1.75px solid var(--sp-muted);
    border-bottom: 1.75px solid var(--sp-muted);
    transform: rotate(45deg);
    transition: transform 160ms ease;
    margin-top: -0.15rem;
  }

  details.sp-receipt[open] > summary::after {
    transform: rotate(-135deg);
    margin-top: 0.2rem;
  }

  details.sp-receipt > summary:hover {
    background: var(--sp-accent-soft);
  }

  details.sp-receipt[open] > summary {
    border-bottom: 1px solid var(--sp-line);
  }

  details.sp-receipt > figure,
  details.sp-receipt > .sp-portrait,
  details.sp-receipt > .sp-drawer-body {
    padding: 0.9rem 1rem 0.65rem;
    margin: 0;
  }

  details.sp-receipt > figure + figure {
    padding-top: 0.2rem;
  }

  html[data-theme="dark"] img.sp-doc {
    filter: brightness(0.93) contrast(0.98);
  }

  /* Responsive 34-month timeline */
  .sp-timeline {
    padding: 1rem 1.15rem 1.1rem;
    background: var(--sp-surface);
  }

  .sp-tl-sub {
    font-size: 0.84rem;
    color: var(--sp-muted);
    margin: 0 0 1rem;
  }

  .sp-tl-phase {
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    padding: 0.25rem 0.55rem;
    border-radius: 4px;
    display: inline-block;
    margin: 0.25rem 0 0.7rem;
  }

  .sp-tl-phase.is-sciatica {
    color: var(--sp-muted);
    background: var(--sp-bg);
    border: 1px solid var(--sp-line);
  }

  .sp-tl-phase.is-diagnosis {
    color: var(--sp-green);
    background: var(--sp-green-soft);
    margin-top: 1.15rem;
  }

  .sp-tl-list {
    list-style: none;
    margin: 0;
    padding: 0;
    position: relative;
  }

  .sp-tl-list::before {
    content: "";
    position: absolute;
    left: 112px;
    top: 0.55rem;
    bottom: 0.55rem;
    width: 2px;
    background: var(--sp-line);
  }

  .sp-tl-item {
    display: grid;
    grid-template-columns: 100px 24px 1fr;
    align-items: start;
    gap: 0.25rem;
    padding: 0.42rem 0;
    font-size: 0.9rem;
    line-height: 1.5;
  }

  .sp-tl-date {
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--sp-muted);
    font-variant-numeric: tabular-nums;
    padding-top: 0.08rem;
  }

  .sp-tl-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--sp-muted);
    border: 2px solid var(--sp-surface);
    margin: 0.34rem auto 0;
    position: relative;
    z-index: 1;
  }

  .sp-tl-text {
    color: var(--sp-ink);
  }

  .sp-tl-item.is-clue .sp-tl-dot {
    background: var(--sp-amber);
  }

  .sp-tl-item.is-pivot {
    background: var(--sp-warn-soft);
    border-radius: 6px;
    margin: 0.35rem -0.5rem;
    padding: 0.55rem 0.5rem;
  }

  .sp-tl-item.is-pivot .sp-tl-date,
  .sp-tl-item.is-pivot .sp-tl-text {
    color: var(--sp-warn);
  }

  .sp-tl-item.is-pivot .sp-tl-dot {
    background: var(--sp-warn);
    width: 12px;
    height: 12px;
    margin-top: 0.28rem;
  }

  .sp-tl-item.is-resolved .sp-tl-dot {
    background: var(--sp-green);
  }

  .sp-tl-item.is-resolved .sp-tl-date {
    color: var(--sp-green);
  }

  .sp-tl-foot {
    margin: 0.85rem 0 0;
    padding-top: 0.7rem;
    border-top: 1px solid var(--sp-line);
    font-size: 0.83rem;
    color: var(--sp-muted);
  }

  @media (max-width: 560px) {
    .sp-tl-list::before {
      left: 7px;
    }

    .sp-tl-item {
      grid-template-columns: 16px 1fr;
      column-gap: 0.65rem;
      row-gap: 0.1rem;
    }

    .sp-tl-dot {
      grid-column: 1;
      grid-row: 1 / span 2;
      margin-top: 0.36rem;
    }

    .sp-tl-date {
      grid-column: 2;
      grid-row: 1;
    }

    .sp-tl-text {
      grid-column: 2;
      grid-row: 2;
    }

    .sp-tl-item.is-pivot {
      margin: 0.35rem -0.35rem;
      padding: 0.5rem 0.35rem;
    }
  }

  .sp-disclaimer {
    margin-top: 2.2rem;
    padding-top: 1rem;
    border-top: 1px solid var(--sp-line);
    font-size: 0.86rem;
    line-height: 1.6;
    color: var(--sp-muted);
    max-width: 65ch;
  }
---

{::nomarkdown}

<nav class="sp-mobile-toc" aria-label="Outline">
  <p class="sp-mobile-toc-title">Outline</p>
  <ol>
    <li><a href="#the-backstory">The backstory</a></li>
    <li><a href="#where-claude-came-in">Where Claude came in</a></li>
    <li><a href="#the-scan">The scan</a></li>
    <li><a href="#surgery">Surgery</a></li>
    <li><a href="#if-id-just-gotten-the-shot">If I'd just gotten the shot</a></li>
    <li><a href="#stuff-id-tell-2024-me">Stuff I'd tell 2024 me</a></li>
    <li><a href="#the-timeline">The timeline</a></li>
    <li><a href="#thank-you">Thank you</a></li>
  </ol>
</nav>
{:/nomarkdown}

Almost 3 years of left hip and leg pain. Everyone called it sciatica. It was a 2.5 cm tumor sitting on my L5 nerve root.

I found it because, a few weeks before I was supposed to get an epidural steroid shot, I dumped all my records into Claude and it told me to get a better MRI first. So here's the story, with receipts.

{% include figure.liquid loading="eager" path="assets/img/posts/3t-mri-schwannoma/mri-3t-contrast-original.jpg" class="img-fluid rounded z-depth-1" zoomable=true alt="Side-by-side sagittal and axial 3T contrast lumbar MRI images showing a bright 25.4 by 14.5 by 12.5 mm tumor inside the spinal canal at L5" caption="The original key images from the Sep 5 contrast scan, straight out of the DICOM download. Side view on the left, cross-section on the right. The measurement lines (25.4 mm, 14.5 × 12.5 mm) are the radiologist's." %}

<details class="sp-receipt"><summary>Same images with arrows (added by me)</summary>

{% include figure.liquid path="assets/img/posts/3t-mri-schwannoma/mri-3t-contrast-tumor.jpg" class="img-fluid rounded z-depth-1" zoomable=true alt="Cropped sagittal and axial 3T contrast MRI with red arrows pointing directly to the bright spinal tumor" caption="Cropped, with red arrows I drew on top so it's easier to spot." %}

</details>

## The backstory

Dec 2023: burning pain deep in my left hip, down the back of my thigh. By 2026 it hit like clockwork around 3pm, some days bad enough that I couldn't stand and had to lie flat. I couldn't sleep through the night without Advil, and by summer my left leg had started twitching on its own.

Stuff I tried:

- PT (multiple rounds)
- Chiro, Pilates, massage, acupuncture
- Standing desk
- Gabapentin, muscle relaxants, a lot of naproxen

None of it really worked. What I kept hearing: it's sciatica, it's a disc bulge, maybe it's your piriformis, go do more PT.

{% include figure.liquid path="assets/img/posts/3t-mri-schwannoma/pt-prescription-2026-05.jpg" class="img-fluid rounded z-depth-1 sp-doc" zoomable=true alt="Redacted May 7, 2026 physical therapy prescription listing chronic low back pain and left-sided sciatica for 8 visits" caption="One of my PT referrals, May 2026 (clinic header and my name redacted). 'Sciatica, left side.' 8 more visits." %}

Here's the weird part. Both of my MRIs (Apr 2024 without contrast, and Jan 2025 on a 1.5 Tesla scanner _with_ contrast) said basically nothing: a 1–2 mm disc bulge, "mild" narrowing, and no abnormal enhancement. But my nerve test a month later (EMG, Feb 2025) said my L5 nerve was **actively losing its connection to my muscles**, and my left big toe was already weak.

Those two things don't match. A tiny 1–2 mm bulge shouldn't be chewing up a nerve like that. Nobody really pushed on it, partly because my care was split across four different doctors and no one was looking at the whole picture at once.

<details class="sp-receipt"><summary>📄 The Jan 2025 MRI and Feb 2025 EMG (redacted)</summary>

{% include figure.liquid path="assets/img/posts/3t-mri-schwannoma/mri-2025-01-1p5t-report.jpg" class="img-fluid rounded z-depth-1 sp-doc" zoomable=true alt="Redacted January 2025 1.5T lumbar MRI report with contrast showing only a 1-2 mm L5-S1 disc bulge, mild left foraminal narrowing, and no pathologic enhancement" caption="Jan 2025 MRI, 1.5 Tesla with contrast: small disc bulge, mild narrowing, nothing else." %}

{% include figure.liquid path="assets/img/posts/3t-mri-schwannoma/emg-2025-02-impression.jpg" class="img-fluid rounded z-depth-1 sp-doc" zoomable=true alt="Redacted February 2025 EMG summary showing left L5 radiculopathy with acute ongoing denervation in three lower-extremity muscles" caption="Feb 2025 EMG: left L5 radiculopathy with acute ongoing denervation." %}

</details>

## Where Claude came in

By summer 2026 I was lined up for an epidural steroid injection (ESI). If you mostly know the word "epidural" from childbirth, where strong anesthesia numbs you from the waist down, this goes into that same space in the spine. A doctor uses live X-ray to guide a needle right up next to the irritated nerve root and injects local numbing medicine plus a heavy dose of steroid to quiet down the pain and swelling. It's a real procedure, not just taking a stronger pill.

I'd been using Claude for months to make sense of my symptoms, and honestly, when I asked it one question at a time, it was also leaning toward getting the shot.

Then on August 1, I gave it the whole file at once (both MRIs, the raw EMG numbers, my meds, and the new leg twitching) and asked straight up: should I get the injection?

It said the shot was a reasonable option. But the first thing it flagged was this:

> "The single most important caveat is the imaging–EMG mismatch plus an ~18-month-old workup … ideally a fresh 3T MRI before or alongside the injection."

Translation: your nerve test says something real is going on, your MRI says nothing, and both are a year and a half old. Get better pictures before you put a needle and steroids in there. (3T is a stronger magnet than the 1.5T scanner my 2025 MRI used, so it shows a lot more detail around the nerves.)

Later that night I asked a follow-up: before doing the shot, should I go back to the doctor behind my EMG? Claude said yes, and pointed me to the UCSF doctor who actually ran the needle test and saw my raw waveforms, rather than the doctor who ordered it. It pointed out that I had four providers, each recommending the procedure they personally perform, and nobody quarterbacking the case. And it gave me a very practical tip on how to get scheduled: calling to ask for "an opinion on an injection" gets triaged slowly, while calling about "new neurological symptoms on top of an 18-month-old EMG" gets you seen, and while you're there, ask for a 3T MRI.

{% include figure.liquid path="assets/img/posts/3t-mri-schwannoma/chat-3t-suggestion.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Screenshot of an August 1, 2026 Claude conversation advising the author to reconnect with the UCSF physiatrist who ran the EMG and request a 3T lumbar MRI" caption="Screenshot of the follow-up chat, Aug 1, 2026. I asked if I should go back to the doctor behind my EMG before the injection. Claude said yes, and to ask for a 3T MRI. The red note is mine; doctor names, the clinic address, and my insurance plan are blurred." %}

To be fair, Claude did **not** say "you have a tumor." Its top guesses were a hidden disc problem or an odd vertebra. It just pushed the right next step, and that turned out to be all I needed.

## The scan

I went back to my UCSF doctor and asked for a 3T MRI. The order literally says:

> "patient requesting 3T MRI. progressive radic, L5 LEFT sided, EMG confirmed. **planning ESI.**"

Sep 2: the radiologist flags a 2.4 cm mass on my left L5 nerve root. Sep 5, contrast scan: 2.5 cm nerve sheath tumor. (Still wild to me that the 1.5T contrast scan 20 months earlier came back clean, whatever the reason.)

Everything clicked. The weak big toe, the nerve test, the deep 3pm hip pain. It was never my piriformis.

<details class="sp-receipt"><summary>📄 The 3T MRI reports (redacted)</summary>

{% include figure.liquid path="assets/img/posts/3t-mri-schwannoma/mri-2026-09-02-3t-report.jpg" class="img-fluid rounded z-depth-1 sp-doc" zoomable=true alt="Redacted September 2, 2026 3T lumbar MRI report noting patient requesting 3T MRI and identifying a 1.3 by 1.4 by 2.4 cm soft tissue mass on the exiting left L5 nerve root" caption="Sep 2, 2026: the 3T I asked for." %}

{% include figure.liquid path="assets/img/posts/3t-mri-schwannoma/mri-2026-09-05-contrast-report.jpg" class="img-fluid rounded z-depth-1 sp-doc" zoomable=true alt="Redacted September 5, 2026 contrast 3T lumbar MRI report confirming a 2.5 cm peripherally enhancing peripheral nerve sheath tumor arising from the left L5 nerve root" caption="Sep 5, 2026: with contrast." %}

</details>

<div class="sp-portrait">
{% include figure.liquid path="assets/img/posts/3t-mri-schwannoma/mri-photo-neurosurgery-office.jpg" class="img-fluid rounded z-depth-1" zoomable=true alt="Photo of the contrast lumbar MRI displayed on a monitor at UCSF neurosurgery showing a bright round tumor inside the spinal canal" caption="Photo I took of my contrast MRI on the screen at UCSF neurosurgery (I only blacked out my name, MRN, and age). The bright round thing in the spinal canal is the tumor I'd been treating as sciatica for 3 years." %}
</div>

## Surgery

Oct 19 at UCSF Parnassus. Two surgical teams, 4 nights in the hospital. To reach the tumor and peel it cleanly off the L5 nerve root, they had to remove the joint on that side of the spine (the facet joint), so neurosurgery took the whole tumor out ("gross total resection") and the spine team fused L5–S1 while they were in there.

Pathology came back Oct 23: **schwannoma. Benign.** 🙏

<details class="sp-receipt"><summary>📄 Op report + pathology (redacted)</summary>

{% include figure.liquid path="assets/img/posts/3t-mri-schwannoma/operative-report-2026-10-19.jpg" class="img-fluid rounded z-depth-1 sp-doc" zoomable=true alt="Redacted October 19, 2026 operative report documenting intradural microdissection, gross total resection, stable MEP and SSEP monitoring, and 10 cc estimated blood loss" caption="Operative report, Oct 19." %}

{% include figure.liquid path="assets/img/posts/3t-mri-schwannoma/pathology-2026-10-23.jpg" class="img-fluid rounded z-depth-1 sp-doc" zoomable=true alt="Redacted October 23, 2026 UCSF neuropathology report with final diagnosis of benign intradural L5 schwannoma" caption="Final pathology, Oct 23." %}

</details>

<details class="sp-receipt"><summary>🩹 The incision (stitches, skip if squeamish)</summary>

<div class="sp-portrait">
{% include figure.liquid path="assets/img/posts/3t-mri-schwannoma/incision-2026-11.jpg" class="img-fluid rounded z-depth-1" zoomable=true alt="Post-operative photograph of the lower back two weeks after surgery showing a central stitched resection incision and three smaller fusion and navigation incisions" caption="About two weeks after surgery (center incision for the tumor, smaller ones for the L5–S1 fusion)." %}
</div>

</details>

Six weeks out, the pain is way better, I'm sleeping through the night again, and my big toe strength is slowly coming back while the fusion heals.

## If I'd just gotten the shot

An epidural shot numbs the area short-term and calms down an inflamed nerve. It does nothing to a tumor.

Best case, it wouldn't work and I'd burn more months on the next thing. Worst case, the numbing medicine and steroid would take the edge off just enough that everyone (me included) would treat that as proof it really was sciatica, while the tumor kept squeezing my nerve.

## Stuff I'd tell 2024 me

- If your nerve test looks way worse than your MRI, that's a clue, not noise.
- Old MRI and your symptoms changed? Ask for a new one. You can ask for 3T specifically.
- Watch out when you're seeing three or four specialists and nobody is quarterbacking the case. Each one naturally sees you through the procedure they do.
- Read the actual reports in MyChart, not just the summary. Dump the whole pile into an LLM at once and ask it to poke holes in the plan. (Asking one question at a time didn't catch mine; giving it the full file did.)

## The timeline

{::nomarkdown}

<details class="sp-receipt sp-wide" open>
  <summary>📅 The whole 34-month timeline (Dec 2023 to Nov 2026)</summary>
  <div class="sp-timeline">
    <p class="sp-tl-sub">Every date below comes from my medical records or my Claude chat history.</p>
    <div class="sp-tl-phase is-sciatica">Treated as sciatica / piriformis</div>
    <ol class="sp-tl-list">
      <li class="sp-tl-item">
        <span class="sp-tl-date">Dec 2023</span>
        <span class="sp-tl-dot" aria-hidden="true"></span>
        <span class="sp-tl-text">Burning pain deep in my left hip and down the back of my thigh starts.</span>
      </li>
      <li class="sp-tl-item">
        <span class="sp-tl-date">Apr 2024</span>
        <span class="sp-tl-dot" aria-hidden="true"></span>
        <span class="sp-tl-text">MRI #1 (no contrast): "disc bulge," no significant stenosis.</span>
      </li>
      <li class="sp-tl-item">
        <span class="sp-tl-date">2024–2026</span>
        <span class="sp-tl-dot" aria-hidden="true"></span>
        <span class="sp-tl-text">Multiple rounds of PT, chiro, Pilates, massage, acupuncture, gabapentin, and NSAIDs. No lasting relief.</span>
      </li>
      <li class="sp-tl-item">
        <span class="sp-tl-date">Jan 2025</span>
        <span class="sp-tl-dot" aria-hidden="true"></span>
        <span class="sp-tl-text">MRI #2 (1.5T with contrast): 1–2 mm L5–S1 bulge, mild left narrowing, "no pathologic enhancement."</span>
      </li>
      <li class="sp-tl-item is-clue">
        <span class="sp-tl-date">Feb 2025</span>
        <span class="sp-tl-dot" aria-hidden="true"></span>
        <span class="sp-tl-text">EMG: <strong>active</strong> left L5 denervation, big toe strength 4/5. Way worse than the MRI.</span>
      </li>
      <li class="sp-tl-item">
        <span class="sp-tl-date">May–Jul 2026</span>
        <span class="sp-tl-dot" aria-hidden="true"></span>
        <span class="sp-tl-text">Another PT script ("Sciatica, left side"), offered PRF and an epidural steroid shot (ESI), nightly Advil to sleep, new left-leg twitching.</span>
      </li>
      <li class="sp-tl-item is-pivot">
        <span class="sp-tl-date">Aug 1, 2026</span>
        <span class="sp-tl-dot" aria-hidden="true"></span>
        <span class="sp-tl-text"><strong>Claude reviews the full file:</strong> flags the MRI/EMG mismatch, the 18-month-old workup, new twitching, and four doctors with no quarterback. Tells me to push for a fresh <strong>3T MRI</strong> before the shot.</span>
      </li>
    </ol>
    <div class="sp-tl-phase is-diagnosis">Actual diagnosis and treatment</div>
    <ol class="sp-tl-list">
      <li class="sp-tl-item is-resolved">
        <span class="sp-tl-date">Sep 2, 2026</span>
        <span class="sp-tl-dot" aria-hidden="true"></span>
        <span class="sp-tl-text"><strong>3T MRI</strong> (I asked for it): 2.4 cm mass on the exiting left L5 nerve root.</span>
      </li>
      <li class="sp-tl-item is-resolved">
        <span class="sp-tl-date">Sep 5, 2026</span>
        <span class="sp-tl-dot" aria-hidden="true"></span>
        <span class="sp-tl-text">3T MRI with contrast: 2.5 cm peripheral nerve sheath tumor.</span>
      </li>
      <li class="sp-tl-item is-resolved">
        <span class="sp-tl-date">Oct 19, 2026</span>
        <span class="sp-tl-dot" aria-hidden="true"></span>
        <span class="sp-tl-text">UCSF Parnassus: two surgical teams, <strong>gross total resection</strong> of the tumor, and L5–S1 fusion.</span>
      </li>
      <li class="sp-tl-item is-resolved">
        <span class="sp-tl-date">Oct 23, 2026</span>
        <span class="sp-tl-dot" aria-hidden="true"></span>
        <span class="sp-tl-text">Pathology: <strong>schwannoma (benign)</strong>. Home after 4 nights.</span>
      </li>
      <li class="sp-tl-item is-resolved">
        <span class="sp-tl-date">Late Nov 2026</span>
        <span class="sp-tl-dot" aria-hidden="true"></span>
        <span class="sp-tl-text">Six weeks out: pain is way better, sleeping through the night again, big toe strength slowly coming back.</span>
      </li>
    </ol>
    <p class="sp-tl-foot">The epidural shot that was on the calendar never happened.</p>
  </div>
</details>
{:/nomarkdown}

## Thank you

UCSF: Dr. Line Jacques, Dr. Praveen Mummaneni, the radiologist who caught it, the pathology team, and everyone on the neuro floor at Parnassus.

And Anthropic, especially the pretraining and post-training folks. You trained a model that read 3 years of my messy records, noticed two tests didn't agree, and said so even when my plan was already headed somewhere else. That's what you'd want from a good doctor. Thank you. ❤️

<p class="sp-disclaimer"><em>Not medical advice, just my story. If you have new leg weakness, numbness in the groin area, or bladder/bowel changes, get seen right away.</em></p>
