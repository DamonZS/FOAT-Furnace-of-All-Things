---
name: foat-skill-evaluation
description: "为 Agent Skill 的版本改动组织同题对照、匿名评审和留出复验，并用逐题结果定位下一轮改进。"
---

# FOAT 技能评测

在相同任务和执行条件下，比较既有 Skill 与候选版本的实际产物，记录必查项、开发集与留出集结果。

1. 读取 [蒸馏规则](RULES.md)，根据目标任务选择适用条目。
2. 先确认必须保留的关系，再将允许替换的元素映射到目标项目。
3. 在代表任务中执行规则并核对实际产物，记录通过、失败和未验项。

## 实现文件

- [distill.mjs](assets/distill.mjs) 需要 Node.js 22。`node assets/distill.mjs pair cases.json ./baseline ./candidate ./trial` 生成匿名评审目录。`node assets/distill.mjs tally ./trial/key.json verdicts.json` 汇总裁决与必查项。
