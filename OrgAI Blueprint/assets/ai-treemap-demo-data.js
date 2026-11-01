/* 仅用于布局和编辑试验：全部评分为虚构示意，不是统计、预测或建议。
 *
 * v2 说明（2026-11-01）
 * 相对 v1（5 板块 31 点）的结构调整：
 * 1. 新增「算力与基础设施」整层——v1 只有部署形态，没有算力本体。
 * 2. 原「模型部署与推理」拆为「部署与推理」：把部署形态与优化手段分开列，
 *    并补推理引擎、模型网关、专属实例、灰度发布。
 * 3. 原「智能体与应用」扩为「应用与编排」：补上下文工程、结构化输出、
 *    记忆、系统集成；智能体、多智能体、具身智能保留在本板块但标为观察项。
 * 4. 原「评估与治理」拆为「评测与验证」「安全与治理」：两者节奏不同，
 *    评测是建设期资产，治理是运行期活动。
 * 5. 新增「运营与成本」整层——v1 没有成本、容量、变更与人的位置。
 * 6. 数据板块补分类分级、切分、嵌入模型、重排、知识库生命周期；
 *    模型板块补持续预训练、模型来源与许可。
 *
 * 条目准入三条（见 docs/01-tech-landscape/13-ai-treemap-plan.md 第 8 节）：
 * 能单独决策、与其他条目在同一根轴上、有自己的失败模式。
 */
