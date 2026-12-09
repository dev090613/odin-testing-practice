import caeSarCipher from "./caesarCipher.js";

describe("caesarCipher", () => {
  it("one character", () => {
    expect(caeSarCipher("xyz", 3)).toBe("abc");
  });

  it("one word", () => {
    expect(caeSarCipher("HeLLo", 3)).toBe("KhOOr");
  });

  it("one sentence", () => {
    expect(caeSarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
  });

  it("negative shift", () => {
    expect(caeSarCipher("abc", -3)).toBe("xyz");
  });
});
