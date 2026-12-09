import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

describe("App White-Box Component Tests", () => {
  test("WB-01 (Statement): renders initial count of 0 and all control buttons", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Count: 0");
    expect(screen.getByRole("button", { name: /increment/i })).toHaveAttribute("type", "button");
    expect(screen.getByRole("button", { name: /decrement/i })).toHaveAttribute("type", "button");
    expect(screen.getByRole("button", { name: /reset/i })).toHaveAttribute("type", "button");
  });

  test("WB-02 (Statement): handleIncrement updates count sequentially using functional state", () => {
    render(<App />);
    const incrementBtn = screen.getByRole("button", { name: /increment/i });
    fireEvent.click(incrementBtn);
    fireEvent.click(incrementBtn);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Count: 2");
  });

  test("WB-03 (Branch - True Path): handleDecrement decreases count when prev > 0", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /increment/i }));
    fireEvent.click(screen.getByRole("button", { name: /increment/i }));
    fireEvent.click(screen.getByRole("button", { name: /decrement/i }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Count: 1");
  });

  test("WB-04 (Branch - False Path): handleDecrement prevents negative count when prev === 0", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /decrement/i }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Count: 0");
  });

  test("WB-05 (Statement): handleReset restores count back to 0 from positive value", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /increment/i }));
    fireEvent.click(screen.getByRole("button", { name: /reset/i }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Count: 0");
  });

  describe("App Black-Box Component Tests", () => {

  test("BB-01 (BVA - Lower Boundary): repeated decrements at 0 never produce a negative count", () => {
    render(<App />);
    const decrementBtn = screen.getByRole("button", { name: /decrement/i });

    fireEvent.click(decrementBtn);
    fireEvent.click(decrementBtn);
    fireEvent.click(decrementBtn);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Count: 0");
  });

  test("BB-02 (BVA - Just Above Boundary): decrementing from 1 stops exactly at 0 and stays clamped", () => {
    render(<App />);
    const incrementBtn = screen.getByRole("button", { name: /increment/i });
    const decrementBtn = screen.getByRole("button", { name: /decrement/i });

    fireEvent.click(incrementBtn);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Count: 1");

    fireEvent.click(decrementBtn);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Count: 0");

    fireEvent.click(decrementBtn);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Count: 0");
  });

  test("BB-03 (BVA - High Positive Value): counter handles large counts and resets cleanly to 0", () => {
    render(<App />);
    const incrementBtn = screen.getByRole("button", { name: /increment/i });
    const resetBtn = screen.getByRole("button", { name: /reset/i });

    for (let i = 0; i < 50; i++) {
      fireEvent.click(incrementBtn);
    }
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Count: 50");

    fireEvent.click(resetBtn);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Count: 0");
  });

  test("BB-04 (State Transition - Zero -> Zero): clicking Reset when count is already 0 keeps count at 0", () => {
    render(<App />);
    const resetBtn = screen.getByRole("button", { name: /reset/i });

    fireEvent.click(resetBtn);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Count: 0");
  });

  test("BB-05 (State Transition - Post-Reset Recovery): counter remains functional after resetting from a positive state", () => {
    render(<App />);
    const incrementBtn = screen.getByRole("button", { name: /increment/i });
    const resetBtn = screen.getByRole("button", { name: /reset/i });

    // Zero -> Positive -> Zero -> Positive
    fireEvent.click(incrementBtn);
    fireEvent.click(incrementBtn);
    fireEvent.click(resetBtn);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Count: 0");

    fireEvent.click(incrementBtn);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Count: 1");
  });

  test("BB-06 (State Transition - Mixed Sequence): interleaved increments and decrements maintain accurate state", () => {
    render(<App />);
    const incrementBtn = screen.getByRole("button", { name: /increment/i });
    const decrementBtn = screen.getByRole("button", { name: /decrement/i });

    // 0 -> 1 -> 2 -> 1 -> 2 -> 3 -> 2
    fireEvent.click(incrementBtn);
    fireEvent.click(incrementBtn);
    fireEvent.click(decrementBtn);
    fireEvent.click(incrementBtn);
    fireEvent.click(incrementBtn);
    fireEvent.click(decrementBtn);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Count: 2");
  });
});
});
