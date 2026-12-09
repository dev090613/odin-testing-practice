import reverseString from "./reverseString";

describe("reverse string", () => {
  it("reverse string example", () => {
    expect(reverseString("Test")).toBe("tseT");
  });

  it("reverse empty string example", () => {
    expect(reverseString("")).toBe("");
  });
});