globalThis.ORG_AI_TREEMAP_DEMO = {
  "meta": {
    "title": "AI 技术及组织应用支撑",
    "version": "v2",
    "status": "试验版 · 评分为示意，非行业统计",
    "description": "一级为全景，二级为八个能力板块，三级为技术点。",
    "updated": "2026-11-01"
  },
  "weights": { "heat": 0.4, "value": 0.6 },
  "categories": [
    {
      "id": "compute", "name": "算力与基础设施", "heat": 3, "value": 5,
      "description": "提供模型训练与推理所需计算、存储与运行环境，决定上限与折旧。",
      "children": [
        { "id": "gpu", "name": "GPU 与加速卡", "heat": 4, "value": 5, "description": "承载训练与推理的计算卡；训练卡与推理卡在显存容量和计算精度上取向不同，不能混为一谈。" },
        { "id": "parallel", "name": "训练与推理并行", "heat": 3, "value": 4, "description": "把一次计算拆到多张卡上；数据、张量、流水、专家四种切法各有适用条件，切法与互联能力共同决定效率。" },
        { "id": "interconnect", "name": "卡间互联与网络", "heat": 3, "value": 4, "description": "决定多卡之间交换数据的速度；按卡数比价却不看互联规格，是自建算力最容易低估的一笔账。" },
        { "id": "storage", "name": "存储与数据通道", "heat": 3, "value": 4, "description": "存放训练数据、模型权重与检索索引；读写带宽不足时，卡在等数据，算力空转。" },
        { "id": "scheduling", "name": "容器与 GPU 调度", "heat": 3, "value": 4, "description": "把有限的卡分配给多个任务与团队；缺调度会出现一部分卡排队、另一部分闲置。" },
        { "id": "domestic-compute", "name": "国产化算力适配", "heat": 3, "value": 3, "description": "按信创要求选用国产芯片时，需核实目标模型、推理框架与算子库的实际适配程度，不接受只跑通演示。" },
        { "id": "datacenter", "name": "机房供电与散热", "heat": 2, "value": 3, "description": "高功耗卡的供电容量、制冷与机柜承重条件，常在设备到货后才发现不满足。" }
      ]
    },
    {
      "id": "data", "name": "数据与知识", "heat": 4, "value": 5,
      "description": "准备可用数据、组织资料，并为回答提供可核查的依据。",
      "children": [
        { "id": "classification", "name": "数据分类分级", "heat": 3, "value": 5, "description": "先判定资料属于哪一级，才能决定它能否出组织边界、能否进模型、能否留日志；缺这一步，后面的权限与合规都无法执行。" },
        { "id": "data-governance", "name": "数据治理", "heat": 3, "value": 5, "description": "明确来源、口径、质量与责任人，让数据在使用时可被信任。" },
        { "id": "labeling", "name": "清洗、标注与合成数据", "heat": 3, "value": 4, "description": "整理原始数据、标记答案，或在真实样本不足时生成训练与评测样本。" },
        { "id": "document", "name": "文档解析与版面理解", "heat": 4, "value": 4, "description": "识别扫描件、表格、双栏版式中的文字与结构，是知识库工程量的主要来源。" },
        { "id": "chunking", "name": "切分与索引", "heat": 3, "value": 5, "description": "把长文档切成可检索的片段并建立索引；切法直接决定该找的资料能不能被找到。" },
        { "id": "embedding", "name": "嵌入模型", "heat": 4, "value": 4, "description": "把文字转成可比较的向量；更换嵌入模型意味着全部资料重建索引，不能随意替换。" },
        { "id": "vector-search", "name": "向量库与混合检索", "heat": 4, "value": 4, "description": "按语义与关键词同时查找资料再合并结果；资料规模决定该用专用库还是数据库插件。" },
        { "id": "rerank", "name": "重排与结果融合", "heat": 3, "value": 4, "description": "用专门模型给候选片段重新打分，只把最相关的几条交给生成模型，是性价比较高的一步。" },
        { "id": "knowledge-graph", "name": "知识图谱与图检索", "heat": 3, "value": 3, "description": "把实体及关系组织成可查询结构，适合多跳关系追踪与溯源，建设成本高于检索。" },
        { "id": "knowledge-lifecycle", "name": "知识库生命周期", "heat": 2, "value": 5, "description": "管理资料的上架、更新、权限回收与下架；缺了它，已废止的制度仍会被自信地引用。" }
      ]
    },
    {
      "id": "model", "name": "模型与训练", "heat": 5, "value": 4,
      "description": "选择并调整模型，使其具备预测、理解或生成能力。",
      "children": [
        { "id": "traditional-ml", "name": "传统机器学习", "heat": 3, "value": 5, "description": "从历史样本中学习规律，适合分类、预测与排序；许多任务用它更省、更可解释。" },
        { "id": "llm", "name": "大语言模型", "heat": 5, "value": 5, "description": "依据上下文生成语言，支撑问答、摘要、抽取与起草；不天然具备事实核验能力。" },
        { "id": "multimodal", "name": "多模态与语音模型", "heat": 4, "value": 4, "description": "处理图像、语音与视频，含语音识别与语音合成，常用于会议转写、单据识读与质检辅助。" },
        { "id": "pretraining", "name": "预训练", "heat": 3, "value": 2, "description": "从零训练基础模型；投入与数据要求极高，只有极少数组织需要亲自做。" },
        { "id": "continued-pretraining", "name": "持续预训练与领域自适应", "heat": 3, "value": 3, "description": "在通用模型上继续用领域语料训练，补专业词汇与表达，不改变任务行为；是预训练与微调之间的中间地带。" },
        { "id": "fine-tuning", "name": "领域微调", "heat": 4, "value": 4, "description": "用任务样例调整模型行为与输出格式；适合口径统一、格式稳定的场景，不适合补进会变化的资料。" },
        { "id": "alignment", "name": "偏好对齐", "heat": 3, "value": 3, "description": "依据人类偏好调整回答风格与取舍；不替代权限、流程与人工复核。" },
        { "id": "distillation", "name": "模型蒸馏", "heat": 3, "value": 4, "description": "用大模型的输出训练小模型，在特定任务上换取成本；需足量高质量样本并逐任务验证。" },
        { "id": "model-license", "name": "模型来源与许可", "heat": 3, "value": 4, "description": "核对权重许可、商用范围、再分发与署名条件；开源权重不等于可随意使用，是采购必查项。" }
      ]
    },
    {
      "id": "deployment", "name": "部署与推理", "heat": 4, "value": 5,
      "description": "在合适环境运行模型，并权衡数据控制、成本与响应速度。",
      "children": [
        { "id": "private-deploy", "name": "私有化部署", "heat": 4, "value": 5, "description": "在组织控制的环境中运行模型；需核实实际数据流与运维责任，不因名称推定合规。" },
        { "id": "cloud-api", "name": "云端 API", "heat": 4, "value": 4, "description": "按调用付费使用厂商模型；上手最快，需审查服务条款、数据用途与留存。" },
        { "id": "dedicated", "name": "专属实例与托管推理", "heat": 3, "value": 4, "description": "独占算力但由厂商运维，介于公有 API 与自建之间；大量组织的实际选择落在这里。" },
        { "id": "edge", "name": "边缘与端侧部署", "heat": 3, "value": 2, "description": "在接近数据产生的设备上运行小模型，适合离线、低延迟与隐私敏感场景，受设备资源约束。" },
        { "id": "engine", "name": "推理引擎", "heat": 4, "value": 4, "description": "真正加载并运行模型的软件；决定吞吐、显存占用与并发能力，同一张卡换个引擎差别很大。" },
        { "id": "quantization", "name": "量化与推理加速", "heat": 4, "value": 4, "description": "降低计算精度、复用缓存、批量计算，用可控的质量损失换成本与延迟。" },
        { "id": "gateway", "name": "模型网关与路由", "heat": 3, "value": 5, "description": "统一入口管理多渠道、业务模型名映射、限流与计量；换模型不改应用，敏感场景可强制走内网。" },
        { "id": "caching", "name": "缓存与批处理", "heat": 3, "value": 4, "description": "复用相同或相似请求的结果，或攒批计算；直接压低单位成本，代价是时效与排队延迟。" }
      ]
    },
    {
      "id": "application", "name": "应用与编排", "heat": 5, "value": 5,
      "description": "把模型接入任务、流程与现有系统，让它真正进入工作流。",
      "children": [
        { "id": "prompt", "name": "提示工程", "heat": 4, "value": 4, "description": "通过指令、示例与格式约束引导模型，不改参数，见效最快、成本最低。" },
        { "id": "context", "name": "上下文工程", "heat": 4, "value": 5, "description": "决定这一次请求往窗口里放什么、放多少、按什么顺序、超长先砍哪一段；是当前提升效果最直接的手段。" },
        { "id": "structured-output", "name": "结构化输出与校验", "heat": 4, "value": 4, "description": "让模型稳定输出程序可解析的格式，并在校验失败时重试或降级，是结果写回业务系统的前提。" },
        { "id": "rag", "name": "RAG", "heat": 5, "value": 5, "description": "检索授权资料再生成回答；它是一套组合方案而非单点技术，成败取决于其中每个环节。" },
        { "id": "workflow", "name": "工作流编排", "heat": 4, "value": 5, "description": "把检索、判断、审核与系统操作组织成受控流程，步骤与分支由人预先确定。" },
        { "id": "tools", "name": "工具调用与工具协议", "heat": 4, "value": 4, "description": "让模型请求受控接口；协议标准化让工具接一次、多处复用，工具描述质量决定调用准确率。" },
        { "id": "agent", "name": "智能体", "heat": 5, "value": 4, "description": "按目标自行选择步骤与工具；需限定权限、动作范围与可回退边界。" },
        { "id": "multi-agent", "name": "多智能体", "heat": 5, "value": 2, "description": "多个智能体分工协作；额外复杂度需与单体方案比较，多数场景不划算，属观察项。" },
        { "id": "memory", "name": "记忆与状态", "heat": 3, "value": 4, "description": "跨会话保留必要信息并设计失效规则；没有失效，过期事实会被当作现状持续使用。" },
        { "id": "integration", "name": "系统集成", "heat": 3, "value": 5, "description": "与现有业务系统对接的几种模式；决定 AI 是停在演示，还是能进入真实流程。" },
        { "id": "embodied", "name": "具身智能", "heat": 4, "value": 2, "description": "感知环境并控制实体设备；适用性取决于任务与现场条件，对多数组织属观察项。" }
      ]
    },
    {
      "id": "evaluation", "name": "评测与验证", "heat": 3, "value": 5,
      "description": "证明效果并定位问题；属建设期资产，须在上线前备好并编预算。",
      "children": [
        { "id": "benchmarks", "name": "模型基准评测", "heat": 4, "value": 3, "description": "在公开题集上比较通用能力；不能替代本组织任务验证，也可能被针对性优化。" },
        { "id": "task-eval", "name": "应用效果评估", "heat": 4, "value": 5, "description": "用真实任务比较质量、时间、成本与风险，判断是否值得继续投入。" },
        { "id": "retrieval-eval", "name": "检索质量评测", "heat": 3, "value": 5, "description": "单独衡量该找的资料有没有找到；与生成评测分开，才能判断问题出在检索还是生成。" },
        { "id": "eval-set", "name": "评测集构建与防污染", "heat": 3, "value": 5, "description": "从真实提问抽样造题、设置无答案陷阱题并保密轮换；题目本身失真会让全部结论失效。" },
        { "id": "llm-judge", "name": "大模型作为裁判", "heat": 3, "value": 3, "description": "用模型批量打分；需校准位置偏好与长度偏好，并与人工评分对齐后才可用于判断。" },
        { "id": "regression", "name": "回归评测与变更验证", "heat": 3, "value": 5, "description": "模型版本、提示词或配置变更后重跑固定题集，防止系统悄悄变差而无人察觉。" }
      ]
    },
    {
      "id": "governance", "name": "安全与治理", "heat": 4, "value": 5,
      "description": "控制风险并明确责任；属运行期活动，须持续执行与留痕。",
      "children": [
        { "id": "injection", "name": "提示注入与越狱防护", "heat": 4, "value": 5, "description": "防止外部内容伪装成指令，或诱导模型绕过限制输出不该给的内容。" },
        { "id": "content-safety", "name": "内容安全与合规审查", "heat": 4, "value": 5, "description": "对输入输出做审核与拦截；面向公众提供服务时按适用要求完成安全评估、算法备案与生成内容标识。" },
        { "id": "privacy", "name": "数据隐私与权限", "heat": 4, "value": 5, "description": "按身份与用途控制资料访问；权限必须在检索层强制生效，不能只写在应用层。" },
        { "id": "tenant", "name": "多租户隔离", "heat": 3, "value": 4, "description": "多部门共用平台时隔离数据、缓存与配额；一次穿透事故就足以叫停整个项目。" },
        { "id": "observability", "name": "可观测与审计", "heat": 3, "value": 5, "description": "记录一次回答是怎么来的：用了哪个模型、召回哪些片段、拼了什么上下文；缺了它坏答案无法复现。" },
        { "id": "human-review", "name": "人工监督与责任划分", "heat": 3, "value": 5, "description": "按结果影响程度分级复核，并把责任挂到现行签批岗位上，而不是新造一套流程。" },
        { "id": "shadow-ai", "name": "影子 AI 治理", "heat": 3, "value": 4, "description": "员工私自使用外部工具的风险；纯封禁通常把使用推向更隐蔽处，需分级处置并给合规替代出口。" }
      ]
    },
    {
      "id": "operations", "name": "运营与成本", "heat": 3, "value": 5,
      "description": "让系统在第二年还在运转；决定项目能否续费与交接。",
      "children": [
        { "id": "cost", "name": "成本归集与单位成本", "heat": 3, "value": 5, "description": "把花费按用途与部门归集，算出每次成功任务的成本；没有这个数，优化无从下手。" },
        { "id": "capacity", "name": "容量规划与压测", "heat": 3, "value": 4, "description": "按真实并发估算所需算力与配额；不做压测，常见结果是上线即限流。" },
        { "id": "slo", "name": "服务等级与降级", "heat": 3, "value": 4, "description": "定义可用性与延迟目标，以及超时、失败、限流时的退路与人工兜底。" },
        { "id": "change", "name": "变更与发布管理", "heat": 3, "value": 5, "description": "提示词、模型版本与配置都纳入版本控制与灰度发布，避免谁都能在生产上改一句试试。" },
        { "id": "vendor", "name": "供应商与退出", "heat": 3, "value": 4, "description": "合同条款、数据可导出与替代方案；决定被锁死时有多贵。" },
        { "id": "team", "name": "团队与岗位", "heat": 3, "value": 5, "description": "谁维护、谁复核、这个人走了怎么办；没有对应岗位的技术最终会停在试用状态。" }
      ]
    }
  ]
};
