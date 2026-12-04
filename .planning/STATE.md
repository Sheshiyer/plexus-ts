# Project State

## Current Position

Phase: P8-governed-clio
Status: In Progress — hosted Phloem (OmniRoute) on AWS `safvr` for Clio (`P8`) active alongside `P6` signed v0.7.14 / Labs OTA cutover, `P7` identity/GitHub authority, and `P11` installed SFU acceptance
Last reviewed: 2026-12-04
Acceptance: [ISA.md](../ISA.md) (`465/544` complete; `79` criteria open — its frontmatter is the authoritative criterion count)
Working head: `codex/plexus-phloem-calling-20261023` (`bd713f5`, v0.7.14 candidate, Draft [PR #175](https://github.com/Sheshiyer/plexus-ts/pull/175)); `main` synced to `origin/main` (`3651c7c`, v0.7.13 + PR `#174` GitHub Actions retirement)

## Active Priority — Hosted Phloem (OmniRoute) for All Clio Activities (P8)

Hosted **Phloem (OmniRoute)** on EC2 `hermes-runner-01` (AWS account `992382756552`, operator CLI profile `safvr`) is the sole production inference engine for all Clio activities, accessed strictly through the authenticated Clio relay (`https://clio-relay.thoughtseed.space` → `https://omniroute.thoughtseed.space`).

- **Verified in source (`bd713f5`):** `src/main/main.ts`, `src/main/assistant-models.ts`, and `src/main/assistant-omniroute.ts` enforce `omniroute` as the only production provider (no direct Google/NVIDIA/local fallback; no shared Phloem credentials on desktop). Relay source `09b3369` (Draft `Sheshiyer/hermes-aws-ts#165`) maps 15 `te-*` compatibility lanes → canonical `noesis-*` Phloem combos (`phloem-lanes.v1`) and passed authenticated catalog and substantive SSE probes. Confirmed employee growth handoff tools (`org.handoff`, `context.growth`, `context.orgWork`) are implemented and passed local integration and admin-self backend proof.
- **Verified locally on clean head (`2026-12-04`):** `npm run verify:docs` (208 docs, ISA `465/544`, 0 errors), `npm run lint` (0 errors), `npm run typecheck` (0 errors), and `npm run test:all` (915/915 tests passing).
- **Remaining P8 gates:**
  1. Re-authenticate `aws login --profile safvr` (local session currently expired) and verify live `hermes-runner-01` revisions for `omniroute`, Clio relay (`:20130`), `cloudflared`, and `hermes-gateway`/`hermes-runner` (`ISC-271`, `ISC-442`).
  2. Land paired Draft PRs `Sheshiyer/plexus-ts#175` and `Sheshiyer/hermes-aws-ts#165`.
  3. Reconcile `daily.sendEvent` availability (`declared_only` vs implemented executor) in `src/main/assistant-runtime.ts` and complete bounded capability/audit verification (`#164`, `ISC-280`, `ISC-281`).
  4. Enforce strict `phloem-lanes.v1` failure on unsupported/stale lanes (`ISC-278`) and surface independently supported resolved-provider attribution (such as `X-OmniRoute-Decision`) distinct from requested combo (`ISC-410`, `ISC-413`).
  5. Complete installed ordinary-employee Access sign-in → Phloem catalog → substantive Clio stream → confirmed `org.handoff` → returned draft (`ISC-279`, `ISC-411`, `ISC-412`, `ISC-440`).

## Parallel Active Tracks (P6, P7, P11, P9–P12)

- **P6 — Signed Release & Labs OTA Migration (`#148`, `#155`–`#159`):** Public OTA release is now **v0.7.13** on the pinned legacy R2 feed (`pub-a25dc91980924ba09b031c07d6812e53.r2.dev/plexus`). GitHub Actions CI/signing/OTA workflows were retired in PR `#174` (`3651c7c`, archived in `test/fixtures/retired-workflows/`), so signing and publication use the local native Keychain procedure ([OTA runbook](../docs/OTA_RELEASE.md), [0.7.14 notes](../docs/RELEASE_0.7.14.md)). Signed/notarized local v0.7.14 (`d920616` Access callback fix) is verified locally. Remaining: visible same-workspace reopen confirmation (`ISC-453`), isolated prior-version signed OTA upgrade (`ISC-454`), then Labs OTA hostname repair, full object digest parity, and dual-feed bridge (`ISC-41.1`, `70`, `162`, `255–262`, `375–378`, `449`, `452–454`).
- **P7 — Identity, Canonical Projects & GitHub App (`#149`, `#160`–`#163`, `cambium#371`):** Repository-binding hydration (`cd5e38c`) shipped in v0.7.13; Access sibling-domain callback repair (`d920616`) and encrypted custody fixes are in v0.7.14 (`PR #175`). Remaining: pin exact deployed service revisions (`#160`), complete live account-switch/revocation/logout custody proofs (`#161`, `ISC-272–275`, `443–447`), least-privilege GitHub App permissions and live D1/installation-token probes (`#162`–`#163`, `ISC-163–175`), and Cambium WorkObject validation integration (`cambium#371`, `ISC-277`).
- **P11 — Realtime SFU Calling & Privacy (`#153`, `#26`, `#23`):** Labs SFU media broker version `dd04f3dc` (`team-forge-ts#104`) is live at 100% and passed synthetic two-peer audio/video + reconciled teardown proof ([calling review](../docs/PLEXUS_PHLOEM_CALLING_REVIEW.md)). Remaining: merge `team-forge-ts#104`, run two distinct installed teammate physical-device call acceptance (`#26`, `ISC-294`, `406–409`), and complete privacy/consent/recording-withheld audit (`#23`, `ISC-295–296`).
- **P9 — Evidence & Reporting Receipts (`#151`, `#165`–`#166`, `hermes#157`, `hermes#95`):** Complete >50-record daily totals + correlated Hermes/Telegram destination receipts, meeting closeout status separation, and scoped monthly review activation (`ISC-282–287`).
- **P10 — Human Operations (`#152`, `#167`–`#169`):** Planned post-first-slice — assigned human task lifecycle + calendar capacity, leave ledger & holiday calendar, truthful team work signal (`ISC-288–293`).
- **P12 — Installed Connected Journey & Experience Waves (`#154`, `#170`):** Experience Wave 1 shipped in v0.7.13; Waves 2–5 (`ISC-329–332`) and end-to-end signed member→Clio/Phloem→Hermes→founder receipt proof with privacy/admission anti-criteria (`ISC-297–300`) remain open.

## Published Roadmap & Continuity

[Project 17 and owning issues](GITHUB_ROADMAP.md) organize P6–P12. Read [the roadmap](ROADMAP.md) and [NEXT-WAVE](NEXT-WAVE.json) for current wave dispatch. The complete [August 2026 snapshot](archive/2026-08-22-gap-snapshot/STATE.md) and earlier [September receipts](../docs/evidence/2026-09-05-labs-migration-review.md) remain preserved as dated provenance; historical checkbox counts and retired GitHub Actions workflow instructions are not current work orders.
