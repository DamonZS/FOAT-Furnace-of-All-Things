# FOAT 蒸馏实操配方

按当前任务选用配方。素材蒸馏沿用项目的证据清单、规则和打包流程，设计交付沿用已有方向与验收。涉及复刻时，先逐项确认范围、必须保留项、允许变化项和验收容差。上游资料用于追溯方法，公开资产和代码的复用权按各自许可证核对。 [蒸馏工具](distillation-toolkit.md) · [设计交付](design-delivery.md) · [方法来源](alchaincyf-methods.md) · [逐仓清单](../design/alchaincyf-inventory.md)

## 案例与反例

1. 先写下会影响选择的初始判断，采样后标记哪些被推翻、加深、新增或证实。用案例卡记录处境、备选、实际动作、结果和证据位置，区分观察、测量、用户确认、推断和未知。
2. 写成「在什么条件下，做什么，如何验收」，并补一张反例卡说明规则何时失效。示例：高频筛选且要反复对照结果时，把筛选与结果放在同一阅读区，验收时改变条件并核对结果。反例：低频、步骤多的高级查询可以用单独配置页，验收时检查返回后条件和结果是否保留。
3. 同案例的修订版、转录和截图归入同一组，避免将同一事实计为独立样本。一组开发证据支持单场景规则，两组及以上独立证据支持同一关系时再考虑跨场景规则。用 `audit` 核对关联，冻结后再用留出样本复验。 [女娲提炼手册](https://github.com/alchaincyf/nuwa-skill/blob/main/references/extraction-framework.md) · [电车站实验记录](https://github.com/alchaincyf/tramstop-skill/blob/master/references/evidence.md)

## 设计、动效与资产

- **设计方向**。从目标用户、主任务和既有品牌出发，记录参考区域、网格、字号比例和面积关系。方向待定且有比较需求时，用同一代表屏比较有实质差异的构图或阅读顺序。验收查看目标视口下的第一阅读点和主任务。仅更换配色的两个方案无法验证阅读顺序。 [花叔设计方向](https://github.com/alchaincyf/huashu-design/blob/master/references/directions.md)
- **时间状态**。以原始录屏或帧为基准，记录帧率、时间码、坐标系、触发输入和对象标识。先核对代表静帧，再对照关键帧的位置、遮挡与可读性。建木环境主题沿用 `sunX → time → 插值 → token`，对照 Lumen 原始素材核准主题变化，最后通过浏览器拖动复测引擎。首尾两帧一致仍可能在过渡中产生叠字。 [花叔动效取证](https://github.com/alchaincyf/huashu-art-motion/blob/main/scripts/analyze/breakdown.py) · [建木环境主题](lumen-theme.md)
- **素材与场景**。登记资产标识、来源、许可、版本、变体及目标裁切。图标先定一个风格锚点，按实际尺寸检查透明边缘、居中、线宽和辨识度，只返工失败项。有 3D 时让白模、预览和导出共用主体、比例、机位和镜头时间，按用途检查体积、面数、贴图和骨骼。验收放回真实画面，单独看源图可能漏掉实际裁切和遮挡。 [品牌资产协议](https://github.com/alchaincyf/huashu-design/blob/master/references/brand-asset-protocol.md) · [Seedance 场景规格](https://github.com/alchaincyf/seedance-skill/blob/main/references/scene-spec.md)

## 工程与数据

- **工程行为**。GitHub 项目先用 GitDiagram、Gitingest 定位结构，再回原仓用 `collect-repo` 按提交登记入口、实现和测试。将观察定位到提交、文件与符号，沿目标项目现有测试命令复核。交付后按可观察的结果验收，例如导出后回读文件并比对所选数据。 [逐仓清单及证据口径](../design/alchaincyf-inventory.md)
- **端到端业务流程**。选取能改善 FOAT 现有任务的流程，从入口输入沿校验、数据流和状态变化追到可观察的结果，一并提炼支撑各步骤的代码。用固定输入通过实际入口跑完整流程，核对输出及相关状态。例如筛选后导出，回读文件并比对筛选结果。
- **代码粒度**。逐项检查架构、函数／方法、接口、模块、封装库、算法、类、对象／实例、装饰器、生成器和上下文管理器。记录有实际增益的部分对应的上游证据、适用边界和 FOAT 接入点，沿用现有依赖，将其融入 FOAT 实际运行的脚本或代码，并用现有命令验证接入后的行为。涉及生成器时核对逐项消费、耗尽和提前终止，涉及上下文管理器时核对正常退出和异常退出时的资源清理。
- **数据与呈现**。先确认要查数、比较还是看趋势，再随证据记录来源、单位、分母、时间窗、筛选范围和空值口径。用一份可核对的输入从界面读数追到原数据，若有导出则到目标平台回读。反例：将未知库存渲染为 `0`，会把缺失值变成可参与聚合的数值。 [花叔报告实证基线](https://github.com/alchaincyf/huashu-report/blob/master/references/实证基线.md)

## 评估与回归

- **同题对照**。先冻结 `dev`、`holdout` 和必查项。基线与候选使用相同输入、模型与预算，独立产出并清除版本标记。用 `pair` 生成匿名评审目录，映射由协调者保管。评审按实际产物逐题检查后用 `tally` 汇总。开发集胜多于负、留出集胜负至少相当、候选无必查失败且无检查回退时，才得到保留建议。技能入口另用应触发和相邻不应触发的请求验证。 [达尔文评测协议](https://github.com/alchaincyf/darwin-skill/blob/main/references/eval-protocol.md) · [FOAT 对照和性能验证](distillation-toolkit.md#对照和性能验证)
- **性能回归**。仅在任务涉及性能时启用。先冻结可用终点，例如「列表已显示且筛选可提交」，固定浏览器、设备、网络、CPU 和缓存条件，交替测量前后版本，至少留十对原始读数。用 `measure` 汇总 p50、p75、p95 和配对差值。单次热缓存截图无法支持冷启动结论。 [花叔性能测量口径](https://github.com/alchaincyf/huashu-flash/blob/master/references/measurement-protocol.md)

## 可重放任务

把任务记录随证据保存。至少包含任务 ID、目标项目提交或素材版本、清单中的样本 ID、允许使用的输入、运行环境、执行步骤、预期断言、实测结果与产物位置。涉及生成时加上模型、提示词和预算，回放按同一断言验收，产物本身可以变化。

以「订单筛选后打开详情」为示例任务。固定一份含两种状态的订单数据、列表路由、CSS 视口及主题。用目标项目现有命令启动，选择「待处理」，核对返回列表的订单与数据快照一致，再打开其中一单核对详情 ID。保存筛选前后、详情截图和结果记录。需要量测布局时，把 `scripts/capture-layout.js` 的浏览器采样结果放在同一采集 ID 下。留出用例换成另一独立页面或项目，预先写好对应的操作和必查项，规则冻结后再运行。 [浏览器采样](alchaincyf-methods.md#浏览器采样)

从 FOAT 项目根目录运行已选配方的命令。示例中的证据、案例、裁决和量测文件由执行者按相应工具格式准备。每次对照使用新的输出目录。

```powershell
node scripts/distill.mjs audit evidence.json
node scripts/distill.mjs pair cases.json ./baseline ./candidate ./trial-01
node scripts/distill.mjs tally ./trial-01/key.json verdicts.json
node scripts/distill.mjs measure performance-runs.json
```

记录命令退出码、每个断言的实际结果和产物路径。`audit` 通过后仍需复核截图及任务行为。回放遇到目标版本、样本或依赖缺失时，将对应断言记为未验证并保留原因。 [FOAT 蒸馏工具](distillation-toolkit.md)
