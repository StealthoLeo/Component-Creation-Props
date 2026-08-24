import { fireEvent, render, screen } from "@testing-library/react";
import { assert, vi } from "vitest";
import { UserProfileCard } from "./UserProfileCard";

const mockUser = {
  id: "1",
  name: "Chris",
  email: "chris@email.com",
  role: "Admin",
};

describe("UserProfileCard", () => {
  test("renders user name", () => {
    render(<UserProfileCard user={mockUser} />);

    assert.ok(screen.getByText(mockUser.name));
  });

  test("shows email when showEmail is true", () => {
    render(<UserProfileCard user={mockUser} showEmail />);

    assert.ok(screen.getByText(mockUser.email));
  });

  test("shows role when showRole is true", () => {
    render(<UserProfileCard user={mockUser} showRole />);

    assert.ok(screen.getByText(mockUser.role));
  });

  test("calls onEdit with the user ID", () => {
    const onEdit = vi.fn();

    render(<UserProfileCard user={mockUser} onEdit={onEdit} />);

    fireEvent.click(
      screen.getByRole("button", { name: /edit profile/i })
    );

    assert.equal(onEdit.mock.calls.length, 1);
    assert.equal(onEdit.mock.calls[0][0], mockUser.id);
  });
});