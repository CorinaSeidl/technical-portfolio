import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const fixture = JSON.parse(readFileSync(new URL("./fixture.json", import.meta.url), "utf8"));

function project(record) {
  const { product, channel, claim } = record;
  const { name, value, unit, source } = claim;
  const version = { product, channel, claim: { name, value, unit, source: {
    reference: source.reference,
    page: source.page,
  } } };
  const bytes = JSON.stringify(version);
  return { version, hash: createHash("sha256").update(bytes).digest("hex") };
}

function attemptRelease(state) {
  if (state.approvedHash !== state.hash) {
    return { state, outcome: "rejected", reason: "approval_hash_mismatch" };
  }
  return { state: { ...state, stage: "published" }, outcome: "published" };
}

function run() {
  const projected = project(fixture);
  const pending = { ...projected, stage: "review", approvedHash: null };
  const approved = { ...pending, approvedHash: pending.hash };
  const released = attemptRelease(approved);

  const correction = { ...fixture, claim: { ...fixture.claim, value: 6.4 } };
  const revised = { ...approved, ...project(correction) };
  const rejected = attemptRelease(revised);
  assert.equal(released.state.stage, "published");
  assert.notEqual(revised.hash, approved.hash);
  assert.equal(rejected.outcome, "rejected");
  assert.equal(rejected.state, revised);
  assert.equal(rejected.state.stage, "review");

  return {
    input: fixture,
    accepted: { outcome: released.outcome, stage: released.state.stage, ...projected },
    rejected: {
      outcome: rejected.outcome,
      reason: rejected.reason,
      stage: rejected.state.stage,
      candidateHash: revised.hash,
      approvedHash: revised.approvedHash,
      candidate: revised.version,
    },
  };
}

const first = run();
assert.deepEqual(run(), first);
console.log(JSON.stringify({ ...first, identicalReplay: true }, null, 2));
