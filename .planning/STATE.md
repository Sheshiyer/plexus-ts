# Project State

## Current Position

Phase: P8-governed-clio
Status: In Progress — hosted Phloem (OmniRoute) on AWS `safvr` for Clio (`P8`) active alongside `P6` signed v0.7.14 / Labs OTA cutover, `P7` identity/GitHub authority, and `P11` installed SFU acceptance
Last reviewed: 2026-12-04
Acceptance: [ISA.md](../ISA.md) (`465/544` complete; `79` criteria open — its frontmatter is the authoritative criterion count)
Working head: `codex/plexus-phloem-calling-20261023` (`bd713f5`, v0.7.14 candidate, Draft [PR #175](https://github.com/Sheshiyer/plexus-ts/pull/175)); `main` synced to `origin/main` (`3651c7c`, v0.7.13 + PR `#174` GitHub Actions retirement)

## Active Priority — Hosted Phloem (OmniRoute) for All Clio Activities (P8)

Hosted **Phloem (OmniRoute)** on EC2 `hermes-runner-01` (AWS account `992382756552`, operator CLI profile `safvr`) is the sole production inference engine for all Clio activities, accessed strictly through the authenticated Clio relay (`https://clio-relay.thoughtseed.space` → `https://omniroute.thoughtseed.space`).

- **Verified in source & live AWS `safvr` readback (`2026-12-04`):** `src/main/main.ts`, `src/main/assistant-models.ts`, and `src/main/assistant-omniroute.ts` enforce `omniroute` as the only production provider (no direct Google/NVIDIA/local fallback; no shared Phloem credentials on desktop), `daily.sendEvent` is aligned as `available` in `buildAssistantCapabilityCatalog()`, and bounded extraction of `x-omniroute-lane`, `x-omniroute-provider`, `x-omniroute-model`, and `x-omniroute-decision` is wired. Read-only AWS `safvr` SSM inspection of `hermes-runner-01` (`t3.large`, `i-056c5f1d3a9f74190`) confirmed `omniroute.service` (`v16.3.8`, `:20128`, HTTP 200), `clio-omniroute-relay.service` (`09b3369`, `:20130`, `/healthz` HTTP 200), `cloudflared-omniroute-ec2.service`, `hermes-gateway.service`, and `hermes-runner.timer` are all active/running ([readback receipt](../docs/evidence/2026-12-04-safvr-phloem-readback.json)).
- **Remaining P8 gates:**
  1. Forward `x-omniroute-decision`, `x-omniroute-provider`, and `x-omniroute-model` in `RESPONSE_HEADERS` of `hermes-aws-ts/src/clio-omniroute-relay.ts` (`09b3369` currently forwards only `x-omniroute-lane` and `x-request-id`) and enforce strict `phloem-lanes.v1` version/lane failure (`hermes-aws-ts#156`, `ISC-278`, `ISC-410`, `ISC-413`).
  2. Land paired Draft PRs `Sheshiyer/plexus-ts#175` and `Sheshiyer/hermes-aws-ts#165`.
  3. Complete employee/admin + wrong-tenant/project negative audit verification across all exposed Clio capabilities (`#164`, `ISC-280`).
  4. Complete installed ordinary-employee Access sign-in → Phloem catalog → substantive Clio stream → confirmed `org.handoff` → returned draft (`ISC-279`, `ISC-411`, `ISC-412`, `ISC-440`).

## Parallel Active Tracks (Team-of-5 Pruned Scope — 2026-12-04)

- **P6 — OTA Distribution (`#148`, `#155`–`#159` — Pruned / Closed):** Dual-feed R2 OTA is retired as over-engineering for a 5-person team. In-app OTA polling and `UpdatePrompt` are disabled; releases ship as signed/notarized macOS `arm64` DMGs via GitHub Releases (`scripts/notarize.cjs`).
- **P7 — Lean Identity & Projects (`#149`, `#160`–`#163`):** Repository-binding hydration (`cd5e38c`) is in `v0.7.13` and Access callback + encrypted custody fixes (`d920616`) are in `PR #175`. Launch gate: practical Access sign-in/reopen/logout/project-sync check (`#161`) and a single working founder GitHub check (`#162`/`#163`); `cambium#371` is deferred.
- **P11 — Realtime SFU Calling (`#153`, `#26`):** Labs SFU media broker `dd04f3dc` (`team-forge-ts#104`) is live at 100% and passed synthetic two-peer audio/video + teardown proof ([calling review](../docs/PLEXUS_PHLOEM_CALLING_REVIEW.md)). Launch gate: merge `team-forge-ts#104` and pass 1 real 2-person physical-device call check (`#26`). Formal `#23` ceremony is deferred (recording stays off/withheld).
- **P9 — Daily Evidence & Telegram Receipts (`#151`, `#165`, `hermes#95` — Next after `v0.7.14`):** Fix `>50`-record daily aggregation (`#165`) and persist Hermes Telegram delivery receipts (`hermes#95`). Monthly automation (`hermes#157`) and meeting closeout (`#166`) are deferred.
- **P10 — Human Operations (`#152`, `#167`–`#169` — Parked in Milestone 2 Backlog):** Kept open for later review; not part of the `v0.7.14` launch.
- **P12 — Team-of-5 Launch Acceptance (`#154`, `#170`):** Driven by the 10-gate `v0.7.14` signed DMG checklist; UI Waves 2–5 (`ISC-329–332`) deferred to organic team feedback.

## Published Roadmap & Continuity

[Project 17 and owning issues](GITHUB_ROADMAP.md) organize P6–P12. Read [the roadmap](ROADMAP.md) and [NEXT-WAVE](NEXT-WAVE.json) for current wave dispatch. The complete [August 2026 snapshot](archive/2026-08-22-gap-snapshot/STATE.md) and earlier [September receipts](../docs/evidence/2026-09-05-labs-migration-review.md) remain preserved as dated provenance; historical checkbox counts and retired GitHub Actions workflow instructions are not current work orders.
