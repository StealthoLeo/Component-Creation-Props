import { fireEvent, render, screen } from "@testing-library/react";
import { assert, vi } from "vitest";
import { AlertBox } from "./Alertbox";

describe("AlertBox", () => {
  test("renders the message", () => {
    render(<AlertBox type="success" message="Operation completed!" />);

    assert.ok(screen.getByText("Operation completed!"));
  });

  test("applies success styles", () => {
    render(<AlertBox type="success" message="Success!" />);

    const alert = screen.getByRole("alert");

    assert.ok(alert.classList.contains("bg-green-100"));
    assert.ok(alert.classList.contains("border-green-500"));
    assert.ok(alert.classList.contains("text-green-700"));
  });

  test("calls onClose", () => {
    const onClose = vi.fn();

    render(
      <AlertBox
        type="error"
        message="Error occurred"
        onClose={onClose}
      />
    );

    fireEvent.click(screen.getByRole("button"));

    assert.equal(onClose.mock.calls.length, 1);
  });

  test("renders children", () => {
    render(
      <AlertBox type="info" message="Info message">
        <p>Extra details here</p>
      </AlertBox>
    );

    assert.ok(screen.getByText("Extra details here"));
  });
});