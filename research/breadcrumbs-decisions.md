# Breadcrumbs: Slide Decision Log

Scope approved: five slides plus supporting research, without changing the
existing demo, original slide content, deployment, or dependencies.
Implementation and synthesis are AI-assisted; no user/team authorship is inferred.

| Decision | Rationale / basis |
| --- | --- |
| Integrate the active `introduction-deck`, not React legacy files | Current root output and package build select this static deck. |
| Preserve original slide indices 0-12 and scene indices 0-6 | Retains existing GPS build, solution reveal, deep links, media, and teammate content. |
| Three main slides, two explicit Q&A backups | Adds about two scripted minutes while preparing substantive Q&A. Backups stay out of ordinary main progression. |
| Four-column competition visual | Shows named competitor strengths alongside a clearly proposed Breadcrumbs focus; no unsupported feature checkmarks. S1-S8. |
| Proposed workflow-fit positioning | Indoor/photo/access-aware features already exist; uniqueness, lower cost, and superiority are not established. |
| Two distinct review/access boundaries | Content validity is not authorization. Reports are reviewed; restricted data requires trusted permissions. S6, S11. |
| No credentials in browser storage | Local storage is not a security boundary. Optional cache is public-only, explicitly limited. S12. |
| Label architecture/controls proposed | Lexi's demo is team-confirmed; production services were not independently inspected or implemented here. |
| Outcome labels, not invented charts | Defines prospective evaluation dimensions without fabricating testing or improvements. S9-S10. |
| Operations and risks go in backup | Supports real-world feasibility without replacing another member's business/GTM strategy. |
| Reuse Archivo, DM Sans, charcoal, gold, stage dimensions | Scoped stylesheet, semantic HTML, simple SVG connectors; no new fonts, packages, or product features. |
| Minimal animation | Existing scene transitions remain; research slides use existing slide fades and no new timers/canvas effects. |
| Source IDs and clickable references | Evidence is traceable to real URLs; full methods and limitations stay in concise research notes. |

## Assumptions / Unresolved Issues

- The repository contains the introduction and these additions, not every
  external final-pitch section. Confirm the demo/business/closing handoff order.
- Existing stakeholder quotes and the numeric population headline were not
  revalidated or edited; their owners should confirm source/consent/wording.
- Proposed operating controls must be reconciled with the team's existing
  privacy plan and actual operator requirements before production commitments.
- Floor-plan/photo permission, credential integration, staff availability,
  accessibility validation, pricing, adoption, and impact are not validated here.
- No new experiment, user recruitment, measured outcome, backend, routing engine,
  partnership, or deployment is part of this contribution.

## Attribution and Review

Evidence of completed work: five integrated slides, the source log and
comparative analysis, metric definitions, operating/risk models, and presenter Q&A.
Add human reviewer names and actual rehearsal observations only after review.
Do not use source-control commit counts as a measure of teammates' overall effort.

## Implementation Verification

- `node --check introduction-deck/app.js` and `git diff --check`: passed.
- Compared the original 13 slide sections against HEAD: unchanged byte-for-byte.
  All 18 slide indices, 9 scenes, heading references, IDs, and local assets checked.
- Existing installed Chrome, headless: verified main progression/end, overview
  access to both backups, backup next/previous, Home/End, source-link Enter handling,
  and the original GPS slide's two-step reveal.
- Browser text-bound checks passed on all five new slides at 1600x900 and on
  representative architecture/operations slides at narrow portrait/landscape
  window sizes. Inspected screenshots and corrected text-wrap collisions.
- Five 1600x900 captures: `research/screenshots/slide-14.png` through `slide-18.png`.
- These are local implementation checks, not user testing, a full accessibility
  audit, or a timed team rehearsal. No package installation, commit, push, or deploy.

## Main-Slide Visual Revision (December 2, 2026)

- The original main slides 14-16 now occupy 35-37 after teammate additions.
  Preserve current numbering, all teammate sections, demo assets/logic, and backups.
- Match rendered feature/story references: regular-weight Archivo headlines,
  simple DM Sans labels, unboxed compositions, existing gold pins/crumbs,
  landmark imagery, and the preceding athlete persona/crop.
- Replace analytical cards and architecture boxes with illustrated product
  profiles, a people-led information story, and athlete-centered pilot goals.
  Keep sources, technical detail, metric definitions, and limitations in notes.
- Retain concise proposed-design/metrics labels; no production or outcome claim.
  Competitor profiles show selected strengths, not an exhaustive absence matrix.
- Browser checks: all three desktop renders have no text collisions or stage
  overflow; representative narrow portrait/landscape checks pass. Keep the stage
  from flex-shrinking before scaling only while a revised main slide is active.
- Navigation checks pass for the three mains, main-end stop, overview, both
  backups, Home/End, and the original GPS build. All 36 non-target slide sections,
  the runtime, base stylesheet, and original Q&A CSS rules are preserved.
- Updated captures: `screenshots/slide-35-competition.png`,
  `screenshots/slide-36-data-privacy.png`, and
  `screenshots/slide-37-social-impact.png` (1600x900).

## Follow-up Content Pass

- Keep the current three-slide identity; replace only the competitive visual and
  data explanation, remove visible "proposed"/pilot-status text, and suppress the
  course/date footer on these three slides only. Preserve Breadcrumbs branding.
- Comparison: gold **Our design** column, documented-support checks, X only for
  different primary focus, and dashes for unverified features. Do not invent
  competitor absences or present design-scope checks as implemented capabilities.
- Replace the process diagram with useful places, reviewed contributions,
  minimized personal data, and role-appropriate/accessibility-aware design.
- Assignment 7 was not accessible; use existing inventory/privacy evidence without
  attributing invented content to the absent attachment.
- Preserve the social-impact composition and five aspirations. Removing the
  status footer does not convert them into measured results; retain that
  distinction and implementation limits in presenter notes.
- Verified in Chrome: no text collisions, clipping, removed-status wording, or
  course/date footer on the three mains; branding remains. Desktop and narrow
  layouts, table semantics, overview, main-end stop, backup navigation/footer,
  and the original GPS build pass. Non-target slide sections remain unchanged.
- Runtime edits are limited to the three overview descriptions; no navigation or
  product logic changes. Updated the same three screenshot paths listed above.
