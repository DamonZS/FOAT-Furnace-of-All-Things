# FOAT · 万物熔炉

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**FOAT（Furnace of All Things）** 面向 **Codex** 和 **Claude Code**，提供多领域蒸馏和设计工作流。从文档、教程、代码仓库、截图、录屏和设计稿提炼可追溯的知识、技术、操作流程和设计规则，再按目标制作 Skill、手册、模板、脚本、原型或设计成品。后台、数据看板、监控大屏和 AI 工作台提供首套内置设计语言。

**English overview** · FOAT is an open-source agent skill for evidence-backed **knowledge distillation**, **repository analysis**, and **design workflows**. It turns references into reusable rules, skills, playbooks, and implementation assets. Its built-in Jianmu admin dashboard module includes design system distillation, screenshot-to-design analysis, CSS design tokens, and an environmental theme engine.

## 能力目录

从两级目录查找取证、界面设计、文案编辑、产物交付、动效与视觉资产、验收等能力。每项能力注明适用任务和可用入口。新能力要用代表性输入产出符合要求的结果，验收通过后再归档。 [两级能力目录](references/capability-catalog.md) · [归档规则](references/general-workflow.md#能力归档)

开启任务时，FOAT 会按组列出适用及条件适用的能力供多选。选中后可查看各项的实施与验收要求。 [能力选择](references/general-workflow.md#能力选择) · [布局与联动](references/ui-layout-patterns.md) · [交互动效](references/ui-motion-patterns.md)

```sh
node scripts/distill.mjs capabilities website
node scripts/distill.mjs select-capabilities design-website UI-02 UI-54 review-web
```

UI 设计有多种合理取舍时，先比较整体优化方向。你可以选定一个主方向，再搭配兼容的次方向。确认后，FOAT 将目标拆到页面区域、元素和交互，按组展示候选供多选。 [整体优化方向](references/general-workflow.md#ui-整体优化方向)

例如，订单后台可以优先缩短处理路径、突出异常，或改善经营概览。选定方向后，把要优化的筛选栏、趋势图和详情区写入 `requirements.json`。匹配结果列出直接候选、需确认条件的候选和未覆盖的交互。 [需求清单示例](references/general-workflow.md#ui-需求与元素匹配)

```sh
node scripts/distill.mjs match-ui requirements.json
node scripts/distill.mjs select-capabilities UI-48 UI-49 UI-51
```

## 独立规则包

| 包 | 用途 | 主 Skill 能力编号 |
|---|---|---|
| [foat-backend-ui](design/foat-backend-ui/SKILL.md) | 建木后台设计，包含布局、主题、设计令牌和运行资产 | `design-dashboard` |
| [foat-skill-evaluation](design/foat-skill-evaluation/SKILL.md) | 技能版本匿名对照、留出复验和保留判定，参考 `alchaincyf/darwin-skill` | `evaluate-skill` |

```sh
node scripts/distill.mjs select-capabilities distill-code evaluate-skill report-metrics
```

本批按 GitHub 星数筛选 `alchaincyf` 的公开仓库，逐个记录源码证据、构件提炼、FOAT 接入及验证结果。 [入选仓库的蒸馏记录](design/alchaincyf-distillation.md)

置顶六仓分别对应思维提炼、设计方向比较、视频参考拆解、Skill 评测、动效编辑导出及贴纸图鉴。 [专项能力与运行示例](references/alchaincyf-capabilities.md)

## 安装

用 Git 将仓库克隆到 Codex 或 Claude Code 的全局技能目录。FOAT 的 Skill 调用名和安装目录名都是 `foat`，内置前端设计能力名为「建木」。仓库包含运行所需的规则、案例、资产与脚本。

```powershell
# Codex · Windows PowerShell
$skillHome = if ($env:CODEX_HOME) { $env:CODEX_HOME } else { Join-Path $HOME '.codex' }
$skillDir = Join-Path $skillHome 'skills/foat'
git clone --branch main --single-branch https://github.com/DamonZS/FOAT-Furnace-of-All-Things.git $skillDir

# Claude Code · Windows PowerShell
git clone --branch main --single-branch https://github.com/DamonZS/FOAT-Furnace-of-All-Things.git (Join-Path $HOME '.claude/skills/foat')
```

```bash
# Codex · macOS / Linux
git clone --branch main --single-branch https://github.com/DamonZS/FOAT-Furnace-of-All-Things.git "${CODEX_HOME:-$HOME/.codex}/skills/foat"

# Claude Code · macOS / Linux
git clone --branch main --single-branch https://github.com/DamonZS/FOAT-Furnace-of-All-Things.git "$HOME/.claude/skills/foat"
```

如果本项目曾安装在 `jianmu` 或 `jianmu-ui` 目录，先将旧安装移到技能目录之外备份，再按上面的命令安装。新建会话后调用 `foat`。以后在 `foat` 安装目录运行 `git pull --ff-only` 即可更新。

蒸馏命令需要 **Node.js 22 或更高版本**。仓库取证还需要 Git，布局采样在浏览器 DevTools 中执行。

## 快速开始

**FOAT 蒸馏**

```text
用 foat 蒸馏这个仓库的工作流。沿源码核对实现，把可复用步骤、适用条件、反例和测试写成 Skill。
```

```sh
node scripts/distill.mjs collect-repo . README.md scripts
```

`collect-repo` 从目标仓库的 `HEAD` 提交登记路径与 Git blob ID。确认来源后，在清单草稿中填写证据、规则和 `distillation` 元数据。

也可以直接用仓库里的技能评测案例试跑校验和导出。导出目录需为新路径。

```sh
node scripts/distill.mjs audit design/skill-evaluation-evidence.json
node scripts/distill.mjs bundle design/skill-evaluation-evidence.json ./foat-skill-evaluation
```

通用 `bundle` 导出 `SKILL.md`、`RULES.md` 和选定的实现资源。 [通用工作流](references/general-workflow.md) · [蒸馏与产出配方](references/furnace-recipes.md)

**FOAT 产出**

```text
用 foat 把这份规则做成操作手册和执行脚本。用一组真实输入跑通，再附上验证记录。
```

**建木前端设计**

```text
用 foat 的建木前端设计能力设计一个订单管理后台。核心任务是筛选待发货订单并打开详情。
```

读取目标项目的设计说明与令牌，确认主任务、布局、密度和首屏阅读顺序，再落地组件、状态、资产与动效。最后在目标项目中验证渲染和核心操作。 [设计交付流程](references/design-delivery.md)

设计网站、落地页或产品介绍页时，先按页面类型确定观众、主行动和内容顺序。用参考素材决定版式、文案和主视觉，完成后实查各个视口、可访问性、核心操作和加载表现。 [建木网站设计](references/web-art-direction.md) · [视觉构图与动效](references/web-visual-composition.md) · [网站验收](references/web-review.md)

**建木设计语言蒸馏**

```text
用 foat 蒸馏这组 UI 截图。提炼可迁移的布局、组件、主题和验收规则，生成独立 Skill。
```

按素材建立证据，划分开发集与留出集，记录适用条件、设计取舍和可替换项，再进行原素材核对与跨场景验证。 [完整蒸馏流程](design/distillation-workflow.md)

从仓库根目录运行以下命令，可以检查内置案例并导出一份规则包。输出使用尚未存在的目录。

```sh
node scripts/distill.mjs audit design/backend-ui-evidence.json
node scripts/distill.mjs bundle design/backend-ui-evidence.json ./foat-backend-ui
```

自己的图片和视频可用 `collect` 建立清单。`audit` 检查证据引用和留出组，`bundle` 导出规则与资产，`pair` 和 `tally` 支持匿名对照，`measure` 汇总配对量测。 [命令与数据格式](references/distillation-toolkit.md)

**改版与文案复查**

用浏览器检查脚本在同一视口和页面状态下采集改版前后的报告，分别保存为 `before.json` 和 `after.json`。文案检查可直接读取 UTF-8 原稿和修订稿。 [网站验收](references/web-review.md) · [文案保真](references/editorial-revision.md#保真验收)

```sh
node scripts/distill.mjs compare-web before.json after.json
node scripts/review-copy.mjs original.md revised.md
```

## 内置设计语言

| 场景 | 布局与选型 | 示例 |
|---|---|---|
| **A · 玻璃工作台** | 低密度入口、柔光背景、分层面板 | AI 助手、工具启动台 |
| **B · 管理台** | 紧凑网格、稳定导航、筛选与结果同区 | ERP、审批、订单运营 |
| **C · 监控大屏** | 主场景或主仪表搭配外围读数，明暗按环境选 | 产线、园区、机房 |

内置证据对照了 **71 张参考图**，包括 67 张后台与大屏素材、4 张 Lumen 状态帧。**11 条设计规则**覆盖任务布局、指标对比、空间定位、材质和连续主题。每条规则都记录适用条件、可替换项、证据位置和验收方式。 [设计规则包](design/foat-backend-ui/SKILL.md) · [逐图证据](design/backend-ui-evidence.json) · [留出核对](design/backend-ui-review.md#留出核对)

建木环境主题由时间状态驱动背景和强调色，文字色按当前背景求解。基础色与组件令牌可映射到宿主设计系统。 [连续主题实现与验收](references/lumen-theme.md) · [建木 CSS 设计令牌](assets/tokens.css)

## 文件导航

| 需要什么 | 文件 |
|---|---|
| Skill 入口与任务分流 | [SKILL.md](SKILL.md) |
| 多领域蒸馏、可复用产物与验证 | [通用工作流](references/general-workflow.md) · [实操配方](references/furnace-recipes.md) · [技能评测案例](design/skill-evaluation-evidence.json) |
| 设计访谈、布局、组件和图表 | [访谈](references/interview.md) · [页面骨架](references/skeleton.md) · [组件](references/components.md) · [图表](references/charts.md) |
| 日常设计交付与验收 | [设计交付](references/design-delivery.md) · [验收清单](references/checklist.md) |
| 网站设计与浏览器走查 | [网站设计](references/web-art-direction.md) · [视觉构图与动效](references/web-visual-composition.md) · [检查表达式](scripts/review-web.js) |
| 界面改版、评审与文案编辑 | [界面改版](references/design-refinement.md) · [网站验收](references/web-review.md) · [文案与长文编辑](references/editorial-revision.md) |
| 改版复测与文案保真脚本 | `distill.mjs compare-web` 比较浏览器报告 · [文案差异](scripts/review-copy.mjs) 检查数值、链接和行内代码 |
| 设计语言蒸馏与浏览器取证 | [蒸馏流程](design/distillation-workflow.md) · [蒸馏工具](references/distillation-toolkit.md) · [布局采样脚本](scripts/capture-layout.js) |
| 开源证据与技术来源 | [技术来源](references/alchaincyf-methods.md) · [仓库调研目录](design/alchaincyf-inventory.md) |

## 验证范围

通用案例已从固定提交核对仓库证据，并导出带执行脚本的 Skill。后台案例通过证据审查、独立打包和留出图的静态布局核对。跨项目交付时，按目标产物验证实际效果。 [通用案例清单](design/skill-evaluation-evidence.json) · [后台案例复现记录](design/backend-ui-review.md)

## 许可证

[MIT](LICENSE) © 2026 DamonZS

[界面改版指南](references/design-refinement.md) 中源自 Damir Sokolovsky 的 Unslop 的改编内容按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 提供。指南附有来源、版本和改编说明。
