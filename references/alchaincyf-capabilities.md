# 置顶仓库的 FOAT 能力

在任务开始时列出相关能力供多选。输入来自本次任务的有权使用材料。六个来源的固定提交与采用构件见 [逐仓蒸馏记录](../design/alchaincyf-distillation.md)。

```sh
node scripts/distill.mjs select-capabilities distill-thinking compare-design-directions analyze-motion-reference evaluate-skill export-motion publish-sticker-catalog
```

## 思维与决策规则提炼

按 `nuwa-skill` 的方法检查先验判断被推翻、加深、新增或证实的部分。从代表案例提取触发条件、动作、取舍及推翻条件，为每条规则关联出处、反例或证据缺口。将模型或人工整理的证据填入输入清单。先复核结论与原文，再使用留出情境判断规则能否迁移。

```sh
node scripts/distill-thinking.mjs schema
node scripts/distill-thinking.mjs build input.json playbook.md
```

产物是 Markdown 决策手册与证据附录。脚本检查来源、定位和证据引用。源文分析、引用真实性及授权由执行者复核。

## 设计方向实证比较

按 `huashu-design` 的方法从同一份简报设计至少两个方向，先写首读点、构图、取舍与验收要求。用 [浏览器采样](distillation-toolkit.md#浏览器采样) 在相同视口、滚动位置和状态下记录各方向的同名语义区域。给色板记录颜色、面积权重和采样方式。

```sh
node scripts/design-directions.mjs --example > directions.json
node scripts/design-directions.mjs directions.json > comparison.json
```

样例 JSON 用于填写简报和采样文件。比较报告分别给出矩形几何与色板距离，标记疑似只换色、设计方向相近、布局有差异或不可比较。相似阈值属于 FOAT 的启发式指标。验收项保留待检查状态，首读点及操作路径需在实际页面核验。

## 视频参考拆解

按 `huashu-art-motion` 的拆解流程，用 FFmpeg 解码授权视频并计算相邻灰度帧差。阈值与最小帧间隔可按片源调整。FFmpeg 可从命令路径、`FFMPEG_PATH` 或本机 `imageio_ffmpeg` 获得。

```sh
node scripts/motion-evidence.mjs --video reference.mp4 --out evidence --thresh 5 --debounce 12
```

使用空输出目录。产物为 `motion-evidence.json` 和 `stills/` 内的 PNG。每个候选附原片时间，代表帧可回看片段。核对快速运动、闪光与近似亮度切换，记录误报和漏检。

## 技能版本评测

按 `darwin-skill` 的流程冻结任务及必查项，分别运行基线与候选，匿名评审后比较开发集和留出集。`tally` 给出保留或回滚建议，并列出逐题结果和未通过的检查，便于定位下一轮修改。

```sh
node scripts/distill.mjs pair cases.json baseline candidate trial
node scripts/distill.mjs tally trial/key.json verdicts.json
```

将 `trial/review/` 交给评审，协调者保管映射表。独立执行两臂和评分后，将裁决填入 `verdicts.json`。 [输入格式](distillation-toolkit.md#对照和性能验证) · [独立评测包](../design/foat-skill-evaluation/SKILL.md)

## 逐镜动效编辑与导出

按 `huashu-motion` 的对象和分镜定位方法，把场景时长、文字对象及各自起止姿态保存在源工程。通过稳定编号修改对象，再导出离线 HTML 播放器。

```sh
node scripts/motion-export.mjs example motion.json
node scripts/motion-export.mjs export motion.json film.html
node scripts/motion-export.mjs edit motion.json edited.json intro title '{"text":"FOAT · 万物熔炉"}'
node scripts/motion-export.mjs export edited.json revised.html
```

在浏览器核对播放、暂停、时间轴定位和分镜切换。同步保存 JSON 源文件和 HTML。当前播放器支持顺序分镜、文字线性位移与透明度变化。

## 贴纸图鉴构建与审核

按 `huashu-bird-sticker` 的方法分别登记主体辨识参考、风格参考和每张图的可再分发授权。旧版本的名称或身份通过 `previous` 指向当前条目。使用本地 PNG、JPEG 或 WebP。

```sh
node scripts/sticker-catalog.mjs build assets.json draft
node scripts/sticker-catalog.mjs publish assets.json release draft/review.json
```

输入顶层含 `schemaVersion: 1`、`id`、`title`、`version` 和 `assets`。每条资产含 `id`、`name`、`version`、相对输入 JSON 的 `file`、`approved`、`rights`、`references` 与 `previous`。`rights` 含 `owner`、`license`、`evidence`、`attribution`、`redistribution`。`references.identity` 和 `references.style` 各为 `{source, notes, rights}` 数组，`previous` 为 `{id, version}` 数组，可留空。

构建会生成 `catalog.md`、`catalog.json`、本地图片和 `review.json`。具名审核人逐项确认辨识、风格和权利后，填写 `reviewer`，令 `decision` 为 `approved`，将各项 `identity`、`style`、`rights` 设为 `true`。发布会检查审核指纹与当前输入及图片一致，然后在新目录生成本地发布包。
