// Marketing Mode Demo Workbench (pure frontend, mock-driven)

const SCENARIOS = [
  {
    id: "prime-sale",
    label: "电商大促节点（Prime Day / 双11 / Holiday Season）",
    short: "电商大促",
    description: "以精准引流+销售转化为目标的全链路投放方案。",
    chips: ["高转化", "爆发期", "搜索+再营销", "限时优惠"],
  },
  {
    id: "brand-event",
    label: "品牌类事件（品牌升级 / 大型 Campaign）",
    short: "品牌大事件",
    description: "以曝光与品牌声量为核心的整合品牌传播。",
    chips: ["高曝光", "品牌资产", "大屏+CTV", "PR+Social"],
  },
  {
    id: "new-launch",
    label: "新品上市（全球 / 多市场）",
    short: "新品上市",
    description: "参考 5 阶段发布框架的全球整合营销。",
    chips: ["上市五阶段", "热度+转化", "KOL+媒体+电商"],
  },
  {
    id: "always-on",
    label: "日常投放（Always-On）",
    short: "日常投放",
    description: "维持品牌关注与电商平台稳定流量与转化。",
    chips: ["护城河流量", "复购", "再营销", "品牌词占位"],
  },
  {
    id: "imc-global",
    label: "全球整合营销项目（新品/重大节点）",
    short: "全球整合营销",
    description: "跨 Social / PR / KOL / Media Buy / 线下活动 / 品牌合作的整合战役。",
    chips: ["全渠道", "整合策划", "高层 Campaign", "全球节奏"],
  },
];

const CHANNEL_GROUPS = [
  {
    id: "mainstream",
    label: "1.1 主流媒介平台",
    hint: "覆盖搜索+社交+短视频+视频平台的核心阵地。",
    channels: ["Google", "Meta", "TikTok", "X", "Bing", "YouTube"],
  },
  {
    id: "regional",
    label: "1.2 区域媒介平台",
    hint: "本地搜索与门户，适用于俄语圈、日韩等重点市场。",
    channels: ["Yandex", "Yahoo", "Naver"],
  },
  {
    id: "programmatic",
    label: "1.3 程序化平台",
    hint: "跨站点程序化采买与原生广告投放。",
    channels: ["TTD", "MIQ", "Taboola"],
  },
  {
    id: "emerging",
    label: "1.4 新兴媒介平台",
    hint: "社交内容与社区平台，适合种草与口碑发酵。",
    channels: ["Pinterest", "Reddit", "LinkedIn"],
  },
];

// 平台级执行细节（用于“媒介计划”中的平台卡片）
const PLATFORM_GUIDES = {
  Google: {
    actions: [
      "品牌词+品类词分账户/广告组管理，隔离竞品词与冷门长尾词。",
      "Shopping/Performance Max 覆盖货盘，优先推高评分、高毛利 SKU 组合。",
    ],
    metrics: ["CTR", "Conv. Rate", "CPA/ROAS", "Search Impr. Share", "竞价排名稳定性"],
    creators:
      "创作者侧重点不在 Google 本身，而在配套的 YouTube 评测/教程内容与站外评测文章。",
    benchmark: "对标 Apple 在 iPhone 新品周期内的品牌词占有策略与品类词布局。",
  },
  Bing: {
    actions: [
      "同步 Google 结构，优先覆盖品牌词与高价值品类词，出价略低于 Google。",
      "针对北美白领人群做 PC 端重点投放，补充工作场景搜索流量。",
    ],
    metrics: ["CTR", "CPC", "Incremental Conversions 相对 Google"],
    creators: "无需达人，重在结构与词表迁移，强调增量贡献。",
    benchmark: "对标 Amazon 自营在 Bing 上的品牌保护策略。",
  },
  Meta: {
    actions: [
      "使用 Advantage+ Shopping / Sales Campaign，搭配广泛受众+价值优化。",
      "将创意按卖点/场景/形式（UGC/精品片）分组测试，每 7 天淘汰末位。",
    ],
    metrics: ["CPM/CTR", "View Content/ATC/ROAS", "频次与创意疲劳度"],
    creators: "优先选择垂类达人（家电测评/清洁博主），结合少量明星/KOL 做权威背书。",
    benchmark: "对标 Nike 在新品鞋款上的“卖点拆解 + 生活方式短片”打法。",
  },
  TikTok: {
    actions: [
      "前 2 秒强 Hook，突出核心卖点（吸力/画质/节能），引导评论区问答。",
      "采用 Spark Ads 放大优质原生视频，持续给优胜创作者加预算。",
    ],
    metrics: ["3s/6s 留存率", "完播率", "点击率", "深度互动（评论/收藏/加购）"],
    creators: "筛选家电清洁/生活方式/摄影领域的中腰部达人，兼顾专业和真实生活场景。",
    benchmark: "对标小米/大疆在 TikTok 上的测评类开箱视频及挑战赛玩法。",
  },
  YouTube: {
    actions: [
      "搭配 TrueView In-stream + Bumper Ads，前者讲清价值，后者负责频控与记忆点强化。",
      "在“评测/拆解/对比”频道上投放 In-Video Sponsorship 或频道合作视频。",
    ],
    metrics: ["View Rate", "Watch Time", "Brand Lift（若有）", "带来的网站访问与搜索提升"],
    creators: "优先锁定 Tech/家电/摄影类头部与腰部评测博主，安排深度评测和对比视频。",
    benchmark: "对标 MKBHD 等科技频道对 Sony/Dyson 等产品的深度评测形式。",
  },
  TTD: {
    actions: [
      "使用 Deal ID 与优质 Publisher 直连，控制品牌安全与投放环境。",
      "利用第三方受众包（家庭收入/兴趣标签）做程序化精准触达搭配频控。",
    ],
    metrics: ["Reach", "Freq.", "Viewability", "CPM", "Post-View 转化贡献"],
    creators: "不直接涉及个人达人，重点在媒体资源与受众包配置。",
    benchmark: "对标国际家电品牌在欧美市场做 CTV+Display 品牌铺量的常见架构。",
  },
  Taboola: {
    actions: [
      "原生信息流标题和缩略图以“测评/对比/真实体验”为切入点，落地页做长文软文。",
      "将高意向人群回流到站内产品/评测页，承接 SEO 与社交带来的补充流量。",
    ],
    metrics: ["CTR", "平均页面停留时长", "跳出率", "后续转化率"],
    creators: "以品牌自有内容为主，可与评测媒体合作撰写软文文章。",
    benchmark: "对标各大消费电子品牌在国际媒体上的原生广告 Soft Review。",
  },
  Reddit: {
    actions: [
      "在相关 Subreddit（如 r/appliances, r/photography）投放原生贴文与 AMA 活动。",
      "避免硬广，更多以“真实用户分享/工程团队 AMA”方式与核心用户沟通。",
    ],
    metrics: ["评论质量", "Upvote 比例", "引导至官网/评测文章的 CTR"],
    creators: "寻找在垂类 Subreddit 中活跃的 KOC/KOL，进行内容共创。",
    benchmark: "对标高端家电/相机品牌在 Reddit 上的工程师 AMA 和社区测评话题。",
  },
  LinkedIn: {
    actions: [
      "针对 B2B 或高客单价产品，投放 Thought Leadership 内容和案例研究。",
      "使用 Job Title/Industry/Company Size 精细定向，结合 Lead Gen Form 收集线索。",
    ],
    metrics: ["Lead 表单转化率", "CPL", "线索质量（Sales Feedback）"],
    creators: "偏向行业专家/KOL，在个人主页发布使用体验或行业洞察文章。",
    benchmark: "对标 B2B SaaS 或高端设备品牌在 LinkedIn 上的 ABM 账户营销案例。",
  },
};

const RECOMMENDATIONS = {
  "prime-sale": {
    channels: ["Google", "Bing", "Meta", "TikTok", "YouTube", "TTD", "Taboola"],
    split: { performance: 0.8, brand: 0.2 },
    aiScores: { performanceFit: 0.92, brandFit: 0.68, dataConfidence: 0.87 },
  },
  "brand-event": {
    channels: ["YouTube", "Meta", "TikTok", "X", "TTD", "MIQ", "LinkedIn"],
    split: { performance: 0.3, brand: 0.7 },
    aiScores: { performanceFit: 0.61, brandFit: 0.94, dataConfidence: 0.82 },
  },
  "new-launch": {
    channels: ["Meta", "TikTok", "YouTube", "Google", "Reddit", "Pinterest", "LinkedIn", "Taboola"],
    split: { performance: 0.6, brand: 0.4 },
    aiScores: { performanceFit: 0.86, brandFit: 0.79, dataConfidence: 0.88 },
  },
  "always-on": {
    channels: ["Google", "Bing", "Meta", "YouTube", "Reddit", "LinkedIn"],
    split: { performance: 0.7, brand: 0.3 },
    aiScores: { performanceFit: 0.89, brandFit: 0.71, dataConfidence: 0.9 },
  },
  "imc-global": {
    channels: ["Meta", "TikTok", "YouTube", "X", "LinkedIn", "Google", "TTD", "MIQ", "Taboola"],
    split: { performance: 0.5, brand: 0.5 },
    aiScores: { performanceFit: 0.83, brandFit: 0.9, dataConfidence: 0.85 },
  },
};

