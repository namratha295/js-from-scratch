const throttle = require("./throttle");

jest.useFakeTimers();

test("runs once, ignores calls until the delay passes", () => {
  const fn = jest.fn();
  const throttled = throttle(fn, 1000);

  throttled();
  throttled();
  throttled();

  expect(fn).toHaveBeenCalledTimes(1);

  jest.advanceTimersByTime(1000);
  throttled();

  expect(fn).toHaveBeenCalledTimes(2);
});