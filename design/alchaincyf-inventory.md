# alchaincyf 公开仓库逐仓目录

2026-12-02 通过 GitHub 账号仓库 API 获取了 **99 个公开仓库，其中 71 个非 fork，28 个 fork**。逐仓记录可迁移的方法与使用条件。

## 证据、分类与许可证口径

- 清单字段依次为仓库名、默认分支、fork、许可证标识、归档状态和大小。获取清单时显式筛选公开仓库。
- 内容依据 `jianmu-alchaincyf-20261202-sources` 中首轮 89 份 README、10 份目录树及后续补取的 README、SKILL、参考文档和脚本；补取文件不增加仓库数量。目录树只能证明路径存在，README 只能支持文档层面的描述。
- 按仓库路径访问了 GitDiagram 和 Gitingest。Gitingest 响应中没有取得可用的源码摘要，技术结论使用 GitHub 原始文件核对。
- “非 fork”仅指清单 fork=false，并不证明全部原创或没有派生材料；已知派生关系另标。fork=true 统一列入 fork 章节，不把上游成果归为本账号原创，也未核定这些 fork 相对上游的差异。
- 许可证列保留清单原始标识：`-` 表示缺失、未知，`NOASSERTION` 表示未识别为确定许可证；两者均不能解释为无条件可用。README 的授权声明另注，不覆盖清单字段；代码、权重、字体、素材与第三方数据还可能分别适用条款。
- “可迁移”表示可进一步验证的方法，不表示本项目已采用或这些仓库已通过运行验证。源码链接使用清单默认分支，便于继续阅读，但不是固定提交的永久证据。

## 逐仓蒸馏记录

本批蒸馏采用 2026-12-03 的星数快照，纳入 500 星及以上的 21 个仓库。下表为 2026-12-02 的历史来源索引。 [入选仓库的逐仓记录](alchaincyf-distillation.md)

## 非 fork：71 个（含另行标注的派生材料）

