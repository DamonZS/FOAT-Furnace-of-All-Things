# 开源项目方法来源

这里保留调研证据及技术出处。现行流程入口见 [FOAT 蒸馏工具](distillation-toolkit.md) 和 [建木后台设计交付](design-delivery.md)。 [逐仓来源与覆盖](../design/alchaincyf-inventory.md)

## 来源到产出的覆盖

本批取 500 星及以上的 21 个仓库。各仓库的固定提交、具体构件和验收状态见 [入选记录](../design/alchaincyf-distillation.md)。

| 本批接入的来源 | FOAT 能力编号 | 已验证产出 |
| --- | --- | --- |
| `nuwa-skill` | `distill-thinking` | 带触发条件、反例和可追溯证据附录的 Markdown 决策手册。 |
| `huashu-design` | `compare-design-directions` | 两个订单界面方向的浏览器截图、布局与色板比较报告。 |
| `huashu-art-motion` | `analyze-motion-reference` | 已知切点的短片帧差、候选和代表帧。 |
| `darwin-skill` | `evaluate-skill` | 独立评测包，含匿名评审目录、逐题裁决汇总和保留或回滚建议。 |
| `huashu-motion` | `export-motion` | 可定位修改的两分镜 JSON 工程及离线 HTML。 |
| `huashu-bird-sticker` | `publish-sticker-catalog` | 贴纸图鉴、图片及带资产指纹的审核记录。 |
| `huashu-report`、`x-mentor-skill` | `report-metrics` | 依据本地指标账本生成 Markdown 表，同表记录已测的零和待核对的未知读数。 |

### 同题评测入口

通过 `node scripts/distill.mjs select-capabilities evaluate-skill` 选择技能评测，或通过 `compare-results` 选择通用同题对照和性能验证。匿名目录由 `pair` 生成，执行者清除产物中的版本标记，协调者保管映射表。

独立包用 `node scripts/distill.mjs bundle design/skill-evaluation-evidence.json <新目录>` 生成。使用包内 `pair` 和 `tally` 跑通了一项开发用例和一项留出用例，验证了匿名目录、保留与回滚分支。试跑使用固定演示输入，验收范围为命令行为。 [技能评测包](../design/foat-skill-evaluation/SKILL.md)

## 提炼有区分度的规则

