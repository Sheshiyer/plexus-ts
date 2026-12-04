# P8 — Governed Clio (Hosted Phloem / OmniRoute Inference)

Status: in progress; hosted Phloem (OmniRoute) relay, 15-lane compatibility mapping, and confirmed employee growth handoff tools are implemented in source (`plexus-ts#175`, `hermes-aws-ts#165`); live AWS `safvr` runtime verification, catalog/attribution closure, and installed ordinary-employee acceptance remain open.
Reviewed: 2026-12-04.
Acceptance: [ISA](../../ISA.md), ISC-278–281, ISC-410–413, ISC-440. This is W2 of the
[connected-operations overview](P7-connected-operations.md).

## Objective and ownership

Hosted **Phloem (OmniRoute)** on AWS profile `safvr` (`hermes-runner-01`) is the sole production inference engine for all Clio activities — bounded work-context Q&A, read-only context tools, confirmed write actions, and scoped organization growth drafting. An active member receives a content-bearing Clio response through an explicitly compatible desktop, relay, and hosted Phloem contract, and every exposed operator action has an owning executor, authorization boundary, and audit trail.

Accountable owner: Plexus desktop maintainer. Contract co-owner: Hermes Clio relay maintainer (`Sheshiyer/hermes-aws-ts`); hosted Phloem/OmniRoute operator (`aws --profile safvr`, EC2 `hermes-runner-01`, `omniroute-governed`) supplies the versioned combo catalog and runtime receipt. The owning API maintainer approves each operator capability.

## Inference topology and authority boundary

