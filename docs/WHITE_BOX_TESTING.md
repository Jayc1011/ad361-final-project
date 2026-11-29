# White-Box Testing & Code Coverage Report

## 1. Test Strategy & Coverage Targets
- **Target File:** `src/App.tsx`
- **Testing Framework:** Jest + React Testing Library (`src/App.test.tsx`)
- **Techniques Applied:**
  - **Statement Testing:** Verifies initial DOM render, `handleIncrement`, `handleDecrement`, and `handleReset` execution paths.
  - **Branch Testing:** Exercises both the `true` (`prev > 0`) and `false` (`prev === 0`) branches of the lower-bound guard in `handleDecrement`.
  - **Loop Testing:** Not applicable (no iterative loop constructs exist in `src/App.tsx`).

## 2. Automated Test Cases (`src/App.test.tsx`)
| Test ID | Coverage Type | Target Path / Logic | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| **WB-01** | Statement | Component mount & initial JSX render | Renders `Count: 0` and three `type="button"` controls | **PASS** |
| **WB-02** | Statement | `handleIncrement` (`prev => prev + 1`) | Sequential clicks increment count accurately to `2` | **PASS** |
| **WB-03** | Branch (`true`) | `handleDecrement` when `prev > 0` | Decrements count from `2` to `1` | **PASS** |
| **WB-04** | Branch (`false`) | `handleDecrement` when `prev === 0` | Blocks negative count and stays at `0` | **PASS** |
| **WB-05** | Statement | `handleReset` (`setCount(0)`) | Resets positive count back to `0` | **PASS** |

## 3. Jest Coverage Report (`npx jest --coverage`)
    PASS src/App.test.tsx
      App White-Box Component Tests
        ✓ WB-01 (Statement): renders initial count of 0 and all control buttons
        ✓ WB-02 (Statement): handleIncrement updates count sequentially using functional state
        ✓ WB-03 (Branch - True Path): handleDecrement decreases count when prev > 0
        ✓ WB-04 (Branch - False Path): handleDecrement prevents negative count when prev === 0
        ✓ WB-05 (Statement): handleReset restores count back to 0 from positive value

    File      | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
    ----------|---------|----------|---------|---------|-------------------
    All files |     100 |      100 |     100 |     100 |
     App.tsx  |     100 |      100 |     100 |     100 |
