# FOAT 能力目录

一级目录描述一组能力共同解决的任务，二级目录记录可执行的能力及其入口。布局和动效配方可按编号多选。 [能力选择](general-workflow.md#能力选择) · [归档规则](general-workflow.md#能力归档)

## 取证与提炼

### 多源素材取证
<!-- capability collect-materials distill,website,dashboard,app -->

从文档、教程、源码、截图、录屏和网页记录可定位的事实、推断和未知项。图片和视频用 `collect` 登记，Git 源码用 `collect-repo` 固定版本。 [取证路线](general-workflow.md#选择素材路线) · [采集命令](distillation-toolkit.md#采集与规则包)

### 业务流程与代码提炼
<!-- capability distill-code distill,produce -->

沿真实入口追踪业务步骤、支撑代码和结果，按架构、接口、算法、函数与其他实际构件提炼可复用行为。 [工程与数据](furnace-recipes.md#工程与数据)

### 思维与决策规则提炼
<!-- capability distill-thinking distill,produce -->

把有来源的判断、决策条件、反例和待补证据整理成可回查的决策手册。 [思维蒸馏](alchaincyf-capabilities.md#思维与决策规则提炼)

### 视觉与交互规则提炼
<!-- capability distill-ui distill,website,dashboard,app -->

从截图、状态和可操作页面提取布局、组件、主题与交互规则，记录适用条件、反例和验证方式。 [UI 设计蒸馏](../design/distillation-workflow.md)

## 界面设计与实现

### 网站与产品页设计
<!-- capability design-website website page layout -->

按用户的主要任务确定站型、页面顺序与主行动，结合品牌与实际素材落地。 [网站设计工作流](web-art-direction.md)

### 设计方向实证比较
<!-- capability compare-design-directions website,dashboard,app -->

在同一简报、视口和状态下分别比较多个方向的布局与色板，将首读点、取舍、结构相似线索和待验项组成对照件。 [方向实证比较](alchaincyf-capabilities.md#设计方向实证比较)

### 后台、看板与工作台设计
<!-- capability design-dashboard dashboard page layout -->

按任务选择页面骨架、信息密度、组件和数据展示方式，并用真实操作状态验收。 [后台设计交付](design-delivery.md) · [建木后台设计规则包](../design/foat-backend-ui/SKILL.md)

### 既有界面改版
<!-- capability refine-ui website,dashboard,app -->

按问题对操作、阅读和决策的影响确定改动范围，用同一任务和状态复查。 [界面改版指南](design-refinement.md)

### 视觉构图与动效
<!-- capability compose-visuals website,dashboard,app page,background,image decorate -->

依据表达任务选用背景、图片、卡片、界面片段、图解、场景和动效，检查移动端与静态降级。 [视觉构成](web-visual-composition.md)

### 控件反馈、数据动效与转场
<!-- capability-table ui-motion-patterns.md -->

按触发条件选择按压、通知、数据变化、容器转场和表现类动效。 [动效配方](ui-motion-patterns.md)

### 后台与 App 布局及联动
<!-- capability-table ui-layout-patterns.md -->

选取信息层级、模块组织、图表联动和触屏页面交互。 [布局与联动配方](ui-layout-patterns.md)

### 连续环境主题
<!-- capability environment-theme website,dashboard,app page,background theme -->

用连续时间状态驱动整套配色，并按背景求解文字色。 [主题规范](lumen-theme.md) · [主题引擎](../assets/lumen.js)

## 文案与长文编辑

### 审稿与定向修订
<!-- capability edit-copy produce,website,dashboard,app -->

按交付范围审读界面文案或长文，修正可定位的阅读障碍，按需适配作者语气。 [编辑流程](editorial-revision.md)

### 修订前后保真核验
<!-- capability review-copy produce,website,dashboard,app -->

用 `review-copy.mjs` 报告常见带单位数值、行内代码和链接目标的差异，再核对事实、约束与语义。 [保真验收](editorial-revision.md#保真验收) · [脚本](../scripts/review-copy.mjs)

## 产物制作与交付

### 按规则制作产物
<!-- capability produce-artifact produce,distill -->

根据交付目标制作手册、模板、脚本、组件、报告或视觉成品，用代表任务核对实际结果。 [执行与交付](general-workflow.md#执行与交付)

### 报告指标表
<!-- capability report-metrics produce,distill -->

用 `report-table` 根据指标账本生成 Markdown 表。读数与单位、口径、样本数、来源和核对状态一同出表。 [用法与输入](distillation-toolkit.md#报告指标表)

### 规则包与 Skill 导出
<!-- capability export-skill produce,distill,website,dashboard,app -->

用 `bundle` 导出通用的 `SKILL.md` 与 `RULES.md`，或设计专用的 `SKILL.md` 与 `DESIGN.md`，按清单附带实现资产。 [导出命令](distillation-toolkit.md#采集与规则包)

## 动效与视觉资产

### 视频参考拆解
<!-- capability analyze-motion-reference distill,produce,motion -->

用灰度帧差扫描授权视频，输出带时间戳的切点候选和可回看的代表帧。 [视频参考拆解](alchaincyf-capabilities.md#视频参考拆解)

### 逐镜动效编辑与导出
<!-- capability export-motion produce,motion -->

用场景与对象编号定位改动，导出可播放、拖动定位和离线查看的 HTML 动效。 [动效编辑与导出](alchaincyf-capabilities.md#逐镜动效编辑与导出)

### 贴纸图鉴构建与审核
<!-- capability publish-sticker-catalog produce,assets -->

根据贴纸原件、辨识及风格参考、授权和版本映射，生成可审核的图鉴和本地发布包。 [贴纸图鉴](alchaincyf-capabilities.md#贴纸图鉴构建与审核)

## 验收与回归

### 证据与目标产物验收
<!-- capability audit-evidence distill,produce,website,dashboard,app -->

用 `audit` 核对证据和规则关系，再通过实际入口生成产物，按约定的内容、格式或行为验收。 [证据检查](distillation-toolkit.md#采集与规则包) · [产物验收](general-workflow.md#执行与交付)

### 浏览器取样与改版复查
<!-- capability review-web website,dashboard,app -->

采样版式、实色文字对比度和网页问题，用 `compare-web` 汇总同条件下已修复、残留和新增的问题。 [网站验收](web-review.md) · [浏览器取样](distillation-toolkit.md#浏览器采样)

### 同题对照与性能回归
<!-- capability compare-results distill,produce,website,dashboard,app -->

用 `pair` 准备匿名对照，用 `tally` 汇总裁决，按任务需要用 `measure` 汇总配对量测。 [对照和性能验证](distillation-toolkit.md#对照和性能验证)

### 技能版本评测
<!-- capability evaluate-skill distill,produce -->

用同一组任务比较基线与候选 Skill 的实际产物，在 `pair` 匿名评审和 `tally` 汇总后检查留出结果与必查项。 [独立评测包](../design/foat-skill-evaluation/SKILL.md) · [输入格式](distillation-toolkit.md#对照和性能验证)
