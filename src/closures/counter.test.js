const createCounter = require("./counter");

test("increments and reads the count", () => {
  const c = createCounter();
  c.increment();
  c.increment();
  expect(c.getCount()).toBe(2);
});

test("count is private", () => {
  const c = createCounter();
  expect(c.count).toBeUndefined();
});

test("each counter has its own count", () => {
  const a = createCounter();
  const b = createCounter();
  a.increment();
  expect(b.getCount()).toBe(0);
});