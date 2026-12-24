const debounce = require("./debounce");

jest.useFakeTimers();

test("runs only once after the last call", () => {
  const fn = jest.fn();
  const debounced = debounce(fn, 1000);

  debounced();
  debounced();
  debounced();

  expect(fn).not.toHaveBeenCalled();

  jest.advanceTimersByTime(1000);

  expect(fn).toHaveBeenCalledTimes(1);
});