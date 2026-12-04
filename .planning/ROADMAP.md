# Plexus phase roadmap

Updated: 2026-12-04. [GitHub roadmap](GITHUB_ROADMAP.md) is the phase/package index and board projection.
[ISA](../ISA.md) owns acceptance (`465/544` complete; `79` criteria open). `P8` (hosted Phloem/OmniRoute on AWS `safvr` for all Clio activities) is the active priority alongside open `P6`, `P7`, and `P11` live/installed acceptance gates.

| Phase | Outcome | State |
| --- | --- | --- |
| P1–P4 | Infrastructure bootstrap | Historical, retained in archive |
| P5 | Historical gap reconciliation | Original evidence retained; outstanding items mapped into owning phases |
| [P6](phases/P6-labs-migration-acceptance.md) | Labs migration and release continuity | **Pruned / Retired (2026-12-04)**; dual-feed R2 OTA retired for team-of-5 (`#148`, `#155`–`#159` closed); Plexus distributes signed/notarized macOS `arm64` DMGs via GitHub Releases |
| [P7](phases/P7-connected-operations.md) | Identity and project authority | In Progress (lean team-of-5 scope); practical sign-in/reopen/logout/project-sync (`#161`) & single founder GitHub check (`#162`/`#163`); `cambium#371` deferred |
| [P8](phases/P8-governed-clio.md) | Governed Clio (hosted Phloem / OmniRoute on AWS `safvr`) | **Active / In Progress**; desktop pinned to `clio-relay.thoughtseed.space` → hosted Phloem (`PR #175`, `hermes#165`); relay attribution headers, Clio UI badge & installed employee check |
| [P9](phases/P9-reporting-receipts.md) | Work evidence and reporting | Next after `v0.7.14` DMG; daily totals + Hermes Telegram receipts (`#165`, `hermes#95`); monthly (`hermes#157`) & meeting closeout (`#166`) deferred |
| [P10](phases/P10-human-operations.md) | Human operations | Parked in Milestone 2 Backlog (`#152`, `#167`–`#169` open, not active) |
| [P11](phases/P11-realtime-acceptance.md) | Realtime acceptance | In Progress; Labs SFU broker `dd04f3dc` live (`team-forge-ts#104`); 1 real 2-person SFU call check (`#26`) in `v0.7.14` launch; formal `#23` ceremony deferred (recording stays off) |
| [P12](phases/P12-installed-acceptance.md) | Installed connected journey | Active via 10-gate Team-of-5 `v0.7.14` launch checklist (`#170`); UI Waves 2–5 (`ISC-329–332`) deferred to organic polish |

First installed value (`v0.7.14` signed DMG): lean P7 + P8 (hosted Phloem/OmniRoute for Clio + attribution) + P11 (2-person SFU call) → immediate next: P9 daily Telegram receipts.

Do not republish old versions to satisfy historical checkboxes. Preserve dormant client discovery and rollback until the retention policy is accepted.
