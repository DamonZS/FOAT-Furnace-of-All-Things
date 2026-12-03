# 建木网站设计工作流

用于官网、落地页、电商、服务与到访网站的新建和改版。以访客任务决定页面顺序，以真实内容决定视觉表达。沿用项目已有的技术栈、组件、品牌、术语和已确认的页面范围。改版先列出必须保留的文案、资产、路由和交互，任何实质改动按任务授权执行。

## 1. 读取简报，建立证据

- 按需提供整体优化方向，确认后从主行动和页面结构找出要设计的导航、内容、表单和反馈等元素，按元素与交互展示适用能力，供用户多选。 [UI 整体优化方向](general-workflow.md#ui-整体优化方向) · [UI 需求与元素匹配](general-workflow.md#ui-需求与元素匹配)
- 先读现站、品牌规范、产品资料和用户提供的原始素材。记录目标访客、第一任务、主行动与去向、目标设备、已知内容和缺失素材。改版沿用已确认方向，逐项确认会影响结果的复刻范围、必须保留的细节、可变部分和验收容差。只有存在实际决策时才做备选。
- 每条参考记录来源、版本或采样日期、路由、截图区域或录屏时间，以及已知的视口、DPR 和状态。标注证据是直接可见、实际测量、用户确认、推断还是未知。静帧只能支持该帧的判断，交互和断点需要相应证据。
- 把参考转成页面选择。记录「观察 → 适用条件 → 采用或舍弃的做法 → 验收方式」。例如，首屏图像约占可见区一半、标题与正文共用左边线，可用于需要看清产品界面的官网。用实际视口检查边线和可辨认程度。参考素材按授权使用，视觉借鉴与资产复用分别判断。

## 2. 按第一任务选择站型

| 站型 | 页面顺序参考 | 优先展示 |
| --- | --- | --- |
| 软件、SaaS、AI、开发工具 | 定位与试用入口 → 一个完整任务 → 能力与证据 → 定价或试用 | 自有产品界面与代表性数据。先看清用户处理的对象、动作和结果，再用局部截图或小图解讲能力 |
| 游戏 | 游戏名与发售信息 → 世界与玩法 → 实机图或预告片 → 平台入口 | 自有主视觉、实机素材和确认过的平台标识。动效可用于呈现世界或玩法 |
| 科技硬件 | 整机 → 使用场景 → 结构细节与关键规格 → 购买或询价 | 实拍、已有授权的 CAD 渲染、关键部件与操作。根据简报安排新增渲染或互动展示 |
| 消费品、电商 | 主商品 → 系列或规格选项 → 使用与细节 → 购买、配送与退换 | 同一商品的全貌、使用和细节。变体有对应素材时随选择切换，卖点配能够说明它的图像 |
| 专业服务、工作室 | 服务对象与范围 → 代表案例或过程 → 人员与可信证据 → 联系或预约 | 真实人员、作品和项目过程。按访客做决定所需的信息排列案例和资质 |
| 门店、餐饮、住宿 | 场所与来访理由 → 营业、位置和到访入口 → 菜单、商品或房型 → 导航、预订或下单 | 场所实拍和体验细节。素材不足时缩短页面，优先保留访客要用的信息 |

混合站点按路由判断。例如，以到店体验为主的烘焙店首页走到访分支，在线购买页走商品分支。管理后台、看板、AI 工作台和大屏按任务路径、数据密度、状态反馈和操作效率定布局，沿用建木后台规则。官网的分屏高度、图片配额、视觉段落和动效不作为后台验收项。见 [建木后台设计交付](design-delivery.md)。

## 3. 先排页面，再选构图

每个页面先写「路由 / 站型 / 访客问题 / 主行动」。再按阅读顺序逐段填「段落职责 → 已核实内容 → 主视觉及素材来源 → 构图与窄屏顺序 → 行动或衔接」。导航、首屏、内容与收尾都应回应同一条主路径。价格、规格、FAQ、地址与表单本身就能承担段落职责，可直接呈现。

- **首屏**说明产品或场所是什么、服务谁、下一步怎么走，给主视觉足够的面积。使用单一主要阅读点，导航、标题和主行动的顺序在窄屏仍清晰。
- **段落**按问题选构图。并排适合展示操作过程和结果，通栏适合交代环境，连续列表适合比较规格或服务，短图文组适合逐项解释。为需要停留的一处内容安排明确的视觉重点，其余段落控制节奏。重复使用整机、同一截图或主视觉时，检查新增段落是否提供了新信息。
- **边线与节奏**使用一套内容容器、网格和间距尺度，统一导航、正文与页尾的对齐。全出血画面可延伸到边缘，信息区回到共同边线。以内容高度决定段落和换行，真机检查平板堆叠、手机长标题、固定导航与底部行动条是否遮挡内容。

## 4. 把视觉方向落实到系统

- 沿用已有 token。新站按品牌与站型定义背景、内容表面、正文、次要文字、强调及状态色，再定标题、正文和界面文字的字级。色板与字体库可用于选候选，使用真实中文、数字和混排检查字形覆盖、字重、行高、换行与对比度。
- 统一链接、按钮、表单、分隔线、圆角及同类卡片规则。用布局交代分组，保留必要标签、单位、约束及状态反馈，删去重复说明。组件按实际用途覆盖焦点、悬停、按下、禁用及任务涉及的加载、空与错误状态。
- 先确认静帧成立，再为需要反馈的操作加轻量动效。摄影和排版可承担门店或服务页的视觉变化，技术题材可在确有表达职责的段落安排场景或特效。按目标设备和加载预算决定复杂度，验证减少动态效果后的阅读与操作路径。

## 5. 用事实写文案，用画面提供证据

- **事实与语气。**从简报、现站和客户原话提取产品名、受众、主要用途、差异及其依据、价格、规格和运营信息。保留已确认的专名、用语及必须原样展示的文字。按品牌和读者选语气，技术说明可以直接，场所文案可以写可核实的感官细节，价格、预订、FAQ 和错误反馈以清楚为先。
- **逐段写作。**用标题回答读者当前的问题，用短文补充动作、结果或条件。按钮写清实际动作，如「查看房型」「预约演示」。证明具体卖点时使用可追溯的数字、截图和案例。评论、合作、销量、地址、联系方式和可用功能缺少依据时，待确认项留在交付记录，根据任务删减段落或明确标注演示。审稿时查空泛收益、反复对仗、连续反问、夸张语气和品牌之间可互换的标题，优先补事实或删句。
- **图像。**先用自有或委托素材，按段落列出主体、画面职责、横竖比例、焦点和替换位置。真实 UI 用于讲工作流，产品图用全貌、使用和细节讲不同卖点，场所图优先拍入口、空间和真实服务过程。素材待补时，按已约定比例预留可渲染的构图，以获准的同类替代图、示意或排版完成草稿。记录替代项，展示时避免被误认成真实商品、店面或实机画面。没有可播放文件时用静态海报。
- **图标与资产交付。**品牌标识使用授权来源及适用的正式变体，只呈现已确认的集成或平台关系。通用操作使用项目现有的同一套图标。记录素材来源、许可、版本及署名要求。实际检查裁切、清晰度、加载和替代文本，保留必要的说明与署名。

## 6. 在实际页面验收

- 既有站点按已确认的范围修整。 [界面改版](design-refinement.md)
- 用项目既有方式运行页面，在约定桌面、平板、手机宽度核对首屏、段落顺序、真实内容换行、图片裁切、边线、对比度与键盘焦点。逐项记录失败场景和截图位置。
- 走完主行动，验证实际结果。预约提交后应得到符合流程的反馈，商品变体应显示对应状态，导航应到达真实目标。补查任务范围内的断链、表单错误及媒体加载。使用演示数据时明确标记。
- 交付记录列出站型与关键取舍、已验证页面与状态、待替换资产以及未验证的假设。涉及规则包发布时，按 FOAT 蒸馏流程保留证据，再做留出页与跨站验证。见 [建木 UI 蒸馏](../design/distillation-workflow.md)。

## 上游来源

Leonxlnx/taste-skill 固定版本 `952435f63acece7d2fcb4b4d3c1786c1c43603e0`。本文采用站型分支、逐段计划、系统一致性、事实驱动文案与素材管理方法。上游的固定屏高、数量配额、风格预设和工具门禁属于其实现约定。

- 站型与页面计划 [主 SKILL](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/SKILL.md) · [sections](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/references/sections.md) · [sections-library](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/references/sections-library.md)
- 布局与视觉系统 [layout-v4](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/references/layout-v4.md) · [system](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/references/system.md) · [palettes](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/library/palettes.json) · [type](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/library/type.json)
- 事实、语气与审稿 [copy](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/references/copy.md) · [copy-moves](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/references/copy-moves.md) · [copy-registers](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/references/copy-registers.md) · [copy-tells](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/references/copy-tells.md) · [copy-voice](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/references/copy-voice.md)
- 摄影与图标 [photos](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/references/photos.md) · [icons](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/references/icons.md)
- 参考图库可按首屏所需的素材类型、场景和许可查找。 [首屏构图索引](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/assets/layout/heroes.json) · [摄影索引](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/assets/photos/photos.json) · [图标索引](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/assets/icons/index.json)
