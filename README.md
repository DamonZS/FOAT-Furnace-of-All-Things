# Jianmu UI · 后台 UI 设计与设计系统蒸馏 Skill

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

面向 **Codex** 和 **Claude Code** 的 UI 设计 Agent Skill。用它设计后台管理系统、数据看板、监控大屏和 AI 工作台，也可以从截图、录屏、设计稿或网页提炼可复用的设计系统，导出 `DESIGN.md`、`SKILL.md` 和选定的实现资产。

**English overview** · Jianmu UI is an open-source agent skill for **admin dashboard design**, **design system distillation**, and **screenshot-to-design analysis**. It turns UI references into evidence-backed layout, component, color, and interaction rules. It includes design tokens, a continuous theme engine, a browser layout sampler, and a Node.js CLI for evidence checks and design skill export.

## 安装

将仓库克隆到工具的全局 skills 目录。仓库根目录包含 `SKILL.md`，安装时保留 `references/`、`design/`、`assets/` 和 `scripts/`。

```powershell
# Codex · Windows PowerShell
$skillHome = if ($env:CODEX_HOME) { $env:CODEX_HOME } else { Join-Path $HOME '.codex' }
$skillDir = Join-Path $skillHome 'skills/jianmu-ui'
git clone --branch main --single-branch https://github.com/DamonZS/jianmu-ui.git $skillDir
```

```bash
# Codex · macOS / Linux
git clone --branch main --single-branch https://github.com/DamonZS/jianmu-ui.git "${CODEX_HOME:-$HOME/.codex}/skills/jianmu-ui"

# Claude Code · macOS / Linux
git clone --branch main --single-branch https://github.com/DamonZS/jianmu-ui.git "$HOME/.claude/skills/jianmu-ui"
```

在新的会话中调用 `jianmu-ui`。后续可在已克隆的安装目录运行 `git pull --ff-only`。使用蒸馏脚本需要 **Node.js 22**，浏览器采样可在 DevTools 中执行。

## 快速开始

**设计或改版**

```text
用 jianmu-ui 设计一个订单管理后台。核心任务是筛选待发货订单并打开详情。
```

读取目标项目的设计说明与令牌，确认主任务、布局、密度和首屏阅读顺序，再落地组件、状态、资产与动效。最后在目标项目中验证渲染和核心操作。 [设计交付流程](references/design-delivery.md)

**蒸馏设计语言**

```text
用 jianmu-ui 蒸馏这组 UI 截图。提炼可迁移的布局、组件、主题和验收规则，生成独立 Skill。
```

按素材建立证据，划分开发集与留出集，记录适用条件、设计取舍和可替换项，再进行原素材核对与跨场景验证。 [完整蒸馏流程](design/distillation-workflow.md)

从仓库根目录运行以下命令，可以检查内置案例并导出一份规则包。输出使用尚未存在的目录。

```sh
node scripts/distill.mjs audit design/backend-ui-evidence.json
node scripts/distill.mjs bundle design/backend-ui-evidence.json ./jianmu-backend-ui-export
```

自己的素材可用 `collect` 建立清单。`audit` 检查证据引用和留出组，`bundle` 导出规则与资产，`pair` 和 `tally` 支持匿名对照，`measure` 汇总配对量测。 [命令与数据格式](references/distillation-toolkit.md)

## 内置设计语言

| 场景 | 布局与选型 | 示例 |
|---|---|---|
| **A · 玻璃工作台** | 低密度入口、柔光背景、分层面板 | AI 助手、工具启动台 |
| **B · 管理台** | 紧凑网格、稳定导航、筛选与结果同区 | ERP、审批、订单运营 |
| **C · 监控大屏** | 主场景或主仪表搭配外围读数，明暗按环境选 | 产线、园区、机房 |

内置证据对照了 **71 张参考图**，包括 67 张后台与大屏素材、4 张 Lumen 状态帧。**11 条设计规则**覆盖任务布局、指标对比、空间定位、材质和连续主题。每条规则都记录适用条件、可替换项、证据位置和验收方式。 [设计规则包](design/jianmu-backend-ui/SKILL.md) · [逐图证据](design/backend-ui-evidence.json) · [留出核对](design/backend-ui-review.md#留出核对)

Lumen 由时间状态驱动背景和强调色，文字色按当前背景求解。基础色与组件令牌可映射到宿主设计系统。 [连续主题实现与验收](references/lumen-theme.md) · [CSS 设计令牌](assets/tokens.css)

## 文件导航

| 需要什么 | 文件 |
|---|---|
| Skill 入口与任务分流 | [SKILL.md](SKILL.md) |
| 设计访谈、布局、组件和图表 | [访谈](references/interview.md) · [页面骨架](references/skeleton.md) · [组件](references/components.md) · [图表](references/charts.md) |
| 日常设计交付与验收 | [设计交付](references/design-delivery.md) · [验收清单](references/checklist.md) |
| 设计语言蒸馏与浏览器取证 | [蒸馏流程](design/distillation-workflow.md) · [蒸馏工具](references/distillation-toolkit.md) · [布局采样脚本](scripts/capture-layout.js) |
| 开源证据与技术来源 | [技术来源](references/alchaincyf-methods.md) · [仓库调研目录](design/alchaincyf-inventory.md) |

## 验证范围

内置案例通过了证据清单检查、独立 Skill 打包和留出图的静态布局核对。跨项目交付时，按实际视口和数据状态验证核心操作、文本可读性与动效。当前规则以桌面后台为主，移动端与实时 3D 的验收范围需按项目确定。 [验证结果与复现命令](design/backend-ui-review.md)

## 许可证

[MIT](LICENSE) © 2026 DamonZS
