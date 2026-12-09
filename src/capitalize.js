export default function capitalize(s) {
  if (s === "") return "";

  const firstChar = s[0];
  return firstChar.toUpperCase() + s.slice(1);
}
