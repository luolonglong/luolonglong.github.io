import { evaluate, presets, questions, toMarkdown } from "./decision.js";

const form = document.querySelector("#architecture-form");
const result = document.querySelector("#architecture-result");
const details = document.querySelector("#decision-details");
const presetButtons = [...document.querySelectorAll("[data-preset]")];

for (const [name, { options }] of Object.entries(questions)) {
  const select = form.elements.namedItem(name);
  select.add(new Option("待确认", "unknown", true, true));
  for (const [value, label] of Object.entries(options)) select.add(new Option(label, value));
}

function syncConditionalFields() {
  const show = {
    stableTools: form.elements.path.value === "open",
    authorization: form.elements.effect.value === "write"
  };
  for (const [key, visible] of Object.entries(show)) {
    const field = form.elements.namedItem(key);
    field.closest("label").hidden = !visible;
    field.disabled = !visible;
  }
}

function fillText(id, value) {
  document.getElementById(id).textContent = value;
}

function fillList(id, rows, build) {
  const list = document.getElementById(id);
  list.replaceChildren(...rows.map(row => {
    const item = document.createElement("li");
    build(item, row);
    return item;
  }));
}

function appendText(item, text) {
  item.textContent = text;
}

function showDecision() {
  const decision = evaluate(Object.fromEntries(new FormData(form)));
  fillText("decision-title", decision.title);
  const summary = decision.input.name ? decision.input.name + " · " + decision.summary : decision.summary;
  fillText("decision-summary", summary);
  fillText("decision-boundary", decision.boundary);
  fillText("decision-stack", decision.stack);
  fillText("decision-alternative", decision.alternative);
  fillList("decision-reasons", decision.needs, appendText);
  fillList("decision-checks", decision.checks, appendText);
  fillList("decision-stages", decision.stages, (item, [owner, action]) => {
    const label = document.createElement("strong");
    label.textContent = owner;
    item.append(label, " " + action);
  });
  details.hidden = false;
}

function resetDecision() {
  fillText("decision-title", "等你选择一个场景");
  fillText("decision-summary", "填写关键条件，或加载一个示例看看推荐结果。");
  details.hidden = true;
}

function markPreset(selected) {
  for (const button of presetButtons) button.setAttribute("aria-pressed", String(button === selected));
}

for (const button of presetButtons) {
  button.addEventListener("click", () => {
    const example = presets[button.dataset.preset];
    for (const key of ["name", "goal"]) form.elements.namedItem(key).value = example[key];
    for (const key of Object.keys(questions)) form.elements.namedItem(key).value = example[key] ?? "unknown";
    syncConditionalFields();
    markPreset(button);
    showDecision();
  });
}

form.addEventListener("input", () => {
  syncConditionalFields();
  markPreset(null);
  if (!details.hidden) showDecision();
});

form.addEventListener("submit", event => {
  event.preventDefault();
  showDecision();
  result.focus();
});

form.addEventListener("reset", () => {
  requestAnimationFrame(() => {
    markPreset(null);
    syncConditionalFields();
    resetDecision();
  });
});

document.getElementById("export-decision").addEventListener("click", () => {
  const decision = evaluate(Object.fromEntries(new FormData(form)));
  const report = new Blob([toMarkdown(decision)], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(report);
  const download = document.createElement("a");
  download.href = url;
  download.download = "agent-architecture-decision.md";
  document.body.append(download);
  download.click();
  download.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

syncConditionalFields();
markPreset(null);
