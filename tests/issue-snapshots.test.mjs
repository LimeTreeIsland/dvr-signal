import assert from "node:assert/strict";
import { readFile, mkdtemp, rm } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const files = ["2025-H2", "2026-H1", "2026-H2", "2027-H1"];
const snapshots = [];

for (const id of files) {
  snapshots.push(JSON.parse(await readFile("data/metrics/issue-snapshots/" + id + ".json", "utf8")));
}

test("snapshot IDs and periods are unique and ordered", () => {
  assert.deepEqual(snapshots.map((item) => item.snapshot_id), files);
  const ids = new Set(snapshots.map((item) => item.snapshot_id));
  assert.equal(ids.size, snapshots.length);
});

test("snapshot provenance is explicit", () => {
  for (const snapshot of snapshots) {
    assert.ok(snapshot.created_at);
    assert.ok(snapshot.snapshot_type);
    assert.ok(snapshot.methodology_version);
    assert.ok(snapshot.source_registry_version);
    assert.ok(Array.isArray(snapshot.source_ids));
    assert.ok(Array.isArray(snapshot.indicators));
  }
});

test("historical reconstructions are labeled rather than presented as archived contemporaneous pages", () => {
  assert.equal(snapshots[0].snapshot_type, "retrospective_reconstruction");
  assert.equal(snapshots[1].snapshot_type, "retrospective_reconstruction");
  assert.equal(snapshots[2].snapshot_type, "current_partial_period");
});

test("January 2027 snapshot is partial and preserves source limitations", () => {
  const current = snapshots.at(-1);
  assert.equal(current.snapshot_type, "current_partial_period");
  assert.equal(current.created_at, "2027-01-01");
  assert.equal(current.indicators.find(i => i.issue_id === "resource-capacity").value, 5);
  assert.equal(current.indicators.find(i => i.issue_id === "counselor-workload").data_state, "source_conflict");
  for (const id of ["staff-continuity", "accessibility"]) {
    const indicator = current.indicators.find(i => i.issue_id === id);
    assert.equal(indicator.comparison_key, null);
    assert.match(indicator.display, /current extraction unavailable/);
  }
});

test("issue-status validator and neutral snapshot diff run in application CI", async () => {
  assert.match(execFileSync(process.execPath, ["scripts/validate-issue-status-data.mjs"], {encoding:"utf8"}), /validation passed/);
  const directory = await mkdtemp(join(tmpdir(), "dvr-snapshot-"));
  try {
    const output = join(directory, "diff.json");
    execFileSync(process.execPath, ["scripts/compare-issue-snapshots.mjs", "--output", output]);
    const report = JSON.parse(await readFile(output, "utf8"));
    assert.equal(report.previous_snapshot, "2026-H2");
    assert.equal(report.current_snapshot, "2027-H1");
    assert.equal(report.candidate_only, true);
    assert.ok(report.changes.some(c => c.issue_id === "resource-capacity" && c.type === "unchanged"));
    assert.ok(report.changes.some(c => c.issue_id === "counselor-workload" && c.type === "source_conflict"));
    assert.ok(report.changes.some(c => c.issue_id === "accessibility" && c.type === "outcome_unavailable"));
    assert.ok(!report.changes.some(c => ["increase", "decrease"].includes(c.type)));
  } finally { await rm(directory, { recursive:true, force:true }); }
});
