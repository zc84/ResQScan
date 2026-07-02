# Assessment Report: BA - Prince Sultan Military College of Health Sciences

## Coordinator Review

**Confidence Win Score:** 78%

**Score Explanation:** The draft is comprehensive on software architecture, AI/rules governance, offline operation, cybersecurity, HL7/FHIR readiness, pilot approach, and the deal-owner instruction to consider Sony as the primary device option. However, it partially reframes the requested hardware prototype scope into a software-first Android approach and does not fully map against the detailed hardware component, environmental, fabrication, and prototype specification requirements in `ResQScan5.docx`, sections 5–10. The report also lacks an actual monetary cost breakdown and contains a timeline inconsistency between the executive summary and implementation plan.

### Findings & Gaps
- `ResQScan5.docx`, sections 5–10 request a hardware prototype, component functions, target specifications, operational environment requirements, and proposed fabrication materials; the draft mostly limits hardware to Sony/fallback evaluation and coordination, without a full compliance matrix against size, weight, scanner speed, IP54, drop, temperature, battery, materials, and IEC 60601-1 design consideration.
- Deal-owner note says Sony should be considered the primary choice if aligned with technical and soft requirements; the draft follows this direction, but assumes “Sony Android device with scanner sled/module” without identifying a specific Sony model or confirming availability of scanner, ruggedization, battery, EMS usability, or SDK support.
- `ResQScan5.docx`, section 18 requests “Cost breakdown: hardware, software, AI/database, integration, testing”; the draft provides hours by work package but no monetary cost estimate and no cost split in the exact requested categories.
- Timeline is internally inconsistent: the executive summary states 8–9 months through pilot-ready MVP and simulation testing, while the implementation plan durations appear to total closer to 10–14+ months before optional controlled pilot support.
- `ResQScan5.docx`, section 16 asks whether the team can develop both hardware prototype and software, recommend barcode scanner module and processor, and define warranty/support scope; the draft does not directly answer these questions, especially scanner/processor recommendation and hardware warranty responsibility.
- The draft assumes Saudi-hosted infrastructure by default; this is directionally aligned with the context but should be explicitly stated as an assumption because no specific cloud host, MOD environment, or procurement-approved hosting provider is assigned in `Dacument11 1.docx`.
- The draft excludes production-grade hardware manufacturing and SFDA certification, which is reasonable, but should more clearly distinguish between required pilot prototype hardware deliverables and excluded production/certification activities.
- Submission-specific items such as ownership terms for source code, design files, and IP are mentioned only generally and not resolved into concrete proposed terms.

### Submission Requirements

| # | Item (exact wording from RFP) | Section | Status |
|---|---|---|---|
| 1 | Pilot-ready software version | `ResQScan3.docx`, section 7 | Included in this report |
| 2 | AI enhancement plan | `ResQScan3.docx`, section 7 | Included in this report |
| 3 | Medical database architecture | `ResQScan3.docx`, section 7 | Included in this report |
| 4 | Integration capability assessment | `ResQScan3.docx`, section 7 | Included in this report |
| 5 | Cybersecurity overview | `ResQScan3.docx`, section 7 | Included in this report |
| 6 | Development timeline and estimated cost | `ResQScan3.docx`, section 7 | Included in this report |
| 7 | Maintenance and support plan | `ResQScan3.docx`, section 7 | Included in this report |
| 8 | Technical approach and architecture. | `ResQScan5.docx`, section 18 | Included in this report |
| 9 | Prototype deliverables and exclusions. | `ResQScan5.docx`, section 18 | Included in this report |
| 10 | Estimated timeline by phase. | `ResQScan5.docx`, section 18 | Included in this report |
| 11 | Cost breakdown: hardware, software, AI/database, integration, testing | `ResQScan5.docx`, section 18 | Must be supplied as a separate attachment |
| 12 | Required inputs from inventor/team. | `ResQScan5.docx`, section 18 | Included in this report |
| 13 | Ownership terms for source code, design files, and intellectual property. | `ResQScan5.docx`, section 18 | Must be supplied as a separate attachment |
| 14 | Post-delivery support, training, and upgrade plan. | `ResQScan5.docx`, section 18 | Included in this report |


