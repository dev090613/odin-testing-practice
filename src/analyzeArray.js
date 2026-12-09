export default function analyzeArray(intArray) {
  if (intArray.length === 0) throw new Error("This is empty array");

  const total = intArray.reduce((acc, n) => acc + n, 0);
  return {
    average: total / intArray.length,
    min: Math.min(...intArray),
    max: Math.max(...intArray),
    length: intArray.length,
  };
}
