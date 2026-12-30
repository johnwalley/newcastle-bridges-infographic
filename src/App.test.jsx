import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import App from "./App";

it("renders the page sections", () => {
  render(<App />);
  expect(screen.getByText("Tyne Bridges")).toBeDefined();
  expect(screen.getByText("Facts and figures")).toBeDefined();
  expect(screen.getByText("Historical photos")).toBeDefined();
});