| 仓库 | 许可证标识 | 可迁移设计工程技术或边界 |
| --- | --- | --- |
| [3d-vibe-coding-handbook](https://github.com/alchaincyf/3d-vibe-coding-handbook) | -（未知） | 可借鉴从生成资产、减面、动画到可运行场景的交付链，把失败记录与可玩示例一起纳入验收。 |
| [agent-skills-orange-book](https://github.com/alchaincyf/agent-skills-orange-book) | -（未知） | 可借鉴将技能概念、安装、编写和高级模式分层组织的文档结构，具体运行机制仍需对照工具官方文档。 |
| [alchaincyf](https://github.com/alchaincyf/alchaincyf) | -（未知） | 这是账号介绍与项目导览，可借鉴按用户任务设置入口，不将个人主页视为实现源码。 |
| [cat-photo-admin-boundaries](https://github.com/alchaincyf/cat-photo-admin-boundaries) | NOASSERTION（未识别） | 【数据派生：OpenStreetMap】可借鉴离线边界打包与坐标回读核验；README 声明 ODbL，接入前须核对数据授权、署名与精度范围。 |
| [ChatGPT_Plus_membership](https://github.com/alchaincyf/ChatGPT_Plus_membership) | -（未知） | 属于历史渠道说明，可参考信息时效标注，不能当作现行官方购买指南或可复用认证实现。 |
| [claude-code-orange-book](https://github.com/alchaincyf/claude-code-orange-book) | -（未知） | 可借鉴从安装到交付的任务式教程编排，产品功能与截图须按版本重新核验。 |
| [claude-code-source-analysis-orange-book](https://github.com/alchaincyf/claude-code-source-analysis-orange-book) | -（未知） | 可参考以工程决策组织分析的写法；其自述材料来源涉及意外公开内容，不把公开可读等同授权或官方架构事实。 |
| [CoderWithAI](https://github.com/alchaincyf/CoderWithAI) | -（未知） | 目录树可见 app、components、content 与 scripts 分层，可作为内容站结构线索，尚不足以断言具体交互或完成度。 |
| [codex-orange-book](https://github.com/alchaincyf/codex-orange-book) | -（未知） | 可借鉴多端产品按版本维护教程的组织方式，中文与英文版的更新差异应显式标明。 |
| [cursor-rules-huasheng](https://github.com/alchaincyf/cursor-rules-huasheng) | MIT | 可借鉴将编码约定写成代理可读取规则文件的方式，迁移时仅保留与目标仓库流程相符的约束。 |
| [darwin-skill](https://github.com/alchaincyf/darwin-skill) | MIT | 可借鉴实跑产出盲评与逐轮保留改进的实验流程，评估规则见[源码文档](https://github.com/alchaincyf/darwin-skill/blob/master/references/eval-protocol.md)。 |
| [deepseek-harness-orange-book](https://github.com/alchaincyf/deepseek-harness-orange-book) | -（未知） | 可借鉴隔离目录重装、重测及旧版结论标注的方法，避免将历史体验写成当前行为。 |
| [deepseek-influence-report](https://github.com/alchaincyf/deepseek-influence-report) | -（未知） | 可参考模型影响研究的报告组织，行业判断与数值应回到原始来源及采样日期。 |
| [deepseek-v4-deep-dive](https://github.com/alchaincyf/deepseek-v4-deep-dive) | NOASSERTION（未识别） | 可借鉴论文、演示页与讲稿的多产物组织；README 标 CC BY 4.0，仍需核对 LICENSE 及外部图表的独立权利。 |
| [douban-movie-assistant](https://github.com/alchaincyf/douban-movie-assistant) | MIT | 可借鉴把电影查询与个人观影任务结合的助手工作流，平台数据接入能力须单独验证。 |
| [dukou](https://github.com/alchaincyf/dukou) | MIT | 可借鉴扩展、内容库与本地桥分层的跨平台编辑流程；README 明确部分桥接流程待测，不能视为全链路验证完成。 |
| [elon-musk-skill](https://github.com/alchaincyf/elon-musk-skill) | MIT | 可借鉴将人物案例转为决策框架的组织方式，模拟判断必须与人物实际公开立场区分。 |
| [fanbox](https://github.com/alchaincyf/fanbox) | MIT | 可借鉴把项目、文件、终端与改动集中呈现的代理工作台结构，便于用户追踪执行并接手。 |
| [feynman-skill](https://github.com/alchaincyf/feynman-skill) | MIT | 可借鉴解释、拆解与检验理解的教学流程，不将人物风格模拟当作本人回答。 |
| [flip-for-x](https://github.com/alchaincyf/flip-for-x) | MIT | 可借鉴原文切换、按回复对象决定语言及显式保留原文的交互，发送前的翻译行为应让用户可理解。 |
| [freud-skill](https://github.com/alchaincyf/freud-skill) | MIT | 可参考以理论视角组织问题分析的技能结构，不能把角色推演当作临床诊断。 |
| [global-workspace-paper-zh](https://github.com/alchaincyf/global-workspace-paper-zh) | -（未知） | 【论文译介派生】可借鉴原文与中文解释的阅读组织，译文应与作者结论、译者解释分别标注。 |
| [harness-engineering-orange-book](https://github.com/alchaincyf/harness-engineering-orange-book) | -（未知） | 可借鉴把执行环境、上下文与验证闭环作为整体讲解的工程文档结构。 |
| [hermes-agent-orange-book](https://github.com/alchaincyf/hermes-agent-orange-book) | NOASSERTION（未识别） | 可参考围绕代理使用与机制组织教程的方式，框架能力及依赖条件须另行复验。 |
| [HuaRec](https://github.com/alchaincyf/HuaRec) | -（未知） | 可借鉴将视频与光标轨迹分开存储、再做运镜与导出的录屏架构，编码能力取决于浏览器支持。 |
| [huasheng_editor](https://github.com/alchaincyf/huasheng_editor) | MIT | 可借鉴 Markdown 编辑、预览与发布格式适配的连续工作流，平台粘贴效果应在真实编辑器中检查。 |
| [huashu-art-motion](https://github.com/alchaincyf/huashu-art-motion) | MIT | 可借鉴先拆解画面再确认关键帧的动画制作流程，路线选择见[一帧先行参考](https://github.com/alchaincyf/huashu-art-motion/blob/main/references/03-一帧先行四条路线.md)。 |
| [huashu-bird-sticker](https://github.com/alchaincyf/huashu-bird-sticker) | NOASSERTION（未识别） | 可借鉴用统一物种标识关联多语名称、分布及贴纸资产，图像和外部分类数据的授权须分别核对。 |
| [huashu-cad](https://github.com/alchaincyf/huashu-cad) | MIT | 可借鉴将可编辑 DXF/STEP、装配检查与工程图作为联合交付，视觉展示不能替代尺寸与装配验证。 |
| [huashu-chrome](https://github.com/alchaincyf/huashu-chrome) | MIT | 可借鉴 CLI、MCP、本地桥与扩展分层，以及以页面实际变化确认操作结果的方法。 |
| [huashu-design](https://github.com/alchaincyf/huashu-design) | MIT | 可借鉴方向确认、品牌资产约束与自动检查串联的设计交付流程，细节见[设计检查脚本](https://github.com/alchaincyf/huashu-design/blob/master/scripts/design_lint.py)。 |
| [huashu-doubao-search](https://github.com/alchaincyf/huashu-doubao-search) | MIT | 可借鉴把检索摘要、信源和发布时间作为工具输出结构，配额与服务可用性以当前供应商为准。 |
| [huashu-excel](https://github.com/alchaincyf/huashu-excel) | MIT | 可借鉴清洗、口径对齐、分析与对账的证据链，具体流程见[工作流源码文档](https://github.com/alchaincyf/huashu-excel/blob/master/references/workflow.md)。 |
| [huashu-flash](https://github.com/alchaincyf/huashu-flash) | MIT | 可借鉴先建立测量基线再优化并复测的性能流程，口径见[测量协议](https://github.com/alchaincyf/huashu-flash/blob/master/references/measurement-protocol.md)。 |
| [huashu-gpt-image](https://github.com/alchaincyf/huashu-gpt-image) | MIT | 可借鉴用明确的视觉参照和交付用途替代空泛形容词，生成的文字、参数与素材权利仍需验收。 |
| [huashu-icon-set](https://github.com/alchaincyf/huashu-icon-set) | MIT | 可借鉴先列资产清单、固定风格再批量生成与落位的图标流程，并逐项检查 alpha 和边缘质量。 |
| [huashu-mac-use](https://github.com/alchaincyf/huashu-mac-use) | MIT | 可借鉴为桌面操作保留逐步可观察证据的方式，macOS 工具链不能直接视为 Windows 兼容实现。 |
| [huashu-md-html](https://github.com/alchaincyf/huashu-md-html) | MIT | 可借鉴将 Markdown 作为可维护源文件、HTML/DOCX 作为导出物的内容流水线，并保留多格式回归检查。 |
| [huashu-motion](https://github.com/alchaincyf/huashu-motion) | MIT | 可借鉴方向选择、时间线编辑与成片交付衔接的动画工作流，入口见[实际 SKILL 文件](https://github.com/alchaincyf/huashu-motion/blob/main/skills/huashu-motion/SKILL.md)。 |
| [huashu-report](https://github.com/alchaincyf/huashu-report) | MIT | 可借鉴从真实报告样本统计提炼版式规范的方法，样本分母与证据边界见[实证基线](https://github.com/alchaincyf/huashu-report/blob/master/references/实证基线.md)。 |
| [huashu-selfie-sticker](https://github.com/alchaincyf/huashu-selfie-sticker) | -（未知） | 可借鉴角色设定图锁定外观、精灵图切帧再合成动图的资产流程，并检查帧间对齐和透明边缘。 |
| [huashu-skills](https://github.com/alchaincyf/huashu-skills) | MIT | 可借鉴区分独立仓库技能与仓内技能的总目录及自动维护机制，见[目录工作流](https://github.com/alchaincyf/huashu-skills/blob/master/.github/workflows/catalog.yml)。 |
| [huashu-slide-codex](https://github.com/alchaincyf/huashu-slide-codex) | MIT | 可借鉴从需求到生图、组装和视觉检查的演示物料流程，但其内置生图依赖有明确运行环境边界。 |
| [huashu-slide-doubao](https://github.com/alchaincyf/huashu-slide-doubao) | MIT | 可借鉴针对特定生图环境整理演示物料产线，迁移时应重测工具能力与导出效果。 |
| [huashu-weread](https://github.com/alchaincyf/huashu-weread) | MIT | 【基于官方接口的工作流扩展】可借鉴交叉分析书架与笔记来约束推荐，用户数据接入范围以官方接口为准。 |
| [ilya-sutskever-skill](https://github.com/alchaincyf/ilya-sutskever-skill) | MIT | 补取的 SKILL 可用于研究如何将研究者材料组织为推理视角，未公开立场须保留推断标识。 |
| [img2046](https://github.com/alchaincyf/img2046) | -（未知） | 可借鉴按图像处理任务组织工具入口及预览导出流程，README 功能列表不能证明每项能力已运行通过。 |
| [karpathy-skill](https://github.com/alchaincyf/karpathy-skill) | MIT | 可参考补取 SKILL 中人物方法与案例的结构化表达，须与其他同名编码规范技能区分。 |
| [loop-engineering-orange-book](https://github.com/alchaincyf/loop-engineering-orange-book) | NOASSERTION（未识别） | 可借鉴把执行循环、反馈与人工介入组织成工程说明，概念热度不能替代效果证据。 |
| [mcstomach](https://github.com/alchaincyf/mcstomach) | NOASSERTION（未识别） | 可借鉴由订单证据提炼个人偏好、再经确认生成可携带档案的流程，展示卡须区分虚构示例和真实数据。 |
| [mistgarden-support](https://github.com/alchaincyf/mistgarden-support) | -（未知） | 可借鉴支持页与隐私页分开的静态信息架构；补取页面和目录不足以推断主应用实现。 |
| [mrbeast-skill](https://github.com/alchaincyf/mrbeast-skill) | MIT | 可借鉴把创作决策、案例与反馈组织成技能的方法，内容表现须用目标受众实测而非人物名气证明。 |
| [munger-skill](https://github.com/alchaincyf/munger-skill) | MIT | 可借鉴用多个心智模型交叉检视决策的分析结构，案例启发不构成投资结论。 |
| [naval-skill](https://github.com/alchaincyf/naval-skill) | MIT | 可借鉴将公开表达整理为原则、应用与边界的知识结构，推演答案不代表人物实际意见。 |
| [nes-arcade](https://github.com/alchaincyf/nes-arcade) | -（未知） | 目录与 package.json 可作为 Vite/TypeScript 街机页面的结构线索，不能据此认定游戏内容与 ROM 获得授权。 |
| [nuwa-skill](https://github.com/alchaincyf/nuwa-skill) | MIT | 可借鉴来源封存、留出题与独立评分相结合的蒸馏验收，细节见[保真度评分卡](https://github.com/alchaincyf/nuwa-skill/blob/main/references/fidelity-scorecard.md)。 |
| [obsidian-ai-orange-book](https://github.com/alchaincyf/obsidian-ai-orange-book) | -（未知） | 可借鉴围绕本地知识库组织 AI 使用教程，插件能力与数据流需按当前配置核验。 |
| [openclaw-orange-book](https://github.com/alchaincyf/openclaw-orange-book) | -（未知） | 可参考代理工具的教程分层与操作指引，文档介绍不等于已验证的部署方案。 |
| [paul-graham-skill](https://github.com/alchaincyf/paul-graham-skill) | MIT | 可借鉴把文章观点关联到创业决策案例的组织方式，历史观点与当前情境应分别说明。 |
| [polymarket-orange-book](https://github.com/alchaincyf/polymarket-orange-book) | -（未知） | 可参考预测市场概念与使用说明的文档组织，市场概率不能直接当作事实或投资建议。 |
| [seedance-skill](https://github.com/alchaincyf/seedance-skill) | MIT | 可借鉴由同一场景规格驱动白模和提示词以减少漂移，数据约定见[场景规格](https://github.com/alchaincyf/seedance-skill/blob/main/references/scene-spec.md)。 |
| [skills-guide](https://github.com/alchaincyf/skills-guide) | -（未知） | 补取 SKILL 与 references 目录可作为技能使用指引的组织参考，授权不能仅由标准文件名推定。 |
| [Smarter--ChatGPT](https://github.com/alchaincyf/Smarter--ChatGPT) | -（未知） | 可借鉴按工作场景组织提示技巧及示例，历史模型能力、价格与渠道信息应重新核验。 |
| [steve-jobs-skill](https://github.com/alchaincyf/steve-jobs-skill) | MIT | 可借鉴将人物资料拆为方法、案例卡与常见误读，并把来源证据和模拟表达分开。 |
| [sun-yuchen-perspective](https://github.com/alchaincyf/sun-yuchen-perspective) | -（未知） | 补取 SKILL 可用于观察人物分析视角的组织，不把角色模拟与争议材料写成已核实事实。 |
| [taleb-skill](https://github.com/alchaincyf/taleb-skill) | MIT | 可借鉴将不确定性与风险边界纳入决策模板，模拟分析不能替代专业风险评估。 |
| [tramstop-skill](https://github.com/alchaincyf/tramstop-skill) | MIT | 可借鉴用真实经历和匿名对照检查写作改动，样本与方法见[实验记录](https://github.com/alchaincyf/tramstop-skill/blob/master/references/evidence.md)。 |
| [trump-skill](https://github.com/alchaincyf/trump-skill) | MIT | 可借鉴显式区分角色模拟与第三人称分析的模式，人物来源与模型推断应分别标注。 |
| [x-mentor-skill](https://github.com/alchaincyf/x-mentor-skill) | MIT | 可借鉴以个人账号数据校正写作、固定观察窗口并一次测试一个变量的方法，跨市场效果不能直接外推。 |
| [zhang-yiming-skill](https://github.com/alchaincyf/zhang-yiming-skill) | MIT | 可借鉴从演讲与决策案例整理分析框架，人物公开记录与新情境推演应分开呈现。 |
| [zhangxuefeng-skill](https://github.com/alchaincyf/zhangxuefeng-skill) | MIT | 可借鉴将来源、案例和应用场景结构化的咨询式技能组织，具体升学信息必须另查当年官方政策。 |

## fork：28 个（上游项目派生副本）

| 仓库 | 许可证标识 | 可迁移设计工程技术或边界 |
| --- | --- | --- |
| [AI-](https://github.com/alchaincyf/AI-) | -（未知） | 可借鉴 AI 资讯、教程与工具目录的栏目组织，静态目录与补取 README 不足以证明站点当前服务状态。 |
| [ai-notes](https://github.com/alchaincyf/ai-notes) | MIT | 可借鉴按文本、音频、图像、代码与基础设施拆分研究笔记的知识目录。 |
| [anything-llm](https://github.com/alchaincyf/anything-llm) | MIT | 可借鉴按工作区隔离文档上下文、再提供对话入口的知识库产品结构。 |
| [apd-core](https://github.com/alchaincyf/apd-core) | GPL-3.0 | 可借鉴将公开数据集元信息独立维护的目录机制，目录许可不替代各数据集自身条款。 |
| [automatic_prompt_engineer](https://github.com/alchaincyf/automatic_prompt_engineer) | MIT | 可借鉴将指令生成与任务评估分开的提示优化实验框架，论文结论不能直接外推所有任务。 |
| [ChatGPT-Alchain](https://github.com/alchaincyf/ChatGPT-Alchain) | NOASSERTION（未识别） | README 指向 ChatGPT-Next-Web，可参考轻量聊天界面与本地会话存储的产品结构，不推定本 fork 的独有改动。 |
| [ChatGPT-Shortcut-](https://github.com/alchaincyf/ChatGPT-Shortcut-) | MIT | 可借鉴标签筛选、收藏、多语与社区反馈结合的提示词目录交互。 |
| [ChatTTS](https://github.com/alchaincyf/ChatTTS) | NOASSERTION（未识别） | 可参考对话语音与韵律控制的产品接口需求，代码、模型权重及声音使用范围须分别核对。 |
| [crawl4ai](https://github.com/alchaincyf/crawl4ai) | Apache-2.0 | 可借鉴异步采集与正文提取分层的资料处理架构，README 中版本不能视为当前上游状态。 |
| [deeperseeker-app](https://github.com/alchaincyf/deeperseeker-app) | MIT | 可借鉴面向初学者提供环境准备和启动步骤的项目说明，现有 README 不足以确认完整业务能力。 |
| [FreeGPT35](https://github.com/alchaincyf/FreeGPT35) | MIT | 仅作历史第三方模型接入项目索引，不把其服务路径当作当前可用或官方授权接口。 |
| [GeminiProChat](https://github.com/alchaincyf/GeminiProChat) | MIT | 可参考模型聊天前端与部署说明的组织，模型名称及接口能力须按当前服务核验。 |
| [gpt4free](https://github.com/alchaincyf/gpt4free) | GPL-3.0 | 仅保留第三方模型服务聚合项目索引，不能据公开代码推定任何服务接入授权或可用性。 |
| [lobe-chat](https://github.com/alchaincyf/lobe-chat) | NOASSERTION（未识别） | 可借鉴会话、模型与扩展能力组织的聊天工作台结构，本 fork 的许可与上游现行许可应分别确认。 |
| [morphic](https://github.com/alchaincyf/morphic) | Apache-2.0 | 可借鉴把检索结果与生成式回答结合的搜索交互，答案来源应保持可追溯。 |
| [NotionNext](https://github.com/alchaincyf/NotionNext) | MIT | 可借鉴将内容源与站点呈现分离的发布结构，接入凭据与内容公开范围需按实际站点配置。 |
| [openai-fm](https://github.com/alchaincyf/openai-fm) | MIT | 可参考语音体验页的参数选择与试听流程，演示项目不能替代正式语音服务协议。 |
| [popular-fonts](https://github.com/alchaincyf/popular-fonts) | -（未知） | 目录树可确认收集了多种字体文件，公开存放不构成字体再分发或商业使用授权。 |
| [producthunt-daily-hot](https://github.com/alchaincyf/producthunt-daily-hot) | MIT | 可借鉴按日归档产品榜单的内容组织，采样口径与历史时点应保留。 |
| [public-apis](https://github.com/alchaincyf/public-apis) | MIT | 可借鉴按领域分类并标注接入属性的 API 目录，目录许可证不授予各 API 的使用权。 |
| [public-apis-directory](https://github.com/alchaincyf/public-apis-directory) | MIT | 可参考大型服务目录的分类与检索结构，条目是否可用须逐项检查。 |
| [rea](https://github.com/alchaincyf/rea) | MIT | 可参考本地制品分析工具的统一入口与结果组织，仅作授权分析场景的工程索引。 |
| [so-vits-svc-](https://github.com/alchaincyf/so-vits-svc-) | BSD-3-Clause | 可参考离线音频处理的输入输出边界，歌声转换与文本转语音应区分，训练数据与声音授权须另核。 |
| [Stirling-PDF](https://github.com/alchaincyf/Stirling-PDF) | MIT | 可借鉴按操作组织 PDF 工具及串联处理流水线，本 fork 快照的许可和功能不能代表现行上游。 |
| [TextWordExplain](https://github.com/alchaincyf/TextWordExplain) | -（未知） | 可借鉴词语输入、解释生成、SVG 呈现与图片导出串联的轻量创作流程。 |
| [tiktokenizer](https://github.com/alchaincyf/tiktokenizer) | MIT | 可参考将文本与 token 切分结果并列展示的解释型界面，计数应匹配具体模型的编码器。 |
| [WebStackPage.github.io](https://github.com/alchaincyf/WebStackPage.github.io) | MIT | 可借鉴分类导航、站点图标和链接卡片组成的信息入口，第三方站点标识及主题仍需分别核对权利。 |
| [wechatDownload](https://github.com/alchaincyf/wechatDownload) | -（未知） | 可参考文章多格式归档与导出任务的组织，仅处理有权获取的内容，不将历史工具说明视为当前可用性证明。 |

## 可复查统计

### 分类与许可交叉表

| 清单许可证标识 | 非 fork | fork | 合计 |
| --- | ---: | ---: | ---: |
| MIT | 42 | 16 | 58 |
| Apache-2.0 | 0 | 2 | 2 |
| GPL-3.0 | 0 | 2 | 2 |
| BSD-3-Clause | 0 | 1 | 1 |
| NOASSERTION（未识别） | 6 | 3 | 9 |
| -（缺失、未知） | 23 | 4 | 27 |
| **合计** | **71** | **28** | **99** |

确定许可证标识 63 个，缺失或未识别 36 个；公开状态 99 个。三者属于不同统计维度，不能把“公开 99 个”写成“已确认开源授权 99 个”。

### 复核命令（PowerShell）

以下按表格首列的仓库根链接提取条目，源码深链不计入仓库数量；集合使用大小写敏感比较，另外检查重复、分类及每仓许可证标识。

```powershell
$snapshot = gh api 'users/alchaincyf/repos?type=owner&per_page=100' --paginate --jq '.[] | select(.private == false) | [.name, .default_branch, .fork, (.license.spdx_id // "-"), .archived, .size] | @tsv'
if ($LASTEXITCODE -ne 0) { throw 'GitHub 仓库清单获取失败' }
$rows = @($snapshot | ConvertFrom-Csv -Delimiter "`t" -Header name,branch,fork,license,archived,size)
$documentPath = 'design/alchaincyf-inventory.md'
$section = $null
$entries = @(foreach ($line in Get-Content -LiteralPath $documentPath) {
    if ($line -match '^## 非 fork：') { $section = 'false' }
    if ($line -match '^## fork：') { $section = 'true' }
    if ($line -match '^\| \[([^\]]+)\]\(https://github\.com/alchaincyf/([^/)]+)\) \| ([^|]+) \|') {
        if ($Matches[1] -cne $Matches[2]) { throw '仓库标签和链接不一致' }
        [pscustomobject]@{ name = $Matches[1]; fork = $section; license = ($Matches[3].Trim() -split '（')[0] }
    }
})
$difference = @(Compare-Object ($rows.name | Sort-Object) ($entries.name | Sort-Object) -CaseSensitive)
$duplicates = @($entries | Group-Object name | Where-Object Count -gt 1)
$mismatches = @(foreach ($row in $rows) {
    $entry = @($entries | Where-Object { $_.name -ceq $row.name })
    if ($entry.Count -ne 1 -or $entry[0].fork -ne $row.fork -or $entry[0].license -cne $row.license) { $row.name }
})
if ($rows.Count -ne 99 -or $entries.Count -ne 99 -or $difference.Count -or $duplicates.Count -or $mismatches.Count) {
    throw '目录与清单的数量、集合、分类或许可证不一致'
}
$rows | Group-Object fork,license | Sort-Object Name | Select-Object Name,Count
'PASS: 99 个仓库，集合一致，无重复，逐仓分类及许可证一致'
```

本次目录整理没有执行仓库安装、构建、交互复现或授权法律审查；对于只取得目录树或说明文件的项目，已限制为结构线索或边界描述。
