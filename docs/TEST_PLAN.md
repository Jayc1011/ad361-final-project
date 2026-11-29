# Test Plan — React Counter Application

## 1. Test Objectives
- Verify that the React Counter application accurately initializes, increments, decrements, and resets state across user interactions.
- Identify static code quality issues, React state anti-patterns, and missing boundary guards through manual code review and automated ESLint analysis.
- Execute black-box and white-box test suites to achieve **100% statement and function coverage** across `src/App.tsx`.
- Document, track, fix, and confirm at least two defects discovered during testing.

## 2. Scope
- **In Scope:** `src/App.tsx` component rendering, event handlers (`onClick`), React `useState` transitions, static analysis, black-box testing, and white-box unit testing.
- **Out of Scope:** Vite bundler build internals (`vite.config.ts`), entry-point DOM boilerplate (`src/main.tsx`), and CSS styling (`src/index.css`).

## 3. Test Environment & Tools
- **OS / Shell:** Windows Subsystem for Linux (WSL2 - Ubuntu)
- **Runtime & Package Manager:** Node.js / npm
- **Static Analysis Tool:** ESLint (`npm run lint`)
- **Test Runner & Coverage:** Jest + React Testing Library (`npx jest --coverage`)
- **Version Control:** Git & GitHub (`Jayc1011/ad361-final-project`)

## 4. Test Approach
1. **Static Testing:** Run `npm run lint` to detect lint/type issues, followed by a line-by-line manual review of `src/App.tsx`.
2. **Black-Box Testing:** Verify user-visible DOM output (`Count: X`) using **State Transition Testing** and **Equivalence Partitioning / BVA**.
3. **White-Box Testing:** Write automated Jest tests exercising every statement and event handler branch in `src/App.tsx` and generate a code coverage report.
4. **Defect Management:** Log discovered issues in `docs/DEFECTS.md`, fix them on a feature branch via Pull Request, and re-run Jest to confirm fixes.

## 5. Risks & Mitigations
| Risk | Impact | Mitigation |
| :--- | :--- | :--- |
| Stale state closures during rapid clicks (`setCount(count + 1)`) | Incorrect count under batched updates | Log as defect and refactor to functional state updates (`prev => prev + 1`). |
| Unbounded negative counts on decrement | Unexpected negative values if non-negative count is expected | Document in black-box/defect reports and add lower-bound validation. |
| Git merge conflicts between partners | Lost work or broken `main` branch | Use separate feature branches and peer-reviewed Pull Requests. |

## 6. Entry & Exit Criteria
- **Entry Criteria:** Base application pushed to `main`; both collaborators have working local environments with `npm install` completed.
- **Exit Criteria:** At least 6 black-box and 4 white-box test cases passing; >= 90% statement coverage on `src/App.tsx`; at least 2 defects logged, fixed, and verified; zero ESLint errors.

## 7. Test Deliverables
- `README.md`
- `docs/TEST_PLAN.md`
- `docs/STATIC_TESTING.md`
- `docs/BLACK_BOX_TESTING.md`
- `src/App.test.tsx` & `coverage/`
- `docs/DEFECTS.md`
- `docs/AI_TESTING_LOG.md`
- Presentation Slides & Partner Contribution Summary
