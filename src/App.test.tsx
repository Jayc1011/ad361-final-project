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
});
