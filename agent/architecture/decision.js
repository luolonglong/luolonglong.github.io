export const questions = {
  existing: { label: "项目现状", options: {
    new: "新建项目",
    existing: "改造已有系统"
  }},
  model: { label: "模型要承担的工作", options: {
    none: "由程序和规则处理",
    one: "只处理一次语义判断",
    multiple: "参与多个阶段或反复决策"
  }},
  path: { label: "任务路径", options: {
    fixed: "步骤固定，按顺序或单步执行",
    routing: "分支有限，出口可枚举",
    bounded: "主流程固定，其中一段需探索",
    open: "新观察会改变调查方向",
    compiled: "模型生成计划，校验后执行"
  }},
  stableTools: { label: "可复用的固定流程", options: {
    yes: "已有查询、校验或其他固定流程",
    no: "暂时没有可复用流程"
  }},
  effect: { label: "业务结果", options: {
    read: "只读、生成报告或给建议",
    write: "改业务记录或触发动作"
  }},
  validation: { label: "结果怎样验收", options: {
    automatic: "运行规则或测试",
    review: "按标准人工复核",
    missing: "还没有可靠的验收方式"
  }},
  authorization: { label: "写入授权和执行入口", options: {
    ready: "已有受控入口和明确审批策略",
    missing: "写入接口或授权尚未具备"
  }},
  work: { label: "子任务关系", options: {
    sequential: "存在先后依赖，按顺序推进",
    parallel: "子任务已知且彼此独立",
    dynamic: "运行时才能确定子任务",
    milestones: "跨多个阶段，依赖和假设会变化"
  }},
  runtime: { label: "运行和恢复要求", options: {
    request: "单次请求内完成",
    resume: "跨请求等待或恢复"
  }}
};

export const presets = {
  extract: {
    name: "票据字段抽取", goal: "从票据文本抽取金额和日期，按约定结构返回，未知值留空。",
    existing: "new", model: "one", path: "fixed", effect: "read",
    validation: "automatic", work: "sequential", runtime: "request"
  },
  analysis: {
    name: "指标异常调查", goal: "输出异常解释和可复核的查询凭据，由分析师确认。",
    existing: "existing", model: "multiple", path: "open", stableTools: "yes",
    effect: "read", validation: "review", work: "milestones", runtime: "request"
  },
  refund: {
    name: "退款审核改造", goal: "按现有流程受理，为复杂申请生成调查与审核意见，复核后提交退款。",
    existing: "existing", model: "multiple", path: "bounded", effect: "write",
    validation: "review", authorization: "missing", work: "sequential", runtime: "resume"
  },
  migration: {
    name: "数据迁移计划", goal: "根据输入数据拟定有依赖约束的迁移计划，通过校验与审批后分批执行。",
    existing: "existing", model: "multiple", path: "compiled", effect: "write",
    validation: "automatic", authorization: "ready", work: "milestones", runtime: "resume"
  }
};

