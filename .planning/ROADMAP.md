# Plexus phase roadmap

Updated: 2026-12-04. [GitHub roadmap](GITHUB_ROADMAP.md) is the phase/package index and board projection.
[ISA](../ISA.md) owns acceptance (`465/544` complete; `79` criteria open). `P8` (hosted Phloem/OmniRoute on AWS `safvr` for all Clio activities) is the active priority alongside open `P6`, `P7`, and `P11` live/installed acceptance gates.

| Phase | Outcome | State |
| --- | --- | --- |
| P1–P4 | Infrastructure bootstrap | Historical, retained in archive |
| P5 | Historical gap reconciliation | Original evidence retained; outstanding items mapped into owning phases |
| [P6](phases/P6-labs-migration-acceptance.md) | Labs migration and release continuity | In Progress; v0.7.13 live on legacy R2, signed local v0.7.14 ready; GitHub Actions retired (`#174`); live upgrade & Labs cutover pending |
| [P7](phases/P7-connected-operations.md) | Identity and project authority | In Progress; repo hydration (`v0.7.13`) & Access callback repair (`PR #175`) in source; live custody/revocation & GitHub App probes pending |
| [P8](phases/P8-governed-clio.md) | Governed Clio (hosted Phloem / OmniRoute on AWS `safvr`) | **Active / In Progress**; desktop pinned to `clio-relay.thoughtseed.space` → hosted Phloem (`PR #175`, `hermes#165`); `safvr` live check, catalog/attribution closure & installed employee stream pending |
| [P9](phases/P9-reporting-receipts.md) | Work evidence and reporting | Planned; daily/meeting queues exist; correlated Hermes/Telegram receipts & monthly activation pending |
| [P10](phases/P10-human-operations.md) | Human operations | Planned; human tasks, leave ledger, holiday calendar & team work signal |
| [P11](phases/P11-realtime-acceptance.md) | Realtime acceptance | In Progress; Labs SFU broker `dd04f3dc` live (`team-forge-ts#104`) with synthetic 2-peer media proof; physical 2-teammate call & privacy audit pending |
| [P12](phases/P12-installed-acceptance.md) | Installed connected journey | Planned; UI experience Waves 2–5 (`ISC-329–332`) & signed member-to-founder end-to-end receipt pending |

First installed value: P6 + P7 + P8 (hosted Phloem/OmniRoute for Clio) + daily P9 → P12. Source/fixture preparation can run in parallel where the packages say so. Full monthly, HR, and Realtime acceptance follow in bounded slices.

Do not republish old versions to satisfy historical checkboxes. Preserve dormant client discovery and rollback until the retention policy is accepted.