// 核心方案内容（高度浓缩自 marketing-mode）
const MOCK_PLANS = {
  "prime-sale": {
    overview: {
      title: "电商大促全链路投放方案",
      objective: "在大促期间最大化高意向流量与转化，提升 GMV 与新客占比。",
      strategyPoints: [
        "以品牌词+品类词搜索抢占高意向流量，配合购物广告与再营销收口。",
        "Meta/TikTok 负责爆发期心智与货盘展示，短视频聚焦折扣力度与稀缺感。",
        "YouTube 与程序化资源辅助品牌记忆与大促主题，强化复购与客单价提升。",
      ],
    },
    mediaRows: [
      { channel: "Google / Bing", role: "搜索+购物广告，承接高意向与品牌词保护。", type: "效果", budget: "30%" },
      { channel: "Meta / TikTok", role: "信息流+短视频，拉新种草与大促主题曝光。", type: "效果", budget: "35%" },
      { channel: "YouTube", role: "TrueView / Bumper，配合大促主题视频提升记忆度。", type: "品牌", budget: "15%" },
      { channel: "TTD / Taboola", role: "程序化展示与原生广告，补充触达与再营销。", type: "混合", budget: "20%" },
    ],
    timeline: [
      "预热期（D-7 ~ D-1）：品牌+货盘预告，邮件与社交提前锁定愿望清单。",
      "爆发期（D0 ~ D+2）：搜索竞价抬高出价，强节奏短视频与再营销组合冲量。",
      "收尾期（D+3 ~ D+7）：库存友好商品做二次拉新，主打“最后机会”与复购礼包。",
    ],
    creative: [
      "短视频脚本：前 2 秒直接给出折扣力度与时间限制，强调损失厌恶与稀缺性。",
      "落地页结构：清晰的品类分区+限时倒计时，默认选中主推组合包与高毛利品。",
      "邮件与 Push：大促三封结构——预热清单、正式开抢、尾声提醒。",
    ],
    metrics: {
      kpis: [
        { label: "整体 ROAS", value: "3.0x+", note: "电商大促期间综合回报目标" },
        { label: "新客占比", value: "40%+", note: "以拉新为导向的大促期指标" },
        { label: "转化率提升", value: "+30%", note: "相较日常投放转化率提升目标" },
      ],
      tests: [
        "A/B 测试不同折扣结构（满减 vs 直降 vs 组合包）。",
        "对比“折扣强度型” vs “价值组合型”创意在高客单品类中的表现。",
        "再营销窗口期与频次上限的敏感度测试。",
      ],
    },
  },
  "brand-event": {
    overview: {
      title: "品牌大事件整合传播方案",
      objective: "在关键节点显著提升品牌声量与偏好度，构建长期资产。",
      strategyPoints: [
        "以视频与大屏资源构建高冲击力品牌主线故事。",
        "社交媒体与 KOL/KOC 形成多圈层扩散，放大核心叙事。",
        "搜索与品牌词保护，确保兴趣流量被品牌方承接。",
      ],
    },
    mediaRows: [
      { channel: "YouTube / CTV", role: "核心品牌故事视频触达高价值人群。", type: "品牌", budget: "40%" },
      { channel: "Meta / TikTok / X", role: "短视频+话题扩散，打造可参与的 Campaign 话题。", type: "品牌", budget: "30%" },
      { channel: "程序化 & 户外大屏", role: "覆盖关键城市与人群聚集地，放大品牌存在感。", type: "品牌", budget: "20%" },
      { channel: "搜索（品牌+事件相关）", role: "承接由 PR 与社交带来的主动搜索兴趣。", type: "效果", budget: "10%" },
    ],
    timeline: [
      "预热期：以“内幕/倒计时/预告”形式引发好奇心与猜测。",
      "爆发期：统一视觉与主叙事，在 3~5 天内最大化曝光与社交讨论。",
      "延展期：发布幕后花絮、用户故事与二次创作内容，延长热度尾巴。",
    ],
    creative: [
      "核心视频：围绕一个清晰的情绪主线（惊喜/共鸣/反转），在前 5 秒给出记忆点。",
      "话题设计：创建易参与的 UGC 话题与挑战，降低用户参与门槛。",
      "大屏与线下：设计可拍照打卡的视觉装置，反哺社交内容生产。",
    ],
    metrics: {
      kpis: [
        { label: "总曝光量", value: "X 亿+", note: "跨渠道整合触达目标" },
        { label: "品牌搜索指数", value: "+50%", note: "事件周期内品牌心智提升" },
        { label: "社交互动率", value: "行业均值 1.5x", note: "互动与讨论质量" },
      ],
      tests: [
        "不同视频开头钩子的完播率对比。",
        "话题标签组合对自然扩散与挑战参与的影响。",
        "不同城市/点位的线下大屏素材表现对比。",
      ],
    },
  },
  "new-launch": {
    overview: {
      title: "新品上市 5 阶段整合营销方案",
      objective: "从 0 到 1 搭建新品心智，完成从试用到转化的完整路径。",
      strategyPoints: [
        "遵循 Pre-launch / Alpha / Beta / Early Access / Full Launch 的五阶段框架。",
        "前期以邀请制与专家背书建立信任，中后期放量拉新与转化。",
        "内容上聚焦“要解决的核心 Job to be Done”，而非单纯讲功能。",
      ],
    },
    mediaRows: [
      { channel: "LinkedIn / Reddit / 专业社区", role: "Alpha/Private Beta 阶段的种子用户招募与反馈收集。", type: "效果", budget: "15%" },
      { channel: "Meta / TikTok / YouTube", role: "Beta 与上市阶段的产品故事讲述与场景化演示。", type: "品牌", budget: "40%" },
      { channel: "Google / Bing / Review Sites", role: "承接意向搜索与口碑种草后的对比与决策。", type: "效果", budget: "25%" },
      { channel: "TTD / Taboola 等程序化", role: "放量阶段扩大覆盖与再营销触达。", type: "混合", budget: "20%" },
    ],
    timeline: [
      "Phase 1 Pre-launch：内部使用与专家测试，打磨产品故事与核心价值。",
      "Phase 2 Alpha（Private Beta）：仅邀约核心客户与 KOL，收集案例与证言。",
      "Phase 3 Beta（Public Preview）：开放候补名单，开始 SEO/内容布局与 PR。",
      "Phase 4 Early Access：有限时 Early-bird 价格与合伙人计划，重点锁定种子用户。",
      "Phase 5 Full Launch：全渠道推广，配合发布会/直播/线下活动等节点事件。",
    ],
    creative: [
      "故事主线：以用户视角叙事——从旧解决方案的痛点，到新品解决后的“新常态”。",
      "内容矩阵：深度评测、案例研究、对比型内容与“X 个你还不知道的用法”。",
      "着陆页：明确 JTBD，按使用场景/行业拆分模块，辅以真实客户故事与指标。",
    ],
    metrics: {
      kpis: [
        { label: "首月试用用户数", value: "目标 X 万+", note: "Beta + 上市阶段核心指标" },
        { label: "试用转付费率", value: "20%+", note: "从兴趣到付费的转化能力" },
        { label: "核心功能使用率", value: ">70%", note: "衡量产品价值是否被真正体验" },
      ],
      tests: [
        "不同 Onboarding 流程对“首周激活率”的影响。",
        "价格/包型结构对转化率与 ARPU 的影响。",
        "不同价值主张在不同细分人群中的转化表现对比。",
      ],
    },
  },
  "always-on": {
    overview: {
      title: "日常 Always-On 投放方案",
      objective: "维持稳定的品牌关注与电商平台流量，构建长期获客与复购飞轮。",
      strategyPoints: [
        "以品牌词+核心品类词搜索保障基本流量底盘。",
        "再营销与 CRM（邮件/短信/Push）构成复购与激活主力。",
        "社交内容与社区运营维持心智存在和口碑维护。",
      ],
    },
    mediaRows: [
      { channel: "Google / Bing 搜索", role: "品牌词与核心品类词保护与扩展。", type: "效果", budget: "35%" },
      { channel: "Meta / YouTube 再营销", role: "承接站内流量，实现二次触达与组合包推荐。", type: "效果", budget: "30%" },
      { channel: "Reddit / LinkedIn / 社区", role: "口碑与专业形象维护，持续回答“为什么选我们”。", type: "品牌", budget: "20%" },
      { channel: "邮件 / SMS / Push", role: "基于生命周期的促活与复购 Automation。", type: "混合", budget: "15%" },
    ],
    timeline: [
      "月度节奏：每月设定一个主题（品类/场景/人群），匹配内容与促销。",
      "季度节奏：结合行业旺季与大促节点，叠加品牌层级 Campaign。",
      "年度节奏：复盘用户成长路径与 LTV，优化日常策略与人群分层。",
    ],
    creative: [
      "内容主题：从“买什么”升级到“怎么更好地使用/生活方式建议”。",
      "生命周期沟通：欢迎、培育、复购、挽回等不同邮件/Push 序列。",
      "电商平台运营：主打评分与评论优化，提升转化与自然排序。",
    ],
    metrics: {
      kpis: [
        { label: "获客成本（CAC）", value: "可持续区间内", note: "相较 LTV 具备健康获客结构" },
        { label: "复购率", value: "+10%", note: "通过 Automation 逐步提升" },
        { label: "品牌词占比", value: "≥60%", note: "搜索流量中品牌词权重提升" },
      ],
      tests: [
        "不同人群分层策略对 CAC 与 LTV 的影响。",
        "再营销频次与素材组合的最佳组合查找。",
        "邮件与 Push 的发送时机与频次 A/B 测试。",
      ],
    },
  },
  "imc-global": {
    overview: {
      title: "全球整合营销（IMC）战役方案",
      objective: "在多个关键市场同步打造新品或重大节点的全球级整合战役。",
      strategyPoints: [
        "建立统一的全球品牌故事框架，允许本地团队做 20% 在地化。",
        "线上线下协同：PR 发布会 / 线下活动 / KOL 内容 / 媒体采买统一节奏。",
        "以营销漏斗为骨架，明确 Awareness / Consideration / Conversion 各自的主阵地与 KPI。",
      ],
    },
    mediaRows: [
      { channel: "Global YouTube / CTV / 户外大屏", role: "全球核心故事的统一输出。", type: "品牌", budget: "40%" },
      { channel: "Meta / TikTok / X / Pinterest", role: "各市场本地化创意与挑战玩法，拉动讨论与兴趣。", type: "品牌", budget: "25%" },
      { channel: "Google / 区域搜索（Yandex / Naver / Yahoo）", role: "承接跨市场搜索兴趣，提供本地化着陆体验。", type: "效果", budget: "20%" },
      { channel: "程序化（TTD / MIQ / Taboola）", role: "跨市场统一频控与品牌安全管理。", type: "混合", budget: "15%" },
    ],
    timeline: [
      "Global Pre-launch：全球统筹内容拍摄与资产制作，本地团队参与脚本与 Insight 提供。",
      "Market Wave 1：首发市场率先上线，验证素材与信息架构。",
      "Market Wave 2：其他市场按窗口期陆续上线，基于首发数据做迭代。",
      "Post-campaign：全球复盘，沉淀可复用资产与最佳实践手册。",
    ],
    creative: [
      "统一创意框架：核心故事线+可本地化的场景模块，确保“看得出是一个全球 Campaign”。",
      "KOL 策略：头部 KOL 建立权威背书，中腰部与 KOC 扩大讨论与口碑。",
      "线下活动：与关键渠道/零售伙伴联合举办发布会/体验会或 Pop-up，形成闭环。",
    ],
    metrics: {
      kpis: [
        { label: "全球总曝光", value: "X 亿+", note: "覆盖所有已上线市场" },
        { label: "新品关联搜索量", value: "+80%", note: "事件期间的兴趣激发程度" },
        { label: "试用 / 线索量", value: "按市场设定", note: "用于衡量商业转化潜力" },
      ],
      tests: [
        "不同市场在同一素材下的表现对比，为本地化深度提供依据。",
        "跨渠道频控策略对品牌好感度与广告疲劳度的影响。",
        "不同合作模式（联名/联合活动）的 ROI 对比。",
      ],
    },
  },
};

const DATA_STACK = {
  "prime-sale": {
    funnel: [
      { stage: "曝光 (Impressions)", value: "80,000,000", rate: "100%" },
      { stage: "点击 (Clicks)", value: "2,400,000", rate: "3.0% CTR" },
      { stage: "加购 (Add to Cart)", value: "480,000", rate: "20% CVR" },
      { stage: "下单 (Purchases)", value: "192,000", rate: "40% 结算率" },
    ],
    tracking: {
      stack: ["GA4", "GTM", "平台像素 (Meta/TikTok/Google Ads)", "电商后端转化 API"],
      events: ["view_item", "add_to_cart", "begin_checkout", "purchase"],
      attribution: "7-day click / 1-day view，支持多触点路径分析",
    },
  },
  "brand-event": {
    funnel: [
      { stage: "曝光 (Impressions)", value: "120,000,000", rate: "100%" },
      { stage: "观看 25%+", value: "60,000,000", rate: "50% 观看率" },
      { stage: "访问官网", value: "3,600,000", rate: "3.0% CTR（示例）" },
      { stage: "留资/订阅", value: "360,000", rate: "10% 转化率" },
    ],
    tracking: {
      stack: ["GA4", "品牌调研问卷系统", "社交聆听工具", "舆情监测"],
      events: ["video_play", "video_complete", "brand_search", "lead_submit"],
      attribution: "以品牌搜索指数 + 品牌词 CTR 作为核心衡量指标",
    },
  },
  "new-launch": {
    funnel: [
      { stage: "曝光 (Impressions)", value: "40,000,000", rate: "100%" },
      { stage: "登录页访问", value: "2,000,000", rate: "5.0% CTR" },
      { stage: "注册试用", value: "400,000", rate: "20% 试用率" },
      { stage: "转付费", value: "80,000", rate: "20% 付费率" },
    ],
    tracking: {
      stack: ["产品埋点 (Mixpanel/Amplitude)", "GA4", "GTM", "CRM / 营销自动化"],
      events: ["signup", "onboarding_step", "feature_used", "subscription_started"],
      attribution: "结合首次触点与最后触点，重点看试用 → 付费路径",
    },
  },
  "always-on": {
    funnel: [
      { stage: "曝光 (Impressions)", value: "20,000,000 / 月", rate: "100%" },
      { stage: "点击 (Clicks)", value: "600,000 / 月", rate: "3.0% CTR" },
      { stage: "站内行为 (View Content)", value: "360,000 / 月", rate: "60% 浏览率" },
      { stage: "下单 (Purchases)", value: "72,000 / 月", rate: "20% 转化率" },
    ],
    tracking: {
      stack: ["GA4", "电商后台 BI", "平台像素", "生命周期自动化系统 (Email/SMS/Push)"],
      events: ["view_item", "add_to_cart", "purchase", "repeat_purchase"],
      attribution: "更关注 LTV / CAC 比值与复购贡献，不只看单次转化",
    },
  },
  "imc-global": {
    funnel: [
      { stage: "全球曝光", value: "300,000,000+", rate: "100%" },
      { stage: "互动 (Engagement)", value: "18,000,000", rate: "6% 互动率" },
      { stage: "官网访问", value: "9,000,000", rate: "50% 点击 / 跳转率" },
      { stage: "试用/线索", value: "900,000", rate: "10% 转化率" },
    ],
    tracking: {
      stack: ["全球 GA4 属性集", "各市场本地 BI", "品牌追踪研究 (Brand Lift Study)", "跨渠道归因工具"],
      events: ["impression", "engagement", "site_visit", "lead_or_trial"],
      attribution: "以 Brand Lift + 全球 Lead 数量为主，兼顾渠道 ROI",
    },
  },
};

