# FOAT 蒸馏工具

从 skill 仓库根目录运行。命令使用 Node.js 22 标准库。日常设计交付用视觉采样和任务验收。需要提炼可迁移规则时，从素材采集接到规则包导出。设计语言升级、跨站对照或性能验证可启用对应实验。

## 采集与规则包

```powershell
node scripts/distill.mjs collect '<素材目录>' | Set-Content -Encoding utf8 evidence.json
node scripts/distill.mjs audit evidence.json
node scripts/distill.mjs bundle evidence.json '<新的规则包目录>'
```

`collect` 递归读取截图与视频，登记相对路径和 SHA-256，并按文件内容提取 PNG 和 JPEG 的存储像素尺寸。其他已识别扩展名仍可入册，尺寸需另查。原图分组由执行者填写，同一页面、主题的多个状态或有重复内容的素材使用同一组。保存清单后沿用已分配的样本 ID。图像像素、EXIF 方向和浏览器 CSS 视口各自记录。

```powershell
node scripts/distill.mjs collect-repo '<本地 Git 仓库>' README.md src tests | Set-Content -Encoding utf8 repo-evidence.json
node scripts/distill.mjs bundle design/skill-evaluation-evidence.json ./skill-evaluation
```

`collect-repo` 接受仓库根目录和至少一条文件或目录路径。使用 `.` 可收录整个提交。输出包含固定的 `HEAD` 提交、路径和 Git blob ID。使用 `git show '<提交>:<路径>'` 读取证据，再补分组、观察、规则与验收。仓库外的素材可手工加入清单。

`audit` 核对样本、观察和规则的引用关系。同一组的素材只能进入同一集合。字节相同的文件也必须归于同一组。页面规则至少有一组已观察、测量或确认的开发证据，跨页面规则至少有两组。样本不足时先以场景规则交付。资料盘点完成后，可以另存当前任务范围内的样本；封存样本仅供后续验收。

`bundle` 从两种元数据选一项。通用 `distillation` 生成 `SKILL.md` 和 `RULES.md`，视觉 `design` 生成 `SKILL.md` 和 `DESIGN.md`。正文记录执行办法、取舍、可替换范围、验收断言和证据位置。两者均可在 `assets` 中为每个实现文件填写 `path` 和 `usage`。路径相对清单目录，文件复制到包内 `assets/` 并在入口标明用途。输出目录使用新路径。 [通用清单示例](../design/skill-evaluation-evidence.json)

```json
{
  "design": {
    "name": "inventory-workspace",
    "description": "为库存查找与盘点页面应用紧凑工作台规则。",
    "scope": "用于需要反复查找和修正库存的桌面工作台。"
  },
  "samples": [
    { "id": "orders", "group": "order-list", "split": "dev", "source": "orders.png" },
    { "id": "stock", "group": "stock-overview", "split": "holdout", "source": "stock.png" }
  ],
  "observations": [
    { "id": "filter-bar", "sample": "orders", "location": "结果表上方", "status": "observed", "finding": "紧凑工具条和结果表上下相邻。" }
  ],
  "rules": [
    {
      "id": "filter-near-results",
      "scope": "page",
      "evidence": ["filter-bar"],
      "appliesWhen": "用户在同一任务内反复调整筛选并核对结果。",
      "decision": "让筛选工具条紧邻结果表。",
      "tradeoff": "大量低频条件会挤压结果区，适合收进高级筛选。",
      "keep": "常用筛选与结果同处一个阅读区。",
      "adapt": "字段、默认筛选值和宿主设计令牌。",
      "assertion": "调整筛选后结果更新，且用户可从结果打开一条详情。"
    }
  ]
}
```

`status` 可填 `observed`、`measured`、`inferred`、`confirmed`、`unknown`。推荐在 `finding` 记录观察内容。样本 `group` 按真实场景归类，`split` 使用 `dev` 或 `holdout`。

## 报告指标表

```sh
node scripts/distill.mjs report-table metrics.json
```

输入为指标数组，输出为 Markdown 表。`value` 与 `sampleSize` 未知时写 `null`，已测得的零写 `0`。`verified` 记录使用者是否已核对来源与口径。正文及图表可按同一指标编号引用账本。

```json
[
  { "id": "returned", "label": "退货数", "value": 0, "unit": "单", "basis": "已结算订单，2026-11", "source": "orders.csv#status", "sampleSize": 20, "verified": true }
]
```

数据先核对口径和样本，再决定正文及图表能采用哪些读数。指标账本方法参考 [huashu-report 的生产流水线](../design/alchaincyf-distillation.md#huashu-report)。

## 浏览器采样

把 [采样表达式](../scripts/capture-layout.js) 粘贴进 DevTools，在末尾追加 `({ toolbar: '#filter-bar', results: '#results' })`。替换成目标页面唯一的选择器。每次对齐视口和界面状态，将输出与截图记入同一个采集 ID。`rect` 以 CSS 像素表示，坐标相对当前视口。`matches` 非 `1` 时换用唯一选择器。

用正文或标题元素取样时，`textContrast` 记录实色 sRGB 前景和背景的初筛比值、字号对应阈值与结果。透明文字、半透明表面、渐变或图像等无法确定时返回 `null`，需要通过浏览器检查实际画面。伪元素和其他图层可能覆盖计算样式所示的颜色，遇到这些情况按实际显示复核。取证方法参考 [Impeccable 浏览器检查](https://github.com/pbakaus/impeccable/blob/33b3a1724d2b6af8bb89c3a26058d36129cb0583/crates/core/src/browser/element_checks.rs)。

## 对照和性能验证

```powershell
node scripts/distill.mjs pair cases.json ./baseline ./candidate ./trial-01
node scripts/distill.mjs tally ./trial-01/key.json verdicts.json
node scripts/distill.mjs measure performance-runs.json
```

- `pair` 至少需要一条 `dev` 和一条 `holdout`。每条任务写成 `{"id":"orders","split":"dev","requiredChecks":["筛选可更新结果"]}`。两组产物根目录各放同名案例子目录。评审拿到 `review/`，协调人保管 `key.json`。
- `tally` 接收每个案例一条裁决，例如 `{"id":"orders","winner":"B","checks":[{"name":"筛选可更新结果","A":true,"B":true}]}`。开发集有净胜、留出集无净败且必查项全通过、可比检查无退步时给出保留建议。回滚建议返回退出码 `2`。输出的 `cases` 可定位各题的胜负和集合。根据失败题及检查项修改下一轮候选，用相同冻结题重新产生对照材料并独立评审。
- `measure` 读取同条件成对量测，如 `{"metric":"ready-time","unit":"ms","runs":[{"baseline":940,"candidate":817}]}`，报告前后各自及差值的 p50、p75、p95。性能结论附环境、可用终点和原始读数。