const architectures = {
  pending: {
    title: "先澄清任务边界",
    summary: "拿一两个真实样例，确定交付结果以及下一步需要谁来决定。",
    stages: [["人", "写出可验收的目标，标出真实业务动作。"], ["人", "比对样例，判断变化来自规则、语言理解还是运行中的观察。"]],
    stack: "先用样例和现有接口验证需求，再决定主控与技术路线。",
    alternative: "若差异能收敛为有限分支，先试程序编排。若只有看到工具结果才知道下一步，再试模型循环。"
  },
  software: {
    title: "传统软件",
    summary: "规则和接口已经足以完成任务，程序负责决策与执行。",
    stages: [["程序", "验证输入并匹配业务规则。"], ["程序", "执行确定步骤，记录状态与失败原因。"]],
    stack: "沿用现有服务、规则和任务队列。把条件、超时和重试写成可测试的程序逻辑。",
    alternative: "若某一步必须理解自然语言，试着只在该步骤引入一次模型调用。"
  },
  feature: {
    title: "单次模型调用 · LLM Feature",
    summary: "步骤和输出结构已知，只把其中一次语义判断交给模型。",
    stages: [["程序", "准备输入与输出约束。"], ["模型", "完成一次抽取、分类或转换。"], ["程序", "校验结构与关键字段，对不确定值走兜底。"]],
    stack: "现有应用代码加模型 SDK。设置结构化输出、必填字段和错误处理。",
    alternative: "若出现多个独立可验的模型步骤或固定业务分支，再升级为 Workflow。"
  },
  workflow: {
    title: "Workflow · 程序编排",
    summary: "由程序安排步骤或限制分支，模型在指定阶段承担局部判断。",
    stages: [["程序", "按业务条件安排顺序或选择已定义的分支。"], ["模型", "在指定步骤完成语义处理，按约定返回结果。"], ["程序", "逐步校验，按规则重试或交给人工。"]],
    stack: "从现有代码、任务队列或状态机开始。只有复杂状态与分支需要统一管理时，再评估 LangGraph。",
    alternative: "若只有一个阶段反复遇到难以穷举的问题，可把该阶段改为有预算的局部探索。"
  },
  workflowFirst: {
    title: "Workflow-first Hybrid",
    summary: "稳定流程控制业务推进，把一个需要探索的环节交给模型，之后再收回控制权。",
    stages: [["程序", "受理、校验前置条件并进入探索节点。"], ["模型", "在允许的工具、次数和时限内调查，提交结论和证据。"], ["程序", "接回控制权，按规则校验结果并流转。"]],
    stack: "复用主流程。在一个节点接入轻量 Agent 工具循环，明确输入、返回条件和失败后的去向。",
    alternative: "若单次模型调用已能覆盖该节点的主要样例，用调用加校验替换循环。"
  },
  autonomous: {
    title: "Autonomous · 模型主导探索",
    summary: "模型根据新观察选择下一步，程序限制可调用工具、权限与成本。",
    stages: [["程序", "设定目标、工具白名单、调用预算和停止条件。"], ["模型", "读取观察、选择动作并迭代。"], ["程序", "记录证据和停止原因，按验收规则交付。"]],
    stack: "使用薄工具循环或轻量 Agent SDK，控制上下文和工具调用。先验证收益，再加更重的协作框架。",
    alternative: "若查询、校验或其他固定能力开始复用，封装成工具，转为 Autonomous-first Hybrid。"
  },
  autonomousFirst: {
    title: "Autonomous-first Hybrid",
    summary: "模型主导开放式调查，确定的口径、查询或校验通过已有流程提供。",
    stages: [["程序", "把查询与校验封装成白名单工具，明确数据和权限范围。"], ["模型", "根据结果选择调查路径，按需调用已有流程。"], ["程序", "汇总可追溯证据，达到条件时结束调查。"]],
    stack: "轻量 Agent SDK 或薄循环接入已有服务。把查询授权、指标定义和状态归属保留在原系统。",
    alternative: "用固定查询路线做对照。若它能达到同样验收标准，收敛成 Workflow。"
  },
  dynamic: {
    title: "Dynamic Hybrid · 先计划再校验",
    summary: "模型提出可结构化的计划，程序检查依赖、动作范围和授权后再按图执行。",
    stages: [["模型", "输出包含步骤、依赖和预期产物的结构化计划。"], ["程序", "检查依赖成环、参数和动作权限，将不合格计划退回。"], ["程序", "在本期边界内推进已验证的步骤。假设失效时退回重新计划。"]],
    stack: "先用计划 Schema、确定性校验器和任务执行器。分支与状态复杂时评估 LangGraph，长任务恢复可复用已有任务引擎。",
    alternative: "若常用计划可以事先列全，改成固定模板加有限路由。"
  }
};

function pickArchitecture(input) {
  if (input.model === "unknown" || input.path === "unknown") return "pending";
  if (input.model === "none") {
    return ["fixed", "routing"].includes(input.path) ? "software" : "pending";
  }
  if (input.model === "one" && ["bounded", "open"].includes(input.path)) return "pending";
  switch (input.path) {
    case "fixed": return input.model === "one" ? "feature" : "workflow";
    case "routing": return "workflow";
    case "bounded": return "workflowFirst";
    case "open": return input.stableTools === "yes" ? "autonomousFirst" : "autonomous";
    case "compiled": return "dynamic";
    default: return "pending";
  }
}

const workNotes = {
  sequential: "按依赖串行执行，每段明确输入、结果和失败处理。",
  parallel: "已知的独立子任务可并行，先定义完成条件和汇总规则。",
  dynamic: "运行时才知道的分工可用协调者与工作者模式，给拆分、合并和重试设上限。",
  milestones: "按里程碑保存进度和证据，只在假设或验收失败时重计划。"
};

const validationNotes = {
  automatic: "在接收结果前运行规则、测试或数据核对；自动修改仅在有新反馈时继续。",
  review: "保留来源和失败原因，由指定人员按一份明确清单复核。",
  missing: "先定义失败样例、验收标准和可接受的兜底，再扩大自动化。",
  unknown: "待确认由谁验收、哪些证据足以证明任务完成。"
};

function getBoundary(input, canPilotWrite) {
  if (input.effect === "read") {
    return "只读交付。输出信息、建议或报告，记录引用与查询范围。";
  }
  if (input.effect === "unknown") {
    return "先按只读或草稿验收。确认是否会写入真实数据、发出通知或触发下游动作。";
  }
  if (input.authorization !== "ready") {
    return "首期只出写入草稿。受控执行接口和审批策略确认后，再评估真实执行。";
  }
  if (!canPilotWrite) {
    return "首期只出写入草稿。先补全路线与验收条件，再验证受控执行路径。";
  }
  return "可验证受控写入。实际提交由确定性接口执行，逐笔检查身份、权限、幂等与审批策略，记录补偿路径。";
}