const WORKFLOW_STEPS = [
  { id: "brief", title: "案例简报", desc: "加载行业/产品/人群/约束条件。", focusPanelId: "panel-overview" },
  { id: "objective", title: "目标与资源比例", desc: "明确效果/品牌占比与阶段 KPI。", focusPanelId: "panel-overview" },
  { id: "media", title: "媒体组合与预算", desc: "推荐平台组合，支持手动开关。", focusPanelId: "panel-media" },
  { id: "creative", title: "创意与内容策略", desc: "基于 AIDA/JTBD/心理模型拆解素材。", focusPanelId: "panel-creative" },
  { id: "tracking", title: "数据追踪与归因", desc: "UTM/像素/事件/归因窗口与对账。", focusPanelId: "panel-data" },
  { id: "output", title: "生成投放报告", desc: "输出全量方案 + 测试计划 + KPI。", focusPanelId: "panel-metrics" },
];

const CASES = [
  {
    id: "case-1",
    name: "案例A：海尔 Haier 热泵干衣机 · Amazon Prime Day 冲量",
    scenarioId: "prime-sale",
    product: "Haier 10kg 热泵式干衣机（跨境小家电）",
    audience: "北美 25-45 家庭用户，对节能与烘干需求敏感",
    markets: ["US", "CA"],
    budgetUsd: 250000,
    constraints: ["库存有限；48 小时冲刺窗口；需拉高新品评分与评论数"],
    aovUsd: 899,
    targetRoas: 3.0,
  },
  {
    id: "case-2",
    name: "案例B：Dyson V15 Detect · 年度品牌大事件（声量）",
    scenarioId: "brand-event",
    product: "Dyson V15 Detect 无线吸尘器（高端小家电）",
    audience: "一二线城市高消费人群，注重生活品质/家务减负",
    markets: ["US", "UK", "AU"],
    budgetUsd: 600000,
    constraints: ["必须有线下大屏+CTV；PR+Social 同步造势；品牌安全要求极高"],
    aovUsd: 749,
    targetRoas: 1.4,
  },
  {
    id: "case-3",
    name: "案例C：Sony Alpha 7 IV · 全球新品上市（热度+转化）",
    scenarioId: "new-launch",
    product: "Sony Alpha 7 IV 全画幅微单相机（旗舰数码）",
    audience: "内容创作者/摄影爱好者/专业影像工作者",
    markets: ["Global"],
    budgetUsd: 180000,
    constraints: ["需要可追踪到试用→线下门店/电商下单", "强调画质+视频双重能力", "要有摄影/KOL 评测背书"],
    aovUsd: 2499,
    targetRoas: 2.0,
  },
];

const state = {
  caseId: CASES[0].id,
  stepId: WORKFLOW_STEPS[0].id,
  budgetUsd: CASES[0].budgetUsd,
  markets: [...CASES[0].markets],
  performanceShare: RECOMMENDATIONS[CASES[0].scenarioId].split.performance,
  brandShare: RECOMMENDATIONS[CASES[0].scenarioId].split.brand,
  attributionWindow: "7d_click_1d_view",
  serverSideConv: true,
  selectedChannels: new Set(RECOMMENDATIONS[CASES[0].scenarioId].channels),
  // 平台权重（影响预算分配）。key: platform, value: 0~100（相对权重）
  platformWeights: {},
  // 优化目标（影响默认推荐权重）
  optimizationObjective: "balanced", // balanced | roas_max | cpa_min | reach_max
  // 创意与内容“控制杆”
  creativeAngle: "performance", // performance | proof | lifestyle | comparison
  creatorMix: "mid", // head | mid | longtail
  contentCadence: 4, // per week
  // UTM 模板（Tracking Spec）
  utmSource: "meta",
  utmMedium: "paid_social",
  utmCampaign: "launch_{country}_{product}",
  utmContent: "adset_{audience}_{creative}",
  utmTerm: "",
};

let lastGeneratedAt = null;
let consoleLogs = [];

// 平台基准参数（用于“目标效果预估”）
// 注意：这里是演示用估算模型，真实系统可接入历史投放数据/行业基准/实时竞价成本。
const PLATFORM_BENCHMARKS = {
  Google: { model: "cpc", cpc: 1.6, ctr: 0.055, cvr: 0.035 },
  Bing: { model: "cpc", cpc: 1.15, ctr: 0.05, cvr: 0.03 },
  Meta: { model: "cpm", cpm: 12.0, ctr: 0.018, cvr: 0.02 },
  TikTok: { model: "cpm", cpm: 10.5, ctr: 0.014, cvr: 0.015 },
  YouTube: { model: "cpm", cpm: 9.0, ctr: 0.008, cvr: 0.01 },
  X: { model: "cpm", cpm: 8.5, ctr: 0.01, cvr: 0.012 },
  TTD: { model: "cpm", cpm: 11.5, ctr: 0.006, cvr: 0.008 },
  MIQ: { model: "cpm", cpm: 13.5, ctr: 0.006, cvr: 0.008 },
  Taboola: { model: "cpc", cpc: 0.75, ctr: 0.012, cvr: 0.012 },
  Reddit: { model: "cpm", cpm: 7.5, ctr: 0.009, cvr: 0.01 },
  LinkedIn: { model: "cpc", cpc: 5.5, ctr: 0.006, cvr: 0.008 },
  Yandex: { model: "cpc", cpc: 0.9, ctr: 0.05, cvr: 0.025 },
  Yahoo: { model: "cpc", cpc: 0.95, ctr: 0.04, cvr: 0.02 },
  Naver: { model: "cpc", cpc: 1.2, ctr: 0.045, cvr: 0.02 },
  Pinterest: { model: "cpm", cpm: 6.5, ctr: 0.01, cvr: 0.012 },
};

function fmtCompact(n) {
  const x = Number(n) || 0;
  if (x >= 1e9) return `${(x / 1e9).toFixed(1)}B`;
  if (x >= 1e6) return `${(x / 1e6).toFixed(1)}M`;
  if (x >= 1e3) return `${(x / 1e3).toFixed(1)}k`;
  return `${Math.round(x)}`;
}

function fmtPct(x, digits = 1) {
  const v = Number(x) || 0;
  return `${(v * 100).toFixed(digits)}%`;
}

const DEFAULT_WEIGHT_BY_SCENARIO = {
  "prime-sale": {
    Google: 26,
    Bing: 8,
    Meta: 24,
    TikTok: 18,
    YouTube: 10,
    TTD: 8,
    Taboola: 6,
  },
  "brand-event": {
    YouTube: 26,
    Meta: 16,
    TikTok: 14,
    X: 8,
    TTD: 12,
    MIQ: 14,
    LinkedIn: 10,
  },
  "new-launch": {
    Meta: 18,
    TikTok: 16,
    YouTube: 18,
    Google: 16,
    Reddit: 8,
    Pinterest: 6,
    LinkedIn: 8,
    Taboola: 10,
  },
  "always-on": {
    Google: 28,
    Bing: 8,
    Meta: 22,
    YouTube: 14,
    Reddit: 8,
    LinkedIn: 10,
    Taboola: 10,
  },
  "imc-global": {
    YouTube: 20,
    Meta: 18,
    TikTok: 16,
    Google: 14,
    X: 6,
    LinkedIn: 8,
    TTD: 8,
    MIQ: 6,
    Taboola: 4,
  },
};

const OBJECTIVES = [
  {
    id: "balanced",
    label: "平衡（默认）",
    desc: "兼顾品牌触达与转化收口，适合大多数演示场景。",
  },
  {
    id: "roas_max",
    label: "ROAS 最大化",
    desc: "优先把预算倾斜到高意向/可归因转化链路（Search、Shopping、再营销）。",
  },
  {
    id: "cpa_min",
    label: "CPA 最小化",
    desc: "优先降低获客成本，强调更稳定的转化效率与频控/再营销策略。",
  },
  {
    id: "reach_max",
    label: "覆盖最大化",
    desc: "优先最大触达与声量，适合品牌事件/新品上市的声量阶段。",
  },
];

function getObjectiveMultipliers(objectiveId) {
  // 仅用于演示的启发式权重；真实系统可用历史数据/贝叶斯更新/边际回报曲线替代。
  switch (objectiveId) {
    case "roas_max":
      return {
        Google: 1.35,
        Bing: 1.2,
        Meta: 1.2,
        TikTok: 0.9,
        YouTube: 0.85,
        Taboola: 0.95,
        TTD: 0.9,
        MIQ: 0.9,
        Reddit: 0.85,
        LinkedIn: 0.7,
        X: 0.85,
        Pinterest: 0.85,
      };
    case "cpa_min":
      return {
        Google: 1.25,
        Bing: 1.25,
        Meta: 1.1,
        TikTok: 0.9,
        YouTube: 0.8,
        Taboola: 1.05,
        TTD: 0.85,
        MIQ: 0.85,
        Reddit: 0.95,
        LinkedIn: 0.75,
        X: 0.85,
        Pinterest: 0.95,
      };
    case "reach_max":
      return {
        YouTube: 1.4,
        TikTok: 1.25,
        Meta: 1.15,
        TTD: 1.2,
        MIQ: 1.15,
        X: 1.05,
        Pinterest: 1.1,
        Reddit: 1.05,
        Google: 0.85,
        Bing: 0.85,
        Taboola: 1.0,
        LinkedIn: 0.95,
      };
    default:
      return {};
  }
}

function computeSuggestedWeights(list, scenarioId, objectiveId) {
  const base = DEFAULT_WEIGHT_BY_SCENARIO[scenarioId] || {};
  const mult = getObjectiveMultipliers(objectiveId);
  const out = {};
  list.forEach((p) => {
    const b = typeof base[p] === "number" ? base[p] : 10;
    const m = typeof mult[p] === "number" ? mult[p] : 1.0;
    out[p] = Math.max(0, b * m);
  });
  return out;
}

function applySuggestedWeights({ list, scenarioId, objectiveId, reasonTag = "AI" }) {
  const suggested = computeSuggestedWeights(list, scenarioId, objectiveId);
  state.platformWeights = { ...suggested };
  const top = Object.entries(suggested)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([p]) => p)
    .join(" · ");
  const obj = OBJECTIVES.find((o) => o.id === objectiveId);
  addLog(reasonTag, `应用优化目标「${obj ? obj.label : objectiveId}」：权重建议已更新（Top：${top}）`);
}

function getEffectiveWeights(list, scenarioId) {
  const base = DEFAULT_WEIGHT_BY_SCENARIO[scenarioId] || {};
  const weights = {};
  list.forEach((p) => {
    const userW = state.platformWeights[p];
    const w = typeof userW === "number" ? userW : typeof base[p] === "number" ? base[p] : 10;
    weights[p] = Math.max(0, w);
  });
  return weights;
}

function computePlatformBudget(totalBudget, selectedChannels, rec, scenarioId) {
  const list = selectedChannels.length ? selectedChannels : rec ? rec.channels : [];
  const unique = list.filter((v, idx, arr) => arr.indexOf(v) === idx);
  if (!unique.length) return {};

  const weights = getEffectiveWeights(unique, scenarioId);
  const sum = Object.values(weights).reduce((a, b) => a + b, 0) || 1;
  const map = {};
  unique.forEach((p) => {
    map[p] = (totalBudget * (weights[p] / sum));
  });
  return map;
}

function computeForecast({ platform, budgetUsd, aovUsd }) {
  const b = PLATFORM_BENCHMARKS[platform];
  if (!b) return null;

  let impressions = 0;
  let clicks = 0;
  if (b.model === "cpm") {
    impressions = (budgetUsd / b.cpm) * 1000;
    clicks = impressions * b.ctr;
  } else {
    clicks = budgetUsd / b.cpc;
    impressions = clicks / Math.max(1e-6, b.ctr);
  }

  const conversions = clicks * b.cvr;
  const cpa = conversions > 0 ? budgetUsd / conversions : Infinity;
  const revenue = conversions * aovUsd;
  const roas = budgetUsd > 0 ? revenue / budgetUsd : 0;

  // 置信度（演示）：基于平台特性 + 是否有服务端转化 + 归因窗口粗略调整
  let confidence = 0.78;
  if (platform === "LinkedIn" || platform === "Reddit") confidence -= 0.08;
  if (state.serverSideConv) confidence += 0.06;
  if (state.attributionWindow === "1d_click") confidence -= 0.05;
  if (state.attributionWindow === "28d_click") confidence += 0.03;
  confidence = clamp01(confidence);

  return {
    impressions,
    clicks,
    conversions,
    ctr: b.ctr,
    cvr: b.cvr,
    cpa,
    roas,
    confidence,
    assumptions: b,
  };
}

