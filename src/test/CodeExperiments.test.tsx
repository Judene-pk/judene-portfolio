import { describe, expect, it } from "vitest";
import {
  render,
  screen,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import CodeExperiments from "../components/CodeExperiments";

function getExperimentEntry(title: RegExp) {
  const heading = screen.getByRole("heading", {
    name: title,
  });

  const entry = heading.closest("article");

  if (!entry) {
    throw new Error("Experiment article not found.");
  }

  return within(entry);
}

describe("CodeExperiments", () => {
  it("displays the section heading", () => {
    render(<CodeExperiments />);

    expect(
      screen.getByRole("heading", {
        name: /code & experiments/i,
      })
    ).toBeInTheDocument();
  });

  it("provides a clickable Java Engineering Lab link", () => {
    render(<CodeExperiments />);

    expect(
      screen.getByRole("link", {
        name: /java engineering lab on github/i,
      })
    ).toHaveAttribute(
      "href",
      "https://github.com/Judene-pk/java-engineering-lab"
    );
  });

  it("opens and closes additional repositories", async () => {
    const user = userEvent.setup();

    render(<CodeExperiments />);

    const entry = getExperimentEntry(
      /employee management system/i
    );

    const button = entry.getByRole("button", {
      name: /additional repositories/i,
    });

    expect(button).toHaveAttribute(
      "aria-expanded",
      "false"
    );

    await user.click(button);

    expect(button).toHaveAttribute(
      "aria-expanded",
      "true"
    );

    expect(
      entry.getByRole("link", {
        name: /full-stack assignment 1/i,
      })
    ).toBeVisible();

    await user.click(button);

    expect(button).toHaveAttribute(
      "aria-expanded",
      "false"
    );
  });

  it("closes the previous repository list when another is opened", async () => {
    const user = userEvent.setup();

    render(<CodeExperiments />);

    const employeeEntry = getExperimentEntry(
      /employee management system/i
    );

    const restaurantEntry = getExperimentEntry(
      /restaurant guide/i
    );

    const employeeButton = employeeEntry.getByRole(
      "button",
      { name: /additional repositories/i }
    );

    const restaurantButton = restaurantEntry.getByRole(
      "button",
      { name: /additional repositories/i }
    );

    await user.click(employeeButton);

    expect(employeeButton).toHaveAttribute(
      "aria-expanded",
      "true"
    );

    await user.click(restaurantButton);

    expect(employeeButton).toHaveAttribute(
      "aria-expanded",
      "false"
    );

    expect(restaurantButton).toHaveAttribute(
      "aria-expanded",
      "true"
    );
  });
});