## 1. Executive Summary
- **Client need:** ResQScan must reduce medication errors and improve EMS protocol adherence in prehospital emergency care through rapid barcode verification, clinical decision support, offline operation, and automatic documentation.
- **Proposed approach:** Deliver an advanced proof-of-concept / operational MVP for 1–3 EMS units using an offline-first Android handheld application, deterministic clinician-approved rules engine, Saudi-hosted backend, admin dashboard, PHI-safe analytics, and integration-ready HL7/FHIR architecture.
- **Key capabilities:** Medication/patient scanning, allergy/contraindication/dose/route/timing alerts, EMS protocol guidance, automatic intervention records, encrypted 72–96 hour offline cache, secure sync, audit logging, RBAC, and future MOD/hospital EMR readiness.
- **High-level timeline and team:** 8–9 months for discovery through pilot-ready MVP and simulation testing, with a lean 4–5 FTE average team, peaking at 6–7 specialists during build/test. Controlled pilot support can follow over 6–12 months if separately agreed.

Sony hardware will be assessed as the **primary device option** in line with deal-owner guidance, but acceptance will depend on evidence-based alignment with scanner speed, battery life, offline capability, ruggedization, security, integration, and EMS usability requirements. If Sony does not meet the requirements, the same software stack will run on a compliant rugged Android scanner device.

## 2. Compliance Posture
ResQScan should be positioned as **clinical decision support**, not a replacement for paramedic clinical judgment. All medication databases, dose tables, contraindication rules, EMS protocols, and alert logic require written approval by qualified client-appointed clinical stakeholders before pilot use.

The compliance posture should include:
- Clinical governance board, named medical safety owner, rule change-control process, approval records, incident reporting, and risk register.
- DPIA/privacy assessment, DPA/security schedule, retention matrix, breach-notification process, secure deletion, and device retirement procedures.
- Saudi data residency by default for patient-identifiable data unless the client confirms otherwise.
- SFDA/medical-device readiness assessment during discovery; formal SFDA approval/certification is excluded unless separately scoped.
- HIPAA/GDPR readiness only if U.S./EU/UK data subjects or entities become relevant; Saudi healthcare, MOD, and national cybersecurity expectations should remain the primary alignment path once specified.

## 3. Technology Stack & Architecture
ResQScan will be built as an offline-first EMS safety platform: a rugged Android handheld app synchronized to a Saudi-hosted or MOD/on-prem-ready backend.

| Layer | Proposed Technology / Approach |
|---|---|
| Handheld | Sony Android device with scanner sled/module if compliant; fallback rugged Android scanner |
| Mobile app | Native Android/Kotlin |
| Local store | SQLCipher over SQLite |
| Rules engine | Deterministic Kotlin rules module using versioned JSON/DSL |
| Backend | Java/Spring Boot or .NET API |
| Database | PostgreSQL |
| Dashboard | React web application |
| Integration | REST APIs, OpenAPI, FHIR R4 mapping, future HL7 adapter |
| Observability | PHI-safe logs, metrics, crash telemetry, SIEM export-ready |

```mermaid
graph TD
A[EMS User] --> B[Android Handheld]
B --> C[2D Scanner SDK]
B --> D[(Encrypted Local DB)]
B --> E[Versioned Rules Engine]
D --> F[Sync Queue]
F --> G[Secure Backend API]
G --> H[(PostgreSQL)]
G --> I[Admin Dashboard]
G --> J[FHIR/HL7 Adapter]
J --> K[Future EMR/ePCR/CAD]
```