function computeAggregateForecast({ scenarioId, selectedList, rec, budgetUsd, aovUsd }) {
  const budgetByPlatform = computePlatformBudget(budgetUsd, selectedList, rec, scenarioId);
  const list = selectedList.length ? selectedList : rec ? rec.channels : [];
  const unique = list.filter((v, idx, arr) => arr.indexOf(v) === idx);

  let impressions = 0;
  let clicks = 0;
  let conversions = 0;
  let spend = 0;
  let revenue = 0;
  let confSum = 0;
  let confN = 0;

  unique.forEach((p) => {
    const b = budgetByPlatform[p] ?? 0;
    if (!b) return;
    const f = computeForecast({ platform: p, budgetUsd: b, aovUsd });
    if (!f) return;
    impressions += f.impressions;
    clicks += f.clicks;
    conversions += f.conversions;
    spend += b;
    revenue += f.conversions * aovUsd;
    confSum += f.confidence;
    confN += 1;
  });

  const ctr = impressions > 0 ? clicks / impressions : 0;
  const cvr = clicks > 0 ? conversions / clicks : 0;
  const cpa = conversions > 0 ? spend / conversions : Infinity;
  const roas = spend > 0 ? revenue / spend : 0;
  const confidence = confN ? confSum / confN : 0.75;

  return { impressions, clicks, conversions, spend, revenue, ctr, cvr, cpa, roas, confidence };
}

function confidenceLabel(conf) {
  if (conf >= 0.82) return { cls: "", label: "高" };
  if (conf >= 0.7) return { cls: "med", label: "中" };
  return { cls: "low", label: "低" };
}

function computeHealth({ agg, c }) {
  // 简单的「方案健康度」评分模型，用于演示：
  // 预算合理性 + ROAS 相对目标 + Tracking 完整度 + 渠道多样性。
  let score = 82;
  const risks = [];

  // 预算过低或过高
  if (state.budgetUsd < 30000) {
    score -= 6;
    risks.push("预算较低，可能难以快速验证多渠道效果。");
  } else if (state.budgetUsd > 800000) {
    score -= 4;
    risks.push("预算较高，需要更严谨的频控与测试计划。");
  }

  // ROAS vs 目标
  if (agg.roas < (c.targetRoas || 2) * 0.8) {
    score -= 12;
    risks.push("当前预估 ROAS 低于目标的 80%，需优化媒体组合与创意。");
  } else if (agg.roas < (c.targetRoas || 2)) {
    score -= 6;
    risks.push("预估 ROAS 略低于目标，可通过权重调整与 A/B 测试优化。");
  }

  // Tracking 完整度
  const utmOk = !!(state.utmSource && state.utmMedium && state.utmCampaign);
  if (!utmOk) {
    score -= 8;
    risks.push("UTM 模板不完整，跨渠道归因与对账会受影响。");
  }
  if (!state.serverSideConv) {
    score -= 6;
    risks.push("未开启服务端转化，iOS 等环境可能存在转化丢失。");
  }

  // 渠道多样性
  const channelCount = state.selectedChannels.size;
  if (channelCount <= 1) {
    score -= 10;
    risks.push("渠道过于集中，抗风险能力有限。");
  } else if (channelCount === 2) {
    score -= 4;
    risks.push("渠道数量较少，建议补充 1–2 个辅助渠道。");
  }

  score = Math.max(0, Math.min(100, score));

  let band = "高";
  if (score < 70) band = "低";
  else if (score < 85) band = "中";

  return { score, band, risks };
}

function getCreativeRecipe({ scenarioId, angle, mix }) {
  const base = {
    performance: {
      hook: "利益点先行（省钱/省时/性能）→ 证据 → 单一 CTA",
      proof: "对比测试/测评数据/前后对照图",
    },
    proof: {
      hook: "先抛结论（为什么更好）→ 展示证据链 → 风险消除（退换/保修）",
      proof: "第三方评测/拆解/实验室数据/真实用户评语",
    },
    lifestyle: {
      hook: "生活方式场景切入 → 情绪共鸣 → 产品作为工具解决问题",
      proof: "真实家庭/真实场景/日常习惯改变",
    },
    comparison: {
      hook: "竞品对比（A vs B）→ 关键指标/要点 → 推荐理由",
      proof: "同场景同条件对比，明确差异点",
    },
  }[angle] || {
    hook: "清晰价值主张 → 证据 → CTA",
    proof: "真实案例与数据",
  };

  const creator = {
    head: "头部 KOL：权威背书（1-2 位）+ 可复用素材资产",
    mid: "中腰部达人：规模化测试（8-15 位），以量找爆款",
    longtail: "长尾 KOC：大量真实体验（30+），建立口碑与评论资产",
  }[mix];

  const scenarioExtra =
    scenarioId === "prime-sale"
      ? "大促强调稀缺性/限时优惠；强 CTA（立即下单/最后机会）。"
      : scenarioId === "brand-event"
        ? "品牌事件强调统一主叙事与视觉锤；跨渠道一致性。"
        : scenarioId === "new-launch"
          ? "新品上市强调 JTBD 与评测内容；先信任再转化。"
          : "日常投放强调复购与组合包；内容长期主义。";

  return { ...base, creator, scenarioExtra };
}

function $(selector) {
  return document.querySelector(selector);
}
function $all(selector) {
  return Array.from(document.querySelectorAll(selector));
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function clamp01(x) {
  return Math.max(0, Math.min(1, x));
}

function formatUsd(n) {
  const v = Math.round(Number(n) || 0);
  return `$${v.toLocaleString("en-US")}`;
}

function setSplit(perfShare) {
  const p = clamp01(perfShare);
  state.performanceShare = p;
  state.brandShare = clamp01(1 - p);
}

function getActiveCase() {
  return CASES.find((c) => c.id === state.caseId) || CASES[0];
}
function getActiveScenarioId() {
  return getActiveCase().scenarioId;
}

function addLog(tag, message) {
  const time = new Date().toLocaleTimeString("zh-CN", { hour12: false });
  consoleLogs.unshift({ time, tag, message });
  consoleLogs = consoleLogs.slice(0, 30);
  renderConsole();
}

function pingTab(tabId) {
  const btn = document.querySelector(`.tab[data-tab="${tabId}"]`);
  if (!btn) return;
  btn.classList.add("ping");
  setTimeout(() => btn.classList.remove("ping"), 900);
}

function renderConsole() {
  const container = $("#panel-console");
  if (!container) return;
  container.innerHTML = `
    <div class="console">
      <div class="console-head">
        <div>
          <h2 class="console-title">AI 决策日志（演示）</h2>
          <p class="console-subtitle">每运行一个步骤，系统会记录输入、判断依据与输出摘要。</p>
        </div>
        <div class="section-badges">
          <span class="ai-chip secondary">Observability</span>
        </div>
      </div>
      <div class="console-box">
        ${
          consoleLogs.length
            ? consoleLogs
                .map(
                  (l) => `
          <div class="console-line"><span class="console-time">[${escapeHtml(
            l.time
          )}]</span> <span class="console-tag">${escapeHtml(l.tag)}</span> ${escapeHtml(
                    l.message
                  )}</div>
        `
                )
                .join("")
            : `<div class="console-line"><span class="console-time">[--:--:--]</span> <span class="console-tag">READY</span> 选择一个案例并运行步骤开始演示。</div>`
        }
      </div>
    </div>
  `;
}

function renderCaseOptions() {
  const container = $("#case-options");
  container.innerHTML = "";
  CASES.forEach((c) => {
    const row = document.createElement("div");
    row.className = "option-row" + (c.id === state.caseId ? " selected" : "");
    row.innerHTML = `
      <div class="option-main">
        <div class="option-label">${escapeHtml(c.name)}</div>
        <div class="option-desc">${escapeHtml(c.product)} · ${escapeHtml(c.audience)}</div>
        <div class="chips-line">
          <span class="chip primary">${escapeHtml(c.scenarioId)}</span>
          <span class="chip">预算 ${escapeHtml(formatUsd(c.budgetUsd))}</span>
          <span class="chip emphasis">${escapeHtml(c.markets.join(" / "))}</span>
        </div>
      </div>
    `;
    row.addEventListener("click", () => {
      state.caseId = c.id;
      state.budgetUsd = c.budgetUsd;
      state.markets = [...c.markets];
      const rec = RECOMMENDATIONS[c.scenarioId];
      state.selectedChannels = new Set(rec ? rec.channels : []);
      setSplit(rec ? rec.split.performance : 0.6);
      state.platformWeights = {}; // 切换案例时重置为默认权重，避免“残留配置”影响演示
      state.optimizationObjective = "balanced";
      addLog("CASE", `加载案例：${c.name}（${c.scenarioId}）`);
      renderCaseOptions();
      renderWorkflow();
      renderStepControls();
      renderPlan();
    });
    container.appendChild(row);
  });
}

function renderWorkflow() {
  const container = $("#workflow-steps");
  container.innerHTML = "";
  const current = WORKFLOW_STEPS.find((s) => s.id === state.stepId) || WORKFLOW_STEPS[0];
  const hintEl = $("#step-hint");
  if (hintEl && current) {
    hintEl.textContent = `当前步骤：${current.title} · ${current.desc}`;
  }

  WORKFLOW_STEPS.forEach((s, idx) => {
    const div = document.createElement("div");
    div.className = "step" + (s.id === state.stepId ? " active" : "");
    div.innerHTML = `
      <div class="step-index">${idx + 1}</div>
      <div>
        <div class="step-title">${escapeHtml(s.title)}</div>
        <div class="step-desc">${escapeHtml(s.desc)}</div>
      </div>
    `;
    div.addEventListener("click", () => {
      state.stepId = s.id;
      renderWorkflow();
      renderStepControls();
      const el = $("#" + s.focusPanelId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      addLog("STEP", `切换步骤：${s.title}`);
    });
    container.appendChild(div);
  });
}

function renderChannelPicker(targetElId) {
  const container = $("#" + targetElId);
  if (!container) return;
  container.innerHTML = "";
  CHANNEL_GROUPS.forEach((group) => {
    const wrapper = document.createElement("div");
    wrapper.className = "channel-group";
    wrapper.innerHTML = `
      <div class="channel-group-title">
        <span>${escapeHtml(group.label)}</span>
        <span>${escapeHtml(group.hint)}</span>
      </div>
      <div class="channel-list">
        ${group.channels
          .map((ch) => {
            const isSelected = state.selectedChannels.has(ch);
            return `
              <button class="channel-pill${isSelected ? " selected" : ""}" data-channel="${escapeHtml(
                ch
              )}">
                <span class="dot"></span>
                <span>${escapeHtml(ch)}</span>
              </button>
            `;
          })
          .join("")}
      </div>
    `;
    container.appendChild(wrapper);
  });

  $all(`#${targetElId} .channel-pill`).forEach((btn) => {
    btn.addEventListener("click", () => {
      const ch = btn.dataset.channel;
      if (state.selectedChannels.has(ch)) state.selectedChannels.delete(ch);
      else state.selectedChannels.add(ch);
      renderChannelPicker(targetElId);
      renderPlan();
    });
  });
}

