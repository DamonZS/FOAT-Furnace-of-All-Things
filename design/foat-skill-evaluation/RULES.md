# FOAT 技能评测 蒸馏规则

在相同任务和执行条件下，比较既有 Skill 与候选版本的实际产物，记录必查项、开发集与留出集结果。

## compare-artifacts

- **范围** 单场景规则
- **适用条件** 需要判断一个 Skill 的说明、格式或工作流改动是否改善实际任务产物。
- **执行办法** 先冻结输入、模型、预算与必查项。`cases.json` 为任务数组，每项含 `id`、`split`（`dev` 或 `holdout`）及 `requiredChecks`（检查名称数组）。在 `baseline/<id>/` 和 `candidate/<id>/` 分别保存实际产物，清除可见版本标记。执行 `pair` 后将 `trial/review/` 交给评审，由协调者保管 `trial/key.json`。将每题裁决写入 `verdicts.json` 数组，每项含 `id`、`winner`（`A`、`B` 或 `tie`）和 `checks`（每项含 `name` 以及布尔值 `A`、`B`）。执行 `tally` 汇总。
- **代价与边界** 双臂执行增加耗时。优先在会影响交付或容易回退的任务上使用。
- **必须保留** 共同输入与预算、版本映射隔离、可观察的必查项和留出样本。
- **允许替换** 任务类型、产物格式、评审人数和检查口径。
- **验收** 核对各题的实际产物与冻结的必查项。开发集有净胜、留出集无净败、候选的必查项全通过且可比检查无回退时，脚本给出 `keep`。`revert` 返回退出码 2。
- **证据** blind-review（https://github.com/alchaincyf/darwin-skill/blob/5a8e633a20ea5bb2bf8b9c697c6da04ad85740ba/references/eval-protocol.md，评委 prompt 与投票格式；六个会把结论测反的陷阱，observed） 对照产物用 A/B 随机排序，评审依照题面核对实际结果。评审材料清理可能泄露分组的线索。、retention-gate（references/distillation-toolkit.md，对照和性能验证，observed） pair 分发评审目录，tally 分开读取开发集和留出集，关键检查失败触发回滚建议。
