// The same pure function runs in Node and the integrated Bloom dashboard.
(function () {
  "use strict";
  const metadata = {
    id: "04",
    name: "Technical Analysis",
    title: "Price history",
    repository: "bloom-technical-analysis",
    dependencies: ["01"],
    inputs: ["quotes", "entity", "window"],
    description:
      "Daily closes in India time with a rolling mean, a seeded exponential mean and observed range. Both averages start at the first full window.",
  };
  function requireValue(ok, message) {
    if (!ok) throw new TypeError(message);
  }
  function rows(value, label) {
    requireValue(
      Array.isArray(value) &&
        value.every((x) => x && typeof x === "object" && !Array.isArray(x)),
      label + " must be an array of records",
    );
    return value;
  }
  function number(x, label, min = -Infinity) {
    requireValue(Number.isFinite(x) && x >= min, "Invalid " + label);
    return x;
  }
  function at(x) {
    const ms = Date.parse(x);
    requireValue(
      typeof x === "string" &&
        /(Z|[+-]\d\d:\d\d)$/.test(x) &&
        Number.isFinite(ms),
      "Use timestamps with a timezone",
    );
    return ms;
  }
  function day(x) {
    return new Date(at(x) + 19800000).toISOString().slice(0, 10);
  }
  function closes(quotes) {
    const byEntity = new Map();
    for (const r of rows(quotes, "quotes")) {
      requireValue(
        typeof r.entity === "string" && r.entity.length,
        "Missing quote identifier",
      );
      number(r.price, "price", Number.MIN_VALUE);
      const d = day(r.at);
      if (!byEntity.has(r.entity)) byEntity.set(r.entity, new Map());
      const series = byEntity.get(r.entity),
        prior = series.get(d);
      if (!prior || at(prior.at) < at(r.at)) series.set(d, r);
    }
    return new Map(
      [...byEntity].map(([id, s]) => [
        id,
        [...s.values()].sort((a, b) => at(a.at) - at(b.at)),
      ]),
    );
  }

  function run(data) {
    requireValue(
      data && typeof data === "object" && !Array.isArray(data),
      "Expected an input object",
    );
    const w = number(data.window ?? 20, "window", 2);
    requireValue(
      Number.isSafeInteger(w) && w <= 1000,
      "Use a whole window of 2 to 1000 sessions",
    );
    const series = closes(data.quotes).get(data.entity) || [];
    let sum = 0,
      ema = null;
    const records = series.map(({ at: time, price }, i) => {
      sum += price;
      if (i >= w) sum -= series[i - w].price;
      const sma = i + 1 < w ? null : sum / w;
      if (sma !== null)
        ema = ema === null ? sma : ema + ((price - ema) * 2) / (w + 1);
      return { date: day(time), close: price, sma, ema };
    });
    const prices = series.slice(-w).map((r) => r.price);
    return {
      summary: {
        sessions: records.length,
        window: w,
        low: prices.length ? Math.min(...prices) : null,
        high: prices.length ? Math.max(...prices) : null,
      },
      records,
    };
  }

  const api = Object.freeze({ ...metadata, run });
  if (typeof module === "object" && module.exports) module.exports = api;
  else (globalThis.BloomModules ??= {})[metadata.id] = api;
})();