function renderStepControls() {
  const container = $("#step-controls");
  const c = getActiveCase();
  const scenarioId = getActiveScenarioId();
  const scenario = SCENARIOS.find((s) => s.id === scenarioId);
  container.innerHTML = "";

  if (state.stepId === "brief") {
    container.innerHTML = `
      <div class="control-row">
        <div class="control">
          <label><span>产品/行业</span><span class="mono">${escapeHtml(c.product)}</span></label>
          <small>系统将基于产品类型选择更匹配的渠道与创意表达。</small>
        </div>
        <div class="control">
          <label><span>目标人群</span><span class="mono">${escapeHtml(c.audience)}</span></label>
          <small>用于受众策略：兴趣/Lookalike/关键词意图/社区人群等。</small>
        </div>
        <div class="control">
          <label><span>关键约束</span><span class="mono">${escapeHtml(c.constraints.length)} 项</span></label>
          <small>${escapeHtml(c.constraints.join("；"))}</small>
        </div>
        <div class="control">
          <label><span>投放需求类型</span><span class="mono">${escapeHtml(
            scenario ? scenario.short : scenarioId
          )}</span></label>
          <small>对应招标：投放需求类型（大促/品牌事件/新品上市/日常/IMC）。</small>
        </div>
      </div>
    `;
    return;
  }

  if (state.stepId === "objective") {
    container.innerHTML = `
      <div class="control-row">
        <div class="control">
          <label><span>预算（USD）</span><span class="mono">${escapeHtml(formatUsd(state.budgetUsd))}</span></label>
          <input id="budget" type="range" min="20000" max="800000" step="5000" value="${escapeHtml(
            state.budgetUsd
          )}" />
          <small>演示：预算改变会影响系统对“平台覆盖 vs 转化收口”的建议。</small>
        </div>
        <div class="control">
          <label><span>效果占比</span><span class="mono">${escapeHtml(
            Math.round(state.performanceShare * 100)
          )}%</span></label>
          <input id="split" type="range" min="10" max="90" step="1" value="${escapeHtml(
            Math.round(state.performanceShare * 100)
          )}" />
          <small>品牌占比将自动补齐到 100%。</small>
        </div>
        <div class="control">
          <label><span>投放市场</span><span class="mono">${escapeHtml(state.markets.join(" / "))}</span></label>
          <select id="markets">
            <option value="US,CA"${state.markets.join(",") === "US,CA" ? " selected" : ""}>US / CA</option>
            <option value="US,UK,AU"${state.markets.join(",") === "US,UK,AU" ? " selected" : ""}>US / UK / AU</option>
            <option value="Global"${state.markets.join(",") === "Global" ? " selected" : ""}>Global</option>
            <option value="RU"${state.markets.join(",") === "RU" ? " selected" : ""}>RU（示例：Yandex）</option>
            <option value="KR"${state.markets.join(",") === "KR" ? " selected" : ""}>KR（示例：Naver）</option>
          </select>
          <small>不同市场会影响区域媒介（Yandex/Naver/Yahoo）启用策略。</small>
        </div>
      </div>
    `;

    $("#budget").addEventListener("input", (e) => {
      state.budgetUsd = Number(e.target.value);
      addLog("INPUT", `预算调整为 ${formatUsd(state.budgetUsd)}`);
      renderStepControls();
      renderPlan();
    });
    $("#split").addEventListener("input", (e) => {
      setSplit(Number(e.target.value) / 100);
      addLog(
        "INPUT",
        `资源比例调整：效果 ${Math.round(state.performanceShare * 100)}% / 品牌 ${Math.round(
          state.brandShare * 100
        )}%`
      );
      renderStepControls();
      renderPlan();
    });
    $("#markets").addEventListener("change", (e) => {
      const v = String(e.target.value);
      state.markets = v.includes(",") ? v.split(",") : [v];
      addLog("INPUT", `市场切换为 ${state.markets.join(" / ")}`);
      renderStepControls();
      renderPlan();
    });
    return;
  }

  if (state.stepId === "media") {
    const list = Array.from(state.selectedChannels);
    // 如果用户切换了优化目标但还没应用权重，这里依然展示当前权重；用按钮一键应用。
    const weights = getEffectiveWeights(list, scenarioId);
    const sum = Object.values(weights).reduce((a, b) => a + b, 0) || 1;
    const budgetMap = computePlatformBudget(state.budgetUsd, list, rec, scenarioId);
    container.innerHTML = `
      <div class="control-row">
        <div class="control">
          <label><span>媒体选择（点击开关）</span><span class="mono">${escapeHtml(
            state.selectedChannels.size
          )} 个</span></label>
          <small>演示：平台开关会立刻影响右侧“媒介计划”输出。</small>
          <div id="channel-picker" style="margin-top:8px;"></div>
          <div style="margin-top:8px; display:flex; gap:8px;">
            <button id="btn-rec" class="btn secondary small">一键推荐组合</button>
            <button id="btn-clear" class="btn secondary small">清空</button>
          </div>
        </div>
        <div class="control">
          <label><span>预算分配引擎（权重 → 预算）</span><span class="mono">Auto-normalize</span></label>
          <small>选择优化目标可一键生成权重建议；也可手动拖动微调，右侧预估将实时联动。</small>
          <div style="margin-top:8px;">
            <label style="display:block; font-size:11px; color: var(--text-soft);">优化目标</label>
            <select id="objective">
              ${OBJECTIVES.map(
                (o) =>
                  `<option value="${escapeHtml(o.id)}"${
                    state.optimizationObjective === o.id ? " selected" : ""
                  }>${escapeHtml(o.label)} · ${escapeHtml(o.desc)}</option>`
              ).join("")}
            </select>
          </div>
          <div class="weights">
            ${
              list.length
                ? list
                    .map((p) => {
                      const w = weights[p] ?? 10;
                      const share = w / sum;
                      const b = budgetMap[p] ?? 0;
                      return `
                        <div class="weight-row">
                          <div class="weight-top">
                            <div class="weight-name"><span class="dot" style="background:rgba(59,130,246,0.9)"></span> ${escapeHtml(
                              p
                            )}</div>
                            <div class="weight-meta">${escapeHtml(Math.round(share * 100))}% · ${escapeHtml(
                              formatUsd(b)
                            )}</div>
                          </div>
                          <input type="range" min="0" max="100" step="1" value="${escapeHtml(
                            Math.round(w)
                          )}" data-weight-platform="${escapeHtml(p)}" />
                          <div class="weight-foot">
                            <span class="mini-pill primary">权重 ${escapeHtml(Math.round(w))}</span>
                            <span class="mini-pill good">预算 ${escapeHtml(formatUsd(b))}</span>
                          </div>
                        </div>
                      `;
                    })
                    .join("")
                : `<div class="muted">先选择媒体平台，才能进行权重分配。</div>`
            }
          </div>
          <div style="margin-top:8px; display:flex; gap:8px;">
            <button id="btn-apply-objective" class="btn secondary small">应用 AI 优化建议</button>
            <button id="btn-reset-weights" class="btn secondary small">恢复默认权重</button>
          </div>
        </div>
      </div>
    `;
    renderChannelPicker("channel-picker");
    $("#btn-rec").addEventListener("click", () => {
      const rec = RECOMMENDATIONS[scenarioId];
      state.selectedChannels = new Set(rec ? rec.channels : []);
      state.platformWeights = {};
      addLog("AI", `应用推荐媒体组合：${rec ? rec.channels.join(" · ") : "（无）"}`);
      renderStepControls();
      renderPlan();
    });
    $("#btn-clear").addEventListener("click", () => {
      state.selectedChannels = new Set();
      addLog("INPUT", "清空媒体选择");
      renderStepControls();
      renderPlan();
    });

    // 权重滑条绑定
    $all('[data-weight-platform]').forEach((el) => {
      el.addEventListener("input", (e) => {
        const p = String(e.target.getAttribute("data-weight-platform"));
        const v = Number(e.target.value);
        state.platformWeights[p] = v;
        renderStepControls();
        renderPlan();
      });
    });

    const objSel = $("#objective");
    if (objSel) {
      objSel.addEventListener("change", (e) => {
        state.optimizationObjective = String(e.target.value);
        const obj = OBJECTIVES.find((o) => o.id === state.optimizationObjective);
        addLog("INPUT", `切换优化目标：${obj ? obj.label : state.optimizationObjective}`);

        // 同步应用一版 AI 权重建议，让右侧数据即时联动
        const curList = Array.from(state.selectedChannels);
        if (curList.length) {
          applySuggestedWeights({
            list: curList,
            scenarioId,
            objectiveId: state.optimizationObjective,
            reasonTag: "AI",
          });
        }

        renderStepControls();
        renderPlan();
      });
    }

    const btnApply = $("#btn-apply-objective");
    if (btnApply) {
      btnApply.addEventListener("click", () => {
        const curList = Array.from(state.selectedChannels);
        if (!curList.length) return;
        applySuggestedWeights({
          list: curList,
          scenarioId,
          objectiveId: state.optimizationObjective,
          reasonTag: "AI",
        });
        renderStepControls();
        renderPlan();
      });
    }

    const btnReset = $("#btn-reset-weights");
    if (btnReset) {
      btnReset.addEventListener("click", () => {
        state.platformWeights = {};
        addLog("INPUT", "恢复默认权重（按场景）");
        renderStepControls();
        renderPlan();
      });
    }
    return;
  }

  if (state.stepId === "tracking") {
    container.innerHTML = `
      <div class="control-row">
        <div class="control">
          <label><span>归因窗口</span><span class="mono">${escapeHtml(state.attributionWindow)}</span></label>
          <select id="attr">
            <option value="7d_click_1d_view"${
              state.attributionWindow === "7d_click_1d_view" ? " selected" : ""
            }>7d click / 1d view（常见）</option>
            <option value="1d_click"${
              state.attributionWindow === "1d_click" ? " selected" : ""
            }>1d click（更保守）</option>
            <option value="28d_click"${
              state.attributionWindow === "28d_click" ? " selected" : ""
            }>28d click（长决策）</option>
          </select>
          <small>演示：不同归因设置会改变“数据 & 追踪”的说明文本。</small>
        </div>
        <div class="control">
          <label><span>服务端转化（CAPI/Enhanced Conversions）</span><span class="mono">${escapeHtml(
            state.serverSideConv ? "ON" : "OFF"
          )}</span></label>
          <select id="ssc">
            <option value="on"${state.serverSideConv ? " selected" : ""}>ON</option>
            <option value="off"${!state.serverSideConv ? " selected" : ""}>OFF</option>
          </select>
          <small>用于解决 iOS/浏览器限制下的转化丢失与对账问题。</small>
        </div>
        <div class="control">
          <label><span>UTM 模板（Tracking Spec）</span><span class="mono">utm_*</span></label>
          <small>用于统一跨平台的链接标记，方便对账与归因分析。</small>
          <input id="utm-source" type="text" placeholder="utm_source" value="${escapeHtml(
            state.utmSource
          )}" />
          <input id="utm-medium" type="text" placeholder="utm_medium" value="${escapeHtml(
            state.utmMedium
          )}" />
          <input id="utm-campaign" type="text" placeholder="utm_campaign" value="${escapeHtml(
            state.utmCampaign
          )}" />
          <input id="utm-content" type="text" placeholder="utm_content" value="${escapeHtml(
            state.utmContent
          )}" />
          <input id="utm-term" type="text" placeholder="utm_term（可选）" value="${escapeHtml(
            state.utmTerm
          )}" />
          <div style="margin-top:6px; display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <span class="muted" style="font-size:10px;">示例落地页：</span>
            <button id="btn-copy-utm" class="btn-ghost">复制示例链接</button>
          </div>
          <div class="utm-preview" id="utm-preview"></div>
        </div>
      </div>
    `;
    const baseUrl = "https://example.com/landing";
    function renderUtmPreview() {
      const params = [
        ["utm_source", state.utmSource],
        ["utm_medium", state.utmMedium],
        ["utm_campaign", state.utmCampaign],
        ["utm_content", state.utmContent],
        ["utm_term", state.utmTerm],
      ]
        .filter(([, v]) => v && v.trim())
        .map(([k, v]) => `${k}=${encodeURIComponent(v.trim())}`)
        .join("&");
      const url = params ? `${baseUrl}?${params}` : baseUrl;
      const el = $("#utm-preview");
      if (el) el.textContent = url;
      return url;
    }

    $("#attr").addEventListener("change", (e) => {
      state.attributionWindow = String(e.target.value);
      addLog("INPUT", `归因窗口设置为 ${state.attributionWindow}`);
      renderStepControls();
      renderPlan();
    });
    $("#ssc").addEventListener("change", (e) => {
      state.serverSideConv = String(e.target.value) === "on";
      addLog("INPUT", `服务端转化 ${state.serverSideConv ? "开启" : "关闭"}`);
      renderStepControls();
      renderPlan();
    });
    ["source", "medium", "campaign", "content", "term"].forEach((key) => {
      const el = $(`#utm-${key}`);
      if (!el) return;
      el.addEventListener("input", (e) => {
        const v = String(e.target.value);
        if (key === "source") state.utmSource = v;
        if (key === "medium") state.utmMedium = v;
        if (key === "campaign") state.utmCampaign = v;
        if (key === "content") state.utmContent = v;
        if (key === "term") state.utmTerm = v;
        renderUtmPreview();
      });
    });

    renderUtmPreview();

    const btnCopyUtm = $("#btn-copy-utm");
    if (btnCopyUtm) {
      btnCopyUtm.addEventListener("click", async () => {
        const url = renderUtmPreview();
        try {
          await navigator.clipboard.writeText(url);
          btnCopyUtm.textContent = "已复制";
          setTimeout(() => (btnCopyUtm.textContent = "复制示例链接"), 1200);
        } catch {
          window.prompt("复制下面的示例链接：", url);
        }
        addLog("AI", "已生成并复制 UTM 示例链接（用于 Tracking Spec）");
      });
    }
    return;
  }

  if (state.stepId === "creative") {
    const scenarioId = getActiveScenarioId();
    container.innerHTML = `
      <div class="control-row">
        <div class="control">
          <label><span>创意角度</span><span class="mono">${escapeHtml(state.creativeAngle)}</span></label>
          <select id="angle">
            <option value="performance"${state.creativeAngle === "performance" ? " selected" : ""}>性能/利益点</option>
            <option value="proof"${state.creativeAngle === "proof" ? " selected" : ""}>证据链/评测</option>
            <option value="lifestyle"${state.creativeAngle === "lifestyle" ? " selected" : ""}>生活方式/情绪</option>
            <option value="comparison"${state.creativeAngle === "comparison" ? " selected" : ""}>竞品对比</option>
          </select>
          <small>切换角度会改变右侧“创意与内容”的素材结构与平台建议。</small>
        </div>
        <div class="control">
          <label><span>达人组合</span><span class="mono">${escapeHtml(state.creatorMix)}</span></label>
          <select id="mix">
            <option value="head"${state.creatorMix === "head" ? " selected" : ""}>头部 KOL（背书）</option>
            <option value="mid"${state.creatorMix === "mid" ? " selected" : ""}>中腰部（规模化测试）</option>
            <option value="longtail"${state.creatorMix === "longtail" ? " selected" : ""}>长尾 KOC（口碑资产）</option>
          </select>
          <small>会影响平台建议里的“选什么达人/怎么合作/交付什么内容”。</small>
        </div>
        <div class="control">
          <label><span>内容节奏（每周）</span><span class="mono">${escapeHtml(state.contentCadence)} 条</span></label>
          <input id="cadence" type="range" min="1" max="14" step="1" value="${escapeHtml(
            state.contentCadence
          )}" />
          <small>节奏越高越偏快速测试迭代；节奏越低越偏精品资产沉淀。</small>
        </div>
        <div class="control">
          <label><span>一键方案</span><span class="mono">AI Creative Recipe</span></label>
          <small>根据“场景+优化目标”一键给出推荐的创意角度与达人组合。</small>
          <div style="margin-top:8px; display:flex; gap:8px;">
            <button id="btn-creative-ai" class="btn secondary small">应用 AI 创意建议</button>
          </div>
        </div>
      </div>
    `;

    $("#angle").addEventListener("change", (e) => {
      state.creativeAngle = String(e.target.value);
      addLog("INPUT", `创意角度切换：${state.creativeAngle}`);
      renderStepControls();
      renderPlan();
    });
    $("#mix").addEventListener("change", (e) => {
      state.creatorMix = String(e.target.value);
      addLog("INPUT", `达人组合切换：${state.creatorMix}`);
      renderStepControls();
      renderPlan();
    });
    $("#cadence").addEventListener("input", (e) => {
      state.contentCadence = Number(e.target.value);
      addLog("INPUT", `内容节奏：每周 ${state.contentCadence} 条`);
      renderStepControls();
      renderPlan();
    });
    $("#btn-creative-ai").addEventListener("click", () => {
      const obj = state.optimizationObjective;
      if (obj === "reach_max") {
        state.creativeAngle = "lifestyle";
        state.creatorMix = "head";
        state.contentCadence = Math.max(state.contentCadence, 6);
      } else if (obj === "roas_max") {
        state.creativeAngle = "comparison";
        state.creatorMix = "mid";
        state.contentCadence = Math.max(state.contentCadence, 5);
      } else if (obj === "cpa_min") {
        state.creativeAngle = "proof";
        state.creatorMix = "longtail";
        state.contentCadence = Math.max(state.contentCadence, 7);
      } else {
        state.creativeAngle = scenarioId === "brand-event" ? "lifestyle" : "performance";
        state.creatorMix = "mid";
      }
      addLog(
        "AI",
        `应用创意建议：角度=${state.creativeAngle}，达人=${state.creatorMix}，节奏=${state.contentCadence}/周`
      );
      renderStepControls();
      renderPlan();
    });
    return;
  }

  if (state.stepId === "output") {
    container.innerHTML = `
      <div class="control-row">
        <div class="control">
          <label><span>输出与交付</span><span class="mono">Deliverables</span></label>
          <small>点击按钮会记录“已生成交付物”，用于演示系统交付能力。</small>
          <div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap;">
            <button id="btn-deck" class="btn secondary small">生成投放 Deck（摘要）</button>
            <button id="btn-brief" class="btn secondary small">生成创意 Brief</button>
            <button id="btn-tracking" class="btn secondary small">导出 Tracking Spec</button>
          </div>
        </div>
      </div>
    `;
    $("#btn-deck").addEventListener("click", () => addLog("AI", "已生成投放 Deck（摘要版）"));
    $("#btn-brief").addEventListener("click", () => addLog("AI", "已生成创意 Brief（平台拆解+素材清单）"));
    $("#btn-tracking").addEventListener("click", () => addLog("AI", "已导出 Tracking Spec（GA4/GTM/像素/事件/UTM）"));
    return;
  }

  container.innerHTML = `
    <div class="control-row">
      <div class="control">
        <label><span>演示提示</span><span class="mono">可直接运行当前步骤</span></label>
        <small>点击下方“运行当前步骤（AI）”，右侧将更新并写入决策日志。</small>
      </div>
    </div>
  `;
}

