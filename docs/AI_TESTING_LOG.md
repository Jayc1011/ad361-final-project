# AI-Assisted Testing Log

## AI Usage 1: Static Code Review & React Anti-Pattern Identification
- **Testing Activity Supported:** Static Testing (`docs/STATIC_TESTING.md`)
- **Context Provided:** Full 17-line source code of `src/App.tsx` using React `useState(0)` and inline button `onClick` handlers.
- **Complete Prompt:** *"Review this 17-line React TypeScript counter component (`src/App.tsx`) for state update risks, HTML accessibility issues, and boundary edge cases, and format findings into a static review table with line numbers and severity."*
- **How We Used the Response:** Used the structured findings to populate `SR-01` through `SR-03` in `docs/STATIC_TESTING.md` and log `DEF-01` and `DEF-02`.
- **Accepted, Revised, or Rejected:** Accepted `SR-01` (functional state updates) and `SR-02` (`type="button"` attributes); revised `SR-03` to use a ternary lower-bound check (`prev > 0 ? prev - 1 : 0`) so both true and false branches could be explicitly tested in white-box branch coverage.

## AI Usage 2: Black-Box State Transition & Partition Design
- **Testing Activity Supported:** Black-Box Test Design (`docs/BLACK_BOX_TESTING.md`)
- **Context Provided:** Feature list of the counter application (`Increment`, `Decrement`, `Reset`, initial `Count: 0` state).
- **Complete Prompt:** *"Create a State Transition Table and Equivalence Partitioning / Boundary Value Analysis test suite with 6 test cases for a React counter app with Increment, Decrement, and Reset controls."*
- **How We Used the Response:** Incorporated the State Transition Table and 6 black-box test cases (`BB-01` through `BB-06`) into `docs/BLACK_BOX_TESTING.md`.
- **Accepted, Revised, or Rejected:** Accepted all 6 test scenarios; manually executed each case in the browser and updated `BB-05` to `FAIL (DEF-02)` prior to applying the lower-bound fix.

## AI Usage 3: White-Box Jest Branch Coverage Test Generation
- **Testing Activity Supported:** White-Box Automated Testing (`src/App.test.tsx`)
- **Context Provided:** Refactored `src/App.tsx` containing `handleIncrement`, `handleDecrement` (`prev > 0 ? prev - 1 : 0`), and `handleReset`.
- **Complete Prompt:** *"Write Jest and React Testing Library unit tests for `src/App.tsx` that achieve 100% statement and 100% branch coverage across `handleIncrement`, both branches of `handleDecrement`, and `handleReset`."*
- **How We Used the Response:** Placed the generated test cases (`WB-01` through `WB-05`) into `src/App.test.tsx` and ran `npx jest --coverage`.
- **Accepted, Revised, or Rejected:** Accepted the 5 test cases; verified via `npx jest --coverage` that all 5 tests passed and `src/App.tsx` achieved 100% statement, branch, function, and line coverage.
