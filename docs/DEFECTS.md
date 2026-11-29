# Defect Management Report

## Defect 1: DEF-01 — Potential Stale State Closure on Rapid Click Events
- **Defect ID & Title:** `DEF-01` — Potential Stale State Closure in Direct State Setter Calls
- **Related Test or Review:** Static Code Review (`SR-01` in `docs/STATIC_TESTING.md`)
- **Environment:** React 19, TypeScript, Vite, WSL2 Ubuntu, Chrome Browser
- **Code Location:** `src/App.tsx`, Lines 9–10 (`onClick={() => setCount(count + 1)}` and `onClick={() => setCount(count - 1)}`)
- **Expected Result:** State updates should reference the latest queued React state via functional updater callbacks (`prev => prev + 1`).
- **Actual Result:** Inline handlers closed over the stale render-scoped `count` variable directly.
- **Severity & Priority:** Severity: Medium | Priority: Medium
- **Status:** **Closed / Fixed** (Refactored to `setCount((prev) => prev + 1)` and verified with `WB-02`).

---

## Defect 2: DEF-02 — Unbounded Negative Count on Decrement from Zero
- **Defect ID & Title:** `DEF-02` — Counter Decrements Below Zero Without Lower-Bound Guard
- **Related Test or Review:** Static Review (`SR-03`) & Black-Box Test Case `BB-05`
- **Environment:** React 19, TypeScript, Vite, WSL2 Ubuntu, Chrome Browser
- **Steps to Reproduce:**
  1. Launch the application at initial state (`Count: 0`).
  2. Click the **Decrement** button once.
- **Expected Result:** The counter stops at the lower boundary of `0` (`Count: 0`) and does not display negative counts.
- **Actual Result:** The counter decremented to `-1` (`Count: -1`).
- **Severity & Priority:** Severity: Medium | Priority: High
- **Status:** **Closed / Fixed** (Added lower-bound branch guard `prev > 0 ? prev - 1 : 0` in `handleDecrement` and verified with `WB-04`).