async function runCurrentStep() {
  const step = WORKFLOW_STEPS.find((s) => s.id === state.stepId) || WORKFLOW_STEPS[0];
  const c = getActiveCase();
  const scenarioId = getActiveScenarioId();
  const btn = $("#btn-run-step");

  if (btn) {
    btn.classList.add("pulse");
    btn.textContent = "运行中…（模拟推理）";
  }

  addLog("RUN", `执行步骤：${step.title}（案例：${c.name}）`);
  await new Promise((r) => setTimeout(r, 520));

  if (step.id === "objective") {
    addLog(
      "AI",
      `资源比例：效果 ${Math.round(state.performanceShare * 100)}% / 品牌 ${Math.round(
        state.brandShare * 100
      )}%；预算：${formatUsd(state.budgetUsd)}；市场：${state.markets.join(" / ")}`
    );
    pingTab("overview");
  } else if (step.id === "media") {
    const rec = RECOMMENDATIONS[scenarioId];
    const obj = OBJECTIVES.find((o) => o.id === state.optimizationObjective);
    addLog(
      "AI",
      `媒体组合：${Array.from(state.selectedChannels).join(" · ") || "（空）"}；优化目标：${
        obj ? obj.label : state.optimizationObjective
      }；推荐对照：${rec ? rec.channels.join(" · ") : "（无）"}`
    );
    pingTab("media");
  } else if (step.id === "tracking") {
    addLog(
      "AI",
      `追踪：${state.attributionWindow}；服务端转化：${
        state.serverSideConv ? "开启" : "关闭"
      }；建议：GA4+GTM+像素+对账`
    );
    pingTab("data");
  } else if (step.id === "creative") {
    addLog("AI", "创意：AIDA+PAS；心理模型：损失厌恶/社会证明/默认效应；输出跨平台素材拆解。");
    pingTab("creative");
  } else if (step.id === "brief") {
    addLog("AI", `已解析约束：${c.constraints.join("；")}；产品：${c.product}`);
    pingTab("overview");
  } else if (step.id === "output") {
    addLog("AI", "已生成全量投放报告（策略/媒介/创意/节奏/指标/追踪），可复制摘要。");
    pingTab("metrics");
  }

  lastGeneratedAt = new Date();
  renderPlan();

  if (btn) {
    btn.classList.remove("pulse");
    btn.textContent = "运行当前步骤（AI）";
  }
}

function buildReportSummaryText({ scenario, plan, rec }) {
  const c = getActiveCase();
  const lines = [];
  lines.push(`【案例】${c.name}`);
  lines.push(`【场景】${scenario.label}`);
  lines.push(`【目标】${plan.overview.objective}`);
  lines.push(`【预算】${formatUsd(state.budgetUsd)}；【市场】${state.markets.join(" / ")}`);
  lines.push(
    `【资源比例】效果约 ${Math.round(state.performanceShare * 100)}% / 品牌约 ${Math.round(
      state.brandShare * 100
    )}%`
  );
  if (rec) lines.push(`【推荐媒体】${rec.channels.join("、")}`);
  lines.push("【策略要点】");
  plan.overview.strategyPoints.forEach((p) => lines.push(`- ${p}`));
  lines.push("【关键指标】");
  plan.metrics.kpis.forEach((k) => lines.push(`- ${k.label}: ${k.value}（${k.note}）`));
  return lines.join("\n");
}