Primary workflow: the paramedic authenticates, scans/selects a patient, scans medication, receives locally computed warnings or protocol guidance, confirms the intervention, and the device stores a time-stamped record. Events synchronize securely when connectivity returns.

## 4. Data Residency & Tenancy
Saudi-hosted infrastructure is assumed by default for pilot and production readiness. MOD/on-prem deployment remains an option if required. Patient-identifiable data, audit logs, analytics, and backups should remain in approved Saudi environments unless the client authorizes otherwise. Cross-border support access, subprocessors, telemetry, and remote administration must be documented and contractually controlled.

Tenancy should support future separation by client, EMS organization, hospital/MOD environment, and deployment region.

## 5. Security Controls (Detailed)
- **Access control:** Secure authentication, role-based access for paramedic, supervisor, clinician reviewer, admin, and support roles; MFA for administrators where feasible.
- **Local protection:** SQLCipher encrypted local cache; Android Keystore-backed key handling; session timeout; device lock; remote wipe if MDM is available.
- **Transmission/security:** TLS 1.2+ or higher, certificate management, secure REST APIs, token-based sessions, replay/idempotency controls.
- **Audit logging:** Immutable-style audit trail for scan events, alerts, acknowledgments, clinical rule changes, sync events, admin actions, and access attempts.
- **Key management:** Segregated secrets, encrypted server-side database/backups, controlled key rotation, restricted support access.
- **Device security:** Hardened support mode, least-privilege device permissions, lost/stolen device procedures, app update process, crash reporting without PHI.
- **SDLC:** Threat modeling, secure coding, dependency scanning, vulnerability remediation, release readiness gates, and security test cycle before pilot.

## 6. AI & Recommendation Engine
Pilot delivery should use a deterministic, clinician-approved rules engine rather than autonomous AI. This is safer, auditable, and easier to validate for emergency care.

The rules engine will support:
- Allergy, contraindication, drug interaction, dose, route, timing/frequency checks.
- EMS protocol guidance for CPR, trauma, airway, shock, anaphylaxis, seizure, triage, and emergency intervention reminders.
- Versioned rulesets with approval status, effective dates, audit trace, and rollback.

The AI enhancement plan will define future use cases such as workflow prioritization, documentation assistance, anomaly detection, and recommendation refinement, subject to de-identification, clinical validation, safety guardrails, and human-in-the-loop approval.

## 7. Analytics & Product Insights
Analytics will be PHI-safe and operationally focused:
- Medication scan counts.
- Alert categories and acknowledgment rates.
- Documentation completion time.
- Sync success/failure and offline duration.
- Device health, battery/runtime indicators, and app stability.
- Usability and pilot feedback indicators.

Core event dictionary: `scan_started`, `scan_resolved`, `alert_shown`, `alert_acknowledged`, `intervention_confirmed`, `sync_completed`, `sync_failed`, `rule_updated`, `device_registered`.

Dashboards should show aggregate metrics by unit, device, protocol, and reporting period, avoiding PHI in logs, diagnostics, push notifications, and analytics.

## 8. Offline-First Strategy (if applicable)
ResQScan is offline-first by design. The handheld will store current medications, approved protocols, limited authorized patient profile data, open EMS cases, intervention events, alerts, and sync metadata in an encrypted local database for the required 72–96 hours.

Sync will use append-only event upload, server acknowledgment, retry/backoff, payload hashing, and idempotency. Clinical events are preserved over overwrite. Medication and protocol updates are versioned; active cases continue on their loaded ruleset, while new cases receive the latest approved rules after sync.

## 9. Core Data Model (Outline)
Key entities:
- **User / RolePermission:** users, roles, permissions, license number, language, status.
- **Device:** serial number, model, OS, scanner model, assigned unit, status, last sync.
- **Patient / PatientClinicalProfile:** minimal patient identifiers, allergies, conditions, medications, risk flags.
- **Medication:** barcode/GTIN, drug name, strength, formulation, manufacturer, route options.
- **DoseRule / ClinicalProtocol / RuleSet:** dose ranges, route, frequency, protocol source, approval status, versioned logic.
- **EMSCase:** patient, unit, complaint, signs/symptoms, vitals, start/end time.
- **InterventionEvent / AlertEvent:** administered medication, dose, route, timestamp, warning, acknowledgment.
- **SyncItem / AuditLog:** sync queue, payload hash, retry status, actor, action, result, timestamp.

