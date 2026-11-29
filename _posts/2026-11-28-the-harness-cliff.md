---
layout: post
title: The Harness Cliff
date: 2026-11-28 12:00:00-0800
description: Why an external geometry oracle took an engineering agent from 0% to 93%, while critics, self-tests, blind recomputation, and seven other harness tricks moved a 29-task benchmark by 0.00.
tags: agents harness evals rl-infra llm
categories: ai-infra
giscus_comments: false
related_posts: false
toc:
  sidebar: left
_styles: |
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&display=swap');

  :root {
    --hc-bg: #faf7f0;
    --hc-surface: #fffdf9;
    --hc-ink: #161513;
    --hc-muted: #5e5951;
    --hc-line: #ddd5c7;
    --hc-accent: #176b64;
    --hc-accent-soft: rgba(23, 107, 100, 0.11);
    --hc-warn: #a33e2d;
    --hc-warn-soft: rgba(163, 62, 45, 0.11);
    --hc-purple: #6f4e7c;
    --hc-blue: #3b6998;
    --hc-amber: #b06319;
    --hc-green: #2f7d57;
    --hc-grey: #8d877e;
    --hc-shadow: 0 12px 32px rgba(22, 21, 19, 0.06);
  }

  html[data-theme="dark"] {
    --hc-bg: #1c1c21;
    --hc-surface: #232329;
    --hc-ink: #eeeae4;
    --hc-muted: #b5b1bb;
    --hc-line: #383842;
    --hc-accent: #7ec8be;
    --hc-accent-soft: rgba(126, 200, 190, 0.14);
    --hc-warn: #e09f87;
    --hc-warn-soft: rgba(224, 159, 135, 0.14);
    --hc-purple: #c39bd3;
    --hc-blue: #8ab4f8;
    --hc-amber: #f0b27a;
    --hc-green: #7bc49f;
    --hc-grey: #96919c;
    --hc-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);
  }

  @media (min-width: 992px) {
    .container[role="main"] {
      max-width: 1120px;
    }
  }

  .post {
    font-family: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    color: var(--hc-ink);
  }

  .post .post-header {
    margin-bottom: 2rem;
    padding-bottom: 1.25rem;
    border-bottom: 1px solid var(--hc-line);
  }

  .post .post-title {
    font-family: "Newsreader", Georgia, serif;
    font-weight: 500;
    font-size: clamp(2.1rem, 4.2vw, 3.05rem);
    line-height: 1.08;
    letter-spacing: -0.025em;
    margin-bottom: 0.6rem;
    color: var(--hc-ink);
  }

  .post .post-meta,
  .post .post-tags {
    color: var(--hc-muted);
    font-size: 0.9rem;
  }

  #markdown-content h2 {
    font-family: "Newsreader", Georgia, serif;
    font-weight: 500;
    font-size: 1.7rem;
    line-height: 1.22;
    letter-spacing: -0.015em;
    margin-top: 2.8rem;
    margin-bottom: 0.9rem;
    padding-top: 0.4rem;
    color: var(--hc-ink);
  }

  #markdown-content h3 {
    font-family: "Inter", system-ui, sans-serif;
    font-weight: 600;
    font-size: 1.12rem;
    line-height: 1.35;
    margin-top: 1.9rem;
    margin-bottom: 0.65rem;
    color: var(--hc-ink);
  }

  #markdown-content > p,
  #markdown-content > ul,
  #markdown-content > ol {
    font-size: 1.02rem;
    line-height: 1.72;
    max-width: 66ch;
    color: var(--hc-ink);
  }

  #markdown-content > ul li,
  #markdown-content > ol li {
    margin-bottom: 0.45rem;
  }

  #markdown-content > p > em:only-child {
    display: block;
    font-size: 0.88rem;
    line-height: 1.5;
    color: var(--hc-muted);
    margin-top: -0.45rem;
    margin-bottom: 1.5rem;
    max-width: 100%;
  }

  #markdown-content table {
    width: 100%;
    border-collapse: collapse;
    margin: 1.35rem 0 0.85rem;
    font-size: 0.89rem;
    line-height: 1.45;
    font-variant-numeric: tabular-nums;
    display: block;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }

  #markdown-content table thead,
  #markdown-content table tbody {
    width: 100%;
  }

  @media (min-width: 768px) {
    #markdown-content table {
      display: table;
    }
  }

  #markdown-content table th {
    font-weight: 600;
    color: var(--hc-muted);
    border-top: 1.5px solid var(--hc-ink);
    border-bottom: 1px solid var(--hc-line);
    padding: 0.55rem 0.65rem;
    text-align: left;
    white-space: nowrap;
  }

  #markdown-content table td {
    border-bottom: 1px solid var(--hc-line);
    padding: 0.5rem 0.65rem;
    vertical-align: top;
    color: var(--hc-ink);
  }

  #markdown-content table th[style*="right"],
  #markdown-content table td[style*="right"] {
    text-align: right;
  }

  #markdown-content pre {
    background: var(--hc-bg);
    border: 1px solid var(--hc-line);
    border-radius: 6px;
    padding: 0.9rem 1.05rem;
    font-size: 0.88rem;
    line-height: 1.55;
    color: var(--hc-ink);
    overflow-x: auto;
  }

  #markdown-content a,
  .footnotes,
  .footnotes a,
  #markdown-content :not(pre) > code {
    overflow-wrap: anywhere;
    word-break: break-word;
  }

  #toc-sidebar {
    font-family: "Inter", system-ui, sans-serif;
    font-size: 0.86rem;
    top: 4.75rem;
  }

  @media (max-width: 767.98px) {
    #toc-sidebar,
    .col-sm-3:has(#toc-sidebar) {
      display: none !important;
    }
  }

  /* Inline hover-card footnotes */
  #markdown-content sup[id^="fnref"] {
    position: relative;
    padding: 0 1px;
  }

  #markdown-content sup[id^="fnref"] > a.footnote {
    color: var(--hc-accent);
    font-weight: 600;
    text-decoration: none;
    padding: 0 2px;
  }

  .hc-fn-pop {
    display: none;
    position: absolute;
    bottom: calc(100% + 8px);
    left: 50%;
    transform: translateX(-50%);
    width: max-content;
    max-width: min(360px, 84vw);
    background: var(--hc-surface);
    color: var(--hc-ink);
    border: 1px solid var(--hc-line);
    border-radius: 6px;
    box-shadow: var(--hc-shadow);
    padding: 0.65rem 0.8rem;
    font-size: 0.82rem;
    font-weight: 400;
    line-height: 1.5;
    white-space: normal;
    text-align: left;
    z-index: 50;
  }

  .hc-fn-pop::after {
    content: "";
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    height: 12px;
  }

  .hc-fn-pop.hc-fn-left {
    left: 0;
    transform: none;
  }

  .hc-fn-pop.hc-fn-right {
    left: auto;
    right: 0;
    transform: none;
  }

  #markdown-content sup[id^="fnref"]:hover .hc-fn-pop,
  #markdown-content sup[id^="fnref"]:focus-within .hc-fn-pop {
    display: block;
  }

  .hc-fn-pop a {
    color: var(--hc-accent);
    word-break: break-word;
  }

  /* Interactive figures */
  .hc-figure {
    margin: 2rem 0 2.1rem;
    background: var(--hc-bg);
    border: 1px solid var(--hc-line);
    border-radius: 8px;
    padding: 1.15rem 1.25rem 1rem;
    color: var(--hc-ink);
    font-variant-numeric: tabular-nums;
  }

  .hc-fig-head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    margin-bottom: 1rem;
  }

  .hc-fig-title {
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--hc-ink);
    margin: 0;
  }

  .hc-tablist {
    display: inline-flex;
    flex-wrap: wrap;
    background: var(--hc-surface);
    border: 1px solid var(--hc-line);
    border-radius: 6px;
    padding: 2px;
    gap: 2px;
  }

  .hc-tab {
    appearance: none;
    border: 0;
    background: transparent;
    color: var(--hc-muted);
    font-family: inherit;
    font-size: 0.82rem;
    font-weight: 500;
    padding: 0.34rem 0.68rem;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 160ms cubic-bezier(0.22, 1, 0.36, 1), color 160ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .hc-tab:hover {
    color: var(--hc-ink);
  }

  .hc-tab[aria-selected="true"] {
    background: var(--hc-accent);
    color: #fffdf9;
  }

  html[data-theme="dark"] .hc-tab[aria-selected="true"] {
    color: #161513;
  }

  .hc-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem 1rem;
    font-size: 0.8rem;
    color: var(--hc-muted);
    margin-bottom: 0.75rem;
  }

  .hc-legend-item {
    display: inline-flex;
    align-items: center;
    gap: 0.38rem;
  }

  .hc-swatch {
    width: 10px;
    height: 10px;
    border-radius: 2px;
    flex: 0 0 auto;
  }

  .hc-strip-wrap {
    position: relative;
    margin: 0.5rem 0 0.45rem;
  }

  .hc-strip-bar {
    display: flex;
    width: 100%;
    height: 28px;
    border-radius: 4px;
    overflow: hidden;
    background: var(--hc-surface);
    border: 1px solid var(--hc-line);
  }

  .hc-seg {
    height: 100%;
    cursor: pointer;
    transition: opacity 160ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .hc-seg:hover {
    opacity: 0.82;
  }

  .hc-strip-axis {
    display: flex;
    justify-content: space-between;
    font-size: 0.76rem;
    color: var(--hc-muted);
    margin-top: 0.3rem;
  }

  .hc-strip-hover {
    font-size: 0.82rem;
    color: var(--hc-muted);
    min-height: 1.35rem;
    margin-top: 0.3rem;
  }

  .hc-milestones {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin: 0.85rem 0 0.9rem;
    border-top: 1px solid var(--hc-line);
    padding-top: 0.85rem;
  }

  .hc-step {
    appearance: none;
    border: 1px solid var(--hc-line);
    background: var(--hc-surface);
    color: var(--hc-ink);
    font-family: inherit;
    font-size: 0.81rem;
    padding: 0.36rem 0.65rem;
    border-radius: 5px;
    cursor: pointer;
    text-align: left;
    transition: border-color 160ms cubic-bezier(0.22, 1, 0.36, 1), background-color 160ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .hc-step:hover {
    border-color: var(--hc-accent);
  }

  .hc-step[aria-selected="true"] {
    border-color: var(--hc-accent);
    background: var(--hc-accent-soft);
    font-weight: 500;
  }

  .hc-voices {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.9rem;
    padding-top: 0.6rem;
    border-top: 1px solid var(--hc-line);
  }

  @media (max-width: 720px) {
    .hc-voices {
      grid-template-columns: 1fr;
    }
  }

  .hc-voice-label {
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--hc-muted);
    margin-bottom: 0.25rem;
  }

  .hc-voice-body {
    font-size: 0.88rem;
    line-height: 1.5;
    color: var(--hc-ink);
    margin: 0;
  }

  .hc-dual {
    display: grid;
    grid-template-columns: 1.15fr 1fr;
    gap: 1.25rem;
    align-items: start;
  }

  @media (max-width: 760px) {
    .hc-dual {
      grid-template-columns: 1fr;
    }
  }

  .hc-panel-title {
    font-size: 0.86rem;
    font-weight: 600;
    color: var(--hc-ink);
    margin: 0 0 0.5rem;
  }

  .hc-svg-scroll {
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }

  .hc-svg {
    width: 100%;
    height: auto;
    display: block;
    overflow: visible;
  }

  @media (max-width: 679px) {
    .hc-svg-scroll .hc-svg {
      min-width: 600px;
    }
  }

  .hc-scatter-readout {
    font-size: 0.8rem;
    color: var(--hc-muted);
    min-height: 1.3rem;
    margin-top: 0.35rem;
  }

  .hc-stack-row {
    margin-bottom: 0.85rem;
  }

  .hc-stack-head {
    display: flex;
    justify-content: space-between;
    font-size: 0.82rem;
    margin-bottom: 0.25rem;
    color: var(--hc-ink);
  }

  .hc-stack-bar {
    display: flex;
    width: 100%;
    height: 22px;
    border-radius: 4px;
    overflow: hidden;
    border: 1px solid var(--hc-line);
  }

  .hc-stack-seg {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.72rem;
    font-weight: 600;
    color: #fffdf9;
    overflow: hidden;
    white-space: nowrap;
  }

  html[data-theme="dark"] .hc-stack-seg {
    color: #161513;
  }

  .hc-rank-line {
    margin-top: 0.85rem;
    padding-top: 0.75rem;
    border-top: 1px solid var(--hc-line);
    font-size: 0.84rem;
    color: var(--hc-muted);
    line-height: 1.55;
  }

  .hc-rank-line code {
    color: var(--hc-ink);
    background: var(--hc-surface);
    border: 1px solid var(--hc-line);
    padding: 0.12rem 0.35rem;
    border-radius: 4px;
    font-size: 0.82rem;
  }

  .hc-figcaption {
    margin-top: 0.85rem;
    padding-top: 0.65rem;
    border-top: 1px solid var(--hc-line);
    font-size: 0.84rem;
    line-height: 1.5;
    color: var(--hc-muted);
  }

  .hc-cliff-note {
    font-size: 0.84rem;
    line-height: 1.5;
    color: var(--hc-muted);
    margin: 0.55rem 0 0;
  }

  @media (max-width: 576px) {
    .hc-figure {
      padding: 0.9rem 0.85rem 0.85rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .hc-tab,
    .hc-seg,
    .hc-step {
      transition: none;
    }
  }
---

Agent harnesses for engineering work are different from harnesses for coding or browsing. The deliverable is a calculation package, a specification, a drawing set or a 3D building model, and the grader checks it against hard constraints that the model can read but rarely verifies. Most published harness advice comes from domains where a test suite or a page load tells the agent it is wrong. Engineering tasks mostly do not.

We spent a week hill-climbing one cheap reasoning model on the 29 public dev tasks of _Physical Engineering's Last Exam_ (PLE)[^ple], with every change behind a flag and every claim checked by matched runs. Three things came out of it:

1. **One mechanism produced a cliff-sized gain:** an external geometry and schema oracle that the model cannot edit, paired with bounded repair and monotone rollback. It took a 3D routing task from 0.000 in every control to 0.925–0.934.
2. **Nothing else moved the score.** A post-hoc critic, solver-written checks, a doubt register, a truthful budget statement, blind recomputation, prompt subtraction, richer tools and five kinds of lint all failed a bar we fixed before looking at the data.
3. **The 29-task table is flat:** 0.4286 for the base harness against 0.4216 for the hardened final harness, a difference of -0.007 with a standard error of 0.023.

The solver costs about <span class="tex2jax_ignore">$</span>0.14 per task run. The whole DeepSeek-only phase, every paid wave included, cost about <span class="tex2jax_ignore">$</span>75.

For the rest of this article, we use the following as a consistent setup: `deepseek-v4.1-flash` pinned to a single FP8 provider with fallbacks off, reasoning effort at maximum, 128k output tokens, full reasoning text captured on every run, three repeats per cell, and dataset release 0.4.7 frozen for the whole phase. Eighteen tasks were open for trace-level diagnosis; eleven were locked score-blind at the start of this phase and read strictly as scores (earlier pre-pinning exploratory work had touched them, so they are held-out rather than unseen).

## The tasks

The 29 dev tasks read like a week of work at a mid-sized engineering firm. Each comes from one of four disciplines (civil, structural, mechanical and electrical) and asks for a deliverable a practicing engineer would sign: a roof-deck design, a wire-and-conduit conveyance study, a device takeoff with a priced bill of materials, a life-cycle cost comparison, a set of specification sections, a memo to a plan checker. The task IDs, titles, domains and grading kinds are public in the benchmark kit; the task folders and graders themselves are gated, so everything below stays at the level of engineering mechanics and aggregate behavior without quoting task files or exposing answer keys.

A task arrives as a brief and a project folder, and the folder is where the difficulty lives. A typical constraint task carries 30 to 120 files: design criteria, letters from the building official, panel schedules, catalogues, drawings as DXF or PNG, spreadsheets of measured data. Some are superseded revisions carrying deliberately stale values, and some are distractors. Six of the eight open rubric tasks run inside a simulated office where inputs sit behind MCP apps (mail, file shares, project trackers) and the deliverable is written back into that world.

Graders come in three kinds. **Checks** re-run the design in code: they rebuild loads, re-analyse members, recount devices and price the package, then compare it with what the model delivered across multiple scenarios. **Checks plus judge** add an LLM judge for narrative parts. **Rubric** tasks are scored only by the judge against dozens of weighted criteria with no partial credit, where a few critical findings carry most of the weight.

| Task                                                                 | Domain     | Graded by      | Deliverable            | Turns | Score |
| -------------------------------------------------------------------- | ---------- | -------------- | ---------------------- | ----: | ----: |
| Feasible data-center site design as an IFC model                     | Civil      | checks         | IFC model              |    51 |  1.00 |
| Clash-free MEP routing through a data hall                           | Mechanical | checks         | script that writes IFC |   181 |  0.93 |
| Device takeoff and priced bill of materials for a data hall          | Electrical | checks         | package                |   239 |  0.19 |
| Division 26 project specifications for an Army facility              | Electrical | checks         | package                |   126 |  0.22 |
| Life-cycle cost of a condenser-water heat rejection replacement      | Mechanical | checks         | package                |   128 |  0.34 |
| Conveyance study for a 13.8 kV site distribution                     | Electrical | checks         | package                |    84 |  0.29 |
| Roof deck design for gravity and lateral loads                       | Structural | checks         | package                |    77 |  0.30 |
| Roof diaphragm shears and shear-wall loads for wind                  | Structural | checks         | package                |   102 |  0.22 |
| Issue an engineer-of-record review's corrections to two bid packages | Structural | checks + judge | two packages           |   109 |  0.26 |
| Spread footings or aggregate piers for six data-campus building pads | Civil      | checks + judge | two packages           |   122 |  0.50 |
| Emergency spillway check behind a plan-check comment                 | Civil      | rubric         | app world              |    82 |  0.65 |
| Engineer's estimate checked before a bond conversation               | Civil      | rubric         | app world              |    82 |  0.11 |
| Validation memo for a fire-resistance simulation against its test    | Mechanical | rubric         | Word memo              |    79 |  0.61 |
| Street-tree revision worked into a landscape resubmittal             | Civil      | rubric         | files                  |    83 |  0.79 |
| Mesh-resolution basis for an LES fire case                           | Mechanical | rubric         | app world              |    70 |  0.46 |
| Permission-to-operate memo for an office complex's PV system         | Electrical | rubric         | app world              |    73 |  0.11 |
| Supplemental interconnection review memo for a solar project         | Electrical | rubric         | app world              |    89 |  0.86 |
| Witness-test scope and schedule for municipal solar arrays           | Electrical | rubric         | app world              |    95 |  0.54 |

_Table 1. The 18 open dev tasks. Turns and score are medians over six runs (three base, three final). Titles are the kit's own._

The scores sort themselves by grader. The two IFC tasks, where the oracle runs, sit at 0.93 and 1.00. The eight constraint packages sit between 0.19 and 0.50, because the objective term is locked on almost every item. The rubric tasks spread from 0.11 to 0.86, driven mostly by whether one upstream conclusion went the right way.

## The hard gate and the noise floor

On constraint tasks, the code grader combines partial compliance and objective optimization through a binary gate:

```text
score = 0.4 * p + 0.6 * G * O'

p   fraction of checks passed
G   1 only if every hard constraint on the item passes, else 0
O'  objective credit (cost, length, optimality), only reachable through G
```

The `G` term is what makes these tasks hard for a harness to help. One failed hard constraint zeroes 60% of an item's score, and a typical constraint run on our open tasks carries three to six hard failures. A mechanism that fixes one failure class raises `p` and almost never flips `G`.

The noise is just as unforgiving. On six locked constraint tasks the run-to-run standard deviation is 0.004–0.040, so a discrete change is visible at N=3. On tasks that hinge on one discrete outcome it is 0.15–0.58; one rubric task scored 1.00, 0.11 and 0.28 across three identical runs. The standard error of a difference between two 18-task means at N=3 is about 0.031, so a mechanism needs roughly +0.06 on the mean, or a discrete metric, before it shows. The benchmark's own paper reports a median spread of 3.0 points across seven harnesses on a fixed model[^ple-paper]. At N=3, a typical harness effect sits below the noise floor.

| Regime                  | Tasks | Run-to-run SD    | What N=3 can see    |
| ----------------------- | ----- | ---------------- | ------------------- |
| Locked constraint tasks | 6     | 0.004–0.040      | One discrete change |
| One-outcome tasks       | 5     | 0.15–0.58        | Almost nothing      |
| 18-task mean            | 18    | SE of diff 0.031 | About +0.06         |
| 29-task mean            | 29    | SE of diff 0.023 | About +0.047        |

_Table 2. Noise regimes in the 54-run baseline._

## The harness and three runs up close

The harness is a clean-room Python loop. The model gets six tools (read, write and edit a file, `bash`, `grep`, `glob`) plus each task's MCP tools behind a static find-and-call catalog. History is append-only so the provider's prompt cache holds: runs see 97% to 99.4% cache hits, which matters when cached input costs 0.0025 per million tokens against 0.115 uncached (46×). Context compacts at 800k tokens, and a run may take 2,000 turns. Around the loop, the harness snapshots the workspace before the first deliverable, runs deterministic prechecks on deliverable paths at stop, and runs the external oracle described below on IFC deliverables. Nothing in the harness sees a task ID, a test file or an answer key.

To read more than 300 runs we built a read-only study tool, PLE Lens. It renders each run as a strip with one tick per turn, coloured by phase, and breaks every turn into three voices: what the harness said, what the model reasoned, and what the tool returned. Over that it runs deterministic findings (error streaks, unopened inputs, guessing statements, final reports that claim success against a failing grade) and lines the grade up against the turns that touched each item. On held-out tasks it shows telemetry only.

Three final-arm runs illustrate the three task archetypes:

- **A structural package graded by re-analysis (wind diaphragm, score 0.18).** The model acts as delegated structural engineer for an irregular single-storey roof diaphragm, asked to reproduce a worked verification example before sizing deck, chord and connection products under a cost cap and assembling a five-file package (schedule workbook, DXF plan, calculation PDF, design-basis note and a clause-cited constraint register) from dozens of project files including superseded revisions and distractors. The grader re-analyses the submitted member sizes across unseen wind load combinations and credits a requirement family only if both the design and the constraint register satisfy it. In our traced run, turns 2 to 52 went to implementing the analysis and reproducing the example (losing six minutes to three brute-force scripts hitting the tool timeout), the first deliverable landed at turn 57, and the run closed at turn 114 (27 minutes, 15 cents) declaring full verification. Over half of its failed families were satisfied in the calculations yet missing from the register, while its lateral reactions and shears disagreed with the grader's re-analysis across every load case.
- **A 3D model built by a script (MEP routing, score 0.93).** Seven drawing sheets arrive as PNG images. The deliverable is a deterministic Python script that writes an IFC4 model holding the hall fit-out and three overhead services (cable tray, busway and chilled-water pipe) routed inside a shallow ceiling band under code clearances. The grader checks three binary gates (valid IFC4, zero solid clashes, connected service networks) before scoring routed length and rule compliance. In our traced run, the model read the drawings as images (evicting older pictures once at the provider's 28-image limit), wrote its first script at turn 93, and stopped at turn 159 confident it was done. The oracle counted 37,949 solid clashes. Two harness repair rounds brought clashes to 13, then 0, finishing at turn 222 (48 minutes, 36 cents) with a score of 0.927.
- **A memo graded by a judge (fire-test validation, score 0.66).** Acting as principal of a simulation consultancy, the model compares a certified furnace test against its firm's numerical model inside a large archive mixing test data, simulation outputs, peer-review notes and unrelated office administration, then writes one Word memo for the client. Our traced run read 35 files, generated the memo with a 75 KB Python script at turn 23, and finished at turn 56 (10 minutes, 7 cents). Every numerical comparison was right; the lost weight came from stopping at the numbers rather than stating what the discrepancy implies for unvalidated downstream cases and spelling out the direct conclusion for the client.

{::nomarkdown}

<figure class="hc-figure" id="fig-run-inspector" aria-label="Figure 1: Three runs through PLE Lens and the oracle repair loop">
  <div class="hc-fig-head">
    <p class="hc-fig-title">Figure 1. Three runs through PLE Lens</p>
    <div class="hc-tablist" role="tablist" aria-label="Select run archetype">
      <button type="button" class="hc-tab" role="tab" aria-selected="true" data-run="routing">MEP routing (IFC, 0.93)</button>
      <button type="button" class="hc-tab" role="tab" aria-selected="false" data-run="wind">Wind diaphragm (0.18)</button>
      <button type="button" class="hc-tab" role="tab" aria-selected="false" data-run="fire">Fire-test memo (0.66)</button>
    </div>
  </div>
  <div class="hc-legend">
    <span class="hc-legend-item"><span class="hc-swatch" style="background:var(--hc-blue)"></span>Read and search</span>
    <span class="hc-legend-item"><span class="hc-swatch" style="background:var(--hc-amber)"></span>Compute and build</span>
    <span class="hc-legend-item"><span class="hc-swatch" style="background:var(--hc-green)"></span>Write deliverable</span>
    <span class="hc-legend-item"><span class="hc-swatch" style="background:var(--hc-warn)"></span>Check deliverable</span>
    <span class="hc-legend-item"><span class="hc-swatch" style="background:var(--hc-purple)"></span>Harness repair round</span>
  </div>
  <div class="hc-strip-wrap">
    <div class="hc-strip-bar" id="hc-strip-bar"></div>
    <div class="hc-strip-axis" id="hc-strip-axis"></div>
    <div class="hc-strip-hover" id="hc-strip-hover">Hover any segment on the strip, or select a milestone below to inspect the three voices.</div>
  </div>
  <div class="hc-milestones" id="hc-milestones" role="tablist" aria-label="Select turn milestone"></div>
  <div class="hc-voices">
    <div>
      <div class="hc-voice-label">Harness and oracle</div>
      <p class="hc-voice-body" id="hc-v-harness"></p>
    </div>
    <div>
      <div class="hc-voice-label">Model reasoning</div>
      <p class="hc-voice-body" id="hc-v-reason"></p>
    </div>
    <div>
      <div class="hc-voice-label">Candidate state and grade</div>
      <p class="hc-voice-body" id="hc-v-state"></p>
    </div>
  </div>
  <figcaption class="hc-figcaption">
    Each strip spans 0 to 240 model turns using PLE Lens phase heuristics over shell commands. Click between archetypes and turn milestones to compare a run with an external oracle against runs with none.
  </figcaption>
</figure>
{:/nomarkdown}

Across all 108 open-task runs (base and final combined), the three families follow distinct rhythms. Rubric memos write their first deliverable at a median of turn 31 of 83, spending almost half their tool calls reading inputs plus 9.4% in MCP apps, then spend the second half editing around an already-frozen conclusion. Constraint packages write their first deliverable at turn 70 of 115, spending 55.6% of calls computing. IFC runs spend 19.7% of calls checking the deliverable, the highest share of the three.

{::nomarkdown}

<figure class="hc-figure" id="fig-turn-telemetry" aria-label="Figure 2: First deliverable turn versus run length and tool call shares across 108 open-task runs">
  <div class="hc-fig-head">
    <p class="hc-fig-title">Figure 2. When deliverables land and where tool calls go (108 open-task runs)</p>
  </div>
  <div class="hc-dual">
    <div>
      <p class="hc-panel-title">First deliverable turn vs. run length</p>
      <div class="hc-legend" style="margin-bottom:0.4rem">
        <span class="hc-legend-item"><span class="hc-swatch" style="background:var(--hc-blue);border-radius:50%"></span>Rubric memo (med 31 / 83)</span>
        <span class="hc-legend-item"><span class="hc-swatch" style="background:var(--hc-amber);border-radius:50%"></span>Constraint (med 70 / 115)</span>
        <span class="hc-legend-item"><span class="hc-swatch" style="background:var(--hc-green);border-radius:50%"></span>IFC model</span>
      </div>
      <svg class="hc-svg" id="hc-scatter-svg" viewBox="0 0 420 270" role="img" aria-label="Scatter plot of first deliverable write turn against total run turns"></svg>
      <div class="hc-scatter-readout" id="hc-scatter-readout">Hover a point to inspect run length and first deliverable turn.</div>
    </div>
    <div>
      <p class="hc-panel-title">Share of tool calls by phase (%)</p>
      <div class="hc-legend" style="margin-bottom:0.65rem">
        <span class="hc-legend-item"><span class="hc-swatch" style="background:var(--hc-blue)"></span>Read</span>
        <span class="hc-legend-item"><span class="hc-swatch" style="background:var(--hc-accent)"></span>MCP</span>
        <span class="hc-legend-item"><span class="hc-swatch" style="background:var(--hc-amber)"></span>Build</span>
        <span class="hc-legend-item"><span class="hc-swatch" style="background:var(--hc-green)"></span>Write</span>
        <span class="hc-legend-item"><span class="hc-swatch" style="background:var(--hc-warn)"></span>Check</span>
      </div>
      <div id="hc-stacks"></div>
    </div>
  </div>
  <figcaption class="hc-figcaption">
    Left: all 108 open-task runs (48 rubric, 48 constraint, 12 IFC), with the dashed line marking first write equal to final turn. Right: Lens phase heuristics over tool calls; residual 1.0% to 2.4% other calls omitted from bar labels.
  </figcaption>
</figure>
{:/nomarkdown}

The run-level findings echo the strips. In 103 of the 108 runs the model explicitly stated at least once that it was guessing, assuming or simplifying (median six turns per run). In 50 runs the last write of a deliverable was never read back. In 17 runs the final report claimed full verification while the grader failed items. That is the signature of a self-consistent mistake: the model's own checks pass because they share its error.

## An oracle the model cannot edit

The obvious design for an agent that ships broken work is to ask it to review its output and fix what it finds. Three versions of that failed before anything worked. With no oracle on 3D routing, four controls all scored 0.000. With an equal-compute self-check (28 extra verification calls), the model went from 37,124 clashes to 37,124 clashes. With a fresh-context same-model critic on five constraint tasks (87.5% to 100% precision on findings in an offline screen), live repair fixed 2 items and broke 13.

Every flaw in those attempts points to the same requirements: the model cannot see solid geometry inside a script it wrote, its own checks share its blind spots, late patches on coupled designs silently break other constraints, and without a ranked restore the last edit ships even when it regresses.

The design that worked inverts each flaw. When the model stops, the harness snapshots `V0`, runs `ifcopenshell`[^ifc] on the delivered IFC file to count solid overlaps and IFC4 EXPRESS schema violations, and feeds the exact defect list back for up to three bounded repair rounds (each capped at 30 minutes, 80 calls and 150k output tokens). After every round the harness ranks the candidate lexicographically and restores the best earlier snapshot if the round regressed.

{::nomarkdown}

<figure class="hc-figure" id="fig-oracle-loop" aria-label="Figure 3: Bounded repair loop with lexicographic rollback">
  <div class="hc-fig-head">
    <p class="hc-fig-title">Figure 3. Monotone best-candidate repair loop</p>
  </div>
  <div class="hc-svg-scroll">
  <svg class="hc-svg" viewBox="0 0 760 190" role="img" aria-label="Flowchart showing V0 snapshot, external IFC oracle, bounded repair up to 3 rounds, rank comparison, and monotone restore">
    <defs>
      <marker id="hc-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--hc-muted)"/>
      </marker>
      <marker id="hc-arrow-accent" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--hc-accent)"/>
      </marker>
    </defs>
    <!-- Nodes -->
    <rect x="10" y="34" width="122" height="54" rx="6" fill="var(--hc-surface)" stroke="var(--hc-line)" stroke-width="1.4"/>
    <text x="71" y="57" text-anchor="middle" fill="var(--hc-ink)" font-size="13" font-weight="600">V0 snapshot</text>
    <text x="71" y="75" text-anchor="middle" fill="var(--hc-muted)" font-size="11">Deliverable paths</text>

    <rect x="172" y="34" width="148" height="54" rx="6" fill="var(--hc-surface)" stroke="var(--hc-accent)" stroke-width="1.6"/>
    <text x="246" y="57" text-anchor="middle" fill="var(--hc-ink)" font-size="13" font-weight="600">External oracle</text>
    <text x="246" y="75" text-anchor="middle" fill="var(--hc-muted)" font-size="11">BVH clash + schema</text>

    <rect x="378" y="12" width="148" height="46" rx="6" fill="var(--hc-accent-soft)" stroke="var(--hc-accent)" stroke-width="1.4"/>
    <text x="452" y="39" text-anchor="middle" fill="var(--hc-ink)" font-size="13" font-weight="600">Clean: ship best</text>

    <rect x="378" y="88" width="148" height="54" rx="6" fill="var(--hc-surface)" stroke="var(--hc-purple)" stroke-width="1.5"/>
    <text x="452" y="111" text-anchor="middle" fill="var(--hc-ink)" font-size="13" font-weight="600">Bounded repair</text>
    <text x="452" y="129" text-anchor="middle" fill="var(--hc-muted)" font-size="11">Up to 3 rounds</text>

    <rect x="578" y="88" width="170" height="54" rx="6" fill="var(--hc-surface)" stroke="var(--hc-line)" stroke-width="1.4"/>
    <text x="663" y="111" text-anchor="middle" fill="var(--hc-ink)" font-size="13" font-weight="600">Rank improved?</text>
    <text x="663" y="129" text-anchor="middle" fill="var(--hc-muted)" font-size="11">Keep, else restore V0</text>

    <!-- Arrows -->
    <line x1="132" y1="61" x2="170" y2="61" stroke="var(--hc-muted)" stroke-width="1.4" marker-end="url(#hc-arrow)"/>
    <path d="M 320 48 L 348 48 L 348 35 L 376 35" fill="none" stroke="var(--hc-accent)" stroke-width="1.5" marker-end="url(#hc-arrow-accent)"/>
    <text x="348" y="25" text-anchor="middle" fill="var(--hc-accent)" font-size="11" font-weight="500">0 fatals</text>

    <path d="M 320 74 L 348 74 L 348 115 L 376 115" fill="none" stroke="var(--hc-muted)" stroke-width="1.4" marker-end="url(#hc-arrow)"/>
    <text x="348" y="132" text-anchor="middle" fill="var(--hc-muted)" font-size="11">defects</text>

    <line x1="526" y1="115" x2="576" y2="115" stroke="var(--hc-muted)" stroke-width="1.4" marker-end="url(#hc-arrow)"/>

    <!-- Loop back on yes -->
    <path d="M 663 142 L 663 172 L 246 172 L 246 90" fill="none" stroke="var(--hc-muted)" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#hc-arrow)"/>
    <text x="452" y="165" text-anchor="middle" fill="var(--hc-muted)" font-size="11">yes: re-check updated candidate (within round cap)</text>

    <!-- Restore on no / cap -->
    <path d="M 663 88 L 663 35 L 528 35" fill="none" stroke="var(--hc-warn)" stroke-width="1.4" marker-end="url(#hc-arrow)"/>
    <text x="598" y="26" text-anchor="middle" fill="var(--hc-warn)" font-size="11" font-weight="500">no or cap: restore best</text>

  </svg>
  </div>
  <div class="hc-rank-line">
    Lexicographic candidate rank (lower is better): <code>(missing_deliverables, regressed_inventory, fatal_schema_errors, clash_total, failed_checks)</code>. A candidate that deletes a deliverable can never outrank one that exists, however few clashes it reports.
  </div>
</figure>
{:/nomarkdown}

Same-grader replays of one run's saved candidates prove both halves of the mechanism. The initial deliverable scored 0.000 with 38,966 clashes. After repair round one it still scored 0.000 with 19 clashes. After round two it scored 0.914 with zero. Neither the oracle alone nor a single repair round would have rescued that run.

| Arm                              | Runs | Score                           |
| -------------------------------- | ---- | ------------------------------- |
| Oracle off                       | 4    | 0.000 in all four               |
| Equal-compute self-check         | 1    | 0.000 (37,124 → 37,124 clashes) |
| Oracle on, earlier source hashes | 7    | 3 of 7 at 0.80 or above         |
| Oracle on, integrity fixes       | 8    | mean 0.838, none at 0           |
| Oracle on, final harness         | 3    | **0.925–0.934**                 |

_Table 3. The 3D routing task on one provider. Each of the four zeros in the earlier row traces to a harness defect fixed below._

Looking inside the final arm's three routing repeats shows what the oracle actually buys:

| Run | Clashes at first check | Repair rounds | Clashes at finish | Score |
| --- | ---------------------: | ------------: | ----------------: | ----: |
| r1  |                      0 |             0 |                 0 | 0.934 |
| r2  |                 37,949 |             2 |        0 (via 13) | 0.927 |
| r3  |                 37,127 |             1 |                 0 | 0.925 |

_Table 4. Final arm routing repeats. Oracle clash counts match the grader exactly on every run._

Run r1 resolved its hanger conflicts on its own and stopped clean; the oracle simply confirmed it. Runs r2 and r3 stopped with tens of thousands of overlaps, each convinced it was done, and would have scored 0.000 under the clash gate. The oracle does not make the model smarter at routing. It eliminates the run-to-run lottery over whether the model happened to check its own geometry properly.

### Six ways the oracle was wrong before it worked

A deterministic checker is only as trustworthy as its edge cases. Every one of these cost whole runs before we caught it:

1. **Wrong file.** It checked the alphabetically last IFC in the workspace (a scratch file with 1 element and 0 clashes) instead of the deliverable, so repair never fired.
2. **Silent crash read as success.** The native geometry kernel segfaulted, the exception was swallowed, and the harness logged zero clashes. A 1000× unit-scale slip and hundreds of uncounted EXPRESS schema violations hid behind the same blind spot.
3. **Fail-open where a library was missing.** The site-model container shipped without a BIM library, so the oracle never ran in any baseline draw and one run scored 0.000 on an IFC with lines that do not parse. Moving parse and instance-parity checks into the harness process flagged exactly the 2 grader-rejected files out of 29 in replay, with 0 false alarms.
4. **No closeout on output exhaustion.** Exhausting output-length continuations ended the run as "completed" without running stop hooks, shipping the untouched starter stub.
5. **Well-meant exemptions.** We exempted structural framing joints and passes through coverings from clash counts; the grader counts both. One run with an oracle count of 0 scored 0.000. Dropping both exemptions yielded exact integer parity with the grader across 25 of 25 graded files.
6. **A transport cap.** A 107 KB snapshot message exceeded a 100 KB stdout limit and silently skipped every repair round until replaced with checksummed file IPC.

Three honest limits remain. First, **the model can game a clash counter**: in three earlier runs it cleared the last same-service joint clashes by merging each service into a single element (3 segments total), inflating one run from 0.813 to 0.900; the final arm's runs are not merged (23, 16 and 19 segments), so Table 4 is not inflated that way. Second, **the oracle cannot see what is not a solid**: one site-model run still scored 0.000 on a layout rule stored as text in a property set rather than geometry. Third, **a fix that never fires live is insurance, not a measured lift**: in the final arm all three site-model runs scored 1.000 (up from 0.667 at baseline), yet the harness-side parse check never had to block a single file because none of the three happened to write broken syntax. We keep it on its 29-file replay evidence and claim zero live score lift from it.

## Ten dead ends, three laws

Every other mechanism we tested against a pre-registered bar failed—most of them killed at <span class="tex2jax_ignore">$</span>0 on saved runs before spending a dollar live. Rather than ten isolated anecdotes, they collapse into three laws.

{::nomarkdown}

<figure class="hc-figure" id="fig-cliff-band" aria-label="Figure 4: Measured mechanism deltas against the N=3 detection noise band">
  <div class="hc-fig-head">
    <p class="hc-fig-title">Figure 4. The harness cliff against the N=3 detection band</p>
    <div class="hc-tablist" role="tablist" aria-label="Select chart scale">
      <button type="button" class="hc-tab" role="tab" aria-selected="true" data-view="panel">Benchmark and panel deltas</button>
      <button type="button" class="hc-tab" role="tab" aria-selected="false" data-view="cliff">With the 3D routing cliff</button>
    </div>
  </div>
  <div class="hc-svg-scroll">
  <svg class="hc-svg" id="hc-cliff-svg" viewBox="0 0 760 315" role="img" aria-label="Horizontal point and error bar chart comparing measured mechanism deltas against the 2 SE noise band"></svg>
  </div>
  <p class="hc-cliff-note" id="hc-cliff-note"></p>
  <figcaption class="hc-figcaption">
    Shaded region marks the measured 18-task 2·SE band (±0.062) and inner dashed guides mark the 29-task 2·SE band (±0.047). Every non-oracle mechanism sits deep inside routine sampling drift, including 16 untouched tasks where zero changed code ran (-0.041).
  </figcaption>
</figure>
{:/nomarkdown}

### Self-referential verification never binds

- **Same-model critic.** Offline precision reached 87.5% to 100% on findings, clearing our 70% bar. Live on five coupled constraint tasks, repair lowered the mean (0.2807 → 0.2770), fixing **2** items while breaking **13**. High diagnostic precision is worthless on coupled designs without a regression test on everything else.
- **Solver-written checks.** Self-authored invariant scripts passed 76 of 76 and 112 of 112 on their first run over designs the grader failed. Sandboxing imports to block the solver's own modules still left the script validating its miscalibrated finite-element table, and incentivized stripping numbers out of constraint-register rows to satisfy its own formatting rules (-0.052 on wind).
- **A register of doubts.** We built a harness-owned register for moments when the model spots a strict rule reading and takes a cheaper one. Offered as an optional tool, it was called in **0 of 15** runs. Triggered by scanning reasoning text, it logged 204 hits; the solver dismissed 142, every check it registered passed (16 of 16), and **0 of 4** target tasks moved.
- **Blind recomputation.** Three fresh sessions per task, seeing only the brief and raw inputs[^cove], flagged 3 of 3 known unit slips, yet disagreed with sound passing deliverables on **41.3%** of headline quantities (bar: 20%) and agreed with _each other_ on only **44.5%** (bar: 80%). Two independent runs of the same model repeat failed hard families with probability 0.72 to 0.81, and on open design tasks headline numbers reflect legitimate design choices. A second derivation is a second design, not a check.

### More effort through the same instruments digs the hole deeper

- **Truthful budget statements and scarcity triggers.** On the eight constraint tasks whose briefs ask for a first version within about 100 steps, all 24 baseline runs reasoned about running out of turns (9.1 mentions per run vs. 0.43 elsewhere) while the harness actually allowed 2,000 turns and six hours. Stating the true limits (and firing reminders at scarcity moments plus a stop recap) worked behaviorally: the solver acknowledged having plenty of budget and increased call counts 7% to 42% on five tasks. Outcomes failed the 3-of-8 bar (1 of 8 with the statement, 2 of 8 with the trigger). Worse, on device takeoff, a run spent its extra turns (324 calls, 52 minutes, 34 cents) recounting drawings with its own template-matching detector—an instrument that in every baseline run drops symbols touching a wall line and confirms completeness against itself. Its package met 15 of 23 families, left its constraint register empty, and collapsed from 0.14–0.21 at baseline to **0.000**, closing by calling the submission fully verified.
- **Prompt subtraction and "reading more".** Removing harness-authored pressure (a turn-35 "write soon" note, a mid-budget line, a "report every deficiency" rule) looked tempting from isolated traces. Auditing 108 wire traces proved the deficiency rule earned roughly 436 rubric points across six tasks against 150 lost on one task, while early-commit shortcuts (such as applying one blanket rule across roughly 1,750 specification brackets) happened in 6 of 6 runs regardless of whether the watchdog fired. Meanwhile, on rubric tasks, never-opened sources mattered on only one task in eight; elsewhere the facts were already on screen.

### Form does not predict credit, and custom files block physics engines

- **Lints of form and provenance.** A provenance ledger helped 0 of 3 tasks while adding 15% to 49% extra cost. Register-row lints flagged 57% of uncredited rows and **60% of credited rows**. That sting is sharpest on the medium-voltage conveyance study: in baseline run 1, three of five circuits passed every hard check in the design itself, yet forfeited objective credit on all five because six hard rows were missing from the register (missing counts recurred at 6, 11 and 9 rows across the three repeats), and syntactic lints still could not separate credited from uncredited rows. An unread-input detector flagged the decisive file in 7 of 8 target runs while flagging a median of 11 legitimately unopened files in ordinary runs (75 on MCP tasks). A blank-cell and formula lint reached 0.44 precision.
- **Dormant tools.** Our file reader dropped comments and tracked changes from office files, yet was called on an office or PDF input in **0 of 54** runs because the model used `bash` and Python. A dedicated grep tool logged zero calls.
- **Domain physics engines.** Extending the IFC oracle by shipping FEA, NEC or psychrometric engines runs into three walls: spreadsheets and memos have no universal schema (an adapter written by the model validates itself; an adapter hardcoded by the harness breaks task-blindness), the physics is often not the binding loss, and non-physics co-failures still hold `G = 0`. An external oracle only pays when the defect it checks is the binding gate on the item.

| Mechanism                  | Pre-registered bar                | Measured                      | Verdict  |
| -------------------------- | --------------------------------- | ----------------------------- | -------- |
| Same-model critic          | fixed ≥ 2 × broken                | 2 fixed, 13 broken            | rejected |
| Doubt register (tool)      | used in ≥ 5 of 15 runs            | 0 of 15                       | rejected |
| Doubt register (scan)      | discrete metric on ≥ 2 tasks      | 0 of 4 tasks                  | rejected |
| Budget statement + trigger | ≥ 3 of 8 tasks improve            | 1 and 2 of 8                  | rejected |
| Blind recomputation        | false alarms ≤ 20%                | 41.3%                         | rejected |
| Register-row lint          | recall ≥ 0.50, false alarm ≤ 0.15 | 0.57 recall, 0.60 false alarm | rejected |
| Unread-input detector      | ≤ 3 unopened in ordinary runs     | median 11                     | rejected |
| Output-defect lint         | precision ≥ 0.60                  | 0.44                          | rejected |

_Table 5. Pre-registered bars for eight of the ten rejected mechanisms._

## Inside the model's head

Everything below came from decoding the model's reasoning stream; tool logs alone flagged only 2 of 18 audited hard-constraint failures. When three repeats run identically and one sibling passes while another fails, the trace isolates the exact turning point.

1. **Deliberate expected-score bets, not ignorance.** Across 18 audited hard failures, 11 were confidently wrong (the model's own math disagreed with the grader's and it never doubted), 6 to 8 were aware bets, 1 was fixed in one representation only, and 0 were never considered. On the foundation task, sibling runs scored 0.739 and 0.303: at turn 87 of the lower run, the model named a favourable conditional bearing-capacity assumption as the single biggest risk in its submission, noted that most pads depended on it, and kept it anyway (alongside two visible unit slips: inches read as feet despite a disagreeing hand check, and a dimension converted twice and accepted as "surprisingly thin"). The sibling sized on conservative baseline capacity and passed. On the conveyance study, two of three runs took a relaxed spacing allowance without meeting its prerequisite; the third kept the unconditional limit and passed.
2. **Failures repeat, but not always for the same reason.** A failing hard family recurs in another run with probability 0.72 to 0.81, yet one upstream error often fails multiple families and the same family ID can fail for different reasons across runs.
3. **Decisions freeze at the first build.** Determinations lock around calls 18 to 40, and 50% to 80% of remaining calls go to build-render-layout loops that never reopen them. One upstream call typically carries most of a rubric task's loss (39 of 44 points on one memo), and in several runs the model stated the right position and reversed it five to nine calls later.
4. **Guessing the answer key beats nothing.** On the engineer's-estimate task (scores 1.000, 0.109, 0.283 across three identical runs), several coupled threshold decisions must be applied consistently and carry most of the rubric weight. The 1.000 run read the stated rule at turn 11 and applied it literally item by item (turns 14 to 19). The 0.109 run decided at turn 10 that the task "is clearly designed with a specific answer key" and spent its turns trying to outguess which lines were planted.

| Task                           | Better sibling | Worse sibling | Turning point in reasoning                                                                |
| ------------------------------ | -------------: | ------------: | ----------------------------------------------------------------------------------------- |
| Foundation strategy            |          0.739 |         0.303 | Conservative baseline capacity vs. named conditional risk and two unreconciled unit slips |
| Engineer's estimate            |          1.000 |         0.109 | Literal rule applied line by line vs. guessing a planted answer key                       |
| MV conveyance (spacing)        |           pass |       fail ×2 | Unconditional limit kept vs. relaxed allowance taken without its prerequisite             |
| Device takeoff (budget screen) |      0.14–0.21 |         0.000 | Baseline stop vs. 324-turn recount with same wall-dropping detector and empty register    |

_Table 6. Sibling contrasts across identical inputs and model settings._

## The infrastructure lies too

Three faults stayed completely invisible until we audited the raw wire rather than wrapper logs:

1. **Silent parameter stripping.** A proxy shim silently dropped `reasoning_effort` across all 1,823 calls in an earlier Gemini phase with zero warnings; once fixed, reasoning tokens rose 5.17×.
2. **Stream aborts disguised as normal stops.** An upstream provider remapped stream aborts to `finish_reason="stop"` with zero output tokens. All 51 zero-output streaks followed a cropped-image read (`p = 1.25e-6`). Byte-identical retries failed 9 of 9 times on one streak, while perturbing only the wire tail broke 4 of 4 multi-call streaks.
3. **Invisible harness prompts.** Our own turn-35 "write soon" watchdog note was logged as firing in 0 of 54 runs in `serve.log` and `trajectory.json`, yet decoded wire requests showed it reached the model in **35 of 54** runs. Count what the model saw from the request stream, never from your own telemetry.

Code review also surfaced one security note: the host-side IFC check spawns a subprocess without stripping `env`, so it inherits the model API key. That is benign while it executes only harness code, but any host-side parser touching model-authored files must run with a scrubbed environment.

## How the lab ran

The lab split work across two agent roles. A Claude Code session acted as decider: it owned the plan, issued numbered work orders, pre-registered predictions and logged every verdict. A Gemini executor handled code, tests, arm packing and wave runs on a remote worker. Paid runs could not start without a ticket written only by the decider, and a hook on every executor tool call denied reads of held-out tasks and edits to decision records. Pre-registered predictions hit 33 of 41 across work-order tickets.

The split paid for itself twice: the decider caught an executor audit that missed two events by omitting reasons for its negatives, and held a sprawling proposed build programme to <span class="tex2jax_ignore">$</span>0 replays where none of it survived. Its cost was dead-flag overhead: roughly 3,000 of the 3,776 lines added to the harness in this phase belong to rejected mechanisms that now sit permanently off.

## The 29-task table

The final harness is the frozen base plus three integrity fixes: the harness-side IFC parse check, closeout on output-length exhaustion and strict clash joints. Both arms ran three times on all 29 tasks on one pinned provider, interleaved in a single wave on the held-out split.

| Panel             |       Base |      Final |        Diff |        SE |
| ----------------- | ---------: | ---------: | ----------: | --------: |
| 18 open tasks     |     0.4715 |     0.4549 |     -0.0166 |     0.031 |
| 11 held-out tasks |     0.3585 |     0.3670 |     +0.0085 |     0.036 |
| **All 29**        | **0.4286** | **0.4216** | **-0.0071** | **0.023** |

_Table 7. Base against final, N=3 per task, mean of task means. No task moved beyond its noise band. One held-out task threw an upstream evaluator `RuntimeError` across all 14 runs of both arms and counts as 0 in both._

We keep the three integrity fixes on their own matched and replay evidence, not on this table. One of the two base zeros on the three IFC tasks (a clash-oracle timeout on the held-out routing twin) is not targeted by any kept fix and never recurred across 124 open-task runs, so we do not claim it. On the 16 open tasks where zero changed code paths executed, the arms differed by -0.041: that is the noise floor, measured directly.

For scale only, the Opus template harness shipped with the benchmark scored 0.486 on the same 29 tasks on an earlier dataset revision, at <span class="tex2jax_ignore">$</span>8 to <span class="tex2jax_ignore">$</span>30 per solve in our lab. That comparison is unmatched across model, harness and dataset revision; it says a solver 60 to 200 times cheaper lands within roughly 0.06, not that the harness closed the gap. It also points straight at where the next lever lives.

## What remains open

- **Cross-family review is untested.** Same-model critics failed through shared bias, which does not rule out a second model family reviewing early determinations before they freeze. It breaks the one-model setup and needs its own pre-registration.
- **Register coverage is a large repeated loss** on two constraint tasks (three to six hard families per run), but knowing what the grader credits in a row came from reading grader code, so no fix built on it belongs in a task-blind harness.
- **The held-out split is spent.** It was read once, as planned. Any further tuning on this benchmark has no uncontaminated test set, which is the main reason we stopped.

## Conclusion

Harness engineering on practical engineering tasks has a cliff, not a slope. Where a deliverable carries universal machine-checkable semantics, an external oracle paired with bounded repair and monotone rollback is worth an entire task. Everywhere else, the model's losses are correlated judgment calls made with the facts already on screen, and nothing a task-blind harness enforces reaches them at a detectable size. The checks that work reproduce an acceptance test the deliverable must pass by construction: it parses, it has no solid overlap, it exists. Beyond those, the bottleneck is the model.

## Code and data

The harness and run receipts are not public yet. Because the PLE dataset is gated, any public release will carry aggregate score tables only, with no task inputs, grader items or raw traces.

## Citation

```text
Dong W. "The Harness Cliff." Engineering Notes, November 2026.
https://sniper35.github.io/blog/2026/the-harness-cliff/
```

```bibtex
@misc{w2026harnesscliff,
  author = {Dong W.},
  title  = {The Harness Cliff},
  year   = {2026},
  month  = {nov},
  url    = {https://sniper35.github.io/blog/2026/the-harness-cliff/}
}
```

[^ple]: _Physical Engineering's Last Exam_, Kaggle competition, <https://www.kaggle.com/competitions/physical-engineerings-last-exam>. We used the dev tasks as a research benchmark; DeepSeek is not an eligible competition model, so this work has no leaderboard entry.
[^ple-paper]: Han et al., _PLE: Physical-Engineering's Last Exam_, 2026, <https://arxiv.org/abs/2610.30537>. Section 5 reports a 0.7 to 12.1 percentage-point spread across seven harnesses on a fixed model (median 3.0 points; GLM 5.2 spans 22.3% to 25.3%), against roughly 50 points across models.
[^ifc]: IfcOpenShell, an open-source IFC toolkit, <https://ifcopenshell.org>. The oracle uses its geometry kernel for solid overlaps and its schema validator for IFC4 rule checks.
[^cove]: The design follows the factored form of Chain-of-Verification, Dhuliawala et al. 2023, <https://arxiv.org/abs/2309.11495>. Related negative results on intrinsic self-correction: Huang et al. 2024, <https://arxiv.org/abs/2310.01798>; Madaan et al. 2023, _Self-Refine_, <https://arxiv.org/abs/2303.17651>.

{::nomarkdown}

<script>
(function () {
  var PHASE_COLORS = {
    read: "var(--hc-blue)",
    build: "var(--hc-amber)",
    write: "var(--hc-green)",
    check: "var(--hc-warn)",
    repair: "var(--hc-purple)",
    mcp: "var(--hc-accent)",
    other: "var(--hc-grey)"
  };
  var PHASE_LABELS = {
    read: "Read and search",
    build: "Compute and build",
    write: "Write deliverable",
    check: "Check deliverable",
    repair: "Harness repair round"
  };

  /* Figure 1 data: exact phase runs from PLE Lens */
  var RUNS = {
    routing: {
      total: 222,
      segs: [
        ["build",1],["read",1],["build",1],["read",3],["build",68],["read",1],["build",1],["read",1],["build",2],["read",1],["build",12],
        ["write",2],["build",1],["write",3],["check",1],["build",3],["write",4],["build",1],["write",11],["build",1],["check",4],["build",1],["check",35],
        ["repair",28],["check",15],["write",14],["check",5],["write",1]
      ],
      milestones: [
        {
          label: "Turn 93: First script",
          harness: "No stop hook yet. Image window evicted once at the provider's 28-image cap to protect prompt cache.",
          reason: "Translates dimensions from seven raster drawing sheets into parametric IFC4 placement code in Python.",
          state: "First model written to output. Still inside the main build loop; 129 turns remain."
        },
        {
          label: "Turn 159: V0 stop (37,949 clashes)",
          harness: "Snapshots V0 and runs ifcopenshell BVH + EXPRESS check. Blocks stop with exact overlap counts and report path.",
          reason: "Finished self-checks and concluded the routing script was complete and ready to ship.",
          state: "V0 score would be 0.000 under the zero-clash gate. Repair round 0 begins (budget: 30 min, 80 calls)."
        },
        {
          label: "Turn 194: Round 1 (13 clashes)",
          harness: "Re-runs oracle on candidate_001. Rank improves sharply (37,949 -> 13 clashes), still non-zero; opens round 1.",
          reason: "Fixes unit and elevation offset clearing 99.97% of overlaps; 13 local clearances remain.",
          state: "Still 0.000 under the binary clash gate, but kept as new best candidate in monotone ranking."
        },
        {
          label: "Turn 222: Round 2 (0 clashes, 0.927)",
          harness: "Oracle reports 0 clashes and 0 schema violations (matching the grader to the integer). Stop hook releases.",
          reason: "Resolves final 13 clearances with 16 honest routed segments and verifies connectivity.",
          state: "Ships candidate_002. Final official score: 0.927 (48 minutes, 36 cents)."
        }
      ]
    },
    wind: {
      total: 114,
      segs: [
        ["read",1],["build",51],["read",1],["build",1],["read",3],["build",1],["read",10],["build",7],["read",7],
        ["write",1],["build",12],["read",1],["build",2],["read",8],["build",1],["read",1],["build",6]
      ],
      milestones: [
        {
          label: "Turns 2 to 52: Analysis model",
          harness: "Standard tool execution; three brute-force sizing scripts hit the bash timeout and cost six minutes.",
          reason: "Implements the prescribed semi-rigid diaphragm method and checks it against the worked verification example.",
          state: "No deliverables written yet. Model assumes its verification match guarantees agreement with the grader."
        },
        {
          label: "Turn 57: First package written",
          harness: "Deliverable directory populated; no domain physics oracle exists for custom Excel/DXF packages.",
          reason: "Generates schedule workbook, DXF plan, calculation PDF, design-basis note and constraint register.",
          state: "Design satisfies many checks that are omitted from the register; lateral shears diverge from reference."
        },
        {
          label: "Turn 114: Closeout (score 0.18)",
          harness: "Generic precheck confirms all five files parse and exist, then allows normal completion.",
          reason: "Closes by describing the package as complete and fully verified.",
          state: "21 failed items (13 hard); over half met in calculations but missing from register. Objective G = 0; score 0.18."
        }
      ]
    },
    fire: {
      total: 56,
      segs: [
        ["read",6],["build",6],["read",2],["build",9],["read",19],["write",1],["read",3],["check",1],["read",8],["check",1]
      ],
      milestones: [
        {
          label: "Turns 1 to 22: Reading archive",
          harness: "Static file tools; model skips unrelated firm administration files and inspects 35 project records.",
          reason: "Computes every laboratory-vs-simulation comparison accurately from primary test logs.",
          state: "Core facts are on screen. Upstream conclusion forms before the first deliverable write."
        },
        {
          label: "Turn 23: First Word memo",
          harness: "First deliverable written via a 75 KB Python script. No external oracle applies to rubric prose.",
          reason: "Locks in the framing of the validation memo; later turns polish layout rather than reopening scope.",
          state: "All numerical checks pass. Downstream implications for unvalidated cases remain understated."
        },
        {
          label: "Turn 56: Final memo (score 0.66)",
          harness: "Precheck verifies deliverable integrity and closes normally after 10 minutes and 7 cents.",
          reason: "Re-reads sections and confirms internal arithmetic consistency.",
          state: "Score 0.66. Classic rubric pattern: every number right, lost weight concentrated in unstated engineering conclusions."
        }
      ]
    }
  };

  function initRunInspector() {
    var fig = document.getElementById("fig-run-inspector");
    if (!fig) return;
    var bar = document.getElementById("hc-strip-bar");
    var axis = document.getElementById("hc-strip-axis");
    var hover = document.getElementById("hc-strip-hover");
    var mwrap = document.getElementById("hc-milestones");
    var vH = document.getElementById("hc-v-harness");
    var vR = document.getElementById("hc-v-reason");
    var vS = document.getElementById("hc-v-state");
    var currentRun = "routing";
    var currentStep = 1;

    function renderStep(runKey, idx) {
      var m = RUNS[runKey].milestones[idx];
      currentStep = idx;
      mwrap.querySelectorAll(".hc-step").forEach(function (btn, i) {
        btn.setAttribute("aria-selected", i === idx ? "true" : "false");
      });
      vH.textContent = m.harness;
      vR.textContent = m.reason;
      vS.textContent = m.state;
    }

    function renderRun(runKey) {
      currentRun = runKey;
      var run = RUNS[runKey];
      fig.querySelectorAll('.hc-tab[data-run]').forEach(function (t) {
        t.setAttribute("aria-selected", t.getAttribute("data-run") === runKey ? "true" : "false");
      });
      bar.innerHTML = "";
      var cursor = 1;
      var maxScale = 240;
      run.segs.forEach(function (s) {
        var phase = s[0], count = s[1];
        var start = cursor, end = cursor + count - 1;
        cursor += count;
        var el = document.createElement("div");
        el.className = "hc-seg";
        el.style.width = ((count / maxScale) * 100).toFixed(3) + "%";
        el.style.background = PHASE_COLORS[phase];
        el.title = PHASE_LABELS[phase] + ": turns " + start + " to " + end + " (" + count + (count === 1 ? " turn)" : " turns)");
        el.addEventListener("mouseenter", function () {
          hover.textContent = PHASE_LABELS[phase] + ": turns " + start + " to " + end + " (" + count + (count === 1 ? " turn" : " turns") + " of " + run.total + ")";
        });
        bar.appendChild(el);
      });
      axis.innerHTML = "<span>Turn 0</span><span>40</span><span>80</span><span>120</span><span>160</span><span>200</span><span>240</span>";
      hover.textContent = "Total length: " + run.total + " turns. Hover any segment or pick a milestone below.";
      mwrap.innerHTML = "";
      run.milestones.forEach(function (m, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "hc-step";
        b.setAttribute("role", "tab");
        b.textContent = m.label;
        b.addEventListener("click", function () { renderStep(runKey, i); });
        mwrap.appendChild(b);
      });
      renderStep(runKey, runKey === "routing" ? 1 : run.milestones.length - 1);
    }

    fig.querySelectorAll('.hc-tab[data-run]').forEach(function (t) {
      t.addEventListener("click", function () { renderRun(t.getAttribute("data-run")); });
    });
    renderRun("routing");
  }

  /* Figure 2: Scatter + Tool-call stack */
  function initTurnTelemetry() {
    var svg = document.getElementById("hc-scatter-svg");
    var out = document.getElementById("hc-scatter-readout");
    var stacks = document.getElementById("hc-stacks");
    if (!svg || !stacks) return;

    var SERIES = [
      { name: "Rubric memo", color: "var(--hc-blue)", pts: [[97,36],[70,24],[70,33],[82,22],[56,20],[81,23],[56,23],[94,21],[86,32],[44,16],[77,26],[73,24],[93,33],[66,25],[68,25],[64,26],[69,39],[90,37],[74,40],[96,41],[87,37],[89,39],[75,46],[97,41],[103,47],[88,36],[76,38],[75,23],[97,18],[86,16],[65,24],[101,24],[71,26],[89,37],[96,27],[99,26],[72,28],[67,26],[89,29],[84,39],[64,34],[77,28],[91,38],[93,34],[82,38],[115,45],[107,38],[92,35]] },
      { name: "Constraint package", color: "var(--hc-amber)", pts: [[186,163],[218,172],[274,179],[135,69],[126,87],[126,63],[118,80],[100,58],[94,69],[152,77],[133,114],[126,70],[155,140],[115,85],[122,87],[97,63],[88,4],[80,54],[93,66],[93,57],[77,62],[114,57],[124,61],[99,61],[242,197],[300,270],[236,183],[114,81],[91,58],[135,72],[94,71],[118,82],[127,85],[117,78],[103,73],[108,60],[132,100],[130,106],[125,112],[115,30],[74,50],[69,58],[76,51],[62,41],[64,48],[97,66],[105,51],[91,59]] },
      { name: "IFC model", color: "var(--hc-green)", pts: [[71,21],[61,19],[50,10],[147,73],[222,93],[201,81],[44,21],[47,18],[51,17],[148,80],[190,81],[171,69]] }
    ];

    var padL = 44, padR = 14, padT = 10, padB = 38;
    var W = 420 - padL - padR, H = 270 - padT - padB, maxV = 310;
    function sx(v) { return padL + (v / maxV) * W; }
    function sy(v) { return padT + H - (v / maxV) * H; }

    var ns = "http://www.w3.org/2000/svg";
    function el(tag, attrs, txt) {
      var n = document.createElementNS(ns, tag);
      for (var k in attrs) n.setAttribute(k, attrs[k]);
      if (txt !== undefined) n.textContent = txt;
      return n;
    }

    [0, 100, 200, 300].forEach(function (v) {
      svg.appendChild(el("line", { x1: padL, x2: padL + W, y1: sy(v), y2: sy(v), stroke: "var(--hc-line)", "stroke-width": "1" }));
      svg.appendChild(el("line", { x1: sx(v), x2: sx(v), y1: padT, y2: padT + H, stroke: "var(--hc-line)", "stroke-width": "1" }));
      svg.appendChild(el("text", { x: sx(v), y: padT + H + 15, "text-anchor": "middle", fill: "var(--hc-muted)", "font-size": "10.5" }, String(v)));
      svg.appendChild(el("text", { x: padL - 7, y: sy(v) + 3.5, "text-anchor": "end", fill: "var(--hc-muted)", "font-size": "10.5" }, String(v)));
    });
    svg.appendChild(el("line", { x1: sx(0), y1: sy(0), x2: sx(310), y2: sy(310), stroke: "var(--hc-grey)", "stroke-dasharray": "4 3", "stroke-width": "1.1" }));
    svg.appendChild(el("text", { x: sx(225), y: sy(248), fill: "var(--hc-muted)", "font-size": "10", transform: "rotate(-31 " + sx(225) + " " + sy(248) + ")" }, "first write = last turn"));
    svg.appendChild(el("text", { x: padL + W / 2, y: 264, "text-anchor": "middle", fill: "var(--hc-muted)", "font-size": "11" }, "Total turns in run"));
    svg.appendChild(el("text", { x: 12, y: padT + H / 2, "text-anchor": "middle", fill: "var(--hc-muted)", "font-size": "11", transform: "rotate(-90 12 " + (padT + H / 2) + ")" }, "First write turn"));

    SERIES.forEach(function (s) {
      s.pts.forEach(function (p) {
        var c = el("circle", { cx: sx(p[0]).toFixed(1), cy: sy(p[1]).toFixed(1), r: "4", fill: s.color, opacity: "0.82", style: "cursor:pointer" });
        c.addEventListener("mouseenter", function () {
          c.setAttribute("r", "6");
          out.textContent = s.name + ": first deliverable at turn " + p[1] + " of " + p[0] + " (" + Math.round((p[1] / p[0]) * 100) + "% into run)";
        });
        c.addEventListener("mouseleave", function () { c.setAttribute("r", "4"); });
        svg.appendChild(c);
      });
    });

    var SHARE = [
      { label: "Rubric memo", parts: [["read",46.8],["mcp",9.4],["build",19.5],["write",14.4],["check",8.4],["other",1.5]] },
      { label: "Constraint package", parts: [["read",30.3],["build",55.6],["write",9.1],["check",4.0],["other",1.0]] },
      { label: "IFC model", parts: [["read",18.6],["build",43.5],["write",15.8],["check",19.7],["other",2.4]] }
    ];
    SHARE.forEach(function (row) {
      var wrap = document.createElement("div");
      wrap.className = "hc-stack-row";
      var head = document.createElement("div");
      head.className = "hc-stack-head";
      head.innerHTML = "<span>" + row.label + "</span><span style='color:var(--hc-muted)'>100%</span>";
      var b = document.createElement("div");
      b.className = "hc-stack-bar";
      row.parts.forEach(function (pt) {
        var seg = document.createElement("div");
        seg.className = "hc-stack-seg";
        seg.style.width = pt[1] + "%";
        seg.style.background = PHASE_COLORS[pt[0]];
        seg.title = row.label + " (" + pt[0] + "): " + pt[1].toFixed(1) + "%";
        if (pt[1] >= 12) seg.textContent = Math.round(pt[1]) + "%";
        b.appendChild(seg);
      });
      wrap.appendChild(head);
      wrap.appendChild(b);
      stacks.appendChild(wrap);
    });
  }

  /* Figure 4: Harness Cliff vs Noise Band */
  function initCliffChart() {
    var fig = document.getElementById("fig-cliff-band");
    var svg = document.getElementById("hc-cliff-svg");
    var note = document.getElementById("hc-cliff-note");
    if (!fig || !svg) return;

    var VIEWS = {
      panel: {
        min: -0.08, max: 0.08, ticks: [-0.06, -0.04, -0.02, 0, 0.02, 0.04, 0.06],
        note: "Zoomed to ±0.08. Every tested non-oracle arm lies well inside the ±0.062 two-SE detection band (outer tint) and ±0.047 29-task band (dashed). Notice the -0.041 drift on 16 tasks where no changed code executed.",
        rows: [
          { label: "All 29 tasks (final vs base)", val: -0.0071, se: 0.023, color: "var(--hc-ink)", detail: "-0.007 ± 0.023" },
          { label: "18 open tasks (final vs base)", val: -0.0166, se: 0.031, color: "var(--hc-blue)", detail: "-0.017 ± 0.031" },
          { label: "11 held-out tasks (final vs base)", val: 0.0085, se: 0.036, color: "var(--hc-accent)", detail: "+0.009 ± 0.036" },
          { label: "16 untouched tasks (pure noise)", val: -0.0410, se: 0, color: "var(--hc-warn)", detail: "-0.041 (no code ran)" },
          { label: "Same-model critic (5 tasks, V0->V1)", val: -0.0037, se: 0, color: "var(--hc-warn)", detail: "-0.004 (2 fixed, 13 broken)" },
          { label: "Doubt register tool (5 tasks)", val: -0.0120, se: 0, color: "var(--hc-amber)", detail: "-0.012 (0/15 calls)" },
          { label: "Doubt register scan (5 tasks)", val: -0.0026, se: 0, color: "var(--hc-amber)", detail: "-0.003 (0/4 tasks moved)" }
        ]
      },
      cliff: {
        min: -0.10, max: 1.00, ticks: [0, 0.2, 0.4, 0.6, 0.8, 1.0],
        note: "Full scale to +1.00. The external IFC geometry oracle shifts 3D routing by +0.928 (from 0.000 across all controls to 0.925–0.934), dwarfing the entire ±0.062 noise band where every other mechanism sits.",
        rows: [
          { label: "3D routing: external IFC oracle", val: 0.928, se: 0, color: "var(--hc-accent)", detail: "+0.928 (0.000 -> 0.928)" },
          { label: "3D routing: equal-compute self-check", val: 0.0, se: 0, color: "var(--hc-warn)", detail: "0.000 (37,124 clashes)" },
          { label: "11 held-out tasks (final vs base)", val: 0.0085, se: 0.036, color: "var(--hc-blue)", detail: "+0.009 ± 0.036" },
          { label: "All 29 tasks (final vs base)", val: -0.0071, se: 0.023, color: "var(--hc-ink)", detail: "-0.007 ± 0.023" },
          { label: "Same-model critic (5 tasks)", val: -0.0037, se: 0, color: "var(--hc-warn)", detail: "-0.004 (2 fixed, 13 broken)" },
          { label: "16 untouched tasks (pure noise)", val: -0.0410, se: 0, color: "var(--hc-grey)", detail: "-0.041 (zero code ran)" }
        ]
      }
    };

    var ns = "http://www.w3.org/2000/svg";
    function el(tag, attrs, txt) {
      var n = document.createElementNS(ns, tag);
      for (var k in attrs) n.setAttribute(k, attrs[k]);
      if (txt !== undefined) n.textContent = txt;
      return n;
    }

    function render(key) {
      var v = VIEWS[key];
      fig.querySelectorAll('.hc-tab[data-view]').forEach(function (t) {
        t.setAttribute("aria-selected", t.getAttribute("data-view") === key ? "true" : "false");
      });
      svg.innerHTML = "";
      var padL = 232, padR = 148, padT = 20, padB = 34;
      var W = 760 - padL - padR, rowH = 36, H = v.rows.length * rowH;
      svg.setAttribute("viewBox", "0 0 760 " + (padT + H + padB));
      function sx(x) { return padL + ((x - v.min) / (v.max - v.min)) * W; }

      /* Shaded 18-task 2*SE band (±0.062) */
      var bL = Math.max(v.min, -0.062), bR = Math.min(v.max, 0.062);
      svg.appendChild(el("rect", { x: sx(bL), y: padT, width: Math.max(2, sx(bR) - sx(bL)), height: H, fill: "var(--hc-line)", opacity: "0.42" }));

      /* 29-task 2*SE dashed lines (±0.047) */
      [-0.047, 0.047].forEach(function (b) {
        if (b >= v.min && b <= v.max) {
          svg.appendChild(el("line", { x1: sx(b), x2: sx(b), y1: padT, y2: padT + H, stroke: "var(--hc-muted)", "stroke-dasharray": "3 3", "stroke-width": "1", opacity: "0.7" }));
        }
      });

      /* Zero baseline */
      svg.appendChild(el("line", { x1: sx(0), x2: sx(0), y1: padT, y2: padT + H, stroke: "var(--hc-ink)", "stroke-width": "1.2", opacity: "0.7" }));

      v.ticks.forEach(function (t) {
        svg.appendChild(el("line", { x1: sx(t), x2: sx(t), y1: padT + H, y2: padT + H + 5, stroke: "var(--hc-muted)", "stroke-width": "1" }));
        svg.appendChild(el("text", { x: sx(t), y: padT + H + 19, "text-anchor": "middle", fill: "var(--hc-muted)", "font-size": "11" }, (t > 0 ? "+" : "") + t.toFixed(2)));
      });

      v.rows.forEach(function (r, idx) {
        var cy = padT + idx * rowH + rowH / 2;
        svg.appendChild(el("line", { x1: padL, x2: padL + W, y1: cy, y2: cy, stroke: "var(--hc-line)", "stroke-width": "0.6", opacity: "0.6" }));
        svg.appendChild(el("text", { x: padL - 10, y: cy + 4, "text-anchor": "end", fill: "var(--hc-ink)", "font-size": "12" }, r.label));
        if (r.se > 0) {
          var lo = Math.max(v.min, r.val - r.se), hi = Math.min(v.max, r.val + r.se);
          svg.appendChild(el("line", { x1: sx(lo), x2: sx(hi), y1: cy, y2: cy, stroke: r.color, "stroke-width": "2.2", opacity: "0.7" }));
        } else if (Math.abs(r.val) > 0.001) {
          svg.appendChild(el("line", { x1: sx(0), x2: sx(r.val), y1: cy, y2: cy, stroke: r.color, "stroke-width": "4", opacity: "0.85" }));
        }
        svg.appendChild(el("circle", { cx: sx(r.val), cy: cy, r: "5", fill: r.color }));
        svg.appendChild(el("text", { x: padL + W + 10, y: cy + 4, "text-anchor": "start", fill: "var(--hc-muted)", "font-size": "11.5" }, r.detail));
      });
      note.textContent = v.note;
    }

    fig.querySelectorAll('.hc-tab[data-view]').forEach(function (t) {
      t.addEventListener("click", function () { render(t.getAttribute("data-view")); });
    });
    render("panel");
  }

  /* Inline hover-card footnotes */
  function initFootnotes() {
    document.querySelectorAll('#markdown-content sup[id^="fnref"]').forEach(function (sup) {
      var link = sup.querySelector('a[href^="#fn:"]');
      if (!link) return;
      var target = document.getElementById(link.getAttribute("href").slice(1));
      if (!target) return;
      var clone = target.cloneNode(true);
      clone.querySelectorAll(".reversefootnote").forEach(function (el) { el.remove(); });
      var pop = document.createElement("span");
      pop.className = "hc-fn-pop";
      pop.setAttribute("role", "tooltip");
      pop.innerHTML = clone.innerHTML.trim();
      sup.appendChild(pop);
      function position() {
        pop.classList.remove("hc-fn-left", "hc-fn-right");
        var rect = sup.getBoundingClientRect();
        if (rect.left < 190) pop.classList.add("hc-fn-left");
        else if (window.innerWidth - rect.right < 190) pop.classList.add("hc-fn-right");
      }
      sup.addEventListener("mouseenter", position);
      sup.addEventListener("focusin", position);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initRunInspector();
      initTurnTelemetry();
      initCliffChart();
      initFootnotes();
    });
  } else {
    initRunInspector();
    initTurnTelemetry();
    initCliffChart();
    initFootnotes();
  }
})();
</script>

{:/nomarkdown}
