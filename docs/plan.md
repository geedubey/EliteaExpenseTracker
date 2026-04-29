# Implementation Plan — Expense Tracker Enhancements (EAX)

## Overview
This plan implements the approved enhancement stories in JIRA project **EAX** for the Expense Tracker. Work is sequenced by dependency (backend → types → frontend integration) and then by priority, with risks called out per phase.

## Stories Summary
| ID | Title | Priority | Points | Phase |
|---|---|---:|---:|---:|
| EAX-2 | Implement Expense CRUD API | High | 5 | 1 |
| EAX-12 | Improve frontend type safety | Medium | 2 | 1 |
| EAX-10 | Restrict CORS origins | Medium | 1 | 1 |
| EAX-14 | Refactor backend for modularity | Medium | 3 | 1 |
| EAX-4 | Connect UI to backend API | High | 3 | 2 |
| EAX-7 | Add end-to-end input validation | High | 3 | 2 |
| EAX-16 | Add edit/delete UI and summary | Low | 3 | 3 |

## Implementation Phases

### Phase 1 — Foundation
**Goal:** Establish stable backend capabilities and frontend typing needed for safe integration.

**Stories:** EAX-2, EAX-12, EAX-10, EAX-14

**Dependencies:** None — can start immediately

**Notes / sequencing inside phase:**
- Start with **EAX-2** (API shape) and **EAX-12** (types) to unblock integration work.
- **EAX-10** and **EAX-14** can run in parallel, but should be completed before Phase 2 to reduce integration churn.

**Risks:**
- Refactor (EAX-14) may break routes/import paths; mitigate with a quick smoke test of endpoints after each refactor step.
- CORS restrictions (EAX-10) can block local UI if misconfigured; keep localhost origin documented and verified.

### Phase 2 — Core
**Goal:** Wire the UI to real persisted server state and ensure invalid data is rejected consistently.

**Stories:** EAX-4, EAX-7

**Dependencies:**
- EAX-4 depends on EAX-2 and EAX-12
- EAX-7 depends on EAX-2 and EAX-12 (and should be coordinated with EAX-4 for UX error display)

**Risks:**
- Backend must be ready before frontend integration (hard dependency); if API contract changes during EAX-14, integration may need rework.
- Validation rules can create mismatches between frontend constraints and backend enforcement; ensure backend is source of truth and frontend mirrors it.

### Phase 3 — Enhancement
**Goal:** Complete user-facing management features once CRUD + integration are stable.

**Stories:** EAX-16

**Dependencies:** EAX-16 depends on EAX-4 (and requires PUT/DELETE endpoints from EAX-2)

**Risks:**
- UI scope creep (editing UX, confirmation modals, formatting); timebox and implement simplest usable flows first.

## Dependency Map
```text
EAX-2 (Backend CRUD) ─┬─> EAX-4 (UI ↔ API integration) ─> EAX-16 (Edit/Delete + Summary)
                      └─> EAX-7 (End-to-end validation)

EAX-12 (Frontend type safety) ─┬─> EAX-4
                               └─> EAX-7

EAX-14 (Backend modular refactor) ── (parallel; recommended before Phase 2)
EAX-10 (CORS restriction) ───────── (parallel; recommended before Phase 2)
```

## Total Effort Estimate
Total: **20 story points** (~8–10 days)

## Definition of Done
- All stories meet their acceptance criteria
- App runs locally end-to-end (UI ↔ API ↔ DB)
- All tests/lint/typecheck pass
- Code reviewed and merged to `main`