## 10. Implementation Plan
| Phase | Duration | Key Deliverables |
|---|---:|---|
| I. Discovery, governance, hardware selection | 4–6 weeks | Workflows, architecture, Sony/comparator decision, compliance assumptions, backlog |
| II. UX, data model, prototype foundation | 6–8 weeks | Clickable UI, Android shell, scanner abstraction, encrypted DB, backend skeleton, sync design |
| III. Core MVP build | 10–14 weeks | Scan-to-alert-to-documentation workflow, rules engine, offline cache/sync, admin screens, audit logs |
| IV. Integration, security, pilot packaging | 8–10 weeks | RBAC, encryption, TLS, FHIR prototype, export package, training/support procedures |
| V. Bench, simulation, controlled pilot | 2–3 months + optional 6–12 month support | Test reports, usability results, pilot deployment to 1–3 units, monthly reporting, roadmap |

## 11. Work Breakdown Structure (WBS)
| ID | Task | Description | Hrs | Assumptions | Dependencies | Confidence |
|---|---|---|---:|---|---|---|
| 1.1 | Kickoff & scope | Confirm MVP, stakeholders, success criteria | 40 | 1–3 EMS units | Client access | Med |
| 1.2 | EMS workflow mapping | Scan, alert, documentation, sync flows | 40 | English-first | EMS SMEs | Med |
| 1.3 | Architecture definition | Mobile/backend/sync/security/hosting | 40 | Standalone pilot | Scope | Med |
| 1.4 | Sony hardware evaluation | Assess Sony device/sled fit | 40 | Sony preferred | Sony model | Low |
| 1.5 | Fallback hardware evaluation | Compare rugged Android scanners | 40 | No production hardware | Supplier data | Med |
| 1.6 | Governance/backlog | Acceptance, risks, clinical approval | 40 | Client signoff | Clinical owners | Med |
| 2.1 | Information architecture | Roles, navigation, i18n-ready labels | 40 | Arabic-ready | Workflows | Med |
| 2.2 | Wireframes | Glove-friendly EMS screens | 40 | 1 design cycle | UX input | Med |
| 2.3 | Clickable prototype | Stakeholder review prototype | 40 | Remote review | Wireframes | Med |
| 2.4 | Android shell | Kotlin app and build pipeline | 40 | Native Android | Device decision | Med |
| 2.5 | Auth/session screens | Login, timeout, logout | 40 | Standard auth | Backend auth | Med |
| 2.6 | Scanner abstraction | SDK wrapper for Sony/fallback | 40 | SDK available | Hardware | Low |
| 2.7 | Encrypted local DB | SQLCipher schema/access layer | 40 | Android-compatible | Data model | Med |
| 2.8 | Local cache models | Medication, protocol, patient, events | 40 | Limited dataset | Schema | Med |
| 2.9 | Mobile foundation tests | Unit tests, DB, scanner mocks | 40 | No full lab | App shell | Med |
| 3.1 | Patient entry | Scan/manual identifier workflow | 40 | Voice excluded | Scanner | Med |
| 3.2 | Medication lookup | Barcode to local medication match | 40 | Dataset provided | Local DB | Med |
| 3.3 | Medication detail | Drug/strength/form/manufacturer view | 40 | Normalized data | Med DB | Med |
| 3.4 | Condition capture | Complaint, symptoms, vitals | 40 | Minimal EMS form | UX | Med |
| 3.5 | Alert UI | Severity, acknowledge, buzzer/LED hooks | 40 | Device support | UX/device | Low |
| 3.6 | Allergy alerts | Allergy matching and warnings | 40 | Allergy data | Rules | Med |
| 3.7 | Contraindication alerts | Contraindication flow | 40 | Approved rules | Rules | Med |
| 3.8 | Dose/route/timing checks | Validation warnings | 40 | Deterministic | Dose data | Med |
| 3.9 | Intervention confirmation | Confirm/administer/cancel | 40 | Judgment retained | Alerts | Med |
| 3.10 | Auto documentation | Time-stamped intervention record | 40 | Standard fields | Confirmation | Med |
| 3.11 | Offline case lifecycle | Open/close case and retention | 40 | 72–96 hrs | Local DB | Med |
| 3.12 | Sync status UX | Queue, last sync, errors | 40 | APIs ready | Sync design | Med |
| 4.1 | Rules DSL/schema | Reviewable JSON/DSL format | 40 | No autonomous AI | Clinicians | Med |
| 4.2 | Runtime evaluator | On-device rule evaluation | 40 | Limited complexity | DSL | Med |
| 4.3 | Rule versioning | Load/activate/retain versions | 40 | Versioned updates | Runtime | Med |
| 4.4 | Medication model | Drug/barcode structures | 40 | Client validates | Sources | Med |
| 4.5 | Dose structures | Adult/pediatric limits | 40 | Approved tables | Sources | Low |
| 4.6 | Contra/allergy model | Interaction/contra/allergy structures | 40 | Limited dataset | Sources | Med |
| 4.7 | Protocol checklist model | CPR, trauma, airway, shock, seizure | 40 | Core only | Protocols | Med |
| 4.8 | Import tooling | Seed import and validation reports | 40 | Usable data | Dataset | Low |
| 4.9 | AI enhancement plan | Roadmap for future AI | 40 | Plan only | Architecture | High |
| 5.1 | Backend setup | API framework, envs, CI | 40 | Spring/.NET | Architecture | Med |
| 5.2 | PostgreSQL schema | Users, devices, meds, events | 40 | Pilot-scale | Data model | Med |
| 5.3 | Auth API | Login, tokens, sessions | 40 | Standard auth | Infra | Med |
| 5.4 | RBAC API | Paramedic/supervisor/clinician/admin | 40 | Basic roles | Auth | Med |
| 5.5 | User admin | User/role/status screens | 40 | Basic dashboard | RBAC | Med |
| 5.6 | Device registration | Onboarding/assignment/status | 40 | 1–3 units | IDs | Med |
| 5.7 | Medication admin | Manage meds/barcodes | 40 | Licensing excluded | Schema | Med |
| 5.8 | Protocol/rule admin | Upload/approve/publish versions | 40 | Simple approval | Rules | Med |
| 5.9 | Case/event APIs | Receive cases/interventions/alerts | 40 | Event-sourced | Mobile | Med |
| 5.10 | Sync endpoints | Retry-safe upload/download | 40 | REST only | APIs | Med |
| 5.11 | Conflict/idempotency | Hashing, duplicates, preservation | 40 | Simple policy | Sync | Med |
| 5.12 | Audit logging | Clinical/admin audit trace | 40 | DB-backed | APIs | Med |
| 5.13 | Device monitoring | Last sync, version, health | 40 | Device exposes data | API | Low |
| 5.14 | Basic analytics | Alerts, scans, sync reliability | 40 | PHI-minimized | Events | Med |
| 6.1 | Deployment scripts | Saudi/MOD-ready container deploy | 40 | Env available | Backend | Low |
| 6.2 | TLS/API hardening | HTTPS, headers, controls | 40 | Certs provided | Deploy | Med |
| 6.3 | Local key hardening | Android Keystore/DB keys | 40 | Keystore support | Mobile DB | Med |
| 6.4 | Server encryption | DB/backups/secrets baseline | 40 | Hosting support | Infra | Med |
| 6.5 | Observability | Logs, crash, telemetry | 40 | PHI-safe | Backend/mobile | Med |
| 6.6 | Threat model | Data flow and misuse cases | 40 | Baseline | Architecture | Med |
| 6.7 | Privacy assessment | Minimization/retention/deletion | 40 | Advisory | Data model | Med |
| 6.8 | SFDA readiness | Classification/gap roadmap | 40 | No certification | Clinical scope | Low |
| 6.9 | Support/IP framework | Warranty, SLA, IP, change control | 40 | Terms open | Client/legal | Med |
| 7.1 | API design | Secure REST/OpenAPI docs | 40 | No named EMR | Backend | Med |
| 7.2 | FHIR patient mapping | Patient/Encounter prototype | 40 | Sample data | Data model | Med |
| 7.3 | FHIR medication mapping | MedicationAdministration mapping | 40 | FHIR R4 | Med model | Med |
| 7.4 | FHIR documentation mapping | Intervention/alert export mapping | 40 | Prototype | Events | Med |
| 7.5 | Pilot export package | CSV/JSON/FHIR bundle exports | 40 | No live EMR | Backend | Med |
| 7.6 | Integration assessment | HL7/ePCR/CAD/EMR/BLE/USB-C roadmap | 40 | Assessment | Client inputs | Med |
| 8.1 | Test plan | Traceability and acceptance tests | 40 | Criteria frozen | Scope | Med |
| 8.2 | Scanner testing | Speed and barcode coverage | 40 | Devices available | Hardware | Low |
| 8.3 | Offline/sync testing | 72–96 hr retention/recovery | 40 | Stable env | Sync | Med |
| 8.4 | Battery/rugged coordination | Runtime, thermal, drop/IP54 validation | 40 | Prototype only | Hardware | Low |
| 8.5 | Clinical simulations | Chest pain, trauma, anaphylaxis, seizure, CPR | 40 | Clinician input | Rules | Med |
| 8.6 | Usability testing | Paramedic sessions/feedback | 40 | Limited sessions | Pilot users | Med |
| 8.7 | Security remediation | Baseline testing and fixes | 40 | No accreditation | Infra | Med |
| 8.8 | Training materials | Quick guide, deck, admin notes | 40 | English only | Final build | High |
| 8.9 | Pilot deployment/report | Deploy 1–3 units, report, roadmap | 40 | Limited support | Acceptance | Med |
| 9.1 | Project management | Planning, reporting, risks | 40 | Lean governance | All | High |
| 9.2 | QA coordination | Test cycles, triage, release readiness | 40 | One MVP release | Team | Med |
| 9.3 | Final documentation | Architecture, cybersecurity, support plan | 40 | Final build | Delivery | High |

