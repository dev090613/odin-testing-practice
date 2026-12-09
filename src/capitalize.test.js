import capitalize from "./capitalize.js";

describe("capitalize", () => {
  it("capitalizes the first character", () => {
    expect(capitalize("test")).toBe("Test");
  });

  it("returns an empty string for empty input", () => {
    expect(capitalize("")).toBe("");
  });
});
