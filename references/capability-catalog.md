# FOAT 能力目录

一级目录描述一组能力共同解决的任务，二级目录记录可执行的能力及其入口。新增熔炼能力按通用工作流归档。 [归档规则](general-workflow.md#能力归档)

## 取证与提炼

### 多源素材取证

从文档、教程、源码、截图、录屏和网页记录可定位的事实、推断和未知项。图片和视频用 `collect` 登记，Git 源码用 `collect-repo` 固定版本。 [取证路线](general-workflow.md#选择素材路线) · [采集命令](distillation-toolkit.md#采集与规则包)

### 业务流程与代码提炼

沿真实入口追踪业务步骤、支撑代码和结果，按架构、接口、算法、函数与其他实际构件提炼可复用行为。 [工程与数据](furnace-recipes.md#工程与数据)

### 视觉与交互规则提炼

从截图、状态和可操作页面提取布局、组件、主题与交互规则，记录适用条件、反例和验证方式。 [UI 设计蒸馏](../design/distillation-workflow.md)

## 界面设计与实现

### 网站与产品页设计

按用户的主要任务确定站型、页面顺序与主行动，结合品牌与实际素材落地。 [网站设计工作流](web-art-direction.md)

### 后台、看板与工作台设计

按任务选择页面骨架、信息密度、组件和数据展示方式，并用真实操作状态验收。 [后台设计交付](design-delivery.md) · [建木后台设计规则包](../design/jianmu-backend-ui/SKILL.md)

### 既有界面改版

按问题对操作、阅读和决策的影响确定改动范围，用同一任务和状态复查。 [界面改版指南](design-refinement.md)

### 视觉构图与动效

依据表达任务选用背景、图片、卡片、界面片段、图解、场景和动效，检查移动端与静态降级。 [视觉构成](web-visual-composition.md)

### 连续环境主题

用连续时间状态驱动整套配色，并按背景求解文字色。 [主题规范](lumen-theme.md) · [主题引擎](../assets/lumen.js)

## 文案与长文编辑

### 审稿与定向修订

按交付范围审读界面文案或长文，修正可定位的阅读障碍，按需适配作者语气。 [编辑流程](editorial-revision.md)

### 修订前后保真核验

用 `review-copy.mjs` 报告常见带单位数值、行内代码和链接目标的差异，再核对事实、约束与语义。 [保真验收](editorial-revision.md#保真验收) · [脚本](../scripts/review-copy.mjs)

## 产物制作与交付

### 按规则制作产物

根据交付目标制作手册、模板、脚本、组件、报告或视觉成品，用代表任务核对实际结果。 [执行与交付](general-workflow.md#执行与交付)

### 规则包与 Skill 导出

用 `bundle` 导出通用的 `SKILL.md` 与 `RULES.md`，或设计专用的 `SKILL.md` 与 `DESIGN.md`，按清单附带实现资产。 [导出命令](distillation-toolkit.md#采集与规则包)

## 验收与回归

### 证据与目标产物验收

用 `audit` 核对证据和规则关系，再通过实际入口生成产物，按约定的内容、格式或行为验收。 [证据检查](distillation-toolkit.md#采集与规则包) · [产物验收](general-workflow.md#执行与交付)

### 浏览器取样与改版复查

采样版式、实色文字对比度和网页问题，用 `compare-web` 汇总同条件下已修复、残留和新增的问题。 [网站验收](web-review.md) · [浏览器取样](distillation-toolkit.md#浏览器采样)

### 同题对照与性能回归

用 `pair` 准备匿名对照，用 `tally` 汇总裁决，按任务需要用 `measure` 汇总配对量测。 [对照和性能验证](distillation-toolkit.md#对照和性能验证)
