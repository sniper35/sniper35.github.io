---
layout: about
title: about
permalink: /
subtitle: LLM Inference · RL Infrastructure · Distributed Systems

selected_papers: false
social: true

announcements:
  enabled: false

latest_posts:
  enabled: true
  scrollable: true
  limit: 5
---

I work on LLM inference serving, post-training RL infrastructure, and the numerical details that decide whether the two agree. My focus areas are the internals of inference engines such as vLLM, numerical determinism between rollout engines and RL trainers (bf16, fp32 and FP8 precision), GPU kernels in Triton and CUDA, and cloud container infrastructure.

## Background

I have 6.5+ years of experience building production distributed systems and hold an M.S. in Electrical and Computer Engineering.

- **Cloud container infrastructure:** I worked on a hyperscaler's container registry service, covering the full image lifecycle (push, pull, delete, blob storage) and its boundaries with auth, billing, metering, networking and storage, as both a developer and an SRE.
- **Financial infrastructure:** At a fintech startup, I build real-time, event-driven clearing and settlement pipelines, including the move from daily batch jobs to streaming ledger processing, T+1 settlement state machines, and atomic reconciliation.

## Selected upstream contributions

- **OpenRLHF**: [#1419](https://github.com/OpenRLHF/OpenRLHF/pull/1419) **(Merged)** accumulates the PPO EMA in fp32. In simulation, a bf16 EMA captured only 1–4% of a small weight drift versus 87% in fp32, and the EMA model is what `save_model` exports.
- **vLLM**:
  - [#32325](https://github.com/vllm-project/vllm/pull/32325) **(Merged, +3,238 LOC)** adds Moondream3 multimodal prefix-LM support.
  - [#68275](https://github.com/vllm-project/vllm/pull/68275) **(Open)** skips DeepGEMM FP8 block linear on SM12x under `VLLM_BATCH_INVARIANT`, because its split-K factor depends on batch size.
  - [#68276](https://github.com/vllm-project/vllm/pull/68276) **(Open)** applies sequence pooler heads row by row under `VLLM_BATCH_INVARIANT`, so cross-encoder scores no longer depend on batch size.
  - [#68337](https://github.com/vllm-project/vllm/pull/68337) **(Open)** defaults the Mamba SSM state cache to fp32. With the bf16 default, Falcon-H1-7B decode drifts from its own prefill by 13–16× the fp32-cache gap at 2–4k tokens, and the fix costs about 5% decode throughput and 2× SSM state memory.
  - [#68597](https://github.com/vllm-project/vllm/pull/68597) **(Open)** rejects `previous_input_messages` on non-Harmony Responses models instead of silently dropping the history.
- **vLLM-Omni and agentic-api**:
  - [vLLM-Omni#612](https://github.com/vllm-project/vllm-omni/pull/612) **(Merged, +2,795 LOC)** adds the NextStep-1 diffusion model.
  - [vLLM-Omni#543](https://github.com/vllm-project/vllm-omni/pull/543) **(Merged)** fixes a hardcoded Qwen2.5-Omni mel-frame length that caused a shape mismatch.
  - [agentic-api#570](https://github.com/vllm-project/agentic-api/pull/570) **(Merged)** rejects conflicting vLLM extension fields that duplicated rehydrated history.
- **Transformers and Liger-Kernel**:
  - [Transformers#43068](https://github.com/huggingface/transformers/pull/43068) **(Merged)** caps Qwen2.5-Omni generation length in the DiT.
  - [Liger-Kernel#1695](https://github.com/linkedin/Liger-Kernel/pull/1695) **(Open)** computes the TVD kernel in fp32 for bf16 inputs.

## Selected projects

- **[rlvr-sandbox-guard](https://github.com/sniper35/rlvr-sandbox-guard)** ([post](/blog/2026/when-the-grader-shares-the-container/)): Namespace- and UID-isolated container adjudication and a 5-vector Docker reward-hacking red-team suite for RLVR coding environments, plus a post-mortem on why historical GitHub PRs saturate under read-only inspection.
- **[The Harness Cliff](/blog/2026/the-harness-cliff/)**: Controlled 29-task ablations on _Physical Engineering's Last Exam_ showing an external geometry and clash oracle lifts 3D MEP routing from 0.000 to 0.925-0.934 while ten non-oracle harness heuristics produce a null table.

See the [repositories](/repositories/) page for the projects, the [blog](/blog/) for engineering notes, and the [frontier graph](/frontier-graph/) for an interactive map of researchers at frontier labs.
