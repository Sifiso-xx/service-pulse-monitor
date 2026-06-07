const test = require("node:test");
const assert = require("node:assert/strict");
const {
  classifyCheck,
  shouldOpenIncident,
  summarizeChecks
} = require("../src/checkRunner");

test("classifies service checks", () => {
  assert.equal(classifyCheck({ statusCode: 200, responseMs: 120 }), "healthy");
  assert.equal(classifyCheck({ statusCode: 200, responseMs: 3000 }), "degraded");
  assert.equal(classifyCheck({ statusCode: 503, responseMs: 100 }), "down");
});

test("opens incidents only when service becomes down", () => {
  assert.equal(shouldOpenIncident("healthy", "down"), true);
  assert.equal(shouldOpenIncident("down", "down"), false);
});

test("summarizes uptime and response time", () => {
  const summary = summarizeChecks([
    { state: "healthy", responseMs: 100 },
    { state: "healthy", responseMs: 200 },
    { state: "down", responseMs: 900 }
  ]);
  assert.deepEqual(summary, { uptimePercent: 67, averageResponseMs: 400 });
});
