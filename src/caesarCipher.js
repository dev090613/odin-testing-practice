const LOWER_A = "a".charCodeAt(0);
const LOWER_Z = "z".charCodeAt(0);
const UPPER_A = "A".charCodeAt(0);
const UPPER_Z = "Z".charCodeAt(0);

function shiftChar(ch, shift) {
  const code = ch.charCodeAt(0);
  const isLower = code >= LOWER_A && code <= LOWER_Z;
  const isUpper = code >= UPPER_A && code <= UPPER_Z;

  if (!isLower && !isUpper) return ch;
  const base = isLower ? LOWER_A : UPPER_A;
  const position = code - base;
  let shifted = (position + shift) % 26;
  if (shifted < 0) shifted += 26;

  return String.fromCharCode(base + shifted);
}

export default function caesarCipher(string, shift) {
  const result = [];

  for (const ch of string) {
    result.push(shiftChar(ch, shift));
  }

  return result.join("");
}