## 12. Effort & Cost Estimate
| Work Package | Hours | Confidence |
|---|---:|---|
| WP1 Discovery, Architecture, Governance, Hardware | 240 | Medium |
| WP2 UX/UI and Mobile Foundation | 360 | Medium |
| WP3 Core Clinical Workflow | 480 | Medium |
| WP4 Rules Engine and Medical Database | 360 | Medium-Low |
| WP5 Backend, Sync, Admin Dashboard | 560 | Medium |
| WP6 Security and Infrastructure | 360 | Medium-Low |
| WP7 Integration Readiness | 240 | Medium |
| WP8 Testing, Pilot Packaging, Support | 360 | Medium-Low |
| WP9 Delivery Management and QA | 120 | Medium |
| **Total** | **3,080** | **Medium** |

Recommended contingency: **20–30%**, driven by Sony hardware uncertainty, clinical validation dependency, offline sync complexity, Saudi/MOD security ambiguity, and regulatory readiness risk.

## 13. Team Composition
| Role | FTE | Responsibilities |
|---|---:|---|
| Project Manager / Scrum Lead | 0.4 | Planning, reporting, risks, acceptance |
| Solution Architect | 0.3 | Architecture, security, integration governance |
| Business / Clinical Analyst | 0.6 | EMS workflows, clinical rule mapping |
| UX/UI Designer | 0.4 | EMS UX, dashboard UX, usability |
| Android Engineer | 1.2 | App, scanner, offline DB, workflows |
| Backend Engineer | 1.2 | APIs, sync, PostgreSQL, auth, audit |
| Full-Stack/Admin Engineer | 0.8 | Dashboard, analytics, reporting |
| QA/Test Engineer | 0.8 | Functional, offline, simulation, regression |
| DevSecOps Engineer | 0.4 | Deployment, TLS, observability, hardening |
| Hardware/Rugged Device Consultant | 0.2 | Sony/fallback evaluation and testing |
| Regulatory/Security Consultant | 0.2 | SFDA, privacy, Saudi/MOD readiness |
| Clinical Safety Advisor | 0.2 | Clinical validation support |

