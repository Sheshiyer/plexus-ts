# Plexus project status

Reviewed: 2026-12-04. This is a documentation orientation, not a generated inventory of the reader's checkout.

| Concern | Current reference |
|---|---|
| Public baseline (`main`) | `v0.7.13` / `3651c7c` (includes PR `#174` GitHub Actions retirement) |
| Active candidate head | `v0.7.14` / `bd713f5` on `codex/plexus-phloem-calling-20261023` (Draft [PR #175](https://github.com/Sheshiyer/plexus-ts/pull/175)) |
| Planning and next steps | [`.planning/STATE.md`](.planning/STATE.md) and [`.planning/NEXT-WAVE.json`](.planning/NEXT-WAVE.json) |
| Acceptance | [`ISA.md`](ISA.md) (`465/544` complete; `79` open) |
| Clio inference engine | Hosted **Phloem (OmniRoute)** on AWS `safvr` (`hermes-runner-01`) via `https://clio-relay.thoughtseed.space` → `https://omniroute.thoughtseed.space` ([P8 plan](.planning/phases/P8-governed-clio.md), [Phloem review](docs/PLEXUS_PHLOEM_CALLING_REVIEW.md)) |
| Documentation ownership | [`docs/DOCUMENTATION_MAP.md`](docs/DOCUMENTATION_MAP.md) |
| Labs migration receipts | [September 5 review](docs/evidence/2026-09-05-labs-migration-review.md) |
| Release operations | [`docs/OTA_RELEASE.md`](docs/OTA_RELEASE.md) and [`docs/RELEASE_0.7.14.md`](docs/RELEASE_0.7.14.md) |
| Repository and issues | [Plexus on GitHub](https://github.com/Sheshiyer/plexus-ts) · [Project 17](https://github.com/users/Sheshiyer/projects/17) |

The Workspace API and SFU media broker run on Labs. Dual-feed R2 OTA auto-update infrastructure (`P6`, `#148`/`#155`–`#159`) is retired for our 5-person team; Plexus disables in-app OTA polling/prompts and distributes signed, notarized macOS `arm64` DMGs directly via GitHub Releases (`scripts/notarize.cjs`). GitHub Actions CI/signing/OTA workflows remain retired (`test/fixtures/retired-workflows/`).

All Clio inference routes through hosted Phloem (OmniRoute, hosted on EC2 `hermes-runner-01` under AWS CLI profile `safvr`) via the authenticated Clio relay; legacy direct provider keys are never selected in production. Remaining acceptance gates separate source/relay verification from live installed employee, teammate-device, and OTA upgrade receipts.