function renderPlan() {
  const c = getActiveCase();
  const scenarioId = getActiveScenarioId();
  const scenario = SCENARIOS.find((s) => s.id === scenarioId);
  const plan = MOCK_PLANS[scenarioId];
  const rec = RECOMMENDATIONS[scenarioId];

  if (!scenario || !plan) return;

  const now = new Date();
  if (!lastGeneratedAt) lastGeneratedAt = now;

   // 汇总预估（用于 Summary Strip / 总览 / 指标）
  const selectedList = Array.from(state.selectedChannels);
  const agg = computeAggregateForecast({
    scenarioId,
    selectedList,
    rec,
    budgetUsd: state.budgetUsd,
    aovUsd: c.aovUsd || 499,
  });
  const aggConf = confidenceLabel(agg.confidence);
  const health = computeHealth({ agg, c });

  // 顶部 Summary Strip
  const summary = $("#summary-strip");
  if (summary) {
    const mainChannels = (selectedList.length ? selectedList : rec ? rec.channels : []).slice(0, 3);
    summary.innerHTML = `
      <div class="summary-item">
        <div class="summary-label">总预算（USD）</div>
        <div class="summary-value">${escapeHtml(formatUsd(state.budgetUsd))}</div>
        <div class="summary-trend">主要市场：${escapeHtml(state.markets.join(" / "))}</div>
      </div>
      <div class="summary-item">
        <div class="summary-label">预估 ROAS</div>
        <div class="summary-value">${escapeHtml(agg.roas.toFixed(2))}x</div>
        <div class="summary-trend">目标 ${escapeHtml(
          (c.targetRoas || 2).toFixed(1)
        )}x · 置信度 ${aggConf.label}</div>
      </div>
      <div class="summary-item">
        <div class="summary-label">方案健康度</div>
        <div class="summary-value">${escapeHtml(String(health.score))}/100</div>
        <div class="summary-trend">风险水平：${escapeHtml(health.band)}</div>
      </div>
      <div class="summary-item">
        <div class="summary-label">主战场渠道</div>
        <div class="summary-value">${escapeHtml(mainChannels.join(" · ") || "待选择")}</div>
        <div class="summary-trend">优化目标：${escapeHtml(state.optimizationObjective)}</div>
      </div>
    `;
  }

  $("#panel-overview").innerHTML = `
    <div class="section-head">
      <div>
        <h2 class="section-title">方案总览</h2>
        <p class="section-note">${escapeHtml(plan.overview.title)} · ${escapeHtml(plan.overview.objective)}</p>
      </div>
      <div class="section-badges">
        <span class="ai-chip">AI 场景推理引擎 · v1.0</span>
        <span class="ai-chip secondary">Marketing Mode Knowledge</span>
      </div>
    </div>
    <div class="ai-meta">
      <div class="ai-meta-left">
        <span class="pill brand">${escapeHtml(scenario.short)}</span>
        <span class="pill positive">效果类约 ${Math.round(state.performanceShare * 100)}%</span>
        <span class="pill">品牌类约 ${Math.round(state.brandShare * 100)}%</span>
      </div>
      <div class="ai-meta-right">最近生成时间：${lastGeneratedAt.toLocaleTimeString("zh-CN", { hour12: false })}</div>
    </div>
    <div class="pill-row">
      <span class="pill warning">案例：${escapeHtml(c.name)}</span>
      <span class="pill">预算：${escapeHtml(formatUsd(state.budgetUsd))}</span>
      <span class="pill">市场：${escapeHtml(state.markets.join(" / "))}</span>
      <span class="pill">约束：${escapeHtml(c.constraints.length)} 项</span>
    </div>
    <div class="panel-block" style="margin-top:8px;">
      <h3>核心策略要点</h3>
      <ul>${plan.overview.strategyPoints.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul>
    </div>
    ${
      health.risks.length
        ? `
    <div class="panel-block" style="margin-top:8px;">
      <h3>AI 风险提示</h3>
      <ul>
        ${health.risks.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
      </ul>
    </div>
    `
        : ""
    }
    ${
      (() => {
        return `
          <div class="forecast" style="margin-top:10px;">
            <div class="forecast-head">
              <div>
                <h4 class="forecast-title">整体目标效果预估（汇总）</h4>
                <p class="forecast-sub">基于当前媒体组合与预算分配的跨平台汇总预估。</p>
              </div>
              <span class="confidence ${aggConf.cls}">置信度 ${aggConf.label}</span>
            </div>
            <div class="forecast-grid">
              <div class="forecast-kpi"><div class="label">曝光</div><div class="value">${escapeHtml(
                fmtCompact(agg.impressions)
              )}</div><div class="note">CTR ${escapeHtml(fmtPct(agg.ctr))}</div></div>
              <div class="forecast-kpi"><div class="label">点击</div><div class="value">${escapeHtml(
                fmtCompact(agg.clicks)
              )}</div><div class="note">CVR ${escapeHtml(fmtPct(agg.cvr))}</div></div>
              <div class="forecast-kpi"><div class="label">转化</div><div class="value">${escapeHtml(
                fmtCompact(agg.conversions)
              )}</div><div class="note">CPA ${escapeHtml(
                isFinite(agg.cpa) ? `$${Math.round(agg.cpa)}` : "—"
              )}</div></div>
              <div class="forecast-kpi"><div class="label">收入</div><div class="value">${escapeHtml(
                formatUsd(agg.revenue)
              )}</div><div class="note">客单价 $${escapeHtml(c.aovUsd)}</div></div>
              <div class="forecast-kpi"><div class="label">ROAS</div><div class="value">${escapeHtml(
                agg.roas.toFixed(2)
              )}x</div><div class="note">目标 ${escapeHtml(
                (c.targetRoas || 2).toFixed(1)
              )}x</div></div>
              <div class="forecast-kpi"><div class="label">归因</div><div class="value">${escapeHtml(
                state.attributionWindow
              )}</div><div class="note">${escapeHtml(state.serverSideConv ? "含服务端转化" : "仅像素")}</div></div>
            </div>
          </div>
        `;
      })()
    }
    <div class="ai-json">
      <span class="ai-json-comment">// AI 场景配置（示例）</span><br />
      <span class="ai-json-key">case</span>: <span class="ai-json-string">"${escapeHtml(c.id)}"</span>,<br />
      <span class="ai-json-key">scenario</span>: <span class="ai-json-string">"${escapeHtml(scenario.id)}"</span>,<br />
      <span class="ai-json-key">markets</span>: [${state.markets
        .map((m) => `<span class="ai-json-string">"${escapeHtml(m)}"</span>`)
        .join(", ")}],<br />
      <span class="ai-json-key">budgetUsd</span>: <span class="ai-json-number">${escapeHtml(
        state.budgetUsd
      )}</span>,<br />
      <span class="ai-json-key">split</span>: { <span class="ai-json-key">performance</span>: <span class="ai-json-number">${Math.round(
        state.performanceShare * 100
      )}</span>, <span class="ai-json-key">brand</span>: <span class="ai-json-number">${Math.round(
        state.brandShare * 100
      )}</span> }
    </div>
  `;

  const budgetByPlatform = computePlatformBudget(state.budgetUsd, selectedList, rec, scenarioId);
  $("#panel-media").innerHTML = `
    <div class="section-head">
      <div>
        <h2 class="section-title">媒介计划（平台/资源/预算）</h2>
        <p class="section-note">覆盖主流媒介、区域媒介、程序化、新兴媒介，并按效果/品牌资源类型拆分。</p>
      </div>
      <div class="section-badges">
        <span class="ai-chip secondary">预算引擎：目标约束 + 置信度</span>
      </div>
    </div>
    <div class="pill-row">
      <span class="pill positive">已选择媒体：${escapeHtml(selectedList.join(" · ") || "（空）")}</span>
      <span class="pill">推荐媒体：${escapeHtml(rec ? rec.channels.join(" · ") : "（无）")}</span>
      <span class="pill">预算：${escapeHtml(formatUsd(state.budgetUsd))}</span>
    </div>
    ${
      rec
        ? `
      <div class="ai-score-grid">
        ${[
          ["效果匹配度", rec.aiScores.performanceFit],
          ["品牌匹配度", rec.aiScores.brandFit],
          ["数据置信度", rec.aiScores.dataConfidence],
        ]
          .map(
            ([name, v]) => `
          <div class="ai-score-card">
            <div class="ai-score-name">${escapeHtml(name)}</div>
            <div class="ai-score-bar"><div class="ai-score-fill" style="width:${Math.round(
              v * 100
            )}%;"></div></div>
            <div class="ai-score-value">${Math.round(v * 100)} / 100</div>
          </div>
        `
          )
          .join("")}
      </div>
    `
        : ""
    }
    <table class="media-table">
      <thead><tr><th>媒体/平台</th><th>角色定位</th><th>资源类型</th><th>预算占比</th></tr></thead>
      <tbody>
        ${plan.mediaRows
          .map(
            (r) => `
          <tr>
            <td>${escapeHtml(r.channel)}</td>
            <td>${escapeHtml(r.role)}</td>
            <td>${
              r.type === "效果"
                ? '<span class="tag effect">效果类</span>'
                : r.type === "品牌"
                  ? '<span class="tag brand">品牌类</span>'
                  : '<span class="tag effect">效果</span> + <span class="tag brand">品牌</span>'
            }</td>
            <td>${escapeHtml(r.budget)}</td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>
    <div class="divider"></div>
    <div class="panel-block">
      <h3>平台级执行细节（按媒体拆解）</h3>
      <p class="panel-subtitle">以下为当前媒体组合在各平台上的具体动作、关键指标、达人选择与竞品对标。</p>
      <div class="two-cols">
        ${(
          selectedList.length ? selectedList : rec ? rec.channels : []
        )
          .filter((v, idx, arr) => arr.indexOf(v) === idx)
          .map((ch) => {
            const guide = PLATFORM_GUIDES[ch];
            const platformBudget = budgetByPlatform[ch] ?? 0;
            const forecast = computeForecast({
              platform: ch,
              budgetUsd: platformBudget,
              aovUsd: c.aovUsd || 499,
            });
            const confClass =
              !forecast
                ? "low"
                : forecast.confidence >= 0.82
                  ? ""
                  : forecast.confidence >= 0.7
                    ? "med"
                    : "low";
            const confLabel =
              !forecast
                ? "N/A"
                : forecast.confidence >= 0.82
                  ? "高"
                  : forecast.confidence >= 0.7
                    ? "中"
                    : "低";
            if (!guide) {
              return `
                <div class="panel-block">
                  <h3>${escapeHtml(ch)}</h3>
                  ${
                    forecast
                      ? `
                  <div class="forecast">
                    <div class="forecast-head">
                      <div>
                        <h4 class="forecast-title">目标效果预估</h4>
                        <p class="forecast-sub">预算 ${escapeHtml(formatUsd(platformBudget))} · 客单价 $${escapeHtml(
                          c.aovUsd
                        )}</p>
                      </div>
                      <span class="confidence ${confClass}">置信度 ${confLabel}</span>
                    </div>
                    <div class="forecast-grid">
                      <div class="forecast-kpi"><div class="label">曝光</div><div class="value">${escapeHtml(
                        fmtCompact(forecast.impressions)
                      )}</div><div class="note">CTR ${escapeHtml(fmtPct(forecast.ctr))}</div></div>
                      <div class="forecast-kpi"><div class="label">点击</div><div class="value">${escapeHtml(
                        fmtCompact(forecast.clicks)
                      )}</div><div class="note">CVR ${escapeHtml(fmtPct(forecast.cvr))}</div></div>
                      <div class="forecast-kpi"><div class="label">转化</div><div class="value">${escapeHtml(
                        fmtCompact(forecast.conversions)
                      )}</div><div class="note">CPA ${escapeHtml(
                        isFinite(forecast.cpa) ? `$${Math.round(forecast.cpa)}` : "—"
                      )}</div></div>
                      <div class="forecast-kpi"><div class="label">ROAS</div><div class="value">${escapeHtml(
                        forecast.roas.toFixed(2)
                      )}x</div><div class="note">目标 ${escapeHtml((c.targetRoas || 2).toFixed(1))}x</div></div>
                      <div class="forecast-kpi"><div class="label">归因</div><div class="value">${escapeHtml(
                        state.attributionWindow
                      )}</div><div class="note">${escapeHtml(state.serverSideConv ? "含服务端转化" : "仅像素")}</div></div>
                      <div class="forecast-kpi"><div class="label">投放模型</div><div class="value">${escapeHtml(
                        forecast.assumptions.model.toUpperCase()
                      )}</div><div class="note">${escapeHtml(
                        forecast.assumptions.model === "cpm"
                          ? `CPM ~$${forecast.assumptions.cpm}`
                          : `CPC ~$${forecast.assumptions.cpc}`
                      )}</div></div>
                    </div>
                  </div>
                  `
                      : ""
                  }
                  <ul>
                    <li>基础策略：根据该平台的流量结构与产品特性做定制配置。</li>
                    <li>指标与对标：结合曝光/点击/转化与行业基准，持续优化。</li>
                  </ul>
                </div>
              `;
            }
            return `
              <div class="panel-block">
                <h3>${escapeHtml(ch)}</h3>
                ${
                  forecast
                    ? `
                <div class="forecast">
                  <div class="forecast-head">
                    <div>
                      <h4 class="forecast-title">目标效果预估</h4>
                      <p class="forecast-sub">预算 ${escapeHtml(formatUsd(platformBudget))} · 客单价 $${escapeHtml(
                        c.aovUsd
                      )}</p>
                    </div>
                    <span class="confidence ${confClass}">置信度 ${confLabel}</span>
                  </div>
                  <div class="forecast-grid">
                    <div class="forecast-kpi"><div class="label">曝光</div><div class="value">${escapeHtml(
                      fmtCompact(forecast.impressions)
                    )}</div><div class="note">CTR ${escapeHtml(fmtPct(forecast.ctr))}</div></div>
                    <div class="forecast-kpi"><div class="label">点击</div><div class="value">${escapeHtml(
                      fmtCompact(forecast.clicks)
                    )}</div><div class="note">CVR ${escapeHtml(fmtPct(forecast.cvr))}</div></div>
                    <div class="forecast-kpi"><div class="label">转化</div><div class="value">${escapeHtml(
                      fmtCompact(forecast.conversions)
                    )}</div><div class="note">CPA ${escapeHtml(
                      isFinite(forecast.cpa) ? `$${Math.round(forecast.cpa)}` : "—"
                    )}</div></div>
                    <div class="forecast-kpi"><div class="label">ROAS</div><div class="value">${escapeHtml(
                      forecast.roas.toFixed(2)
                    )}x</div><div class="note">目标 ${escapeHtml((c.targetRoas || 2).toFixed(1))}x</div></div>
                    <div class="forecast-kpi"><div class="label">归因</div><div class="value">${escapeHtml(
                      state.attributionWindow
                    )}</div><div class="note">${escapeHtml(state.serverSideConv ? "含服务端转化" : "仅像素")}</div></div>
                    <div class="forecast-kpi"><div class="label">投放模型</div><div class="value">${escapeHtml(
                      forecast.assumptions.model.toUpperCase()
                    )}</div><div class="note">${escapeHtml(
                      forecast.assumptions.model === "cpm"
                        ? `CPM ~$${forecast.assumptions.cpm}`
                        : `CPC ~$${forecast.assumptions.cpc}`
                    )}</div></div>
                  </div>
                  <div class="progress">
                    <div class="progress-bar" style="width:${escapeHtml(
                      Math.max(
                        0,
                        Math.min(120, (forecast.roas / (c.targetRoas || 2)) * 100)
                      ).toFixed(0)
                    )}%;"></div>
                  </div>
                  <div class="kpi-note" style="margin-top:4px; font-size:10px;">ROAS 目标达成度（可超过 100%）</div>
                </div>
                `
                    : ""
                }
                <ul>
                  ${guide.actions.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}
                  <li><strong>核心指标：</strong>${escapeHtml(guide.metrics.join(" · "))}</li>
                  <li><strong>达人/内容策略：</strong>${escapeHtml(guide.creators)}</li>
                  <li><strong>竞品对标：</strong>${escapeHtml(guide.benchmark)}</li>
                </ul>
              </div>
            `;
          })
          .join("")}
      </div>
    </div>
  `;

  $("#panel-creative").innerHTML = `
    <div class="section-head">
      <div>
        <h2 class="section-title">创意与内容（AIDA / JTBD / 心理模型）</h2>
        <p class="section-note">同一策略在不同平台需要不同表达：Hook、信息层级、互动机制各不相同。</p>
      </div>
      <div class="section-badges">
        <span class="ai-chip secondary">创意引擎：7-Sweep 文案编辑</span>
      </div>
    </div>
    <div class="two-cols">
      <div class="panel-block">
        <h3>创意主线与 Hook</h3>
        <ul>${plan.creative.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
      </div>
      <div class="panel-block">
        <h3>心理模型应用示例</h3>
        <ul>
          <li>运用损失厌恶与稀缺性，强调“不参与会失去什么”。</li>
          <li>通过社会证明展示已参与用户数与成功案例，降低决策风险感知。</li>
          <li>用 AIDA 结构梳理落地页与视频脚本：先吸引，再解释，再激发渴望，最后给出清晰行动按钮。</li>
        </ul>
      </div>
    </div>
    <div class="divider"></div>
    <div class="panel-block">
      <h3>跨平台素材拆解（演示用）</h3>
      <ul>
        <li><strong>短视频：</strong>前 2 秒结论先行（利益点/折扣/结果），中段给证据（对比/测评/用户故事），结尾单一 CTA。</li>
        <li><strong>信息流图文：</strong>标题做对比/数字/问题钩子，配合强视觉对照；描述用 PAS 结构压缩表达。</li>
        <li><strong>搜索文案：</strong>按意图拆分（品牌/品类/竞品/问题），每组 2-3 条主诉求 + 1 条风险消除（退换/保障）。</li>
      </ul>
    </div>
    <div class="divider"></div>
    <div class="panel-block">
      <h3>创意引擎（可操作）</h3>
      ${(() => {
        const recipe = getCreativeRecipe({ scenarioId, angle: state.creativeAngle, mix: state.creatorMix });
        return `
          <div class="pill-row" style="margin-top:2px;">
            <span class="pill">角度：${escapeHtml(state.creativeAngle)}</span>
            <span class="pill">达人：${escapeHtml(state.creatorMix)}</span>
            <span class="pill">节奏：${escapeHtml(state.contentCadence)} / 周</span>
          </div>
          <div class="two-cols" style="margin-top:8px;">
            <div class="panel-block">
              <h3>Hook 模板</h3>
              <ul>
                <li><strong>结构：</strong>${escapeHtml(recipe.hook)}</li>
                <li><strong>证据：</strong>${escapeHtml(recipe.proof)}</li>
              </ul>
            </div>
            <div class="panel-block">
              <h3>达人策略</h3>
              <ul>
                <li>${escapeHtml(recipe.creator)}</li>
                <li><strong>场景要点：</strong>${escapeHtml(recipe.scenarioExtra)}</li>
              </ul>
            </div>
          </div>
        `;
      })()}
    </div>
  `;

  $("#panel-timeline").innerHTML = `
    <div class="section-head">
      <div>
        <h2 class="section-title">时间轴与节奏（阶段拆解）</h2>
        <p class="section-note">把“什么时候做什么”讲清楚，体现项目管理与节奏设计能力。</p>
      </div>
      <div class="section-badges">
        <span class="ai-chip secondary">Launch Framework：5-Phase</span>
      </div>
    </div>
    <ul class="timeline-list">${plan.timeline.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
    <div class="divider"></div>
    <div class="panel-block">
      <h3>执行清单（每周节奏）</h3>
      <ul>
        <li><strong>素材迭代：</strong>每周 ${escapeHtml(state.contentCadence)} 条新素材进入测试池；淘汰末位 20%。</li>
        <li><strong>投放优化：</strong>每周 2 次账户复盘（出价/频控/受众/版位），每周 1 次策略复盘（预算/平台权重）。</li>
        <li><strong>跨团队协同：</strong>PR/达人/媒体采买统一节奏；对外口径与主叙事保持一致。</li>
      </ul>
    </div>
  `;

  $("#panel-metrics").innerHTML = `
    <div class="section-head">
      <div>
        <h2 class="section-title">指标与实验（KPI / Guardrail / A/B）</h2>
        <p class="section-note">以“北极星指标 + 过程指标 + 实验规范”体现可持续优化能力。</p>
      </div>
      <div class="section-badges">
        <span class="ai-chip secondary">实验引擎：假设 → 验证 → 复盘</span>
      </div>
    </div>
    <div class="kpi-grid">
      ${plan.metrics.kpis
        .map(
          (k) => `
        <div class="kpi-card">
          <div class="kpi-label">${escapeHtml(k.label)}</div>
          <div class="kpi-value">${escapeHtml(k.value)}</div>
          <div class="kpi-note">${escapeHtml(k.note)}</div>
        </div>
      `
        )
        .join("")}
    </div>
    <div class="divider"></div>
    ${(() => {
      const selectedList = Array.from(state.selectedChannels);
      const agg = computeAggregateForecast({
        scenarioId,
        selectedList,
        rec,
        budgetUsd: state.budgetUsd,
        aovUsd: c.aovUsd || 499,
      });
      const aggConf = confidenceLabel(agg.confidence);
      return `
        <div class="forecast">
          <div class="forecast-head">
            <div>
              <h4 class="forecast-title">指标看板（基于当前配置的实时预估）</h4>
              <p class="forecast-sub">系统把“策略→投放→指标”打通，用于复盘与持续优化。</p>
            </div>
            <span class="confidence ${aggConf.cls}">置信度 ${aggConf.label}</span>
          </div>
          <div class="forecast-grid">
            <div class="forecast-kpi"><div class="label">Spend</div><div class="value">${escapeHtml(
              formatUsd(agg.spend)
            )}</div><div class="note">预算对账</div></div>
            <div class="forecast-kpi"><div class="label">Revenue</div><div class="value">${escapeHtml(
              formatUsd(agg.revenue)
            )}</div><div class="note">按客单价估算</div></div>
            <div class="forecast-kpi"><div class="label">ROAS</div><div class="value">${escapeHtml(
              agg.roas.toFixed(2)
            )}x</div><div class="note">目标 ${escapeHtml((c.targetRoas || 2).toFixed(1))}x</div></div>
            <div class="forecast-kpi"><div class="label">CPA</div><div class="value">${escapeHtml(
              isFinite(agg.cpa) ? `$${Math.round(agg.cpa)}` : "—"
            )}</div><div class="note">Guardrail：不劣化</div></div>
            <div class="forecast-kpi"><div class="label">CTR</div><div class="value">${escapeHtml(
              fmtPct(agg.ctr)
            )}</div><div class="note">创意健康度</div></div>
            <div class="forecast-kpi"><div class="label">CVR</div><div class="value">${escapeHtml(
              fmtPct(agg.cvr)
            )}</div><div class="note">落地页+漏斗</div></div>
          </div>
          <div class="mini-chart">
            <div style="display:flex; align-items:center; gap:10px;">
              <div class="donut" style="background: conic-gradient(#22c55e 0deg, #22c55e ${escapeHtml(
                Math.min(330, Math.max(0, agg.roas / (c.targetRoas || 2) * 360)).toFixed(0)
              )}deg, #1f2937 0deg);">
                <div class="donut-center">
                  <div class="value">${escapeHtml(agg.roas.toFixed(2))}x</div>
                  <div style="font-size:9px;">ROAS</div>
                </div>
              </div>
              <div style="flex:1;">
                <div class="bar-chart">
                  <div class="bar" style="height:${escapeHtml(
                    agg.impressions > 0
                      ? "100%"
                      : "4px"
                  )}; opacity:0.6;"></div>
                  <div class="bar" style="height:${escapeHtml(
                    agg.impressions > 0 ? `${Math.max(8, Math.min(100, (agg.clicks / agg.impressions) * 160))}%` : "4px"
                  )};"></div>
                  <div class="bar" style="height:${escapeHtml(
                    agg.clicks > 0 ? `${Math.max(8, Math.min(100, (agg.conversions / agg.clicks) * 220))}%` : "4px"
                  )}; background:linear-gradient(to top,#f97316,#fde68a);"></div>
                </div>
                <div class="bar-labels">
                  <span>曝光</span><span>点击</span><span>转化</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    })()}
    <div class="panel-block" style="margin-top:8px;">
      <h3>A/B 测试与实验方向</h3>
      <ul>${plan.metrics.tests.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
      <div class="ai-json" style="margin-top:6px;">
        <span class="ai-json-comment">// 实验配置（示例 JSON）</span><br />
        <span class="ai-json-key">abTest</span>: {<br />
        &nbsp;&nbsp;<span class="ai-json-key">confidenceLevel</span>: <span class="ai-json-number">0.95</span>,<br />
        &nbsp;&nbsp;<span class="ai-json-key">maxParallelTests</span>: <span class="ai-json-number">3</span>,<br />
        &nbsp;&nbsp;<span class="ai-json-key">guardrailMetric</span>: <span class="ai-json-string">"conversion_rate_drop &lt; 5%"</span><br />
        }
      </div>
    </div>
  `;

  const dataConf = DATA_STACK[scenarioId];
  if (dataConf) {
    $("#panel-data").innerHTML = `
      <div class="section-head">
        <div>
          <h2 class="section-title">数据 &amp; 追踪（GA4 / UTM / 像素 / 归因）</h2>
          <p class="section-note">从曝光到转化的可观测性：事件、参数、归因窗口、数据对账。</p>
        </div>
        <div class="section-badges">
          <span class="ai-chip secondary">Tracking Spec · 可落地</span>
        </div>
      </div>
      <div class="two-cols">
        <div class="panel-block">
          <h3>营销漏斗（示例数据）</h3>
          <table class="media-table">
            <thead><tr><th>阶段</th><th>量级</th><th>转化率</th></tr></thead>
            <tbody>
              ${dataConf.funnel
                .map(
                  (row) => `
                <tr>
                  <td>${escapeHtml(row.stage)}</td>
                  <td>${escapeHtml(row.value)}</td>
                  <td>${escapeHtml(row.rate)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <div class="panel-block">
          <h3>追踪栈 &amp; 事件设计</h3>
          <ul>
            <li><strong>追踪栈：</strong>${escapeHtml(dataConf.tracking.stack.join(" · "))}</li>
            <li><strong>核心事件：</strong><span class="mono">${escapeHtml(dataConf.tracking.events.join(", "))}</span></li>
            <li><strong>归因逻辑：</strong>${escapeHtml(dataConf.tracking.attribution)}（当前：${escapeHtml(
      state.attributionWindow
    )}）</li>
            <li><strong>服务端转化：</strong>${escapeHtml(state.serverSideConv ? "开启" : "关闭")}</li>
          </ul>
          <div class="divider"></div>
          <div class="panel-block">
            <h3>追踪落地检查清单（可执行）</h3>
            <ul>
              <li>UTM 命名统一：source / medium / campaign / content / term 全覆盖。</li>
              <li>GA4 事件对齐：关键漏斗事件必须带 value/currency/campaign_id。</li>
              <li>像素与服务端转化对账：差异 &lt; 5%，否则排查 iOS/浏览器/重定向。</li>
              <li>GTM 版本管理：变更可回滚；上线前在 staging 验证。</li>
            </ul>
          </div>
          <div class="ai-json" style="margin-top:6px;">
            <span class="ai-json-comment">// 事件命名规范（示例）</span><br />
            <span class="ai-json-key">event</span>: <span class="ai-json-string">"purchase"</span>,<br />
            <span class="ai-json-key">params</span>: {<br />
            &nbsp;&nbsp;<span class="ai-json-key">value</span>: <span class="ai-json-number">199.0</span>,<br />
            &nbsp;&nbsp;<span class="ai-json-key">currency</span>: <span class="ai-json-string">"USD"</span>,<br />
            &nbsp;&nbsp;<span class="ai-json-key">campaign_id</span>: <span class="ai-json-string">"IMC_${escapeHtml(
      scenario.short
    )}"</span><br />
            }
          </div>
        </div>
      </div>
    `;
  } else {
    $("#panel-data").innerHTML = "";
  }
}

function initApp() {
  renderConsole();
  renderCaseOptions();
  renderWorkflow();
  renderStepControls();
  renderPlan();

  const btnRun = $("#btn-run-step");
  if (btnRun) btnRun.addEventListener("click", runCurrentStep);

  const tabs = $("#result-tabs");
  if (tabs) {
    tabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab");
      if (!btn) return;
      const tab = btn.dataset.tab;
      $all(".tab").forEach((t) => t.classList.toggle("active", t === btn));
      $all(".tab-panel").forEach((panel) => {
        panel.classList.toggle("active", panel.id === `panel-${tab}`);
      });
    });
  }

  const btnCopy = $("#btn-copy");
  if (btnCopy) {
    btnCopy.addEventListener("click", async () => {
      const scenarioId = getActiveScenarioId();
      const scenario = SCENARIOS.find((s) => s.id === scenarioId);
      const plan = MOCK_PLANS[scenarioId];
      const rec = RECOMMENDATIONS[scenarioId];
      if (!scenario || !plan) return;
      const text = buildReportSummaryText({ scenario, plan, rec });
      try {
        await navigator.clipboard.writeText(text);
        btnCopy.textContent = "已复制";
        setTimeout(() => (btnCopy.textContent = "复制报告摘要"), 1200);
      } catch {
        window.prompt("复制下面内容：", text);
      }
    });
  }

  addLog("READY", "系统已就绪：选择案例 → 按步骤运行（AI） → 观察输出与追踪。");
}

document.addEventListener("DOMContentLoaded", initApp);

