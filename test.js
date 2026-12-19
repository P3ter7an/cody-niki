const test = require("node:test");
const assert = require("node:assert/strict");
const report = require("./cody/report");
const { transition, response } = require("./niki/assistant");
for (const verified of [false, true]) {
  test("Cody: both readers get the same evidence level, confirmed=" + verified, () => {
    const { owner, provider } = report(verified);
    assert.deepEqual(owner.slice(0,2), provider.slice(0,2));
    assert.equal(owner[0], verified ? "Reproduit en test" : "À confirmer");
    assert.match(owner[2], /Aucun double débit établi/);
    assert.notEqual(owner[3], provider[3]);
  });
}
const start = transition({}, "reset");
test("Niki: changing a preference replaces it", () => {
  const quiet = transition(transition(start,"ask"),"quiet");
  assert.doesNotMatch(response(quiet), /\?/);
  assert.equal(transition(quiet,"forget").preference, null);
});
test("Niki: stop overrides persistence even after forgetting", () => {
  const stopped = ["persist","stop","forget","ask"].reduce(transition,start);
  assert.equal(stopped.stopped,true);
  assert.equal(stopped.preference,null);
  assert.match(response(stopped), /arrêtée/);
  assert.deepEqual(transition(stopped,"reset"),start);
});
