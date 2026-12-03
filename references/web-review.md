# 建木网站验收

在动手前确定可打开的本地页面、用户的主要操作、关键状态、支持宽度与通过条件。框架项目使用现有开发服务器或构建产物。记录版本、浏览器、视口、输入数据和运行结果。

## 评审与审计

1. 先按 [设计细化](design-refinement.md) 的场景模式试用当前页面。用用户角色完成主任务，记录阅读顺序、决策负担、状态反馈与产品辨识度。每个判断给出具体位置和影响。只有用户明确需要分数时才按适用维度评分，扣分应对应到可复查的发现。
2. 跑浏览器走查，核对人工发现和客观检查。将同一根因合并。P0 表示关键任务无法完成或发生数据丢失。P1 表示主要流程受阻且有绕行办法，或关键内容无法读到。P2 表示可重复的局部障碍。P3 表示审美与细节建议。按影响和复现稳定性安排修订。
3. 记录定位、环境、复现步骤、预期、实际、优先级与证据。按最小改动修复，再在同一状态复测，并补跑涉及的相邻状态。每条标为已修复、部分修复、仍存在或未验证。

## 浏览器走查

1. 用项目约定的桌面、过渡宽度与手机视口检查首次加载和全页滚动。未指定时，网站可先取 1440、1024、768、390 CSS px，并在 320 CSS px 补查重排。对可横向滚动的表格、地图和图解，单独检查其滚动区可聚焦、可操作且有可访问名称。
2. 在每个视口截取首屏及代表区块。检查主动作是否可见、图文是否错位、焦点是否被固定栏遮挡、长文案是否截断、图片裁切是否挡住主体。用真实内容、200% 文本缩放和触屏条件复测。保留截图与区块选择器。
3. 用键盘和鼠标执行主任务，按场景复测移动导航、表单错误与成功、加载或空态。对图标按钮检查可访问名称。缩小交互面积时检查可点击区域与相邻控件的间距。启用减少动态效果，再检查暂停、关键内容、焦点和降级画面。
4. 在 DevTools 执行 [网页检查表达式](../scripts/review-web.js)，记录页面语言、标题、横向溢出、当前可见媒体的加载与替代文本问题，并定位使用正数 `tabindex` 的元素及没有标题的可见 `iframe`。滚到懒加载区后复测。对命中的区域用 [布局采样](../scripts/capture-layout.js) 记录元素边界、滚动尺寸及计算样式。用实际 Tab、Shift+Tab 和焦点回流验证任务路径。
5. 对照内容事实表和语气约定朗读首屏、关键段落、按钮和反馈。核实用户文案、价格、案例、数据、地址、行动去向与资产署名。占位内容须可识别并列入交付记录。

## 性能与修订

- 用真实空值、长值、各支持语言和失败状态试跑操作。对可重试的输入流程检查原输入是否保留。对弹层和页签同时用触屏、指针和键盘检查，确认操作区及焦点没有被遮挡。
- 在相同环境下比较加载、滚动和操作。记录资源大小与请求、字体数量、首屏资源优先级、图片尺寸、布局位移及长任务。有持续动画或 WebGL 再检查工作负载、可见区暂停和静态保底。浏览器本地指标按本地测量报告。
- 每一轮先复查受影响的视口与状态，交付前复测整条主路径。记录 `检查项、位置、预期、实际、状态、证据`，注明项目约定例外与原因。发现页面级溢出时定位宽出视口的内容或组件。
- 在同一路由、数据、主题和操作状态下保存改版前后的 `review-web.js` 报告，运行 `node scripts/distill.mjs compare-web before.json after.json`。按检查项与目标统计已消失、仍存在和新增的数量。同名目标汇总计数，逐元素复测用报告与页面定位核对。命令校验视口、DPR 和减少动态效果设置，路由与业务状态由采集者对齐。
- 有前后量测时，用 `measure` 汇总可比读数。要验证新设计规则是否有增益时，用 `pair` 和 `tally` 比较两版实际产物。 [FOAT 蒸馏工具](distillation-toolkit.md)

参考 [完成检查](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/references/gate.md)、[版式检查脚本](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/assets/layout/check.mjs)、[文案检查](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/scripts/copy-lint.mjs)、[性能检查](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/references/perf.md)。

评审、审计与修订方法参考 Impeccable 固定版本。 [设计评审](https://github.com/pbakaus/impeccable/blob/33b3a1724d2b6af8bb89c3a26058d36129cb0583/skill/reference/critique.md) · [客观审计](https://github.com/pbakaus/impeccable/blob/33b3a1724d2b6af8bb89c3a26058d36129cb0583/skill/reference/audit.md) · [异常与恢复](https://github.com/pbakaus/impeccable/blob/33b3a1724d2b6af8bb89c3a26058d36129cb0583/skill/reference/harden.md) · [验收与打磨](https://github.com/pbakaus/impeccable/blob/33b3a1724d2b6af8bb89c3a26058d36129cb0583/skill/reference/polish.md)

改版前后按同一状态取证参考 Damir Sokolovsky 的 Unslop，建木将它用于对照本地检查报告。 [上游截图脚本](https://github.com/heydamir/unslop/blob/620163eedb3529d9cd23a3994ed8d287d06f760d/skills/unslop/scripts/snapshot.mjs) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