记录初始判断，采集后把发现分为推翻、加深、新增和纯证实。重点解释能改变设计选择的差异。把「界面简洁」展开为触发条件、可复查的实际动作、收益、代价与例外。举出支持和反对的实例。跨页面或跨任务观察到同一关系、可以预测新场景怎么做时，才提升为通用规则。只有原案例可用时，把它保留为案例卡。 [女娲提炼手册](https://github.com/alchaincyf/nuwa-skill/blob/main/references/extraction-framework.md) · [女娲验证手册](https://github.com/alchaincyf/nuwa-skill/blob/main/references/validation-playbook.md) · [电车站对照证据](https://github.com/alchaincyf/tramstop-skill/blob/master/references/evidence.md)

案例卡记录处境与备选、实际行动、当时解释、后来结果、可类比范围与来源。比如「高频筛选与列表共享阅读区」的反例可以是独立高级筛选页，边界则是用户需要反复对照筛选条件与结果。同类页面的换肤、裁切和状态帧继续使用同一个样本组。

## 视觉方向与资产

从已有产品、品牌素材和真实参考开始，按读者、主任务、视觉温度、信息容量和视觉母题确定方向。参考卡记录采样区域、字号比、网格、面积关系及适用范围。做新风格且用户希望比较方案时，让备选在构图、信息顺序或表达媒介上有实质差异，用一个代表屏比较。已经确认的方向沿用。设置资产记录，至少包括来源、授权、变体、替换范围与目标裁切，交付前用真实渲染看品牌、层级和素材。 [花叔方向流程](https://github.com/alchaincyf/huashu-design/blob/master/references/directions.md) · [品牌资产协议](https://github.com/alchaincyf/huashu-design/blob/master/references/brand-asset-protocol.md) · [外观检查实现](https://github.com/alchaincyf/huashu-design/blob/master/scripts/design_lint.py)

图标集先选一个风格锚点，批量产出后按格切分和复核透明边缘、主体居中、线宽与可读尺寸，只重做失败项。媒体库为资产保留稳定标识、来源、许可和版本。Markdown 主源、页面渲染、PPTX 或平台导出各自声明可编辑范围。目标平台可能转换样式，按实际消费端回读验证。 [图标切分](https://github.com/alchaincyf/huashu-icon-set/blob/master/scripts/slice_grid.py) · [抠图脚本](https://github.com/alchaincyf/huashu-icon-set/blob/master/scripts/chroma_key.py) · [资产数据格式](https://github.com/alchaincyf/huashu-bird-sticker/blob/main/data/README.md) · [Markdown 双向转换](https://github.com/alchaincyf/huashu-md-html/blob/main/SKILL.md)

## 动效、3D 与带时间的取证

先做代表静帧，再拆按时间变化的要素。记录原始帧率、起止时间、坐标系、输入动作、状态和前后帧。用均匀抽帧或相邻帧差找转场与静止区，从关键帧核对同一元素的位置、遮挡和可读性。为元素和镜头指定稳定标识，把评审意见定位到时间与对象。建木环境主题的时间状态、渲染、色板与验收应能互相追溯。 [动效取证实现](https://github.com/alchaincyf/huashu-art-motion/blob/main/scripts/analyze/breakdown.py) · [影片门禁](https://github.com/alchaincyf/huashu-art-motion/blob/main/scripts/film_gate.py) · [逐帧编辑与渲染契约](https://github.com/alchaincyf/huashu-motion/blob/main/skills/huashu-motion/SKILL.md)

有 3D 场景时，把主体、坐标、机位和镜头时间保存在同一份场景记录，让白模、提示词、预览和检查使用同一组参数。资产按用途检查体积、网格面数、贴图、比例、朝向和骨骼。录屏保留原件与点击事件，按相同参数生成预览与导出。 [机位求解器](https://github.com/alchaincyf/seedance-skill/blob/main/engine/solver.mjs) · [提示词生成器](https://github.com/alchaincyf/seedance-skill/blob/main/engine/make_prompt.mjs) · [场景约定](https://github.com/alchaincyf/seedance-skill/blob/main/references/scene-spec.md) · [多视角资产预检](https://github.com/alchaincyf/3d-vibe-coding-handbook/blob/master/scripts/render_glb6.py) · [录屏导出](https://github.com/alchaincyf/HuaRec/blob/master/editor/exporter.js)

## 数据、浏览器与工程验收

图表规则声明读者需要查数、比较还是看趋势，补单位、分母、时间窗口、来源和空值口径。统计基线写明样本范围、分母与选择偏差，性能实验记录冷缓存、网络、CPU、浏览器、可用终点和 p50/p75/p95，用前后版本交替测量。操作验证使用可观察的后置条件，如筛选后结果确实更新，导出文件实际生成。实际界面检查溢出、叠字、遮挡，再人工看首屏、主任务和信息表达。 [报告实证基线](https://github.com/alchaincyf/huashu-report/blob/master/references/实证基线.md) · [表格验图脚本](https://github.com/alchaincyf/huashu-excel/blob/master/scripts/verify_visual.py) · [性能量测](https://github.com/alchaincyf/huashu-flash/blob/master/references/measurement-protocol.md) · [操作结果证据](https://github.com/alchaincyf/huashu-chrome/blob/master/README.md#L186)

## 命令与数据格式

从项目根目录运行。所有 JSON 由执行者按实际证据填写，脚本输出结果可与规则和截图一起归档。上游的实验隔离、匿名比较和保留判定已按 FOAT 的开发样本及留出样本重写。 [达尔文评测协议](https://github.com/alchaincyf/darwin-skill/blob/master/references/eval-protocol.md) · [达尔文实现](https://github.com/alchaincyf/darwin-skill/blob/master/scripts/darwin.py) · [本项目实现](../scripts/distill.mjs)

```sh
node scripts/distill.mjs audit evidence.json
node scripts/distill.mjs pair cases.json ./baseline ./candidate ./trial-01
node scripts/distill.mjs tally ./trial-01/key.json verdicts.json
node scripts/distill.mjs measure performance-runs.json
```

**证据检查 `audit`** 检查样本组交叉、证据位置、规则引用和证据等级。`page` 至少关联一个已观察、已测量或已确认的开发组。`system` 至少关联两个独立开发组。未观察或仅推断的条目可记录为补充。用户声明为系统规范但缺少独立样本时，在设计文档里记录该要求及其出处，在脚本里保存为待扩展的候选或独立页面规则。示例中的 `dev` 可用于提炼，`holdout` 在规则冻结前封存。

```json
{
  "samples": [
    { "id": "orders", "group": "order-list", "split": "dev", "source": "orders.png" },
    { "id": "stock", "group": "stock-overview", "split": "holdout", "source": "stock.png" }
  ],
  "observations": [
    { "id": "filter-bar", "sample": "orders", "location": "主区结果表上方", "status": "observed" }
  ],
  "rules": [
    { "id": "filter-near-results", "scope": "page", "evidence": ["filter-bar"], "assertion": "筛选工具条与结果表相邻" }
  ]
}
```

可选证据状态为 `observed`、`measured`、`inferred`、`confirmed` 和 `unknown`。`audit` 检查记录关系，截图内容与结论由评审复核。工作目录下的清单可保留私有素材位置，对外包使用可公开的证据定位。

**匿名分组 `pair`** 需要至少一个 `dev` 和一个 `holdout`。`cases.json` 格式为 `[ {"id":"orders","split":"dev","requiredChecks":["筛选后可以打开详情"]}, {"id":"stock","split":"holdout","requiredChecks":["库存读数有单位"]} ]`。两组根目录各有同名案例子目录，预先放入评审需要的最终截图或导出产物，清理文件名、页面注释和产物元数据里的版本标记。给两臂相同的输入与预算，分别运行并隔离产物。输出目录必须是新路径。评审只收到 `review/` 及其中的必查项，协调人保管 `key.json`。每个案例的 A/B 随机映射。

**结果判定 `tally`** 接受协调人合并的逐题裁决。`verdicts.json` 是案例裁决的数组，每个案例一条。先依据两份实际产物填写已冻结的必查项，再记录 `A`、`B` 或 `tie`。开发集候选胜多于负、留出集至少胜负相当、候选无必查失败且无检查回退时，脚本输出 `keep`。退出码 `0` 为保留建议，`2` 为回滚建议，`1` 为输入或执行错误。结果供人工确认。下面展示其中一个案例的记录格式。

```json
[
  {
    "id": "orders",
    "winner": "B",
    "checks": [{ "name": "筛选后可以打开详情", "A": true, "B": true }]
  }
]
```

版本升级时分别评估入口命中与产物质量。入口测试包含应触发和相邻不应触发的请求。产物测试固定模型与输入，相同数据域的任务保留在同一组，按实际实现的任务结果和截图裁决。

**配对量测 `measure`** 汇总前后读数及每对差值的 p50、p75 和 p95，使用线性插值计算百分位。输入格式为 `{"metric":"ready-time","unit":"ms","runs":[{"baseline":940,"candidate":817}]}`。用目标项目的浏览器或性能工具采集。每次按基线、候选的顺序交替测量，提交原始条件、判定终点和至少十对读数，再依据业务方向解释差值。

## 浏览器采样

打开有权访问的参考界面，设置目标视口和状态并截图。将 [布局采样脚本](../scripts/capture-layout.js) 的完整表达式贴到 DevTools Console，紧接着在末尾追加 `({ toolbar: '#filter-bar', results: '#results' })` 并执行。将其中的选择器换成目标页面中各区域唯一的选择器。把返回的对象和截图放在同一个采集 ID 下。

脚本等待字体加载，返回视口与 DPR、区域几何、滚动尺寸和计算样式。`rect` 以 CSS 像素计，坐标相对当前视口。`matches` 为 `0` 或大于 `1` 时只保留匹配数，调整选择器后重新采集。滚动尺寸用于定位潜在溢出，证据判定结合截图、遮挡和设计用途。