function sanitize(raw) {
  const input = {
    name: String(raw.name ?? "").trim().slice(0, 60),
    goal: String(raw.goal ?? "").trim().slice(0, 180)
  };
  for (const [key, { options }] of Object.entries(questions)) {
    input[key] = Object.hasOwn(options, raw[key]) ? raw[key] : "unknown";
  }
  if (input.path !== "open") input.stableTools = "unknown";
  if (input.effect !== "write") input.authorization = "unknown";
  return input;
}

export function evaluate(raw = {}) {
  const input = sanitize(raw);
  const route = pickArchitecture(input);
  const architecture = architectures[route];
  const needs = [];
  if (!input.goal) needs.push("待补一条可验收的交付目标。");
  if (input.model === "unknown") needs.push("待确认程序能否独立完成任务，以及模型要做几次判断。");
  if (input.path === "unknown") needs.push("待确认步骤是否固定，或是否会随新观察变化。");
  if (input.model === "none" && ["bounded", "open", "compiled"].includes(input.path)) {
    needs.push("当前选择里程序承担全部判断，但任务路径还依赖模型探索或生成计划。请用样例明确由谁决策。");
  }
  if (input.model === "one" && ["bounded", "open"].includes(input.path)) {
    needs.push("当前选了一次模型调用，但探索路径需要根据反馈重复决策。请确认能否用一次调用完成，或调整模型职责。");
  }
  if (route !== "pending" && input.path === "open" && input.stableTools === "unknown") {
    needs.push("暂按开放探索估计。确认能否复用查询或校验流程，决定是否采用混合架构。");
  }
  if (input.existing === "existing") {
    needs.push("把现有稳定接口、状态和身份体系列出来，只替换发生瓶颈的阶段。");
  }
  if (workNotes[input.work]) needs.push(workNotes[input.work]);
  if (!needs.length) needs.push(architecture.summary);

  const stages = [...architecture.stages];
  if (input.validation === "review") stages.push(["人", "按验收清单复核结果与支撑证据。"]);
  const canPilotWrite = input.authorization === "ready" &&
    ["automatic", "review"].includes(input.validation) && route !== "pending";
  if (input.effect === "write") {
    stages.push(canPilotWrite
      ? ["程序", "走受控执行接口，按动作策略校验授权、审批与幂等。"]
      : ["人", "只复核拟执行动作和证据，将实际写入留给现有业务流程。"]);
  }

  const checks = [
    validationNotes[input.validation],
    "用典型样例、缺信息和失败样例跑通。记录验收通过率、全链路耗时和每任务成本。"
  ];
  if (input.runtime === "resume") checks.push("从人为中断恢复一次，验证状态位置、重试与重复动作的处理。");
  if (input.effect === "write") checks.push("用拒绝授权、重复提交和执行途中失败的样例验证业务边界。");

  const recovery = input.runtime === "resume"
    ? "需要跨请求等待或恢复时，优先复用已有持久任务引擎，或评估 Temporal；同时设计业务幂等。"
    : "";
  return {
    input, route, title: architecture.title, summary: architecture.summary, needs, stages,
    boundary: getBoundary(input, canPilotWrite), stack: [architecture.stack, recovery].filter(Boolean).join(" "),
    alternative: architecture.alternative, checks
  };
}

// Export plain user text without allowing it to become Markdown markup or raw HTML.
function markdownText(value) {
  return value.replace(/\s+/g, " ").replace(/[\\<>&*`_\[\]]/g, character => {
    if (character === "<") return "&lt;";
    if (character === ">") return "&gt;";
    if (character === "&") return "&amp;";
    return "\\" + character;
  });
}

export function toMarkdown(decision) {
  const { input, title, summary, needs, stages, boundary, stack, alternative, checks } = decision;
  const answers = Object.entries(questions)
    .filter(([key]) => (key !== "stableTools" || input.path === "open") &&
      (key !== "authorization" || input.effect === "write"))
    .map(([key, { label, options }]) => "- " + label + "：" + (options[input[key]] ?? "待确认"));
  return [
    "# Agent 架构选型草案",
    "",
    "- 场景：" + markdownText(input.name || "未命名"),
    "- 完成标准：" + markdownText(input.goal || "待确认"),
    ...answers, "",
    "## 推荐起点", "", "**" + title + "**", "", summary, "",
    "## 依据与待确认项", "", ...needs.map(note => "- " + note), "",
    "## 各阶段谁负责", "", ...stages.map(([owner, action], i) => (i + 1) + ". **" + owner + "** · " + action), "",
    "## 首期交付边界", "", boundary, "",
    "## 技术路线与改判条件", "", stack, "", alternative, "",
    "## 如何验证", "", ...checks.map(check => "- " + check), "",
    "由 [学习手记 · Agent 架构选型](https://luolonglong.github.io/agent/architecture/) 生成。", ""
  ].join("\n");
}
