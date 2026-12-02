# Breadcrumbs: Evidence Behind the Pitch

Prepared for ENGR 170, Team 6. Source review: December 1, 2026.
This is an AI-assisted primary-source synthesis and project-specific analysis,
not hands-on competitor testing, user research, or procurement due diligence.

## Source Log

| ID | Source and URL | Supported claim | Boundary |
| --- | --- | --- | --- |
| S1 | Google, Indoor maps: https://support.google.com/maps/answer/2803784?hl=en | Supported venues have indoor floor plans, floor selection, and search. | Not universal coverage or proof of a private Village workflow. |
| S2 | Google, Edit place information: https://support.google.com/maps/answer/7084895?hl=en | Users can submit place-information changes and supporting photos. | Public place contributions are not equivalent to organizer-controlled route publication. |
| S3 | Eyedog.US: https://eyedog.us/ | Photo-landmark directions and ongoing managed maintenance are offered. | Vendor claims; healthcare outcomes must not be transferred to athletes. |
| S4 | Eyedog, Routing: https://eyedog.mobi/blog/how-mathematics-helps-us-guide-patients-in-hospitals | Describes barrier-free routing, temporary reroutes, and sensitive-zone configuration. | Do not infer Olympic credential integration; regional offerings may differ. |
| S5 | Mappedin, Wayfinding: https://www.mappedin.com/wayfinding/ | Landmark directions, RealView previews, step-free routes, and access-level-aware routing are described. | Not proof of superiority, availability in every plan, or accreditation integration. |
| S6 | Mappedin, Map Editor: https://info.mappedin.com/indoor-map-editor | Draft/publish, temporary locations, geometry changes, and closures are documented. | Shows that maintaining temporary content is not a unique feature. |
| S7 | MazeMap, Map Editor: https://www.mazemap.com/our-maps/map-editor | Accessible paths, closures, route editing, and POI management. | Venue-specific implementation is not tested here. |
| S8 | MazeMap, Multiple Map Views: https://www.mazemap.com/post/multiple-map-views-control-how-your-maps-display-for-different-user-groups | Different visibility, routes, and permissions for user groups. | Permissioned views do not establish physical-access or Olympic credential enforcement. |
| S9 | NIST, Usability Testing: https://www.nist.gov/programs-projects/usability-testing | Representative tasks; effectiveness, efficiency, task time, errors, completion, and satisfaction. | Supports metric selection, not any Breadcrumbs outcome. |
| S10 | U.S. Access Board, Accessible Routes: https://www.access-board.gov/ada/chapter/ch04/ | Physical accessibility includes surfaces, slopes, clearances, doors, ramps, and lifts. | Step-free is not a complete accessibility determination or certification. |
| S11 | OWASP, Authorization: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html | Least privilege, deny by default, validate every request. | Recommended production controls, not implemented or audited controls in the demo. |
| S12 | OWASP, HTML5 Security: https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html | Avoid sensitive information and session identifiers in browser local storage. | On-device storage is not inherently private, trusted, or inaccessible to scripts. |

## Competitive Interpretation

| Product | Documented strength | What this review does not establish |
| --- | --- | --- |
| Google Maps | Indoor maps/search, images, public place contributions (S1-S2). | Institution-reviewed, private, credentialed route operation. |
| Eyedog | Photo-landmark navigation, configurable/barrier-free routes, maintenance (S3-S4). | A direct equivalence between different regional offerings or actual accreditation integration. |
| Mappedin | Step-free/access-aware routing, visual previews, temporary content, draft/publish (S5-S6). | Comparative cost, setup effort, or fit for the team's exact Village scenario. |
| MazeMap | Campus-relevant accessible paths, editor, permissioned views/routes (S7-S8). | Olympic-specific workflows or official credential integrations. |
| Breadcrumbs | Team-reported interactive product demo; proposed Village-focused organizer workflow. | Production enforcement, field effectiveness, adoption, or comparative superiority. |

Positioning: **organizer-verified updates for temporary Village amenities**.
This is a workflow-fit hypothesis, not a feature-uniqueness claim. "Not established"
must not become a "No" cell. A photo, 360 preview, and guided photo sequence are
different capabilities. A map permission does not grant physical entry.

