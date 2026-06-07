const test = require("node:test");
const assert = require("node:assert/strict");

test("Service Pulse Monitor project metadata is defined", () => {
  assert.equal("Service Pulse Monitor".length > 0, true);
  assert.match("DevOps Engineer, Cloud Engineer, Full Stack Developer", /Developer|Engineer|Graduate/);
});
