# alchaincyf 高星仓库逐仓蒸馏

2026-12-03 从 GitHub 公开仓库列表读取 `stargazers_count`，本批取 **500 星及以上**。99 个公开仓库中有 21 个入选，均为非 fork。星数是取证当日的筛选快照。每条以固定提交的文件为证据。涉及代码的记录指出构件及验证用例，教程与人物 Skill 的结论限于已查阅的章节。 [原账号](https://github.com/alchaincyf)

## nuwa-skill

- **39,639 星。** 评估流程先封存题目，隔离被测目录，将候选、旧版或裸跑分组输出，再独立评分。`quality_check.py` 的 `sections` 跳过代码围栏中的标题，`Report.dump` 汇总问题，`check_common` 检查元数据及本机路径。 [验证流程](https://github.com/alchaincyf/nuwa-skill/blob/8944932e35597bbcaf52b807e506c3900d0557c1/references/validation-playbook.md) · [检查源码](https://github.com/alchaincyf/nuwa-skill/blob/8944932e35597bbcaf52b807e506c3900d0557c1/scripts/quality_check.py)
- **FOAT 已接入。** `distill-thinking` 将证据、先验变化、触发条件、反例与推翻条件生成 Markdown 决策手册和证据索引。实跑覆盖四种证据状态及悬空引用、缺授权依据等失败输入。取证真实性由使用者回读。 [调用入口](../references/alchaincyf-capabilities.md#思维与决策规则提炼)

## huashu-design

- **31,562 星。** 产品事实、方向、资产和真实浏览器验收联动。`layout_vector` 提取灰度边缘，`palette_distance` 比较色板，`collect` 采样，`similar` 给出相似度线索。 [工作流](https://github.com/alchaincyf/huashu-design/blob/59065698ad63f87ea1532c126c87f488d4f93fd6/references/workflow.md) · [检查源码](https://github.com/alchaincyf/huashu-design/blob/59065698ad63f87ea1532c126c87f488d4f93fd6/scripts/design_lint.py)
- **FOAT 已接入。** `compare-design-directions` 保留同一简报下的首读点、取舍与验收项，分别比较语义区域几何和色板。用两个订单原型在同一视口实采，判定布局有差异，两个原型均可打开同一订单详情。同布局异色使用合成数据复核。 [调用入口](../references/alchaincyf-capabilities.md#设计方向实证比较)

## zhangxuefeng-skill

- **10,861 星。** `SKILL.md` 的开口前三问、回答分流和回退树把输入信息、需查询的当前数据与建议条件串起来。人群区间需回到原始样本定义。 [工作流](https://github.com/alchaincyf/zhangxuefeng-skill/blob/38bbd944e2ecbd7ec0232a7448fcb27ab4710da0/SKILL.md)
- **FOAT 候选。** 把条件核对、同口径比较和转向成本用于简报及报告。用两地区两年度的样本验收，缺失数据应保留待补项。人物身份与招生结论留在来源。

## huashu-art-motion

- **8,157 星。** `probe`、`frames` 读取媒体元数据及帧，灰度帧差和去抖给出转场候选，`deliver.py` 的 `verify` 校验交付记录的事实段。节拍网格需要回看片源。 [拆解源码](https://github.com/alchaincyf/huashu-art-motion/blob/9febcecee7e146cc2785beead188a5ae0e21eb65/scripts/analyze/breakdown.py) · [交付源码](https://github.com/alchaincyf/huashu-art-motion/blob/9febcecee7e146cc2785beead188a5ae0e21eb65/scripts/deliver.py)
- **FOAT 已接入。** `analyze-motion-reference` 计算灰度帧差，按阈值与去抖间隔输出候选及原分辨率代表帧。6 秒样片的两个切点均定位在预期的 2 秒和 4 秒，可变帧间隔样片验证了时间换算。候选需回看确认。 [调用入口](../references/alchaincyf-capabilities.md#视频参考拆解)

## darwin-skill

- **7,140 星。** 固定题面和执行条件，分离评审材料和 A/B 映射，独立裁决开发集和留出集。协议把触发测试与产物测试分开。 [评测协议](https://github.com/alchaincyf/darwin-skill/blob/5a8e633a20ea5bb2bf8b9c697c6da04ad85740ba/references/eval-protocol.md)
- **FOAT 已接入。** `evaluate-skill` 用 `pair` 和 `tally` 跑通保留与必查失败后回滚两条路径。逐题结果可定位下一轮改进。试跑使用固定示例，验收范围为配对和汇总命令。 [评测包](foat-skill-evaluation/SKILL.md)

## hermes-agent-orange-book

- **5,097 星。** `find_section_pages` 按页首节号定位，`add_bookmarks` 在确认章节齐全后生成层级书签并写临时文件。固定的中文默认文件名已落后于仓库实际文件名。 [书签脚本](https://github.com/alchaincyf/hermes-agent-orange-book/blob/b6e53a8e11e00c8b14b2f72d6b4f1ce71fef6692/tools/add_toc_bookmarks.py)
- **FOAT 候选。** PDF 后处理采用正文定位、缺节中止和显式输入路径。用一份代表 PDF 验收章节跳转、页数和正文保持，并复测重复执行。

## huashu-motion

- **3,430 星。** `data-om-id` 与 `scene:<id>` 关联元素和分镜。`sourceFiles`、`injectRuntime` 与 `exportHtml` 组织可重开的源文件和播放器。 [合成契约](https://github.com/alchaincyf/huashu-motion/blob/f4f38bfe295a3f768753857be9236cc3277c7dad/docs/CONTRACT.md) · [导出源码](https://github.com/alchaincyf/huashu-motion/blob/f4f38bfe295a3f768753857be9236cc3277c7dad/cli/lib/export.js)
- **FOAT 已接入。** `export-motion` 通过分镜和对象编号编辑源 JSON，再生成离线播放器。实测播放、暂停、定位和分镜切换，修改首镜对象后第二镜保持一致。当前实现覆盖文字动效和 HTML 交付。 [调用入口](../references/alchaincyf-capabilities.md#逐镜动效编辑与导出)

## huashu-skills

- **2,382 星。** `list_repos` 做发现与过滤，`find_skill` 排除示例并优先较浅入口，`update_skills_json` 保留人工分类并将新增项置为 `curated: false`。 [目录生成源码](https://github.com/alchaincyf/huashu-skills/blob/dee6d8e4c2e894850982969f883088c608e2a789/tools/build_catalog.py)
- **FOAT。** 逐仓工作流采用候选先记录、验收后才在能力目录登记的组织方式。自动目录生成待验证，使用包含已有人工分类、新项目和归档项目的输入检查保留与过滤行为。

## obsidian-ai-orange-book

- **1,523 星。** README 的 Vault、维护和更新章节将 Markdown 原件、层级索引、修改记录及链接检查串起来。 [版本与目录](https://github.com/alchaincyf/obsidian-ai-orange-book/blob/7ed9ac29fedba90932c5c02ce3f39fde7f524879/README.md)
- **FOAT 候选。** 给多源材料的索引条目保留源版本、原文件与变更记录。用新增、改名、删除各一次核对导航与断链提示。当前证据来自 README。

## deepseek-harness-orange-book

- **1,460 星。** 更新记录比较前后版本的安装、可用工具和重启后状态。保留数字的命令出处及被否决的方案。 [更新记录](https://github.com/alchaincyf/deepseek-harness-orange-book/blob/84798928cbc2e08b018052d2182e4887ba2d55d1/README.md)
- **FOAT 候选。** 对工程版本报告使用清洁安装、相同任务和重启回读三项验收。用一个实际安装任务检查工具可用性和产物持久化。当前证据来自 README。

## x-mentor-skill

- **1,360 星。** 统计口径按对象 ID 去重，区分原帖、回复和引用，核对内容累计量、账号期间曝光和观察窗口。 [统计协议](https://github.com/alchaincyf/x-mentor-skill/blob/5b70373129dd449336576684cb156123239c804c/references/quality-analytics.md)
- **FOAT。** `report-metrics` 可保存口径、来源和未知状态。帖子去重及平台数据汇总待实现，使用授权的离线导出检查重复 ID 和重叠时间窗。

## loop-engineering-orange-book

- **1,149 星。** 目录和概览把单次任务、外层调度、结果核查和下一步决策分开。版本记录保留语言与纠错差异。 [教程概览](https://github.com/alchaincyf/loop-engineering-orange-book/blob/829aa6084cd68680e7f389bbde9dcaebda7a43e6/README_zh.md)
- **FOAT 候选。** 可重放任务记录增加本轮结果、独立检查结果和下一步决策。用一个失败后修正的任务复验完成判定及回溯。当前证据来自 README。

## fanbox

- **1,112 星。** `createWatchBatcher` 的 `enqueue` 合并同一目录文件事件，`flush` 按文件签名去重，将删除及目录级失效一并通知。首次遇到时间较早的文件时有抑制逻辑。 [批处理源码](https://github.com/alchaincyf/fanbox/blob/9b8e1fa32e8216fc23a3663183720e037ab7cee7/lib/watch-batcher.js)
- **FOAT 候选。** 有素材重复刷新时采用事件合并与目录级失效。以同一文件连续写入、删除和批量变更验收，最终清单逐项对照磁盘。

## steve-jobs-skill

- **989 星。** 从产品实物走一次主路径，按功能、设计和交互给出可定位的意见。评测文档保留了旧版、候选和裸跑，也记录已知边界。 [产品评审](https://github.com/alchaincyf/steve-jobs-skill/blob/be58c7bfe716e6f22f17a3f7dce2f72f1fc6a2be/SKILL.md) · [评测记录](https://github.com/alchaincyf/steve-jobs-skill/blob/be58c7bfe716e6f22f17a3f7dce2f72f1fc6a2be/FIDELITY.md)
- **FOAT 候选。** 为 `review-web` 的优先项补充实际步骤和屏幕位置。用一个正常路径与一个失败路径验收复现性和排序。采用通用评审结构。

## huashu-md-html

- **954 星。** `infer_title_and_strip` 提取标题并移除重复 H1，`build_pandoc_command` 组织格式转换，`inline_images_in_html` 按需内嵌图片。 [转换源码](https://github.com/alchaincyf/huashu-md-html/blob/0943f0b6ff65e014d5d9c59acf6a262fd303f839/scripts/md_to_html.py)
- **FOAT 候选。** 文档发布保留 Markdown 源、导出文件和消费端回读结果。使含代码、表格和本地图片的样稿进入导出测试，检查重复标题、正文保真和离线资源。转换入口待接入。

## huashu-bird-sticker

- **840 星。** 将事实参考与姿态、风格参考分开，生成后按部位和比例修订。数据以 `previous` 等字段保存旧名和分类变更关系。贴纸、数据及第三方字段各有许可。 [制作过程](https://github.com/alchaincyf/huashu-bird-sticker/blob/729d372f553a594ade354d0771aef5217237f6d7/docs/how-the-stickers-are-made.md) · [字段说明](https://github.com/alchaincyf/huashu-bird-sticker/blob/729d372f553a594ade354d0771aef5217237f6d7/data/README.md)
- **FOAT 已接入。** `publish-sticker-catalog` 生成图鉴、图片、旧版本映射及审核记录，按审核指纹判断是否可发布当前素材。用自制样例验证旧 ID 回查、图片复制、未批准及审核后替换图片的阻断。主体辨识和素材权利依据人工核对。 [调用入口](../references/alchaincyf-capabilities.md#贴纸图鉴构建与审核)

## huasheng_editor

- **810 星。** `renderMarkdown` 维护预览，`copyToClipboard` 和 `copyToXArticles` 进入不同格式，`restoreShellSelection` 恢复界面挂载前的输入选区。 [编辑器源码](https://github.com/alchaincyf/huasheng_editor/blob/4d47dc5da3cb66622e910e7acb52c3c8ff400a79/app.js)
- **FOAT 候选。** 从原稿、发布格式到目标平台逐次回读。以包含代码、数值、链接和图片的 Markdown 测试内容和呈现差异。目标平台粘贴与草稿恢复待验证。

## codex-orange-book

- **683 星。** 更新说明分别标记不同语言的版本、测试环境和覆盖范围，并保留勘误。 [更新说明](https://github.com/alchaincyf/codex-orange-book/blob/44487efa500bc65c1d1afde7c7b737613aad9df0/README_zh.md)
- **FOAT 候选。** 对多语言或多版本手册保存各制品的版本与验证证据。抽一条跨版本变化复查两个版本及实测结果。当前证据来自 README。

## huashu-chrome

- **615 星。** `BridgeClient` 保存会话归属，`liveness.test.js` 用两个客户端分别响应及忽略探活，检查连接状态变化。 [客户端源码](https://github.com/alchaincyf/huashu-chrome/blob/7752289425212f0135229ae87d5253cce976e40c/src/lib/rpc.js) · [探活测试](https://github.com/alchaincyf/huashu-chrome/blob/7752289425212f0135229ae87d5253cce976e40c/test/liveness.test.js)
- **FOAT 候选。** 浏览器取证记录会话归属、动作和可观察的页面结果。用两个获授权的本地页面验收重连后的会话归属。当前接入使用现有浏览器工具。

## elon-musk-skill

- **590 星。** 工作流区分事实、框架与混合问题，先收集成本、产能与约束，再分解自建和外购差异。 [问题分类和取证](https://github.com/alchaincyf/elon-musk-skill/blob/44bb5ec2c6d10377174b6763153b188d05f1d04f/SKILL.md)
- **FOAT 候选。** 为通用工程报告增加有依据的成本分解。用两份报价验收日期、单位、样本和比例分母，来源缺失的数据保留待补状态。人物观点留在原始记录。

## huashu-report

- **511 星。** `数据表.json` 提供 `value`、`basis`、`n`、`src`、`verified`，正文生成和渲染共读依据。实证基线区分候选、已取得文件和有效统计样本。 [生产流水线](https://github.com/alchaincyf/huashu-report/blob/f51828239033a1898c986d8c62d4069b4aaffb6f/references/生产流水线.md) · [实证基线](https://github.com/alchaincyf/huashu-report/blob/f51828239033a1898c986d8c62d4069b4aaffb6f/references/实证基线.md)
- **FOAT 已接入。** `report-metrics` 用 `report-table` 从指标账本产出 Markdown 表，同表交付单位、口径、样本数、来源和状态。报告排版、图表和 PDF 渲染列为后续验证项。 [命令与数据格式](../references/distillation-toolkit.md#报告指标表)
