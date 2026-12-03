# Breadcrumbs: Presenter Notes

Current deck: main slides 35-37 (originally 14-16); backups 38-39
(originally 17-18). Teammates added product and athlete-journey slides before
this section. Source IDs resolve in `breadcrumbs-evidence.md`.
Target total: about two minutes; timing requires rehearsal. The existing demo
and all teammate content are unchanged.

## 35. Competitive Analysis & Differentiation (40 seconds)

Headline: **Made for the Village.**
Message: our proposed differentiation is the Olympic/Paralympic Village experience
and organizer/community workflow, not exclusive navigation technology.
Visual: seven-row comparison table with a gold Breadcrumbs column. "Our design"
means intended scope, not implemented production features. Checkmarks in competitor
columns mean documented support; X means different primary product focus, not
technical inability; a dash means not verified, not unavailable.
Sources: S1-S8, S13-S15 and the team's prior-assignment summary.

Script: "Breadcrumbs brings these design choices together around the Olympic
and Paralympic Village. Other platforms already offer valuable visual,
accessibility, and language features. Our focus is the whole Village experience:
changing amenities, shared directions checked by organizers, and information
matched to Games credentials. The gold column shows our design scope. A dash
means we could not verify the same workflow in the sources, not that a competitor
cannot provide it."

Comparison detail: Eyedog has established hospital deployments, photo sequences,
barrier-free configurations, and managed updates (S3-S4). QR entry is reported in
the team's prior assignment; it is not an exclusive feature or a newly tested
claim. Mappedin's B2B buyers are venue operators; its end users include visitors.
Mappedin also documents visual previews, temporary locations, and editing (S5-S6).
Google's broad outdoor use and free individual access come from the team's summary;
this slide does not make a price comparison. Public contributions are documented
by Google (S2). Photographs, accessibility, temporary updates, and permission-aware
navigation are not claimed to be unique to Breadcrumbs.

Cell-level definitions and sources are in the evidence matrix. Google has
accessibility information and multilingual support: keep its checks. Eyedog and
Mappedin support changing routes; Mappedin also documents pop-up locations.
Photo/landmark guidance groups related approaches without equating Eyedog's photo
sequence with Mappedin's RealView/landmarks. Accreditation here means Games
credential integration, not generic access-aware routing. Do not present dashes
as proven missing features, or the gold checks as completed implementation.

- **Why not buy an existing platform?** A real pilot should compare adapting
  one with an independent implementation. The prototype tests workflow/experience;
  we have not proved rebuilding the technology is preferable.
- **What is innovative?** Domain-specific experience and operating workflow.
  Value over existing tools remains a hypothesis, not a validated moat.
- **Do competitors lack crowdsourcing or accreditation?** This review did not
  establish every implementation. Do not turn missing documentation into "No."

Rubric: Innovation & Real-World Feasibility; Overall Presentation.

## 36. Underlying Data, Technology & Privacy (40 seconds)

Headline: **Helpful data. Handled with care.**
Message: use useful place information, review shared contributions, minimize
personal information, and respect accessibility and access permissions.
Visual: familiar map/photo/directions imagery beside four plain-language
principles, without a technical process diagram or backend terminology.
Sources: S6, S10-S12.

Script: "We want data to make the Village easier to navigate, not make athletes
feel watched. Maps and familiar photographs help people recognize where to go.
Shared directions become more useful when organizers check them. Our design
minimizes personal information and matches map visibility to each person's access,
while supporting accessible journeys and venue security. These are responsible
design choices behind the experience, not a claim of a deployed or audited backend."

Assignment 7 was referenced but no attachment or original data inventory was
accessible in this thread/workspace. This wording uses the existing documented
project inventory/privacy principles; do not claim it quotes or independently
checks that unavailable assignment.

Technical explanation for Q&A: authorized digital floor plans and photo/route
contributions enter review, not direct publication. Approved venue data would
carry versions, owners, review dates, and recheck/expiry conditions. Production
requests need trusted issuer permissions and server-side venue/zone/expiry checks
before restricted geometry, images, or instructions are returned. Organizer/
administrator publishing authority is distinct from athlete/coach/volunteer views.
Physical entry rules remain authoritative; hiding a pin is not access enforcement.

Privacy: minimize athlete identity data and routine movement histories. Keep
credentials/session identifiers out of browser local storage; optional storage
is for non-sensitive settings and a bounded public cache only. Restricted data
stays online-only in the proposed pilot model. These are design safeguards to
reconcile with the team's privacy plan, not audited guarantees. Accessibility
requires venue validation as well as readable/usable interface design.

- **Is it implemented?** The interactive demo exists; infrastructure and controls
  here are proposed. Do not imply production deployment.
- **Can a role selector grant access?** No. A trusted operator issues permissions;
  production enforcement must precede delivery of restricted information.
- **Does local storage make data private?** No. Scripts can access it. No sensitive
  credentials/session identifiers; public cache needs age/expiry and clear limits.
- **Why no AI box?** AI is not required for this MVP or authorization decisions.
  Future reviewed drafting is optional, not an implemented claim.

