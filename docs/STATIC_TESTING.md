# Static Testing Report

## 1. Automated Static Analysis (ESLint)
**Tool:** ESLint (`npm run lint`)
**Target File:** `src/App.tsx`

### Initial Run Output
    > counter-app-testing-lab@0.0.0 lint
    > eslint .
    (0 errors, 0 warnings)

---

## 2. Manual Code Review (`src/App.tsx`)
**Reviewer:** Jeremy Clements
**Lines Reviewed:** `src/App.tsx` (Lines 1–17)

| Finding ID | Line(s) | Category | Issue Description | Recommended Correction | Final Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **SR-01** | `9–10` | React State Safety | Direct state reference (`setCount(count + 1)` and `setCount(count - 1)`) risks stale state closures if multiple updates are batched within a single render cycle. | Use functional state updates: `setCount((prev) => prev + 1)` and `setCount((prev) => prev - 1)`. | **Logged as DEF-01** |
| **SR-02** | `9–11` | HTML / Accessibility | `<button>` elements omit explicit `type="button"` attributes, which defaults to `type="submit"` if nested inside a `<form>`. | Add `type="button"` to Increment, Decrement, and Reset buttons. | **Pending Fix** |
| **SR-03** | `10` | Input / Domain Logic | `Decrement` allows `count` to drop below `0` into negative numbers without boundary validation. | Add a lower-bound check (`Math.max(0, prev - 1)`) if non-negative count is enforced. | **Logged as DEF-02** |

## 3. Evidence of Corrections Made
- Corrections for **SR-01**, **SR-02**, and **SR-03** will be committed in `src/App.tsx` alongside the defect reports and verified with `npm run lint` and Jest confirmation tests.
