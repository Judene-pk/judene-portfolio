import { describe, expect, it } from "vitest";
import { experiments } from "../data/experiments";

describe("Experiment data", () => {
  it("contains at least one experiment", () => {
    expect(experiments.length).toBeGreaterThan(0);
  });

  it("uses unique experiment IDs", () => {
    const ids = experiments.map(
      (experiment) => experiment.id
    );

    expect(new Set(ids).size).toBe(ids.length);
  });

  it("provides a title and description for every project", () => {
    experiments.forEach((experiment) => {
      expect(experiment.title.trim()).not.toBe("");
      expect(experiment.description.trim()).not.toBe("");
    });
  });

  it("provides technologies for every experiment", () => {
    experiments.forEach((experiment) => {
      expect(experiment.technologies.length)
        .toBeGreaterThan(0);
    });
  });

  it("uses secure GitHub repository URLs", () => {
    experiments.forEach((experiment) => {
      experiment.repositories.forEach((repository) => {
        const url = new URL(repository.url);

        expect(url.protocol).toBe("https:");
        expect(url.hostname).toBe("github.com");
      });
    });
  });
});