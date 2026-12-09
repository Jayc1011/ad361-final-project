# Black-Box Testing & Code Coverage Report

## 1. Test Strategy & Coverage Targets
- **Target File:** `src/App.tsx`
- **Testing Framework:** Jest + React Testing Library (`src/App.test.tsx`)
- **Techniques Applied:**
  - **Boundary Value Analysis Testing:** Thoroughly test lower-bound values and against an upper value bound
  - **State Transition Testing:** Exercise `handleReset` in multiple cases. Check state value in multiple step test

## 2. Automated Test Cases (`src/App.test.tsx`)
| Test ID | Coverage Type | Action | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| **BB-01** | BVA | Activate `handleDecrement` 3x and check value is 0 | Renders `Count: 0` | **PASS** |
| **BB-02** | BVA | Activate `handleIncrement` 1x, then `handleDecrement` 2x | Renders `Count: 1`, then `Count: 0`, then stays `Count: 0` | **PASS** |
| **BB-03** | BVA | Activate `handleIncrement` 50x, then activate `handleReset` 1x | Renders `Count: 50`, then `Count: 0` | **PASS** |
| **BB-04** | State Transition | activate `handleReset` 1x from initial state of 0 | Renders `Count: 0` | **PASS** |
| **BB-05** | State Transition | Activate `handleIncrement` 2x, `handleReset` 1x, then `handleIncrement` 1x | Renders `Count: 0` after reset, then `Count: 1` | **PASS** |
| **BB-06** | State Transition | Activate `handleIncrement` 2x, `handleDecrement` 1x, `handleIncrement` 2x, `handleDecrement` 1x | Renders `Count: 2` | **PASS** |

## 3. Jest Coverage Report (`npx jest --coverage`)
    PASS src/App.test.tsx
      App Black-Box Component Tests
      √ BB-01 (BVA - Lower Boundary): repeated decrements at 0 never produce a negative count
      √ BB-02 (BVA - Just Above Boundary): decrementing from 1 stops exactly at 0 and stays clamped
      √ BB-03 (BVA - High Positive Value): counter handles large counts and resets cleanly to 0
      √ BB-04 (State Transition - Zero -> Zero): clicking Reset when count is already 0 keeps count at 0
      √ BB-05 (State Transition - Post-Reset Recovery): counter remains functional after resetting from a positive state
      √ BB-06 (State Transition - Mixed Sequence): interleaved increments and decrements maintain accurate state

    File      | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
    ----------|---------|----------|---------|---------|-------------------
    All files |     100 |      100 |     100 |     100 |
     App.tsx  |     100 |      100 |     100 |     100 |