- **Desktop (`plexus-ts`, `bd713f5` / PR `#175`):** `src/main/main.ts`, `src/main/assistant-models.ts`, and `src/main/assistant-omniroute.ts` restrict production inference strictly to `omniroute` (`['auto', 'omniroute', 'mock']`; legacy Google/NVIDIA/local adapters are never selected in production). Packaged builds source-pin `https://clio-relay.thoughtseed.space` and authenticate with Cloudflare Access (`fetchOmniRouteWithAccess`). No shared Phloem API keys ever enter the desktop.
- **Clio door / relay (`hermes-aws-ts`, `09b3369` / PR `#165`):** `https://clio-relay.thoughtseed.space` (`:20130` on `hermes-runner-01`) verifies Cloudflare Access identity/audience and active Plexus membership, then maps the 15 desktop `te-*` compatibility lanes to canonical `noesis-*` hosted Phloem combos under `phloem-lanes.v1` (see [Phloem mapping guide](../../docs/PLEXUS_PHLOEM_CALLING_REVIEW.md)).
- **Hosted Phloem / OmniRoute (AWS CLI profile `safvr`):** EC2 `hermes-runner-01` (`i-056c5f1d3a9f74190`, `t3.large`, `us-east-1a`, AWS account `992382756552`) hosts `omniroute` (`v16.3.8`, `:20128`, public edge `https://omniroute.thoughtseed.space`), `clio-omniroute-relay.service` (`09b3369`, `:20130`), `hermes-gateway`, `hermes-runner.timer`, and `cloudflared` (verified read-only via SSM on `2026-12-04`; see [safvr readback](../../docs/evidence/2026-12-04-safvr-phloem-readback.json)). Hermes also calls Phloem directly (`:20128`, never via Clio's `:20130` door) when executing confirmed Clio `org.handoff` growth drafts.
- **Operator boundary:** AWS profile `safvr` is admin CLI only (never embedded as a runtime credential).

## Current baseline vs remaining work

- **Implemented and verified in source / live read-only probes (`2026-12-04`):**
  - Production desktop runtime locked to `omniroute` via `clio-relay.thoughtseed.space`, with `daily.sendEvent` aligned as `available` in `buildAssistantCapabilityCatalog()` and bounded extraction of `x-omniroute-lane`, `x-omniroute-provider`, `x-omniroute-model`, and `x-omniroute-decision` wired in `assistant-models.ts`, `assistant-omniroute.ts`, and `assistant-runtime.ts`.
  - Live AWS `safvr` SSM readback confirmed `omniroute.service` (`v16.3.8`, `:20128`, HTTP 200), `clio-omniroute-relay.service` (`09b3369`, `:20130`, `/healthz` HTTP 200), `cloudflared-omniroute-ec2.service`, `hermes-gateway.service`, and `hermes-runner.timer` are all active/running.
  - Deployed relay (`09b3369`) passed authenticated hosted catalog (15 mapped lanes) and substantive SSE stream probes.
  - Confirmed `org.handoff`, `context.growth`, and `context.orgWork` tools implemented in `src/main/assistant-tools.ts` and `src/main/assistant-runtime.ts`; admin-self backend growth draft acknowledged in D1.
  - Installed Access sibling-domain callback repair committed in `d920616` and verified locally.
- **Remaining work to close P8:**
  1. **Forward attribution headers in Clio relay (`hermes-aws-ts#156`):** Add `x-omniroute-decision`, `x-omniroute-provider`, and `x-omniroute-model` to `RESPONSE_HEADERS` in `hermes-aws-ts/src/clio-omniroute-relay.ts` (live `09b3369` currently forwards only `x-omniroute-lane` and `x-request-id`) and enforce explicit failure on unknown/stale `phloem-lanes.v1` contracts (ISC-278, ISC-410, ISC-413).
  2. **Land paired source PRs:** Review and merge `Sheshiyer/plexus-ts#175` and `Sheshiyer/hermes-aws-ts#165`.
  3. **Finish capability negative-audit matrix (`#164`):** Complete employee/admin, wrong-tenant/project, and malformed-input negative audit verification across all exposed Clio capabilities (ISC-280).
  4. **Complete installed ordinary-employee Clio acceptance:** On signed installed v0.7.14, run fresh ordinary-employee Access sign-in → authenticated Phloem catalog → content-bearing streamed Clio turn → confirmed `org.handoff` → Cambium → Hermes (via Phloem) → returned draft rendered in Plexus, plus denied-actor negatives (ISC-279, ISC-411, ISC-412, ISC-440).

## Fixtures and acceptance probes

| Criterion | Required proof |
| --- | --- |
| ISC-278: The desktop, Clio relay and upstream catalog pass an explicit versioned lane-compatibility contract. | Matching supported `phloem-lanes.v1` lanes succeed; missing, renamed, unsupported and stale contract versions fail explicitly. Capture desktop, relay, and `safvr`/Phloem revisions. |
| ISC-279: An active installed member completes a content-bearing authenticated Clio stream through the accepted relay binding. | Installed employee receives actual streamed content through `clio-relay.thoughtseed.space` → hosted Phloem; wrong audience, inactive/unauthorized actor and expired binding are rejected. |
| ISC-280: Each exposed Clio operator capability has a bounded authorization and audit contract at its owning API. | Exercise the capability matrix for employee/admin, wrong tenant/project and malformed input; denied requests produce no side effect and attributable audit results. |
| ISC-281: Capability availability labels match their registered confirmed executors. | Reconcile `daily.sendEvent` and compare displayed available/unavailable/degraded labels with executor registration; missing or failed executors cannot appear ready. |
| ISC-410–413 & ISC-440: Installed employee Phloem catalog, stream, resolved attribution, and Clio→Cambium→Hermes growth result. | Real ordinary-employee Access realm catalog + content-bearing Phloem stream; receipt distinguishes requested combo from resolved provider/model; confirmed growth draft returns cleanly in Plexus. |

## Live gates and phase exit

Pin the deployed `hermes-runner-01` (AWS `safvr`) Phloem/OmniRoute revision, Clio relay revision, and accepted Access binding before live acceptance. Provider/account changes, deployments, and real action-capability execution require their owner-scoped execution packet; this plan performs none. Preserve the prior compatible binding and document configuration rollback before any migration.

Exit only when ISC-278–281, ISC-410–413, and ISC-440 have criterion-specific receipts for the accepted configuration. Source tests and server/browser relay probes remain supporting evidence until the installed employee stream succeeds. Hand the accepted binding and capability matrix to [P9](P9-reporting-receipts.md) and [P12](P12-installed-acceptance.md).

## GitHub work packages

Phase epic: [P8](https://github.com/Sheshiyer/plexus-ts/issues/150). Current links and dependencies: [GitHub roadmap](../GITHUB_ROADMAP.md).

- [P8-TRANSPORT](https://github.com/Sheshiyer/hermes-aws-ts/issues/156): Accept Clio relay identity, hosted Phloem/OmniRoute (`safvr`) binding, and versioned catalog compatibility — In Progress (`Operator gate`).
- [P8-TOOLS](https://github.com/Sheshiyer/plexus-ts/issues/164): Bound Clio operator capabilities and correct availability labels — In Progress (`Ready local`).
