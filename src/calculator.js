const calculator = {
  add(n1, n2) {
    return n1 + n2;
  },
  subtract(n1, n2) {
    return n1 - n2;
  },
  multiply(n1, n2) {
    return n1 * n2;
  },
  divide(n1, n2) {
    if (n2 === 0) throw new Error("0으로 나눌 수 없다.");
    return n1 / n2;
  },
};

export default calculator;
