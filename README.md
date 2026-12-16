# AD361 Final Project — React Counter Application Testing

## Project Overview
A lightweight React and TypeScript state-management counter application built with Vite. The application renders the current numeric count and provides interactive controls to increment, decrement, and reset the state.

## Presentation Items
- Presentation slides in `presentation-and-slides/slides.pdf`
- Presentation video in `presentation-and-slides/video-presentation.mp4`

## Technologies Used
- **Frontend Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Static Analysis:** ESLint
- **Automated Testing & Coverage:** Jest + React Testing Library

## Features Under Test
1. **Initial State Rendering:** Displays the default count (`Count: 0`) upon initial mount.
2. **Increment Control:** Increases the displayed count by `1` per click event.
3. **Decrement Control:** Decreases the displayed count by `1` per click event.
4. **Reset Control:** Restores the displayed count back to `0` from any positive or negative state.
5. **Sequential State Transitions:** Handles rapid or multi-step click sequences across all three controls.

## Team Members & Collaboration
- **Jeremy Clements (`@Jayc1011`)** — Test Plan, Static Testing, Core White-Box Tests, Defect Remediation
- **Evelyn Bushell (`@Eveybushell`)** — Black-Box Design & Execution, Partner Contribution, Presentation Design, Presenter, AI-Assisted Testing Log
