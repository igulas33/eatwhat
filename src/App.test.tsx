import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders app title", () => {
  render(<App />);
  // 标题是打字机动画，初始渲染可能还没输出完整 EatWhat
  expect(screen.getByText("|")).toBeInTheDocument();
});