## 14. Risks & Mitigations
| Risk | Mitigation |
|---|---|
| Sony device may not meet EMS requirements | Evaluate first using compliance matrix; retain fallback rugged Android path |
| Incorrect clinical recommendations | Deterministic rules, clinician approval, audit trail, support-only disclaimer |
| SFDA pathway unclear | Include readiness review; exclude certification unless separately scoped |
| Saudi/MOD cybersecurity requirements may emerge | Saudi-hosted baseline; change-control for formal accreditation |
| Clinical source of truth not finalized | Client clinicians approve all drug/protocol content before pilot |
| Offline sync conflicts | Append-only event preservation, retry, hashing, idempotency |
| EMR/ePCR/CAD systems unnamed | Provide FHIR/API readiness; live integrations priced after systems confirmed |
| Arabic becomes pilot-critical | Architecture-ready; full bilingual content/testing treated as change in scope |
| Hardware fabrication/certification complexity | Prototype validation coordination only; production manufacturing excluded |

## 15. Deliverables
- Approved solution architecture and implementation backlog.
- Sony/comparator hardware compliance matrix and selection recommendation.
- Pilot-ready Android app.
- Encrypted local database and offline sync capability.
- Clinician-approved deterministic rules engine framework.
- Medical database architecture and seed import mechanism.
- Admin dashboard for medications, protocols, users, devices, audit, and analytics.
- Secure backend APIs, PostgreSQL schema, and deployment scripts.
- FHIR mapping prototype and integration capability assessment.
- Cybersecurity overview, threat model, privacy assessment, and SFDA readiness review.
- Test plan, simulation results, scanner/offline/battery validation reports.
- Training materials, quick reference guide, support/maintenance plan, warranty assumptions, and pilot report/roadmap.

## 16. Appendices
### A. DPIA Outline
Data categories, lawful basis/consent in emergency settings, PHI minimization, device storage, Saudi residency, subprocessors, retention, breach response, DSAR/access/correction/deletion, secure disposal.

### B. Audit Event Catalog
Login/logout, failed login, patient selected, medication scanned, alert shown, alert acknowledged, intervention confirmed/cancelled, rule updated, protocol approved, sync completed/failed, device registered, admin change, export generated.

### C. Data Retention Matrix
- Local device cache: 72–96 hours target or until confirmed sync, subject to pilot policy.
- Clinical intervention records: per client/MOD healthcare retention rules.
- Audit logs: retained for compliance investigation and clinical traceability.
- Analytics: aggregate and PHI-minimized where possible.
- Retired/lost devices: remote wipe where MDM is available; otherwise documented recovery and key revocation process.

### D. Key Exclusions Unless Separately Scoped
SFDA approval/certification, production-grade hardware manufacturing, final live EMR/ePCR/CAD integration, autonomous AI clinical recommendations, full bilingual Arabic/English content, formal MOD cybersecurity accreditation, large-scale rollout, and source-code/design-file assignment beyond agreed IP terms.