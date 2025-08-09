// tests/unit/sum.test.js
test('somar 2 + 3 = 5', () => {
  const sum = (a, b) => a + b;
  expect(sum(2, 3)).toBe(5);
});
