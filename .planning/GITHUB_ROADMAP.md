# Plexus GitHub execution roadmap

Updated: 2026-12-04. [Project 17](https://github.com/users/Sheshiyer/projects/17) is the human roadmap.
[ISA](../ISA.md) owns acceptance (`465/544` complete; `79` criteria open); [State](STATE.md) owns the current phase (`P8-governed-clio`).
The structured [issue map](github-roadmap.json) records stable package keys, owner repositories, dependencies, and criterion coverage.

## Phase sequence

| Phase | Epic | Status | Plan |
| --- | --- | --- | --- |
| P6 | [Labs migration and release continuity](https://github.com/Sheshiyer/plexus-ts/issues/148) | **Pruned / Closed (Team-of-5)** | [Phase packet](phases/P6-labs-migration-acceptance.md) |
| P7 | [Identity and project authority](https://github.com/Sheshiyer/plexus-ts/issues/149) | In Progress (Lean) | [Phase packet](phases/P7-connected-operations.md) |
| P8 | [Governed Clio (Hosted Phloem / OmniRoute on AWS `safvr`)](https://github.com/Sheshiyer/plexus-ts/issues/150) | **Active / In Progress** | [Phase packet](phases/P8-governed-clio.md) |
| P9 | [Work evidence and reporting](https://github.com/Sheshiyer/plexus-ts/issues/151) | Next (Daily Telegram Receipts) | [Phase packet](phases/P9-reporting-receipts.md) |
| P10 | [Human operations](https://github.com/Sheshiyer/plexus-ts/issues/152) | Parked (Milestone 2 Backlog) | [Phase packet](phases/P10-human-operations.md) |
| P11 | [Realtime acceptance](https://github.com/Sheshiyer/plexus-ts/issues/153) | In Progress (2-Person SFU Check) | [Phase packet](phases/P11-realtime-acceptance.md) |
| P12 | [Installed connected journey](https://github.com/Sheshiyer/plexus-ts/issues/154) | Active (10-Gate Launch Checklist) | [Phase packet](phases/P12-installed-acceptance.md) |

## Work packages

Readiness is a dated planning decision. Ready local means bounded source/fixture work, not deployment approval.
Original 52 connected-roadmap criteria plus October v0.7.14 calling/Clio/persistence criteria (79 total open in `ISA.md`) map to these owning packages.

| Package | Owning issue | Acceptance | Dependencies | Readiness |
| --- | --- | --- | --- | --- |
| P6-RELEASE | [Sheshiyer/plexus-ts#155](https://github.com/Sheshiyer/plexus-ts/issues/155) | ISC-43.3, ISC-70, ISC-162, ISC-239, ISC-375–378, ISC-449, ISC-452–454 | None for local preparation (local Keychain signing; Actions retired in `#174`) | Operator gate |
| P6-ROUTE | [Sheshiyer/plexus-ts#156](https://github.com/Sheshiyer/plexus-ts/issues/156) | ISC-255 | None for local preparation | Operator gate |
| P6-OBJECTS | [Sheshiyer/plexus-ts#157](https://github.com/Sheshiyer/plexus-ts/issues/157) | ISC-41.1, ISC-256 | None for local preparation | Ready local |
| P6-BRIDGE | [Sheshiyer/plexus-ts#158](https://github.com/Sheshiyer/plexus-ts/issues/158) | ISC-257, ISC-258 | [P6-RELEASE](https://github.com/Sheshiyer/plexus-ts/issues/155), [P6-ROUTE](https://github.com/Sheshiyer/plexus-ts/issues/156), [P6-OBJECTS](https://github.com/Sheshiyer/plexus-ts/issues/157) | Blocked dependency |
| P6-COHORTS | [Sheshiyer/plexus-ts#159](https://github.com/Sheshiyer/plexus-ts/issues/159) | ISC-259, ISC-260, ISC-261, ISC-262 | [P6-BRIDGE](https://github.com/Sheshiyer/plexus-ts/issues/158) | Blocked dependency |
| P7-MAPPING | [Sheshiyer/plexus-ts#160](https://github.com/Sheshiyer/plexus-ts/issues/160) | ISC-271, ISC-275, ISC-276, ISC-277, ISC-442 | [P7-CAMBIUM](https://github.com/Sheshiyer/cambium/issues/371) | Blocked dependency |
| P7-ACTOR | [Sheshiyer/plexus-ts#161](https://github.com/Sheshiyer/plexus-ts/issues/161) | ISC-272, ISC-273, ISC-274, ISC-443–447 | [P7-MAPPING](https://github.com/Sheshiyer/plexus-ts/issues/160) | Operator gate |
| P7-APP-PERMISSIONS | [Sheshiyer/plexus-ts#162](https://github.com/Sheshiyer/plexus-ts/issues/162) | ISC-167, ISC-168, ISC-169, ISC-173, ISC-175 | None for local preparation | Operator gate |
| P7-APP-ACCEPTANCE | [Sheshiyer/plexus-ts#163](https://github.com/Sheshiyer/plexus-ts/issues/163) | ISC-163, ISC-164, ISC-165, ISC-174 | [P7-APP-PERMISSIONS](https://github.com/Sheshiyer/plexus-ts/issues/162) | Blocked dependency |
| P8-TRANSPORT | [Sheshiyer/hermes-aws-ts#156](https://github.com/Sheshiyer/hermes-aws-ts/issues/156) | ISC-278, ISC-279, ISC-410–413, ISC-440 | Hosted Phloem/OmniRoute on AWS `safvr` (`hermes-runner-01`), `hermes#165`, `plexus#175`, [P7-ACTOR](https://github.com/Sheshiyer/plexus-ts/issues/161) | Operator gate |
| P8-TOOLS | [Sheshiyer/plexus-ts#164](https://github.com/Sheshiyer/plexus-ts/issues/164) | ISC-280, ISC-281 | None for local preparation | Ready local |
| P9-DAILY | [Sheshiyer/plexus-ts#165](https://github.com/Sheshiyer/plexus-ts/issues/165) | ISC-282, ISC-283, ISC-284 | [P7-ACTOR](https://github.com/Sheshiyer/plexus-ts/issues/161), [P7-APP-ACCEPTANCE](https://github.com/Sheshiyer/plexus-ts/issues/163), [Hermes receipts #95](https://github.com/Sheshiyer/hermes-aws-ts/issues/95) | Blocked dependency |
| P9-MONTHLY | [Sheshiyer/hermes-aws-ts#157](https://github.com/Sheshiyer/hermes-aws-ts/issues/157) | ISC-285, ISC-286 | [P9-DAILY](https://github.com/Sheshiyer/plexus-ts/issues/165) | Blocked dependency |
| P9-CLOSEOUT | [Sheshiyer/plexus-ts#166](https://github.com/Sheshiyer/plexus-ts/issues/166) | ISC-287 | [P9-DAILY](https://github.com/Sheshiyer/plexus-ts/issues/165) | Blocked dependency |
| P10-TASKS | [Sheshiyer/plexus-ts#167](https://github.com/Sheshiyer/plexus-ts/issues/167) | ISC-288, ISC-289 | [P7-ACTOR](https://github.com/Sheshiyer/plexus-ts/issues/161), [P7-MAPPING](https://github.com/Sheshiyer/plexus-ts/issues/160), [P10-LEAVE](https://github.com/Sheshiyer/plexus-ts/issues/168) | Blocked dependency |
| P10-LEAVE | [Sheshiyer/plexus-ts#168](https://github.com/Sheshiyer/plexus-ts/issues/168) | ISC-290, ISC-291, ISC-292 | [P7-ACTOR](https://github.com/Sheshiyer/plexus-ts/issues/161) | Blocked dependency |
| P10-SIGNAL | [Sheshiyer/plexus-ts#169](https://github.com/Sheshiyer/plexus-ts/issues/169) | ISC-293 | [P7-ACTOR](https://github.com/Sheshiyer/plexus-ts/issues/161) | Blocked dependency |
| P11-SFU | [Sheshiyer/plexus-ts#26](https://github.com/Sheshiyer/plexus-ts/issues/26) | ISC-294, ISC-406–409 | `team-forge-ts#104`, [P7-ACTOR](https://github.com/Sheshiyer/plexus-ts/issues/161) | Operator gate |
| P11-PRIVACY | [Sheshiyer/plexus-ts#23](https://github.com/Sheshiyer/plexus-ts/issues/23) | ISC-295, ISC-296 | None for local preparation | Ready local |
| P12-JOURNEY | [Sheshiyer/plexus-ts#170](https://github.com/Sheshiyer/plexus-ts/issues/170) | ISC-297, ISC-298, ISC-299, ISC-300, ISC-329–332 | [P6-COHORTS](https://github.com/Sheshiyer/plexus-ts/issues/159), [P7-ACTOR](https://github.com/Sheshiyer/plexus-ts/issues/161), [P7-APP-ACCEPTANCE](https://github.com/Sheshiyer/plexus-ts/issues/163), [P8-TRANSPORT](https://github.com/Sheshiyer/hermes-aws-ts/issues/156), [P8-TOOLS](https://github.com/Sheshiyer/plexus-ts/issues/164), [P9-DAILY](https://github.com/Sheshiyer/plexus-ts/issues/165) | Blocked dependency |
| P7-CAMBIUM | [Sheshiyer/cambium#371](https://github.com/Sheshiyer/cambium/issues/371) | Supports ISC-277 | None for local preparation | Review pending |

## Current execution (`2026-12-04`)

- **P8 (Active Priority — Hosted Phloem / OmniRoute on AWS `safvr`):** `P8-TRANSPORT` (`hermes-aws-ts#156`) and `P8-TOOLS` (`plexus-ts#164`) are In Progress. Production desktop Clio inference is locked to `omniroute` via `https://clio-relay.thoughtseed.space` → hosted Phloem `https://omniroute.thoughtseed.space` on EC2 `hermes-runner-01` (AWS CLI profile `safvr`). Paired source candidates live in Draft PRs `plexus-ts#175` (`bd713f5`, v0.7.14) and `hermes-aws-ts#165` (`09b3369`). Next gates: `aws login --profile safvr` live revision readback on `hermes-runner-01`, fix `daily.sendEvent` catalog label (`#164`), surface resolved-provider attribution (`X-OmniRoute-Decision`), merge PRs `#175`/`#165`, and pass installed ordinary-employee Clio + growth handoff acceptance.
- **P6 (In Progress):** `v0.7.13` is live on legacy R2, GitHub Actions is retired (`#174`), and local signed/notarized `v0.7.14` (`d920616`) is ready. Next gates: visible same-workspace reopen confirmation (`ISC-453`), isolated prior-version signed OTA upgrade (`ISC-454`), then Labs OTA transport and dual-feed bridge (`#155`–`#159`).
- **P7 (In Progress):** Repository-binding hydration (`cd5e38c`) shipped in `v0.7.13` (redundant Draft PR `#171` closed); Access callback and encrypted custody fixes live in `PR #175`. Next gates: service revision pinning (`#160`), live revocation/logout custody proofs (`#161`), GitHub App permission reconciliation & D1 probes (`#162`–`#163`), and `cambium#371` integration.
- **P11 (In Progress):** Labs SFU media broker `dd04f3dc` (`team-forge-ts#104`) is live at 100% and passed synthetic two-peer audio/video + teardown proof. Next gates: merge `team-forge-ts#104`, run two-teammate physical-device call acceptance (`#26`), and complete privacy/recording-withheld audit (`#23`).

## First installed slice

P6 distribution + P7 identity/projects + P8 hosted Phloem/OmniRoute Clio + daily P9 → P12 installed receipt.
Monthly reporting, full HR, and Realtime are subsequent slices. P10 calendar/quota rules precede capacity arithmetic.
ISC-299/300 privacy and admission invariants constrain every package.

## Retained history and external ownership

- Vault issues [236](https://github.com/Sheshiyer/thoughtseed-vault/issues/236), [237](https://github.com/Sheshiyer/thoughtseed-vault/issues/237), [238](https://github.com/Sheshiyer/thoughtseed-vault/issues/238) are preserved historical pointers to owning-repository work.
- [Documentation #147](https://github.com/Sheshiyer/plexus-ts/issues/147) (README retired helper cleanup) was resolved by `5db1ec7` on `main` and closed on `2026-12-04`.
- [Draft PR #171](https://github.com/Sheshiyer/plexus-ts/pull/171) (`cd5e38c`) was already merged into `main` via PR `#172` (`v0.7.13`) and closed as superseded on `2026-12-04`.
- [Hermes migration #127](https://github.com/Sheshiyer/hermes-aws-ts/issues/127) remains the broader relocation context.
- Hermes owner tasks also appear on [Project 10](https://github.com/users/Sheshiyer/projects/10); the Cambium boundary task also appears on [Project 14](https://github.com/users/Sheshiyer/projects/14).
- TeamForge is the Workspace Worker/backend asset name, not a restored desktop application or a new founder workspace.

## Closeout discipline

Attach exact source and test evidence before changing acceptance. Installed, deployed, and recipient behavior need their own receipts.
Historical criteria retain their failed or unproven status until original proof or explicit disposition is recorded.
Changes to issues or board readiness should update the structured issue map and this generated table together.
