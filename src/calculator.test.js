import calculator from "./calculator.js";

describe("calculator", () => {
  it("add two numbers", () => {
    expect(calculator.add(2, 5)).toBe(7);
  });

  it("subtract two numbers", () => {
    expect(calculator.subtract(2, 5)).toBe(-3);
  });

  it("multiply two numbers", () => {
    expect(calculator.multiply(5, 0)).toBe(0);
  });

  it("divide two numbers", () => {
    expect(calculator.divide(4, 2)).toBe(2);
  });

  it("returns a decimal for non-integer results", () => {
    expect(calculator.divide(5, 2)).toBe(2.5);
  });

  it("throws when dividing by zero", () => {
    expect(() => calculator.divide(5, 0)).toThrow();
  });
});
