import assert from "node:assert/strict";
import test from "node:test";
import { evaluate, presets, toMarkdown } from "./decision.js";

test("the example scenarios produce distinct, explainable routes", () => {
  const expected = { extract: "feature", analysis: "autonomousFirst", refund: "workflowFirst", migration: "dynamic" };
  for (const [key, route] of Object.entries(expected)) {
    const result = evaluate(presets[key]);
    assert.equal(result.route, route);
    assert.ok(result.stages.length >= 3);
  }
});

test("a known fixed branch can use rules; a language branch can use a workflow", () => {
  assert.equal(evaluate({ model: "none", path: "routing" }).route, "software");
  assert.equal(evaluate({ model: "one", path: "routing" }).route, "workflow");
});

test("unknown and contradictory decisions remain provisional", () => {
  assert.equal(evaluate().route, "pending");
  assert.equal(evaluate({ model: "none", path: "open" }).route, "pending");
  assert.equal(evaluate({ model: "one", path: "open" }).route, "pending");
  const openTask = evaluate({ model: "multiple", path: "open" });
  assert.equal(openTask.route, "autonomous");
  assert.ok(openTask.needs.some(note => note.includes("暂按")));
});

test("guarded writes depend on both authorization and verifiable completion", () => {
  assert.match(evaluate(presets.refund).boundary, /只出写入草稿/);
  assert.match(evaluate(presets.migration).boundary, /可验证受控写入/);
  for (const validation of ["unknown", "missing"]) {
    const decision = evaluate({ ...presets.migration, validation });
    assert.match(decision.boundary, /只出写入草稿/);
    assert.doesNotMatch(decision.stages.at(-1)[1], /走受控执行接口/);
  }
  assert.match(evaluate({ ...presets.migration, path: "unknown" }).boundary, /只出写入草稿/);
});

test("hidden answers cannot affect the decision or Markdown export", () => {
  const result = evaluate({ ...presets.extract, stableTools: "yes", authorization: "ready" });
  assert.equal(result.input.stableTools, "unknown");
  assert.equal(result.input.authorization, "unknown");
  assert.doesNotMatch(toMarkdown(result), /可复用的固定流程|写入授权和执行入口/);
});

test("Markdown preserves the plan and escapes markup from typed input", () => {
  const report = toMarkdown(evaluate({ ...presets.analysis, name: "<b>示例</b>\n# 小标题" }));
  assert.match(report, /&lt;b&gt;示例&lt;\/b&gt; # 小标题/);
  assert.match(report, /Autonomous-first Hybrid/);
  assert.match(report, /## 各阶段谁负责/);
  assert.match(report, /## 首期交付边界/);
});
