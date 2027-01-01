import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

// jsdom には ResizeObserver が無く、recharts のグラフが描けないため補う
beforeAll(() => {
  window.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

test("最初にダッシュボードを開く", () => {
  render(<App />);
  expect(screen.getByRole("button", { name: "Dashboard" })).toBeInTheDocument();
  expect(screen.getByText("Admin User")).toBeInTheDocument();
});

test.each([
  ["Users", /user management/i],
  ["Products", /product inventory/i],
  ["Orders", /order management/i],
  ["Analytics", /analytics dashboard/i],
])("メニューから %s の画面を開ける", async (menu, heading) => {
  render(<App />);
  await userEvent.click(screen.getByRole("button", { name: menu }));
  expect(screen.getByRole("heading", { level: 2, name: heading })).toBeInTheDocument();
});
