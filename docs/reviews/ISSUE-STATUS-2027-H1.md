# 2027 H1 issue status review — candidate only

Review date: 2027-01-01. Baseline: ba7b43c9c5c1467c919254a3ae9f8931b0795932, snapshot 2026-H2 (created 2026-09-27, partial period). New snapshot is an opening-of-period observation, not a report of outcomes through June 30, 2027.

## Evidence acquisition

- [December 29 source-watch run](https://github.com/LimeTreeIsland/dvr-signal/actions/runs/52422263116), artifact 18102883421: 7 checked, 5 changed response fingerprints, 2 unchanged. The eCFR response redirected to a blocking page and is not a valid regulation fingerprint.
- TinyFish re-fetched the exact 7 allowlisted URLs on January 1: 6 returned source text; the CSNA URL returned HTTP 403. No January 1 byte-level fingerprint comparison was available. The prior successful CSNA fingerprint was unchanged on December 29; this does not establish current access or new content verification.
- The superseded draft is not allowlisted; its previously reviewed figures remain historical conflict evidence. No new URLs were added to monitoring or new evidence sources to the registry.
- Public search surfaced an October 2026 strategic metrics report (DVR_SP.pdf; potential service-timeliness and other outcome evidence) and an alternate CSNA URL. They are not allowlisted and were not adopted or used to replace indicators. Any expanded monitoring should be separately approved.

| Source | Dec. 29 watch | Jan. 1 extraction | Finding |
|---|---|---|---|
| DVR_STATE_PLAN_PAGE_2026 | changed | retrieved | Effective dates July 12, 2026 through June 30, 2028 confirmed. Redirect to the current DSHS State Plan page; official plan link now uses the www.dshs.wa.gov host. No tracked proposition changed. |
| DVR_STATE_PLAN_FINAL_2026 | unchanged | retrieved | Final-plan statements of 64% VRC4 caseloads above 100, 37 hires in the prior year, $17.5M/$27.4M case-service expenditures, $7.5M projected funding gap, $3.5M lower SSA reimbursement, 48-hour contact standard, 10-day documentation, and 30-day departure reply reconfirmed in extracted text. These are existing report-period measures, not new 2027 outcomes. |
| DVR_OOS_CURRENT | changed | retrieved | All five categories remain closed in the official current table; original closure date December 8, 2025. Observation January 1, 2027. No waitlist count established. |
| DVR_CSNA_2025 | unchanged | fetch_error | TinyFish returned HTTP 403 for the exact allowlisted URL. Dec. 29 GitHub monitor reported identical SHA-256 to preceding check, redirecting to /media/4793/download?inline. Prior CSNA measures, narrative/table conflict and citation retained; current extraction not reverified. |
| DVR_STRATEGIC_GOALS_2026 | changed | retrieved | Redirect to past strategic plan; June 2026 targets remain as previously recorded. Target achievement not established by this page. |
| FED_ECFR_361_36 | changed | retrieved | Dec. 29 monitor's final URL was unblock.federalregister.gov, not regulation text; its hash difference is not evidence of legal amendment. TinyFish returned section 361.36 text at canonical eCFR section. No legal interpretation or rule changed. |
| FED_RSA_VR_PROGRAM | changed | retrieved | Formula-grant program description reconfirmed. No new Washington-specific award or expenditure measure established. |

## Neutral what changed

| Issue | Prior recorded indicator | January 1 disposition |
|---|---|---|
| Resource capacity | 5 of 5 closed | 5 of 5 closed, re-observed January 1. No current waitlist count established. |
| Counselor workload | 64% final; 40% draft | Final 64% reconfirmed; previously reviewed draft 40% retained, unresolved. No comparable trend. |
| Staff continuity | 43.0% of 682 reported one counselor | Prior CSNA value carried forward; extraction blocked; narrative/table discrepancy retained. |
| Funding | $27.4M PY2024 vs $17.5M PY2021 | Same reported measures, not a new financial-period observation. |
| Communication | 48-hour response and 10-day documentation standards | Same plan standards reconfirmed; actual compliance remains unknown. CSNA reachability not re-extracted. |
| Staffing pipeline | 37 hires in prior year | Same final-plan statement; not a new hiring count. |
| Accessibility | 93.6% primary language access (n=839) | Prior CSNA value carried forward; not newly measured. June 2026 ADA target result not established from allowlist. |

## Verification and boundaries

Main commit ba7b43c9c5c1467c919254a3ae9f8931b0795932: existing Application checks run 36387194184 passed typecheck, lint, tests, and build. Candidate CI must independently pass. Existing validator and neutral diff script are exercised in the candidate test suite, and validation includes the new snapshot. Existing historical snapshot files are unchanged. Participant and Combined remain disabled (n≥10 floor and existing disclosure rules preserved); no composite score, legal interpretation, metric definition, source hierarchy, or privacy change. This draft is not approved for publication.
