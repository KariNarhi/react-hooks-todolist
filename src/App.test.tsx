import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App.tsx";

test("renders the seeded todos", () => {
  render(<App />);
  expect(screen.getByText("Learn about React")).toBeInTheDocument();
  expect(screen.getByText("Meet friend for lunch")).toBeInTheDocument();
  expect(screen.getByText("Build really cool todo app")).toBeInTheDocument();
});

test("adds a todo and clears the input", async () => {
  const user = userEvent.setup();
  render(<App />);
  const input = screen.getByPlaceholderText("Add Todo...");
  await user.type(input, "Write tests{Enter}");
  expect(screen.getByText("Write tests")).toBeInTheDocument();
  expect(input).toHaveValue("");
});

test("completes and removes a todo", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getAllByRole("button", { name: "Complete" })[0]);
  expect(screen.getAllByRole("button", { name: "Complete" })[0]).toHaveAttribute(
    "aria-pressed",
    "true"
  );
  expect(screen.getByText("Learn about React").closest(".vc-item")).toHaveClass(
    "is-active"
  );
  await user.click(screen.getAllByRole("button", { name: "x" })[0]);
  expect(screen.queryByText("Learn about React")).not.toBeInTheDocument();
});

test("adds a todo with the Add button", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByLabelText("Add todo"), "Click to add");
  await user.click(screen.getByRole("button", { name: "Add" }));
  expect(screen.getByText("Click to add")).toBeInTheDocument();
});
