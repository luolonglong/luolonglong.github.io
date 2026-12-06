# Agent 架构选型工具

[打开 Web 版](https://luolonglong.github.io/agent/architecture/) · [阅读方法笔记](https://luolonglong.github.io/articles/agent-architecture-start/)

这是「学习手记」Agent 工程专栏的原创浏览器工具。它根据结构化输入生成可下载的架构决策草案，适用于新建项目和现有流程改造。网页在浏览器内计算，无需模型或后台。

## 决策规则

1. 先看任务是否需要模型，再根据任务路径决定由程序还是模型选择下一步。
2. 单次语义处理优先从一个模型调用开始。固定或有限分支用 Workflow。固定主流程中的局部探索、开放调查加可靠流程、计划校验后执行，分别落到三种 Hybrid。
3. 将架构建议和首期写入边界独立评估。授权或验收方式缺失时，首期只产出草案。
4. 根据子任务依赖、验证方式和运行恢复需求，列出实现路线和改判条件。信息不足时保留待确认项。

`decision.js` 保存规则、示例和 Markdown 导出，`lab.js` 负责表单。示例是教学假设，可以按你的项目改填。选型结果属于待验证的设计草案。

## 开发

网站使用仓库的 Jekyll 和 GitHub Pages。工具本身不依赖 npm 包。从仓库根目录运行以下命令，验证选型和授权边界。

```sh
node --test agent/architecture/decision.test.js
```

本目录的原创实现以 [MIT](LICENSE) 发布。
