# 项目约定

- 项目名称为 FOAT（Furnace of All Things），中文名为万物熔炉，主 Skill 调用名为 `jianmu`。项目用于多领域蒸馏、可复用产物制作和设计交付。建木后台设计语言是首个内置模块，覆盖后台、工作台和大屏。
- 涉及设计蒸馏或 skill 设计，逐项确认用户想如何定义复刻范围、必须保留的细节和允许变化的内容，确认方案后再实现。
- 蒸馏以有权使用的原始素材为依据；区分直接可见、可测、推断和未知，不把截图未展示的交互或设计意图写成事实。
- 当前需求（2026-12-02）：将 UI 参考素材取证、规则提炼、打包、复刻校准、留出页与跨站验证、同题对照纳入本项目。`SKILL.md` 路由到 `design/distillation-workflow.md`。首批素材、复刻范围和验收容差在实际执行时逐项确认。
- 蒸馏流程维护开源项目的一手来源、采用方法、证据边界和验收标准。Lumen 以原始素材作视觉基准，浏览器拖动复测最后执行，用于验证现有引擎。
- 用户指定 `E:\kuake\后台UI设计` 为本次蒸馏素材。逐图证据与规则源在 `design/backend-ui-evidence.json`，留出检查在 `design/backend-ui-review.md`，规则包由 `scripts/distill.mjs bundle` 生成。
- 用户要求将 GitHub `alchaincyf` 的可复用方法融入建木的通用蒸馏与产出流程。逐仓记录在 `design/alchaincyf-inventory.md`，技术来源见 `references/alchaincyf-methods.md`，运行时配方见 `references/furnace-recipes.md`。
- 建木设计使用 `references/design-delivery.md`，建木蒸馏与规则包使用 `references/distillation-toolkit.md`，上游仓库资料用于追溯来源。
- 用户要求将 `Leonxlnx/taste-skill` 的 UI 设计方法融入建木。网站任务使用 `references/web-art-direction.md`、`references/web-visual-composition.md` 和 `references/web-review.md`，适用模块按页面主任务选择。
- 外部方法按实际增益取舍。重叠做法合入建木相应流程，保留能改变任务判断、操作或验收结果的规则。来源、版本和授权随采用的内容记录。
- 脚本也按实际增益熔炼。界面和文案评审优先实现可复测的量测、差异和保真线索，并将可运行命令放回对应流程。
- 工程蒸馏要提炼有价值的端到端业务流程及支撑代码，追踪从业务入口、关键规则与状态变化到实际产物，并核对失败和恢复路径。
- 按源工程实际使用的构件拆解脚本和代码，包括架构、函数与方法、接口、模块、封装库、算法、类、对象与实例、装饰器、生成器和上下文管理器。将符合建木实际需求的部分融入现有脚本和代码，用真实输入和可观察的结果验证。详细步骤见 [工程与数据](references/furnace-recipes.md#工程与数据)。
- 熔炼以建木具备目标产出能力为验收标准。通过建木实际可用的入口，用代表性输入跑通从输入到交付的流程，生成符合目标要求的产物，并留存产物位置和关键验收结果。详细步骤见 [执行与交付](references/general-workflow.md#执行与交付)。
- 每项通过验收的新熔炼能力都要归入两级能力目录。按实际用途补充条目或增设一级、二级目录，并复核一级名称能否准确覆盖当前所属能力。 [能力目录](references/capability-catalog.md) · [归档规则](references/general-workflow.md#能力归档)