## Proposed Impact Evaluation (No Results)

| Measure | Definition/method | Community benefit and limitation |
| --- | --- | --- |
| Efficiency | Median completion time on comparable tasks; report failures separately. | Less searching; affected by mobility, lift waits, familiarity, and conditions. |
| Independence | Tasks completed without unplanned wayfinding assistance / attempts. | Autonomy; normal assistive devices and agreed support are not failures. |
| Step-free completion | Completed, physically verified step-free tasks / eligible attempts. | Fewer barriers; a screen prototype cannot establish physical accessibility. |
| Confidence | Same short before/after rating, e.g. 1-5, with the question documented. | Less uncertainty; self-report is not proof of safe navigation. |
| Accuracy | Correct/current instruction steps / audited steps, checked against venue verification. | Trust; record the audit version, time, and verifier. |
| Responsiveness | Confirmed change to publication time; also report pending count and oldest unresolved item. | Less stale information; a median must not hide unresolved critical issues. |

Future protocol: define comparable tasks, baseline guidance, consent, and targets
with the venue/intended users before collection. Do not compare different people's
walking speeds as product effects. Minimize identity data and avoid publishing
identifiable small subgroups. Current demo evaluation can address comprehension
and interaction; travel-time and physical-access outcomes need a later permissioned
field pilot. No recruitment or new navigation experiment was conducted for these slides.

## Proposed Institutional Operating Model

1. **Authorize/onboard:** facilities approves map/photo use, permitted publication
   layers, venue scope, floor/POI identifiers, and public/restricted boundaries.
2. **Capture:** content steward creates orientation-specific photos and route
   steps; avoid faces, private rooms, and sensitive athlete details.
3. **Validate:** appropriate facilities/accessibility/security reviewers check
   physical conditions, operating hours, route restrictions, and content.
4. **Publish:** venue approver releases a version with content owner, review date,
   and expiry/recheck conditions. Community reports never publish directly.
5. **Maintain:** operations owner handles change notices, urgent triage, withdrawal,
   revalidation, and eventual retirement. Record staff effort; roles are not FTE estimates.

Pilot gate: authorized data, checked routes, an accountable owner, training and
staff-assistance fallback, agreed incident/update process, and an evaluation protocol.
No venue permission, partnership, deployment date, or staffing commitment is confirmed.
This is service operation after adoption, not a replacement customer-acquisition strategy.

## Risk Register

| Risk | Proposed response / owner | Residual risk |
| --- | --- | --- |
| Stale routes/photos | Version, recheck, expire, withdraw known-invalid guidance / venue content owner. | Unreported changes and delayed detection. |
| Incorrect/malicious reports | Review queue; no direct publication; urgent triage / organizer. | Moderator workload, malicious reports, and delay. |
| Accessibility failure | Appropriate physical validation, lift status, staff fallback / facilities + accessibility reviewer. | Temporary obstructions and diverse user needs. |
| Unauthorized disclosure | Trusted issuer; server checks on venue/zone/expiry before data delivery / venue security. | Issuer errors, compromised accounts, revocation delay. |
| Athlete privacy | Minimize data; avoid routine movement histories and client credential storage / privacy owner. | Logs/photos can still identify people. |
| Internet outage | Explicitly aged public cache only; restricted information online-only in this proposed pilot; staff help / operations. | No offline guarantee of current closures or authorization. |
| Low adoption | Put links/QR access in existing venue workflows; evaluate actual tasks / communications + product. | Visibility is not trust or repeated use. |
| Maintenance burden | Bound scope; resource a named steward; measure labor / venue operations + business owner. | Labor may make the service financially unattractive. |

## Unresolved Evidence

- Lexi's existing demo is team-confirmed, not independently tested in this work.
- Current external testing, pricing, research documents, and accreditation details
  were unavailable. Absence from this repository is not absence from team work.
- Existing introduction wording about GPS and the "17,000 athletes" population
  needs owner/source review; those slides were deliberately not changed.
- Do not invent financial validation: onboarding includes mapping, capture,
  review, training; recurring work includes updates, moderation, hosting/support.
  Prices, workload, and procurement assumptions remain with the business owner.