Rubric: Technical Execution & MVP Prototype; Innovation & Real-World Feasibility.

## 37. Measuring Social Impact (35 seconds)

Headline: **More confidence. More independence.**
Message: the intended benefit is an athlete who can explore on their own terms.
Visual: reuse the preceding journey's illustrative athlete persona and portrait
crop, alongside five breadcrumb-linked aspirations. This is not a new participant
photograph, testimonial, or evidence of a completed pilot.
Sources: S9-S10. Exact denominators and methods remain in evidence notes.

Script: "We want athletes to spend less time searching and more time feeling at
home in the Village: finding their own way, completing accessible journeys,
feeling ready to explore, and trusting the directions they receive. Those five
benefits shape our proposed pilot measures. We would track journey time, independent
and accessible completion, confidence, and information accuracy and update speed.
These are goals to evaluate, not improvements we have already measured."

| On-slide aspiration | Proposed operational measure |
| --- | --- |
| Less time searching | Comparable-task completion time, with failures reported separately. |
| Find your own way | Completed tasks without unplanned wayfinding assistance / attempts. |
| Complete an accessible journey | Completion of appropriately verified accessible tasks; step-free tasks are one defined subset, not a universal certification. |
| Feel ready to explore | Consistent before/after confidence question; not proof of safety. |
| Directions you can trust | Correct/current audited instructions plus change-to-publication time, pending count, and oldest unresolved issue. |

No results or improvement percentages are claimed. Physical travel and accessibility
outcomes need a later permissioned field pilot; a screen prototype can inform
interaction and comprehension. Agree targets/baselines with intended users and the
operator before collecting data. Preserve normal assistive devices/agreed support.
The visible pilot/status footer has been removed at the team's request. The five
benefits remain aspirations; no measurements, participant results, or effect sizes
are represented by the portrait or slide language.

- **Have outcomes improved?** Not quantitatively established here. Interviews
  support the need; the demo explores the experience; this is an evaluation plan.
- **What counts as success?** Agree targets with the operator/intended users
  before collection. Known critical route/access errors block publication rather
  than being averaged away.
- **Could Figma establish faster walking?** No. Keep interface-comprehension
  evidence distinct from physical route performance.

Rubric: Problem Discovery & Social Impact; Innovation & Real-World Feasibility.
Normal pitch progression ends at slide 37 in the current local deck.
Press G to choose a backup. Coordinate the handoff to the team's other sections.

## 38. Real-World Implementation & Operational Feasibility (Backup)

Message: after adoption, someone must authorize, capture, validate, publish, and
maintain the content. Roles are responsibilities, not headcount estimates.
Sources: S6-S7, S10-S11. Full operating model is in evidence notes.

Script: "An institution would need more than a software account. It would
authorize the map and photography, identify content owners, validate routes,
approve publication, and maintain updates. We propose starting with a bounded,
permissioned venue area. Launch depends on checked routes, an accountable owner,
and a staff fallback, not assumed floor-plan or accreditation access."

- **UCLA/LA28 permission?** No permission or partnership is claimed here.
- **Staff cost?** Unvalidated; measure capture, review, publication, support,
  and maintenance effort. Do not invent salary, FTE, or pricing assumptions.
- **Is this GTM?** No: this is service operation after an institution agrees,
  not how the team acquires that customer.
- **Accessible means no stairs?** No. Physical requirements include surfaces,
  doors, slopes, clearances, lift operation, and relevant user needs.

Rubric: Innovation & Real-World Feasibility; thoughtful Q&A.

## 39. Key Risks & Mitigation Strategies (Backup)

Message: named owners and residual risks are more useful than a "secure" label.
Visual groups eight risks into content trust, access/privacy, continuity/inclusion,
and adoption/upkeep. Sources: S10-S12; full register in evidence notes.

Script: "Stale directions need a withdrawal process; community reports need
review; and restricted information needs enforceable permissions. Offline access
creates a tradeoff: cached information may be stale, and restricted data cannot
rely on an old authorization decision. These proposed safeguards reduce specific
risks but do not eliminate the need for venue staff and operational ownership."

- **Does it work offline?** Proposed public cache only, visibly aged and limited;
  no claim of current closures or offline authorization. Staff help remains needed.
- **Bad community report?** Staff triage/review, never direct route publication.
- **Low adoption?** Distribution in existing venue workflows is a hypothesis;
  evaluate actual task use, not downloads alone.
- **Guarantee safety?** No. State limitations; do not position this as an
  emergency evacuation system.

Rubric: Innovation & Real-World Feasibility; Overall Presentation.

## Delivery and Navigation

- Main additions: ~2:00. Backups have no allotted main-pitch time.
- Arrow/Space navigation stops at slide 37; G opens all slides, including backups.
- End returns to the last main slide; Home returns to the cover.
- Direct links: #slide-35 through #slide-39. Backups are visibly labeled.
- Use actual existing business/progress/closing material; no replacement was
  invented for externally held teammate content.
- Suggested full pitch: introduction/discovery 2:15; demo 2:30; new section 2:00;
  business/GTM 1:35; progress/next steps 0:55; closing 0:25; buffer 0:20.
