const memoize = require("./memoize");

test("returns the right result", () => {
  const fastSquare = memoize((n) => n * n);
  expect(fastSquare(4)).toBe(16);
});

test("calculates only once for the same input", () => {
  const square = jest.fn((n) => n * n);
  const fastSquare = memoize(square);
  fastSquare(4);
  fastSquare(4);
  expect(square).toHaveBeenCalledTimes(1);
});