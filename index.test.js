const test = require("node:test"),
  assert = require("node:assert/strict");
const m = require("./index"),
  { run } = m,
  x = require("./example.json");
const bars = (a) =>
  a
    .map((price, i) => ({
      entity: "IN-0001",
      at: "2026-12-" + (10 + i) + "T10:00:00Z",
      price,
    }))
    .reverse();

test("independent example produces records", () => {
  const r = run(x);
  assert.ok(r.records.length > 0);
  assert.ok(Object.keys(r.summary).length);
});
test("deterministic without mutating input", () => {
  const copy = structuredClone(x);
  assert.deepEqual(run(x), run(x));
  assert.deepEqual(x, copy);
});
test("rejects missing input", () => {
  assert.throws(() => run(null));
  assert.throws(() => run({}));
});
test("rolling means use closes in chronological order", () => {
  const r = run({ ...x, quotes: bars([2, 4, 9]), window: 2 }).records;
  assert.equal(r[0].ema, null);
  assert.equal(r[2].sma, 6.5);
  assert.equal(r[2].ema, 7);
});
test("edge cases", async () => {
  assert.throws(() => run({ ...x, window: 1 }));
  assert.equal(run({ ...x, quotes: [] }).summary.sessions, 0);
});
