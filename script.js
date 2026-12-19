const topics = [
  { id: "nhc_office", name: "卫健委-办公厅", color: "#6f7682", children: ["秘书处", "综合处", "研究室", "督查室", "政务公开处"] },
  { id: "nhc_hr", name: "卫健委-人事司", color: "#7d8797", children: ["综合处", "干部处", "监督教育处", "专业人才管理处", "劳动工资处"] },
  { id: "nhc_planning", name: "卫健委-规划发展与信息化司", color: "#1f8a84", children: ["综合处", "发展规划处", "建设装备处", "信息统计处", "爱国卫生工作办公室"] },
  { id: "nhc_finance", name: "卫健委-财务司", color: "#677f39", children: ["办公室", "经济管理处", "预算管理处", "资产管理处", "审计评价处", "乡村振兴处", "司局统筹"] },
  { id: "nhc_legal", name: "卫健委-法规司", color: "#5b6ea6", children: ["综合处", "立法处", "法制审核处", "标准处"] },
  { id: "nhc_reform", name: "卫健委-体制改革司", color: "#7a5bb8", children: ["综合协调处", "政策研究处", "督导评价处", "公立医院改革处"] },
  { id: "nhc_medical", name: "卫健委-医政司", color: "#2f6fed", children: ["综合处", "医疗资源处", "医疗机构处", "医疗管理处", "心理健康与精神卫生处", "护理与康复处", "司局统筹"] },
  { id: "nhc_primary", name: "卫健委-基层卫生健康司", color: "#4e8f55", children: ["综合处", "运行评价处", "家庭医生处", "基本公共卫生处"] },
  { id: "nhc_emergency", name: "卫健委-医疗应急司", color: "#c85757", children: ["综合处", "医疗应急管理处", "医疗应急指导处", "公共卫生医疗管理处", "血液管理处", "医疗监督和行风管理处", "安全生产处"] },
  { id: "nhc_science", name: "卫健委-科技教育司", color: "#2a91b8", children: ["综合处", "项目一处", "项目二处", "规划评估处", "生物安全一处", "生物安全二处", "医学教育处"] },
  { id: "nhc_drug", name: "卫健委-药物政策司", color: "#537f6a", children: ["综合处", "药物政策处", "药品目录管理处", "药品供应保障协调处"] },
  { id: "nhc_food", name: "卫健委-食品安全标准司", color: "#9b7040", children: ["综合处", "食品安全标准管理处", "食品安全风险监测与评估处", "食品营养处"] },
  { id: "nhc_ageing", name: "卫健委-老龄健康司", color: "#6d7f38", children: ["综合处", "健康服务处", "医养结合处"] },
  { id: "nhc_maternal", name: "卫健委-妇幼健康司", color: "#b85f86", children: ["综合处", "妇女卫生处", "儿童卫生处", "出生缺陷防治处"] },
  { id: "nhc_occupational", name: "卫健委-职业健康司", color: "#7d6a58", children: ["综合处", "预防处", "技术服务管理处", "职业病管理处"] },
  { id: "nhc_population", name: "卫健委-人口家庭司", color: "#b06470", children: ["综合处", "政策协调处", "监测评估处", "家庭发展指导处"] },
  { id: "nhc_publicity", name: "卫健委-宣传司", color: "#5f8a9b", children: ["综合处", "新闻网络处", "宣传处", "健康宣教处"] },
  { id: "nhc_international", name: "卫健委-国际合作司", color: "#4b7d88", children: ["综合处", "国际组织处", "欧美处", "亚太处", "非洲处", "港澳台处"] },
  { id: "cdc_monitoring", name: "疾控局-监测预警司", color: "#bf6a4a", children: ["传染病监测处", "预警处", "信息平台处", "风险评估处"] },
  { id: "cdc_emergency", name: "疾控局-应急处置司", color: "#a94e4e", children: ["应急综合处", "应急处置处", "队伍装备处", "演练评估处"] },
  { id: "cdc_immunization", name: "疾控局-卫生与免疫规划司", color: "#8f7a35", children: ["免疫规划处", "健康危害因素处", "学校卫生处", "环境卫生处"] },
  { id: "cdc_prevention", name: "疾控局-传染病防控司", color: "#9b594f", children: ["司局统筹"] },
  { id: "cdc_supervision_1", name: "疾控局-综合监督一司", color: "#8b7055", children: ["司局统筹"] },
  { id: "cdc_supervision_2", name: "疾控局-综合监督二司", color: "#986b50", children: ["司局统筹"] },
  { id: "cdc_planning", name: "疾控局-规划财务与法规司", color: "#667793", children: ["司局统筹"] },
  { id: "tcm_admin", name: "中医药局-医政管理", color: "#84624a", children: ["中医医院管理处", "中药管理处", "中医药服务处", "传承创新处"] },
  { id: "nhsa_benefits", name: "医保局-待遇保障司", color: "#b17c1a", children: ["筹资待遇处", "医疗救助处", "长期护理保险处", "生育保障处"] },
  { id: "nhsa_services", name: "医保局-医药服务管理司", color: "#8a6d3b", children: ["医保目录处", "支付方式改革处", "定点协议管理处", "异地就医结算处", "经济性评价处"] },
  { id: "nhsa_price", name: "医保局-价格招采司", color: "#b85f2a", children: ["药品耗材招采处", "医疗服务价格处", "价格监测处", "采购平台处"] },
  { id: "nhsa_fund", name: "医保局-基金监管司", color: "#4b6f9f", children: ["基金监管处", "飞行检查处", "信用管理处", "经办稽核处"] },
  { id: "nhsa_planning", name: "医保局-规划财务法规司", color: "#6b7999", children: ["规划统计处", "法规标准处", "基金预算处", "信息化处"] }
];

const defaultChild = "综合处";
const keywordAliases = {
  "医共体": ["医共体", "医疗卫生共同体", "紧密型县域医疗卫生共同体", "县域医疗卫生共同体", "医疗共同体"],
  "区域医疗中心": ["区域医疗中心", "国家区域医疗中心", "国家医学中心", "医学中心", "医疗资源区域布局"],
  "护理": ["护理", "护士", "老年护理", "长期护理", "安宁疗护"],
  "医保目录": ["医保目录", "药品目录", "国家基本医疗保险", "谈判药品", "限定支付"],
  "医养结合": ["医养结合", "老年健康", "养老机构", "失能老年人"],
  "飞行检查": ["飞行检查", "专项检查", "现场检查", "医保基金监管"]
};
const policyForecasts = {
  "医共体": [
    ["运行评价", "从建设方案转向监测指标、绩效评价和连续服务质量评价。"],
    ["资源下沉", "县域医共体会继续围绕基层能力、人员流动、检查检验共享和信息化协同深化。"],
    ["医保协同", "支付方式、总额预算和基金监管会更深嵌入县域医共体治理。"]
  ],
  "区域医疗中心": [
    ["均衡布局", "重点会从设置中心转向跨区域服务能力、疑难重症承接和输出医院责任。"],
    ["专科能力", "儿童、肿瘤、骨科、中西医结合等专科中心将继续成为政策抓手。"],
    ["绩效评估", "未来更可能强化服务半径、转诊结构、学科带动和区域协同成效评价。"]
  ],
  "护理": [
    ["供给扩容", "护理服务将继续向老年护理、康复护理、安宁疗护和居家护理延伸。"],
    ["人才建设", "护士队伍、专科护士、护理质量控制和薪酬激励会成为持续政策主题。"],
    ["支付衔接", "长期护理保险、互联网护理和医疗服务价格项目会影响护理服务落地。"]
  ],
  "医保目录": [
    ["动态调整", "目录管理将继续强调准入谈判、续约、限定支付范围和真实世界证据。"],
    ["多元支付", "医保目录会与商保创新药目录、DRG/DIP支付和药品供应保障联动。"],
    ["精细监管", "未来重点会落到目录执行、处方流转、外配药和基金使用风险控制。"]
  ],
  "医养结合": [
    ["服务融合", "政策会继续推动医疗机构、养老机构、社区和家庭之间的连续服务。"],
    ["失能照护", "失能老年人评估、长期照护服务和长期护理保险会成为关键连接点。"],
    ["基层承接", "家庭医生、社区卫生服务和老年健康管理将承担更多前端支撑功能。"]
  ],
  "飞行检查": [
    ["常态监管", "飞行检查会从专项行动转向医保基金使用的常态化、穿透式监管。"],
    ["智能审核", "大数据筛查、信用管理和经办稽核会成为发现问题的重要前置机制。"],
    ["闭环整改", "未来会更强调检查、曝光、追回、处罚和制度修复的闭环。"]
  ]
};
const policyMilestones = [
  {
    year: 2009,
    stage: "医改启动",
    title: "医药卫生体制改革近期重点实施方案（2009-2011年）",
    summary: "围绕基本医保、国家基本药物、基层医疗卫生服务体系、基本公共卫生均等化和公立医院改革试点五项重点改革，推动基本医疗卫生制度框架成形。",
    tags: ["公平可及", "基层强基", "基本公共卫生"],
    themes: ["医改", "基层卫生", "基本医保"],
    source: "https://www.nhc.gov.cn/tigs/c100053/200904/8b35e426c95b41e88a30a9091e18dbd1.shtml"
  },
  {
    year: 2016,
    stage: "战略上升",
    title: "“健康中国2030”规划纲要",
    summary: "将健康优先纳入国家战略，提出全生命周期健康服务、健康环境、健康产业和主要健康指标目标，成为后续健康中国行动和专项规划的上位框架。",
    tags: ["健康优先", "全生命周期", "2030目标"],
    themes: ["健康中国", "战略规划", "健康指标"],
    source: "https://www.nhsa.gov.cn/art/2016/10/25/art_104_6428.html"
  },
  {
    year: 2019,
    stage: "行动化",
    title: "健康中国行动与组织实施考核",
    summary: "从战略纲要转向可执行专项行动，围绕健康知识普及、合理膳食、全民健身、慢病防控、重点人群健康等方向建立行动体系和考核机制。",
    tags: ["专项行动", "考核评价", "慢病防控"],
    themes: ["健康中国行动", "慢病管理", "健康促进"],
    source: "https://www.scio.gov.cn/gwyzclxcfh/cfh/2019n_15127/2019n07y15r/wjxgzc_15510/202208/t20220808_303202.html"
  },
  {
    year: 2021,
    stage: "高质量发展",
    title: "推动公立医院高质量发展",
    summary: "政策重心从规模扩张转向体系重塑、能力提升、运营管理、绩效评价和公益性维护，推动公立医院成为优质高效医疗服务体系的主体支撑。",
    tags: ["公立医院", "质量效率", "公益性"],
    themes: ["公立医院改革", "医疗质量", "绩效评价"],
    source: "https://www.scio.gov.cn/gwyzclxcfh/cfh/2021n_16129/2021n06y07rxw/xgbdbj_16313/202208/t20220808_306994.html"
  },
  {
    year: 2022,
    stage: "规划统筹",
    title: "“十四五”国民健康规划",
    summary: "面向2025年统筹公共卫生、医疗服务、中医药、老龄健康、健康产业和治理能力，强调预防为主、基层强化、资源均衡和改革创新。",
    tags: ["资源均衡", "公共卫生", "老龄健康"],
    themes: ["国民健康规划", "公共卫生", "资源配置"],
    source: "https://www.mee.gov.cn/zcwj/gwywj/202205/t20220520_982776.shtml"
  },
  {
    year: 2022,
    stage: "数字治理",
    title: "“十四五”全民健康信息化规划",
    summary: "推动全民健康信息平台、互联互通、数据治理、便民服务和网络安全建设，为政策监测、绩效评价和跨机构协同提供数字底座。",
    tags: ["信息化", "数据治理", "互联互通"],
    themes: ["健康信息化", "数据治理", "平台互联"],
    source: "https://www.ndcpa.gov.cn/jbkzzx/c100030/common/content/content_1658745812574605312.html"
  },
  {
    year: 2024,
    stage: "三医协同",
    title: "深化医药卫生体制改革2024年重点工作任务",
    summary: "围绕三医协同发展和治理，继续推进三明医改经验、分级诊疗、药品耗材治理、医保支付和公立医院改革等重点任务联动。",
    tags: ["三医协同", "三明医改", "分级诊疗"],
    themes: ["医改任务", "医保支付", "分级诊疗"],
    source: "https://www.mee.gov.cn/zcwj/gwywj/202406/t20240607_1075327.shtml"
  },
  {
    year: 2025,
    stage: "深化推进",
    title: "2025年全国卫生健康体改工作会议",
    summary: "体改工作进一步强调以地市为单元推进改革、坚持公益性导向、把强基层作为重点，并持续深化公立医院改革和医防协同。",
    tags: ["地市单元", "公益性改革", "基层重点"],
    themes: ["体制改革", "基层卫生", "公立医院"],
    source: "https://www.nhc.gov.cn/tigs/c100052/202501/4355b79ee84247af9c4a9befbd1a55a1.shtml"
  }
];
const nationalHealthPlanTasks = [
  {
    id: "life-cycle",
    stage: "优化全生命周期健康服务",
    task: "完善妇幼、儿童青少年、职业人群、老年人和重点慢病人群连续健康服务",
    lead: [["nhc_maternal", "妇女卫生处"], ["nhc_maternal", "儿童卫生处"], ["nhc_ageing", "健康服务处"], ["nhc_occupational", "预防处"]],
    levers: ["服务规范", "重点人群健康管理", "医养结合", "职业健康保护"],
    keywords: ["妇幼", "儿童健康", "老年健康", "医养结合", "职业健康", "慢病管理"],
    output: "形成重点人群服务包、能力标准、绩效指标和监测评价口径"
  },
  {
    id: "public-health-security",
    stage: "筑牢卫生健康安全屏障",
    task: "强化传染病监测预警、突发公共卫生事件处置、免疫规划和医防协同",
    lead: [["cdc_monitoring", "传染病监测处"], ["cdc_monitoring", "预警处"], ["cdc_emergency", "应急处置处"], ["cdc_immunization", "免疫规划处"], ["nhc_emergency", "公共卫生医疗管理处"]],
    levers: ["监测预警规则", "应急预案", "免疫规划", "医防协同流程"],
    keywords: ["疾控", "传染病", "监测预警", "免疫规划", "应急处置", "公共卫生"],
    output: "形成风险清单、预警触发、联动处置和复盘评估闭环"
  },
  {
    id: "integrated-care",
    stage: "完善优质高效整合型医疗卫生服务体系",
    task: "推动优质医疗资源扩容下沉、分级诊疗、医共体和基层服务能力提升",
    lead: [["nhc_planning", "发展规划处"], ["nhc_medical", "医疗资源处"], ["nhc_primary", "运行评价处"], ["nhc_primary", "家庭医生处"], ["nhc_reform", "综合协调处"]],
    levers: ["资源配置规划", "区域医疗中心", "县域医共体", "家庭医生签约", "基层绩效评价"],
    keywords: ["区域医疗中心", "医疗资源", "分级诊疗", "医共体", "基层", "家庭医生"],
    output: "形成区域资源布局、转诊规则、县域评价和基层能力清单"
  },
  {
    id: "quality-reform",
    stage: "推进医疗质量和公立医院高质量发展",
    task: "提升医疗质量安全、合理检查用药、公立医院运营绩效和现代医院管理水平",
    lead: [["nhc_medical", "医疗管理处"], ["nhc_drug", "药物政策处"], ["nhc_reform", "公立医院改革处"], ["nhc_finance", "经济管理处"]],
    levers: ["质控指标", "合理医疗检查", "合理用药", "绩效考核", "运营管理"],
    keywords: ["医疗质量", "医疗安全", "合理医疗检查", "合理用药", "公立医院", "绩效考核"],
    output: "形成质量安全指标、控费改进清单和医院运营评价口径"
  },
  {
    id: "medical-security",
    stage: "深化医保、医药和医疗协同治理",
    task: "完善医保目录、支付方式、医疗服务价格、药品耗材招采和基金监管协同机制",
    lead: [["nhsa_services", "医保目录处"], ["nhsa_services", "支付方式改革处"], ["nhsa_price", "医疗服务价格处"], ["nhsa_price", "药品耗材招采处"], ["nhsa_fund", "基金监管处"]],
    levers: ["目录准入", "DRG/DIP", "价格项目", "集中采购", "飞行检查"],
    keywords: ["医保目录", "DRG", "DIP", "医疗服务价格", "集采", "基金监管"],
    output: "形成医保政策工具包、价格支付联动和基金风险治理闭环"
  },
  {
    id: "digital-governance",
    stage: "培育卫生健康高质量发展新动能",
    task: "推动全民健康信息平台、数据治理、智慧医院、人工智能和统计监测能力建设",
    lead: [["nhc_planning", "信息统计处"], ["nhsa_planning", "信息化处"], ["cdc_monitoring", "信息平台处"], ["nhc_science", "项目一处"]],
    levers: ["数据标准", "平台互联互通", "智慧医院", "人工智能应用", "统计监测"],
    keywords: ["信息化", "健康医疗大数据", "互联互通", "智慧医院", "人工智能", "统计"],
    output: "形成数据目录、共享接口、应用场景和安全治理规则"
  }
];
const blockedPolicyUrlPattern = /(download\.html|\/col\/col\d+\/index\.html|\/common\/(?:list|second\/list)\.html|\/index\.html(?:$|[?#])|new_list\.shtml)/i;
const blockedPolicyTextPattern = /(客户端下载页|索引\s*标题\s*发文字号\s*发布日期|政策解读|政府信息公开指南|政府信息公开制度|机构职能|内设机构|主要职责|政务公开|手机版|微信公众号|首页|栏目|列表页|党建工作-|通知公告-|法律法规$|其他$)/;
const blockedInterpretationPattern = /(\/zhengce\/jiedu\/|\/zhengce\/tujie\/|一图读懂|图表：|详解《|聚焦《|出炉，|新华社权威快报|新闻发布会)/;
const concretePolicySignalPattern = /(国卫|医保|国中医药|国疾控|卫办|医保办|发改|财社|国办发|国发|令第|公告|通知|意见|办法|规划|方案|标准|指南|目录|细则|决定|批复|函|令|公报|工作要点|实施方案|行动计划|监测指标体系|设置标准)/;
const invalidAgencyPattern = /^(\d+|中国政府网|.*官网|来源.*)$/;
const categoryRules = [
  ["nhc_medical", "医疗管理处", /检查检验结果互认|合理医疗检查|医疗质量行动|医疗质量安全改进|质控指标/],
  ["nhc_population", "政策协调处", /优化生育政策|生育支持|生育友好|人口长期均衡|人口高质量发展|三孩/],
  ["nhc_population", "家庭发展指导处", /健康家庭|家庭健康|计划生育特殊家庭|家庭发展/],
  ["nhsa_fund", "飞行检查处", /飞行检查|专项检查|现场检查/],
  ["nhsa_fund", "信用管理处", /信用评价|信用管理|信息披露|黑名单|失信/],
  ["nhsa_fund", "经办稽核处", /稽核|经办内控|经办机构|内控管理/],
  ["nhsa_fund", "基金监管处", /基金监管|医保基金|欺诈骗保|违法违规|监督检查|常态化监管/],
  ["nhsa_price", "药品耗材招采处", /集采|集中带量采购|带量采购|药品采购|耗材|招标采购|挂网|中选|配送|结算/],
  ["nhsa_price", "医疗服务价格处", /医疗服务价格|价格项目|价格调整|价格治理|价格立项|收费标准/],
  ["nhsa_price", "价格监测处", /价格监测|价格信息|价格指数/],
  ["nhsa_price", "采购平台处", /采购平台|招采平台|平台建设/],
  ["nhsa_services", "支付方式改革处", /DRG|DIP|支付方式|按病种|病组|付费|总额预算/],
  ["nhsa_services", "医保目录处", /医保目录|药品目录|医用耗材目录|谈判药品|限定支付|国家基本医疗保险|商保创新药目录/],
  ["nhsa_services", "异地就医结算处", /异地就医|跨省直接结算|联网结算|转诊备案/],
  ["nhsa_services", "定点协议管理处", /定点医药机构|定点医疗机构|协议管理|医保服务协议/],
  ["nhsa_services", "经济性评价处", /经济性评价|卫生技术评估|药物经济学/],
  ["nhsa_benefits", "长期护理保险处", /长期护理|长护险/],
  ["nhsa_benefits", "医疗救助处", /医疗救助|困难群众|低收入|救助对象/],
  ["nhsa_benefits", "生育保障处", /生育保险|生育保障|生育津贴/],
  ["nhsa_benefits", "筹资待遇处", /基本医疗保险|居民医保|职工医保|待遇保障|参保|筹资|报销|门诊共济|大病保险/],
  ["nhsa_planning", "信息化处", /医保信息化|医保信息平台|医保电子凭证|编码标准|医保码/],
  ["nhsa_planning", "法规标准处", /医疗保障法|医保标准|行政复议|行政应诉|规章/],
  ["nhsa_planning", "规划统计处", /医疗保障事业发展规划|医保规划|统计/],
  ["nhc_primary", "家庭医生处", /家庭医生|签约服务|家庭病床/],
  ["nhc_primary", "运行评价处", /县域医共体|紧密型|医疗卫生共同体|基层医疗卫生机构医疗质量|基层运行|乡村医生|村卫生室|乡镇卫生院|社区卫生服务/],
  ["nhc_primary", "基本公共卫生处", /基本公共卫生|慢病管理|老年人健康管理|健康档案|两癌检查|地方病防治/],
  ["nhc_primary", "综合处", /基层|便民惠民|基层医疗卫生/],
  ["cdc_monitoring", "预警处", /传染病疫情预警|疫情预警|预警管理/],
  ["cdc_monitoring", "传染病监测处", /传染病监测|疫情监测|监测预警|法定传染病/],
  ["cdc_immunization", "免疫规划处", /免疫规划|疫苗|接种|百白破|白破/],
  ["cdc_immunization", "环境卫生处", /环境卫生|饮用水|公共场所卫生|健康危害因素/],
  ["cdc_immunization", "学校卫生处", /学校卫生|学生健康|校园/],
  ["cdc_emergency", "应急处置处", /疾控应急|疫情处置|突发急性传染病|应急处置/],
  ["nhc_emergency", "医疗应急管理处", /医疗应急|卫生应急|突发公共卫生|应急预案|重大疫情|紧急医学救援/],
  ["nhc_emergency", "医疗应急指导处", /医疗救治|应急救治|重症救治|救援队伍/],
  ["nhc_emergency", "公共卫生医疗管理处", /重大疾病|慢性病防控|艾滋|结核|传染病医疗|公共卫生医疗/],
  ["nhc_emergency", "血液管理处", /血液|采供血|献血/],
  ["nhc_emergency", "医疗监督和行风管理处", /行风|医疗监督|纠风|廉洁|投诉|依法执业|综合监管/],
  ["nhc_emergency", "安全生产处", /安全生产|消防安全|生产安全/],
  ["nhc_medical", "心理健康与精神卫生处", /精神卫生|心理健康|精神障碍/],
  ["nhc_medical", "护理与康复处", /护理|康复|安宁疗护/],
  ["nhc_medical", "医疗管理处", /医疗质量|质量安全|医院感染|医疗安全|临床路径|诊疗规范|医疗技术|病历|质控指标|检查检验结果互认|合理医疗检查/],
  ["nhc_medical", "医疗机构处", /医院|医疗机构|县医院|中医医院|专科|区域医疗中心|急救|诊所|门诊部|医疗服务体系/],
  ["nhc_medical", "医疗资源处", /医疗资源|床位|医学中心|区域医疗|资源扩容|医疗卫生服务体系/],
  ["nhc_reform", "公立医院改革处", /公立医院|现代医院管理|薪酬|绩效|公立医院高质量发展/],
  ["nhc_reform", "督导评价处", /督导|评价|考核|监测评价/],
  ["nhc_reform", "政策研究处", /三明医改|医改经验|政策研究/],
  ["nhc_reform", "综合协调处", /医改|医药卫生体制改革|改革重点任务|三医联动|分级诊疗|医联体|双向转诊|上下转诊/],
  ["nhc_science", "医学教育处", /继续医学教育|医学教育|住院医师规范化培训|专科医师|学分管理|人才培养/],
  ["nhc_science", "项目一处", /科技创新|医学科技|重点实验室|科研|科技计划|科技促进卫生健康/],
  ["nhc_science", "规划评估处", /科技规划|科技评估|规划评估/],
  ["nhc_science", "生物安全一处", /生物安全|实验室安全|病原微生物/],
  ["nhc_food", "食品安全标准管理处", /食品安全国家标准|食品标准|食品添加剂|食品接触材料|预包装食品标签|特殊膳食/],
  ["nhc_food", "食品安全风险监测与评估处", /食品安全风险监测|风险评估|食源性疾病|食品安全风险/],
  ["nhc_food", "食品营养处", /食品营养|营养健康|国民营养|特殊医学用途配方食品/],
  ["nhc_maternal", "出生缺陷防治处", /出生缺陷|产前筛查|新生儿疾病筛查|辅助生殖/],
  ["nhc_maternal", "儿童卫生处", /儿童健康|儿童医疗|儿童保健|婴幼儿|托育|早期发展/],
  ["nhc_maternal", "妇女卫生处", /妇幼|妇女|母婴|孕产妇|生育友好医院|母婴安全/],
  ["nhc_population", "家庭发展指导处", /健康家庭|家庭发展|计划生育特殊家庭|托育|婴幼儿照护|普惠托育/],
  ["nhc_population", "政策协调处", /优化生育|生育支持|生育友好|人口长期均衡|三孩/],
  ["nhc_population", "监测评估处", /人口监测|监测预警|人口预测|人口评估/],
  ["nhc_ageing", "医养结合处", /医养结合|养老|失能老人/],
  ["nhc_ageing", "健康服务处", /老龄|老年健康|老年人|老年医学|老年病|安宁疗护|临终关怀/],
  ["nhc_occupational", "职业病管理处", /职业病|尘肺|职业病诊断|职业病防治/],
  ["nhc_occupational", "技术服务管理处", /职业卫生技术服务|职业健康检查|放射卫生|技术服务/],
  ["nhc_occupational", "预防处", /职业病危害|危害监测|职业健康风险|健康企业|职业健康保护/],
  ["tcm_admin", "中医医院管理处", /中医医院|中西医协同|中医医疗机构|中医医院评审/],
  ["tcm_admin", "中药管理处", /中药|中药饮片|中成药/],
  ["tcm_admin", "中医药服务处", /中医药|中医|中医药服务|基层中医药/],
  ["nhc_drug", "药品供应保障协调处", /短缺药|短缺药品|药品供应|药品保障/],
  ["nhc_drug", "药物政策处", /合理用药|处方管理|外配处方|药物政策|基本药物/],
  ["nhc_drug", "药品目录管理处", /基本药物目录|罕见病目录|药品目录/],
  ["nhc_publicity", "健康宣教处", /健康教育|健康促进|科普|健康宣教|健康知识/],
  ["nhc_publicity", "新闻网络处", /新闻发布|网络宣传|舆情|信息发布/],
  ["nhc_international", "国际组织处", /世界卫生组织|国际组织|全球卫生/],
  ["nhc_international", "港澳台处", /港澳台|台湾|香港|澳门/],
  ["nhc_legal", "立法处", /法律|条例|办法|规章|传染病防治法|基本医疗卫生与健康促进法/],
  ["nhc_legal", "标准处", /卫生标准|国家标准|行业标准|标准化/],
  ["nhc_legal", "法制审核处", /合法性审查|行政复议|行政应诉|规范性文件/],
  ["nhc_finance", "预算管理处", /预算|财政补助|资金管理|基本公共卫生服务经费/],
  ["nhc_finance", "资产管理处", /设备更新|资产|医疗设备|配置许可/],
  ["nhc_finance", "乡村振兴处", /乡村振兴|健康扶贫|脱贫地区/],
  ["nhc_hr", "专业人才管理处", /卫生健康人才|专业技术人员|医师资格|护士执业|人才队伍/],
  ["nhc_hr", "劳动工资处", /薪酬|工资|绩效工资/],
  ["nhc_planning", "信息统计处", /信息化|互联网|智慧医院|电子健康|数据|互联互通|远程医疗|统计|检查检验结果互认|全民健康信息平台/],
  ["nhc_planning", "爱国卫生工作办公室", /爱国卫生|健康城市|健康乡村|健康环境|控烟|烟草控制/],
  ["nhc_planning", "发展规划处", /规划|纲要|实施方案|健康中国|健康行动|体系建设|资源配置|十四五|十五五/],
  ["nhc_planning", "建设装备处", /建设项目|基础设施|装备|设备配置|能力建设/]
];

function classifyPolicy(policy) {
  const explicitTopic = topics.find((topic) => topic.id === policy.topic);
  if (explicitTopic && explicitTopic.children.includes(policy.secondary)) {
    return { topic: policy.topic, secondary: policy.secondary, assignment: policy.assignment || "人工归口" };
  }
  const text = `${policy.title} ${policy.summary} ${policy.agency} ${policy.level} ${policy.keywords}`;
  const match = categoryRules.find(([, , pattern]) => pattern.test(text));
  const topic = match ? match[0] : "nhc_planning";
  const secondary = match ? match[1] : defaultChild;
  return { topic, secondary, assignment: "规则归口" };
}

function extractDocumentNo(policy) {
  const text = `${policy.documentNo || ""} ${policy.keywords || ""} ${policy.summary || ""} ${policy.title || ""}`;
  const patterns = [
    /(?:国卫|国中医药|医保|国疾控|国办|国发|财社|人社部发|卫办|发改社会|药监)[^，。；;\s（）()《》]{0,18}[〔\[]\d{4}[〕\]][^，。；;\s（）()《》]{0,8}号/g,
    /[A-Z]{1,4}\s?\d{3,5}[—-]\d{4}/g,
    /GB\s?\d{3,5}(?:\.\d+)?[—-]\d{4}/gi,
    /WS\/T\s?\d{3,5}[—-]\d{4}/gi
  ];
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match?.[0]) return match[0].replace(/\s+/g, "");
  }
  return "文号待核";
}

function isConcretePolicyDocument(policy) {
  const url = policy.url || "";
  const text = `${policy.title || ""} ${policy.summary || ""}`;
  const signalText = `${policy.title || ""} ${policy.summary || ""} ${policy.documentNo || ""} ${policy.level || ""}`;
  const agency = String(policy.agency || "").trim();
  if (blockedPolicyUrlPattern.test(url)) return false;
  if (blockedPolicyTextPattern.test(text)) return false;
  if (blockedInterpretationPattern.test(`${url} ${text}`)) return false;
  if (!agency || invalidAgencyPattern.test(agency)) return false;
  return concretePolicySignalPattern.test(signalText);
}

const rawPolicyDocuments = [
  ...(typeof policyReviewedDocuments !== "undefined"
    ? policyReviewedDocuments
    : [
        ...(typeof policyDocuments === "undefined" ? [] : policyDocuments),
        ...(typeof policySupplementDocuments === "undefined" ? [] : policySupplementDocuments)
      ])
].filter(isConcretePolicyDocument).filter((policy, index, items) => {
  const key = `${policy.url || ""}::${policy.title}`;
  return items.findIndex((item) => `${item.url || ""}::${item.title}` === key) === index;
});

const policies = rawPolicyDocuments.map((policy, index) => ({
  ...policy,
  ...classifyPolicy(policy),
  id: policy.id || `doc-${String(index + 1).padStart(3, "0")}`,
  sourceType: "具体文件",
  documentNo: policy.documentNo || extractDocumentNo(policy)
}));
const relatedMaterials = typeof policyRelatedMaterials === "undefined" ? [] : policyRelatedMaterials;

const years = [...new Set(policies.map((policy) => policy.year))].sort((a, b) => a - b);
const levelOrder = ["通知", "意见", "方案", "规划", "公告", "办法", "条例", "规定", "决定", "批复", "工作要点", "指南", "标准", "目录", "函", "政策文件"];
const levels = [...new Set(policies.map((policy) => policy.level || "政策文件"))].sort((a, b) => {
  const ai = levelOrder.indexOf(a);
  const bi = levelOrder.indexOf(b);
  if (ai !== -1 || bi !== -1) return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
  return a.localeCompare(b, "zh-Hans-CN");
});
const validityOrder = ["现行有效", "尚未施行", "已废止", "已失效", "征求意见", "待核验", "不适用"];
const documentTypeOrder = ["正式政策", "征求意见", "政策解读", "公示公告", "统计信息", "其他资料"];

const els = {
  svg: document.querySelector("#policyMap"),
  topicFilter: document.querySelector("#topicFilter"),
  secondaryFilter: document.querySelector("#secondaryFilter"),
  yearFilter: document.querySelector("#yearFilter"),
  agencyFilter: document.querySelector("#agencyFilter"),
  levelFilter: document.querySelector("#levelFilter"),
  validityFilter: document.querySelector("#validityFilter"),
  documentTypeFilter: document.querySelector("#documentTypeFilter"),
  sortFilter: document.querySelector("#sortFilter"),
  searchInput: document.querySelector("#searchInput"),
  topSearchResult: document.querySelector("#topSearchResult"),
  legend: document.querySelector("#legend"),
  statDocs: document.querySelector("#statDocs"),
  statFiltered: document.querySelector("#statFiltered"),
  statTopics: document.querySelector("#statTopics"),
  statYears: document.querySelector("#statYears"),
  moduleCollected: document.querySelector("#moduleCollected"),
  moduleMapped: document.querySelector("#moduleMapped"),
  moduleRelations: document.querySelector("#moduleRelations"),
  latestList: document.querySelector("#latestList"),
  qualityManual: document.querySelector("#qualityManual"),
  qualityRule: document.querySelector("#qualityRule"),
  qualitySources: document.querySelector("#qualitySources"),
  qualityLatest: document.querySelector("#qualityLatest"),
  governanceDataThrough: document.querySelector("#governanceDataThrough"),
  governanceReviewedAt: document.querySelector("#governanceReviewedAt"),
  governanceCandidateCount: document.querySelector("#governanceCandidateCount"),
  observabilityUpdated: document.querySelector("#observabilityUpdated"),
  observabilityMetrics: document.querySelector("#observabilityMetrics"),
  sourceHealthList: document.querySelector("#sourceHealthList"),
  filterCount: document.querySelector("#filterCount"),
  mapStatus: document.querySelector("#mapStatus"),
  matrix: document.querySelector("#matrix"),
  secondaryChips: document.querySelector("#secondaryChips"),
  detailTopic: document.querySelector("#detailTopic"),
  detailTitle: document.querySelector("#detailTitle"),
  detailDate: document.querySelector("#detailDate"),
  detailSummary: document.querySelector("#detailSummary"),
  detailMeta: document.querySelector("#detailMeta"),
  detailUrl: document.querySelector("#detailUrl"),
  continuityInput: document.querySelector("#continuityInput"),
  applyContinuity: document.querySelector("#applyContinuity"),
  continuityChart: document.querySelector("#continuityChart"),
  continuityTitle: document.querySelector("#continuityTitle"),
  continuitySummary: document.querySelector("#continuitySummary"),
  trendMetrics: document.querySelector("#trendMetrics"),
  continuityTags: document.querySelector("#continuityTags"),
  forecastPanel: document.querySelector("#forecastPanel"),
  trendPresets: document.querySelector("#trendPresets"),
  trendStageList: document.querySelector("#trendStageList"),
  continuityList: document.querySelector("#continuityList"),
  taxonomyList: document.querySelector("#taxonomyList"),
  taskOverview: document.querySelector("#taskOverview"),
  taskBoard: document.querySelector("#taskBoard"),
  structureMetrics: document.querySelector("#structureMetrics"),
  relationList: document.querySelector("#relationList"),
  materialSummary: document.querySelector("#materialSummary"),
  materialList: document.querySelector("#materialList"),
  milestoneList: document.querySelector("#milestoneList"),
  timeline: document.querySelector("#timeline"),
  sourceList: document.querySelector("#sourceList"),
  sourceCount: document.querySelector("#sourceCount"),
  exportCsv: document.querySelector("#exportCsv"),
  toggleSources: document.querySelector("#toggleSources"),
  resetView: document.querySelector("#resetView")
};

const topicById = new Map(topics.map((topic) => [topic.id, topic]));
const ministries = [
  { id: "nhc", name: "国家卫生健康委", agencyId: "国家卫生健康委员会", color: "#1f8a84", topicPrefix: "nhc_" },
  { id: "nhsa", name: "国家医保局", agencyId: "国家医疗保障局", color: "#b17c1a", topicPrefix: "nhsa_" },
  { id: "cdc", name: "国家疾控局", agencyId: "国家疾病预防控制局", color: "#bf6a4a", topicPrefix: "cdc_" },
  { id: "tcm", name: "国家中医药局", agencyId: "国家中医药管理局", color: "#84624a", topicPrefix: "tcm_" }
];
const ministryByTopic = new Map(topics.map((topic) => {
  const ministry = ministries.find((item) => topic.id.startsWith(item.topicPrefix)) || ministries[0];
  return [topic.id, ministry];
}));
const taxonomyReferences = [
  {
    scope: "国家卫生健康委",
    source: "国家卫生健康委员会机构设置",
    url: "https://www.nhc.gov.cn/wjw/jgsz/jgsz.shtml",
    note: "用于卫健委办公厅、人事司、规划发展与信息化司、财务司、法规司、体改司、医政司、基层司、医疗应急司、科教司、药政司、食品安全标准司、老龄司、妇幼司、职业健康司、人口家庭司、宣传司、国际合作司等司局及处室口径。"
  },
  {
    scope: "国家医保局",
    source: "国家医疗保障局内设机构",
    url: "https://www.nhsa.gov.cn/art/2018/9/25/art_35_298.html",
    note: "用于医保局规划财务法规、待遇保障、医药服务管理、医药价格和招标采购、基金监管等司局口径。"
  },
  {
    scope: "国家医保局",
    source: "国家医疗保障局职能配置、内设机构和人员编制规定",
    url: "https://www.gov.cn/zhengce/202203/content_3635328.htm",
    note: "用于医保待遇、目录支付、价格招采、基金监管、经办信息化等职责边界校核。"
  },
  {
    scope: "国家疾控局",
    source: "国家疾病预防控制局职能配置、内设机构和人员编制规定",
    url: "https://www.gov.cn/zhengce/2022-02/16/content_5674041.htm",
    note: "用于监测预警、应急处置、传染病防控、卫生与免疫规划、综合监督、科技教育与国际合作等疾控业务司局口径。"
  },
  {
    scope: "国家中医药局",
    source: "国务院办公厅关于印发国家中医药管理局职能配置内设机构和人员编制规定的通知",
    url: "https://www.gov.cn/zhengce/zhengceku/2010-11/18/content_7729.htm",
    note: "用于中医医政、中药管理、中医药服务、传承创新及相关业务归口校核。"
  }
];
const agencyGroups = [
  { id: "国家卫生健康委员会", name: "国家卫生健康委" },
  { id: "国家医疗保障局", name: "国家医保局" },
  { id: "国家中医药管理局", name: "国家中医药局" },
  { id: "国家疾病预防控制局", name: "国家疾控局" },
  { id: "国家发展和改革委员会", name: "国家发展改革委" },
  { id: "财政部", name: "财政部" },
  { id: "人力资源和社会保障部", name: "人社部" },
  { id: "民政部", name: "民政部" },
  { id: "教育部", name: "教育部" },
  { id: "国家药品监督管理局", name: "国家药监局" }
];
let activeId = null;
let graph = { nodes: [], links: [], nodeEls: new Map(), linkEls: [], labelEls: new Map() };
let transform = { x: 0, y: 0, k: 1 };
let targetTransform = null;
let animationId = null;
let showAllSources = false;

function initControls() {
  els.statDocs.textContent = policies.length;
  els.statTopics.textContent = topics.length;
  els.statYears.textContent = years.length;
  els.moduleCollected.textContent = policies.length;
  els.moduleMapped.textContent = topics.length;
  renderPlatformDashboard();
  els.topicFilter.innerHTML = ['<option value="all">全部司局</option>', ...topics.map((topic) => `<option value="${topic.id}">${topic.name}</option>`)].join("");
  updateSecondaryOptions();
  els.yearFilter.innerHTML = ['<option value="all">全部年份</option>', ...years.map((year) => `<option value="${year}">${year}</option>`)].join("");
  els.agencyFilter.innerHTML = ['<option value="all">全部重点机关</option>', ...agencyGroups.map((agency) => `<option value="${escapeAttr(agency.id)}">${agency.name}</option>`)].join("");
  els.levelFilter.innerHTML = ['<option value="all">全部文件类型</option>', ...levels.map((level) => `<option value="${escapeAttr(level)}">${level}</option>`)].join("");
  els.validityFilter.innerHTML = ['<option value="all">全部效力状态</option>', ...validityOrder.map((status) => `<option value="${status}">${status}</option>`)].join("");
  els.documentTypeFilter.innerHTML = ['<option value="all">全部资料类型</option>', ...documentTypeOrder.map((type) => `<option value="${type}">${type}</option>`)].join("");
  renderLegend();
  renderTaxonomyList();
}

function updateSecondaryOptions() {
  const selectedTopic = els.topicFilter.value;
  const children = selectedTopic === "all"
    ? [...new Set(topics.flatMap((topic) => topic.children))]
    : topicById.get(selectedTopic).children;
  const previous = els.secondaryFilter.value;
  els.secondaryFilter.innerHTML = ['<option value="all">全部处室</option>', ...children.map((child) => `<option value="${child}">${child}</option>`)].join("");
  els.secondaryFilter.value = children.includes(previous) ? previous : "all";
}

function renderLegend() {
  els.legend.innerHTML = topics.map((topic) => {
    const count = policies.filter((policy) => policy.topic === topic.id).length;
    return `<button class="legend-row" type="button" data-topic="${topic.id}"><span><i class="swatch" style="background:${topic.color}"></i>${topic.name}</span><strong>${count}</strong></button>`;
  }).join("");
  els.legend.querySelectorAll(".legend-row").forEach((button) => {
    button.addEventListener("click", () => {
      els.topicFilter.value = button.dataset.topic;
      updateSecondaryOptions();
      els.secondaryFilter.value = "all";
      activeId = null;
      update();
    });
  });
}

function renderPlatformDashboard() {
  const latest = sortPolicies(policies).slice(0, 5);
  const manualCount = policies.filter((policy) => policy.assignment === "人工归口").length;
  const ruleCount = policies.filter((policy) => policy.assignment === "规则归口").length;
  const sourceHosts = new Set(policies.map((policy) => {
    try {
      return new URL(policy.url).hostname;
    } catch {
      return "unknown";
    }
  }));
  els.qualityManual.textContent = manualCount;
  els.qualityRule.textContent = ruleCount;
  els.qualitySources.textContent = sourceHosts.size;
  els.qualityLatest.textContent = latest[0]?.date || "-";
  renderGovernanceStatus(latest[0]?.date || null);
  els.latestList.innerHTML = latest.map((policy) => {
    const topic = topicById.get(policy.topic);
    return `
      <a href="${policy.url}" target="_blank" rel="noreferrer" class="latest-item" style="border-left:4px solid ${topic.color}">
        <span>${policy.date} / ${policy.documentNo}</span>
        <strong>${policy.title}</strong>
        <em>${topic.name} / ${policy.secondary}</em>
      </a>
    `;
  }).join("");
}

function renderGovernanceStatus(fallbackDate) {
  const governance = typeof policyGovernance === "undefined" ? null : policyGovernance;
  if (els.governanceDataThrough) els.governanceDataThrough.textContent = governance?.dataThrough || fallbackDate || "-";
  if (els.governanceReviewedAt) els.governanceReviewedAt.textContent = String(governance?.lastReviewedAt || "-").slice(0, 10);
  if (els.governanceCandidateCount) {
    const count = governance?.counts?.candidates || 0;
    els.governanceCandidateCount.textContent = `${count} 条待审核`;
  }
  renderObservabilityMetrics(governance);
  if (!els.sourceHealthList) return;
  const sources = governance?.sourceHealth?.sources || [];
  const statusLabels = {
    verified: "人工核验",
    healthy: "正常",
    degraded: "部分异常",
    unavailable: "不可用",
    unknown: "未检测"
  };
  els.sourceHealthList.innerHTML = sources.map((source) => `
    <article class="source-health source-health--${escapeAttr(source.status || "unknown")}">
      <div>
        <span>${statusLabels[source.status] || source.status}</span>
        <strong>${source.name}</strong>
      </div>
      <dl>
        <dt>最近检测</dt><dd>${String(source.checkedAt || "-").slice(0, 10)}</dd>
        <dt>最新政策</dt><dd>${source.latestKnownPolicyDate || "待核"}</dd>
        <dt>已审记录</dt><dd>${source.reviewedDocuments ?? 0}</dd>
      </dl>
      <a href="${source.policyList || source.homepage}" target="_blank" rel="noreferrer">查看官方政策源</a>
    </article>
  `).join("") || '<p class="empty-note">暂无来源健康记录。</p>';
}

function renderObservabilityMetrics(governance) {
  if (!els.observabilityMetrics) return;
  const metrics = governance?.p3;
  const link = metrics?.linkHealth || {};
  const collection = metrics?.collection || {};
  const review = metrics?.review || {};
  const automatic = metrics?.autoPublication || {};
  const cards = [
    {
      value: formatPercent(link.availabilityRate),
      label: "官方链接可达率",
      detail: `${link.reachable || 0}/${link.decisive || 0} 条有明确结果的链接可达${link.inconclusive ? `，${link.inconclusive} 条待复测` : ""}${link.unchecked ? `，${link.unchecked} 条待轮检` : ""}`,
      tone: Number(link.unavailable || 0) > 0 || Number(link.inconclusive || 0) > 0 ? "warning" : "healthy",
      href: "policy-lifecycle/link-health.json"
    },
    {
      value: formatPercent(collection.successRate),
      label: "最近采集成功率",
      detail: `${collection.succeeded || 0}/${collection.attempted || 0} 个请求成功${collection.generatedAt ? ` · ${String(collection.generatedAt).slice(0, 10)}` : ""}`,
      tone: Number(collection.failed || 0) > 0 ? "warning" : "healthy"
    },
    {
      value: String(automatic.published ?? 0),
      label: "本轮自动发布",
      detail: `${automatic.evaluated || 0} 条复核，${automatic.quarantined || 0} 条隔离${automatic.generatedAt ? ` · ${String(automatic.generatedAt).slice(0, 10)}` : ""}`,
      tone: "neutral"
    },
    {
      value: String(review.backlog ?? governance?.counts?.candidates ?? 0),
      label: "隔离队列",
      detail: `未满足自动发布门禁的候选；累计 ${review.automaticApprovals || 0} 条由自动门禁发布`,
      tone: Number(review.backlog || 0) > 0 ? "warning" : "healthy",
      href: "policy-review-queue.md"
    }
  ];
  const checkedAt = link.generatedAt || collection.generatedAt || governance?.generatedAt;
  if (els.observabilityUpdated) {
    els.observabilityUpdated.textContent = `指标更新：${checkedAt ? String(checkedAt).slice(0, 10) : "待检测"}；链接被官方站点拦截时记为“可达但受限”，不误判为失效。`;
  }
  els.observabilityMetrics.innerHTML = cards.map((card) => {
    const body = `<strong>${card.value}</strong><span>${card.label}</span><em>${card.detail}</em>`;
    return card.href
      ? `<a class="observability-card observability-card--${card.tone}" href="${card.href}">${body}</a>`
      : `<article class="observability-card observability-card--${card.tone}">${body}</article>`;
  }).join("");
}

function formatPercent(value) {
  return value !== null && value !== undefined && value !== "" && Number.isFinite(Number(value)) ? `${Number(value).toFixed(1)}%` : "-";
}

function getFilteredPolicies() {
  const topic = els.topicFilter.value;
  const secondary = els.secondaryFilter.value;
  const year = els.yearFilter.value;
  const agency = els.agencyFilter.value;
  const level = els.levelFilter.value;
  const validity = els.validityFilter.value;
  const documentType = els.documentTypeFilter.value;
  const term = els.searchInput.value.trim().toLowerCase();
  return policies.filter((policy) => {
    const byTopic = topic === "all" || policy.topic === topic;
    const bySecondary = secondary === "all" || policy.secondary === secondary;
    const byYear = year === "all" || String(policy.year) === year;
    const byAgency = agency === "all" || policy.agency.includes(agency);
    const byLevel = level === "all" || policy.level === level;
    const byValidity = validity === "all" || policy.validity?.status === validity;
    const byDocumentType = documentType === "all" || policy.documentType === documentType;
    const haystack = `${policy.title} ${policy.summary} ${policy.agency} ${policy.agencies?.join(" ")} ${policy.level} ${policy.keywords} ${policy.sourceType} ${policy.validity?.status} ${policy.documentType}`.toLowerCase();
    return byTopic && bySecondary && byYear && byAgency && byLevel && byValidity && byDocumentType && (!term || haystack.includes(term));
  });
}

function getKeywordPolicies() {
  const term = els.searchInput.value.trim().toLowerCase();
  return policies.filter((policy) => {
    const haystack = `${policy.title} ${policy.summary} ${policy.agency} ${policy.agencies?.join(" ")} ${policy.level} ${policy.keywords} ${policy.sourceType} ${policy.validity?.status} ${policy.documentType}`.toLowerCase();
    return !term || haystack.includes(term);
  });
}

function sortPolicies(items) {
  const mode = els.sortFilter.value;
  return [...items].sort((a, b) => {
    if (mode === "date-asc") return a.date.localeCompare(b.date) || a.title.localeCompare(b.title, "zh-Hans-CN");
    if (mode === "category") return topicById.get(a.topic).name.localeCompare(topicById.get(b.topic).name, "zh-Hans-CN") || a.secondary.localeCompare(b.secondary, "zh-Hans-CN") || b.date.localeCompare(a.date);
    if (mode === "agency") return a.agency.localeCompare(b.agency, "zh-Hans-CN") || b.date.localeCompare(a.date);
    return b.date.localeCompare(a.date) || a.title.localeCompare(b.title, "zh-Hans-CN");
  });
}

function buildGraphData() {
  const width = els.svg.clientWidth || 900;
  const height = els.svg.clientHeight || 640;
  const center = { id: "center", type: "center", label: "健康中国", x: width / 2, y: height / 2, fx: width / 2, fy: height / 2 };
  const visible = getFilteredPolicies();
  const maxNodes = visible.slice(0, 320);
  const visibleTopics = topics.filter((topic) => visible.some((policy) => policy.topic === topic.id));
  const visibleMinistries = ministries.filter((ministry) => visibleTopics.some((topic) => ministryByTopic.get(topic.id).id === ministry.id));
  const nodes = [center];
  const links = [];
  const ministryNodes = visibleMinistries.map((ministry, index) => {
    const angle = -Math.PI / 2 + (index / Math.max(visibleMinistries.length, 1)) * Math.PI * 2;
    const node = {
      ...ministry,
      id: `ministry-${ministry.id}`,
      ministryId: ministry.id,
      type: "ministry",
      label: ministry.name,
      x: center.x + Math.cos(angle) * 135,
      y: center.y + Math.sin(angle) * 115,
      anchorX: center.x + Math.cos(angle) * 150,
      anchorY: center.y + Math.sin(angle) * 125
    };
    links.push({ source: center, target: node, color: ministry.color, type: "ministry-link", strength: 0.055 });
    nodes.push(node);
    return node;
  });
  const ministryNodeById = new Map(ministryNodes.map((node) => [node.ministryId, node]));
  const topicNodes = visibleTopics.map((topic, index) => {
    const ministry = ministryByTopic.get(topic.id);
    const ministryNode = ministryNodeById.get(ministry.id);
    const siblings = visibleTopics.filter((item) => ministryByTopic.get(item.id).id === ministry.id);
    const siblingIndex = siblings.findIndex((item) => item.id === topic.id);
    const baseAngle = Math.atan2(ministryNode.y - center.y, ministryNode.x - center.x);
    const spread = siblings.length === 1 ? 0 : (siblingIndex - (siblings.length - 1) / 2) * 0.23;
    const angle = baseAngle + spread;
    return {
      id: `topic-${topic.id}`,
      type: "topic",
      topic: topic.id,
      ministryId: ministry.id,
      label: topic.name,
      color: topic.color,
      x: ministryNode.x + Math.cos(angle) * 110,
      y: ministryNode.y + Math.sin(angle) * 92,
      anchorX: ministryNode.anchorX + Math.cos(angle) * 130,
      anchorY: ministryNode.anchorY + Math.sin(angle) * 108
    };
  });
  const topicNodeById = new Map(topicNodes.map((node) => [node.topic, node]));
  topicNodes.forEach((node) => {
    links.push({ source: ministryNodeById.get(node.ministryId), target: node, topic: node.topic, color: node.color, type: "topic-link", strength: 0.04 });
    nodes.push(node);
  });

  const officeBuckets = new Map();
  for (const policy of visible) {
    const key = `${policy.topic}::${policy.secondary}`;
    if (!officeBuckets.has(key)) officeBuckets.set(key, []);
    officeBuckets.get(key).push(policy);
  }
  const officeNodes = [...officeBuckets.entries()].map(([key, items], index) => {
    const [topicId, secondary] = key.split("::");
    const topic = topicById.get(topicId);
    const topicNode = topicNodeById.get(topicId);
    const siblings = [...officeBuckets.keys()].filter((item) => item.startsWith(`${topicId}::`));
    const siblingIndex = siblings.indexOf(key);
    const baseAngle = Math.atan2(topicNode.y - center.y, topicNode.x - center.x);
    const spread = siblings.length === 1 ? 0 : (siblingIndex - (siblings.length - 1) / 2) * 0.16;
    const angle = baseAngle + spread;
    return {
      id: `office-${topicId}-${secondary}`,
      type: "office",
      topic: topicId,
      secondary,
      label: secondary,
      color: topic.color,
      count: items.length,
      x: topicNode.x + Math.cos(angle) * 86,
      y: topicNode.y + Math.sin(angle) * 72,
      anchorX: topicNode.anchorX + Math.cos(angle) * 104,
      anchorY: topicNode.anchorY + Math.sin(angle) * 88
    };
  });
  const officeNodeByKey = new Map(officeNodes.map((node) => [`${node.topic}::${node.secondary}`, node]));
  officeNodes.forEach((node) => {
    links.push({ source: topicNodeById.get(node.topic), target: node, topic: node.topic, color: node.color, type: "office-link", strength: 0.035 });
    nodes.push(node);
  });

  const policyNodes = [];
  maxNodes.forEach((policy, index) => {
    const topic = topicById.get(policy.topic);
    const officeNode = officeNodeByKey.get(`${policy.topic}::${policy.secondary}`);
    const bucket = officeBuckets.get(`${policy.topic}::${policy.secondary}`) || [];
    const bucketIndex = bucket.findIndex((item) => item.id === policy.id);
    const baseAngle = Math.atan2(officeNode.y - center.y, officeNode.x - center.x);
    const angle = baseAngle + ((bucketIndex % 15) - 7) * 0.07;
    const radius = 56 + Math.floor(bucketIndex / 15) * 16;
    const node = {
      ...policy,
      type: "policy",
      label: policy.title.replace(/[《》]/g, ""),
      color: topic.color,
      x: officeNode.x + Math.cos(angle) * radius + (Math.random() - 0.5) * 18,
      y: officeNode.y + Math.sin(angle) * radius + (Math.random() - 0.5) * 18,
      vx: 0,
      vy: 0,
      anchorX: officeNode.anchorX + Math.cos(angle) * (radius + 18),
      anchorY: officeNode.anchorY + Math.sin(angle) * (radius + 18)
    };
    nodes.push(node);
    policyNodes.push(node);
    links.push({ source: officeNode, target: node, topic: policy.topic, color: topic.color, type: "policy-link", strength: 0.018 });
  });
  addPolicyRelationLinks(policyNodes, links);

  return { nodes, links, visibleCount: visible.length, renderedCount: maxNodes.length, officeCount: officeNodes.length, topicCount: topicNodes.length, ministryCount: ministryNodes.length };
}

function addPolicyRelationLinks(policyNodes, links) {
  const byOffice = new Map();
  for (const node of policyNodes) {
    const key = `${node.topic}::${node.secondary}`;
    if (!byOffice.has(key)) byOffice.set(key, []);
    byOffice.get(key).push(node);
  }
  for (const items of byOffice.values()) {
    const sorted = items.sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title, "zh-Hans-CN"));
    for (let index = 1; index < sorted.length; index += 1) {
      const source = sorted[index - 1];
      const target = sorted[index];
      links.push({
        source,
        target,
        topic: target.topic,
        color: topicById.get(target.topic)?.color || "#7d8797",
        type: "policy-relation",
        strength: 0.004,
        relation: "同处室政策连续"
      });
    }
  }
}

function renderMap() {
  cancelAnimationFrame(animationId);
  const width = els.svg.clientWidth || 900;
  const height = els.svg.clientHeight || 640;
  els.svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  els.svg.innerHTML = "";
  transform = { x: 0, y: 0, k: 1 };
  targetTransform = null;

  const viewport = svgEl("g", "viewport");
  const linkLayer = svgEl("g", "links");
  const nodeLayer = svgEl("g", "nodes");
  viewport.append(linkLayer, nodeLayer);
  els.svg.appendChild(viewport);
  graph = { ...buildGraphData(), nodeEls: new Map(), linkEls: [], labelEls: new Map(), viewport };
  els.mapStatus.textContent = `部委 ${graph.ministryCount} / 司局 ${graph.topicCount} / 处室 ${graph.officeCount} / 政策 ${graph.renderedCount}/${graph.visibleCount}`;
  els.moduleRelations.textContent = graph.links.filter((link) => link.type === "policy-relation").length;

  graph.links.forEach((link) => {
    const line = svgEl("line", `link ${link.type || ""}`);
    line.setAttribute("stroke", link.color || topicById.get(link.topic)?.color || "#b9c3cf");
    if (link.relation) {
      const title = svgEl("title");
      title.textContent = link.relation;
      line.appendChild(title);
    }
    linkLayer.appendChild(line);
    graph.linkEls.push({ link, line });
  });

  graph.nodes.forEach((node) => {
    const group = svgEl("g", `node ${node.type} ${node.visible === false ? "is-muted" : ""} ${activeId === node.id ? "is-active" : ""}`);
    const radius = node.type === "center" ? 44
      : node.type === "ministry" ? 34
      : node.type === "topic" ? 22
      : node.type === "office" ? 12
      : 5.5;
    group.appendChild(svgEl("circle", "", { r: radius, fill: node.color || "#fff" }));
    if (node.type !== "policy" || activeId === node.id) {
      const y = node.type === "center" ? 5 : node.type === "policy" ? -12 : 4;
      const text = svgEl("text", "", { "text-anchor": "middle", y });
      const length = node.type === "center" ? 8 : node.type === "ministry" ? 8 : node.type === "topic" ? 10 : node.type === "office" ? 7 : 16;
      text.textContent = node.type === "policy" ? shortLabel(node.label, length) : shortLabel(node.label, length);
      group.appendChild(text);
      graph.labelEls.set(node.id, text);
    }
    if (node.type === "office") {
      const badge = svgEl("text", "office-count", { "text-anchor": "middle", y: 27 });
      badge.textContent = `${node.count}份`;
      group.appendChild(badge);
    }
    if (node.type === "policy") {
      const title = svgEl("title");
      title.textContent = `${node.title}\n${node.date} / ${node.agency}\n${topicById.get(node.topic).name} / ${node.secondary}`;
      group.appendChild(title);
      group.addEventListener("click", () => selectPolicy(node));
    }
    if (node.type === "center") {
      group.addEventListener("click", reset);
    }
    if (node.type === "ministry") {
      group.addEventListener("click", () => {
        const nodeId = node.id;
        els.agencyFilter.value = node.agencyId;
        activeId = null;
        update();
        centerOnGraphNode(nodeId, 1.2);
      });
    }
    if (node.type === "topic") {
      group.addEventListener("click", () => {
        const nodeId = node.id;
        els.topicFilter.value = node.topic;
        updateSecondaryOptions();
        els.secondaryFilter.value = "all";
        activeId = null;
        update();
        centerOnGraphNode(nodeId, 1.25);
      });
    }
    if (node.type === "office") {
      group.addEventListener("click", () => {
        const nodeId = node.id;
        els.topicFilter.value = node.topic;
        updateSecondaryOptions();
        els.secondaryFilter.value = node.secondary;
        activeId = null;
        update();
        centerOnGraphNode(nodeId, 1.45);
      });
    }
    nodeLayer.appendChild(group);
    graph.nodeEls.set(node.id, group);
  });

  startSimulation();
}

function startSimulation() {
  let frame = 0;
  const step = () => {
    frame += 1;
    tickGraph();
    drawGraph();
    easeTransform();
    if (frame < 520) animationId = requestAnimationFrame(step);
  };
  step();
}

function tickGraph() {
  const nodes = graph.nodes;
  for (const node of nodes) {
    if (node.fx != null) {
      node.x = node.fx;
      node.y = node.fy;
      continue;
    }
    node.vx = (node.vx || 0) + (node.anchorX - node.x) * 0.006;
    node.vy = (node.vy || 0) + (node.anchorY - node.y) * 0.006;
  }
  for (let i = 0; i < nodes.length; i += 1) {
    for (let j = i + 1; j < nodes.length; j += 1) {
      const a = nodes[i];
      const b = nodes[j];
      const dx = b.x - a.x || 0.01;
      const dy = b.y - a.y || 0.01;
      const dist2 = dx * dx + dy * dy;
      const min = collisionDistance(a, b);
      if (dist2 < min * min) {
        const dist = Math.sqrt(dist2);
        const push = (min - dist) * 0.008;
        const px = (dx / dist) * push;
        const py = (dy / dist) * push;
        if (a.fx == null) {
          a.vx -= px;
          a.vy -= py;
        }
        if (b.fx == null) {
          b.vx += px;
          b.vy += py;
        }
      }
    }
  }
  for (const link of graph.links) {
    const dx = link.target.x - link.source.x;
    const dy = link.target.y - link.source.y;
    const dist = Math.sqrt(dx * dx + dy * dy) || 1;
    const ideal = linkDistance(link.target.type);
    const pull = (dist - ideal) * link.strength;
    const px = (dx / dist) * pull;
    const py = (dy / dist) * pull;
    if (link.target.fx == null) {
      link.target.vx -= px;
      link.target.vy -= py;
    }
  }
  for (const node of nodes) {
    if (node.fx != null) continue;
    node.vx *= 0.86;
    node.vy *= 0.86;
    node.x += node.vx;
    node.y += node.vy;
  }
}

function collisionDistance(a, b) {
  if (a.type === "policy" && b.type === "policy") return 20;
  if (a.type === "office" || b.type === "office") return 42;
  if (a.type === "topic" || b.type === "topic") return 60;
  if (a.type === "ministry" || b.type === "ministry") return 78;
  return 58;
}

function linkDistance(type) {
  if (type === "ministry") return 145;
  if (type === "topic") return 118;
  if (type === "office") return 84;
  return 58;
}

function drawGraph() {
  graph.linkEls.forEach(({ link, line }) => {
    line.setAttribute("x1", link.source.x);
    line.setAttribute("y1", link.source.y);
    line.setAttribute("x2", link.target.x);
    line.setAttribute("y2", link.target.y);
  });
  graph.nodes.forEach((node) => {
    graph.nodeEls.get(node.id)?.setAttribute("transform", `translate(${node.x},${node.y})`);
  });
}

function easeTransform() {
  if (!targetTransform) return;
  transform.x += (targetTransform.x - transform.x) * 0.16;
  transform.y += (targetTransform.y - transform.y) * 0.16;
  transform.k += (targetTransform.k - transform.k) * 0.16;
  graph.viewport.setAttribute("transform", `translate(${transform.x},${transform.y}) scale(${transform.k})`);
  if (Math.abs(targetTransform.x - transform.x) < 0.2 && Math.abs(targetTransform.y - transform.y) < 0.2 && Math.abs(targetTransform.k - transform.k) < 0.002) {
    transform = { ...targetTransform };
    targetTransform = null;
  }
}

function centerOn(node, scale = 1.55) {
  const width = els.svg.clientWidth || 900;
  const height = els.svg.clientHeight || 640;
  targetTransform = {
    k: scale,
    x: width / 2 - node.x * scale,
    y: height / 2 - node.y * scale
  };
}

function centerOnGraphNode(nodeId, scale = 1.55) {
  const nextNode = graph.nodes.find((node) => node.id === nodeId);
  if (nextNode) centerOn(nextNode, scale);
}

function selectPolicy(policy) {
  activeId = policy.id;
  setDetail(policy);
  graph.nodeEls.forEach((el) => el.classList.remove("is-active"));
  graph.nodeEls.get(policy.id)?.classList.add("is-active");
  centerOn(policy);
}

function setDetail(policy) {
  const topic = topicById.get(policy.topic);
  els.detailTopic.textContent = topic.name;
  els.detailTitle.textContent = policy.title;
  els.detailDate.textContent = `${policy.date} / ${policy.agency}`;
  els.detailSummary.textContent = policy.summary;
  els.detailMeta.innerHTML = `
    <dt>文号</dt><dd>${policy.documentNo}</dd>
    <dt>层级</dt><dd>${policy.level}</dd>
    <dt>资料类型</dt><dd>${policy.documentType}</dd>
    <dt>效力状态</dt><dd>${policy.validity?.status || "待核验"}</dd>
    <dt>施行日期</dt><dd>${policy.validity?.effectiveDate || "未提取"}</dd>
    <dt>效力依据</dt><dd>${policy.validity?.basis || "待补充"}</dd>
    <dt>联合发文</dt><dd>${policy.agencies?.join("、") || policy.agency}</dd>
    <dt>政策关系</dt><dd>${policy.relations?.length ? policy.relations.map((relation) => `${relation.type} ${relation.targetTitle || relation.targetDocumentNo || "前版文件"}`).join("；") : "暂无结构化关系"}</dd>
    <dt>司局</dt><dd>${topic.name}</dd>
    <dt>处室</dt><dd>${policy.secondary}</dd>
    <dt>归口</dt><dd>${policy.assignment}</dd>
    <dt>采集批次</dt><dd>${policy.audit?.batchId || "历史记录"}</dd>
    <dt>审核记录</dt><dd>${policy.audit?.reviewer || "待补齐"} / ${String(policy.audit?.reviewedAt || "-").slice(0, 10)}</dd>
    <dt>归口依据</dt><dd>${policy.audit?.basis || "待补齐"}</dd>
    <dt>关键词</dt><dd>${policy.keywords}</dd>
  `;
  els.detailUrl.href = policy.url;
  els.detailUrl.textContent = "打开官方全文";
}

function renderTimeline() {
  const filtered = sortPolicies(getFilteredPolicies());
  const byYear = new Map();
  filtered.forEach((policy) => {
    if (!byYear.has(policy.year)) byYear.set(policy.year, []);
    byYear.get(policy.year).push(policy);
  });
  els.timeline.innerHTML = years.map((year) => {
    const items = byYear.get(year) || [];
    const preview = items.slice(0, 20);
    const more = items.length > preview.length ? `<div class="year-more">另有 ${items.length - preview.length} 条，见下方清单</div>` : "";
    return `
      <div class="year-column">
        <div class="year-head">${year}<span>${items.length}</span></div>
        ${preview.map((policy) => miniPolicy(policy)).join("")}
        ${more}
      </div>
    `;
  }).join("");
}

function renderContinuity() {
  const term = (els.continuityInput?.value || "医共体").trim();
  const query = term || "医共体";
  const matched = sortPolicies(policies.filter((policy) => matchPolicyKeyword(policy, query)));
  const byYear = new Map(years.map((year) => [year, []]));
  matched.forEach((policy) => {
    if (!byYear.has(policy.year)) byYear.set(policy.year, []);
    byYear.get(policy.year).push(policy);
  });
  const max = Math.max(1, ...[...byYear.values()].map((items) => items.length));
  let cumulative = 0;
  const yearStats = years.map((year) => {
    const count = byYear.get(year)?.length || 0;
    cumulative += count;
    return { year, count, cumulative, items: byYear.get(year) || [] };
  });
  const activeYears = yearStats.filter((item) => item.count > 0);
  const peak = activeYears.reduce((best, item) => item.count > (best?.count || 0) ? item : best, null);
  const first = activeYears[0];
  const latest = activeYears[activeYears.length - 1];
  const touchedTopics = new Map();
  matched.forEach((policy) => {
    const topic = topicById.get(policy.topic);
    const key = `${topic.name} / ${policy.secondary}`;
    touchedTopics.set(key, (touchedTopics.get(key) || 0) + 1);
  });
  const relationCount = matched.reduce((count, policy) => count + (policy.relations?.length || 0), 0);
  const verifiedValidityCount = matched.filter((policy) => policy.validity?.status !== "待核验").length;
  els.continuityTitle.textContent = `“${query}”政策变化趋势`;
  els.continuitySummary.textContent = matched.length
    ? `共命中 ${matched.length} 份文件，覆盖 ${activeYears.length} 个年份、${touchedTopics.size} 个司局/处室组合；可观察政策从提出、扩围到制度化推进的时间变化。`
    : "当前政策库未命中该关键词，可换用同义词或扩大关键词。";
  els.trendMetrics.innerHTML = [
    ["首次出现", first ? `${first.year}年` : "-"],
    ["峰值年份", peak ? `${peak.year}年 / ${peak.count}份` : "-"],
    ["最近年份", latest ? `${latest.year}年` : "-"],
    ["累计文件", `${matched.length}份`],
    ["制度关系", `${relationCount}条`],
    ["效力已识别", `${verifiedValidityCount}份`]
  ].map(([label, value]) => `<div><strong>${value}</strong><span>${label}</span></div>`).join("");
  els.trendPresets.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.keyword === query);
  });
  els.continuityChart.innerHTML = yearStats.map(({ year, count, cumulative }) => {
    const height = Math.max(6, Math.round((count / max) * 132));
    const cumulativeHeight = Math.max(4, Math.round((cumulative / Math.max(1, matched.length)) * 132));
    return `
      <button class="continuity-bar" type="button" data-year="${year}" title="${year}年：新增${count}份 / 累计${cumulative}份">
        <i style="height:${cumulativeHeight}px"></i>
        <span style="height:${height}px"></span>
        <strong>${count}</strong>
        <em>${year}</em>
      </button>
    `;
  }).join("");
  els.continuityTags.innerHTML = [...touchedTopics.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-Hans-CN"))
    .slice(0, 14)
    .map(([label, count]) => `<span>${label}<strong>${count}</strong></span>`)
    .join("");
  els.forecastPanel.innerHTML = renderForecastPanel(query, matched, activeYears, touchedTopics);
  els.trendStageList.innerHTML = activeYears.map(({ year, count, items }) => {
    const topItems = sortPolicies(items).slice(0, 3);
    return `
      <article class="trend-stage">
        <div><strong>${year}</strong><span>${count}份</span></div>
        <ul>${topItems.map((policy) => `<li>${policy.documentNo} ${shortLabel(policy.title.replace(/[《》]/g, ""), 32)}</li>`).join("")}</ul>
      </article>
    `;
  }).join("") || '<p class="empty-note">没有形成年度趋势。</p>';
  els.continuityList.innerHTML = matched.slice(0, 80).map((policy) => {
    const topic = topicById.get(policy.topic);
    return `
      <a class="continuity-item" href="${policy.url}" target="_blank" rel="noreferrer" style="border-left:4px solid ${topic.color}">
        <strong>${policy.date} ${policy.title}</strong>
        <span>${topic.name} / ${policy.secondary} / ${policy.agency}</span>
      </a>
    `;
  }).join("") || '<p class="empty-note">没有匹配文件。</p>';
  els.continuityChart.querySelectorAll(".continuity-bar").forEach((button) => {
    button.addEventListener("click", () => {
      els.searchInput.value = query;
      els.yearFilter.value = button.dataset.year;
      activeId = null;
      update();
      document.querySelector("#sources").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function renderTaxonomyList() {
  els.taxonomyList.innerHTML = topics.map((topic) => {
    const count = policies.filter((policy) => policy.topic === topic.id).length;
    const reference = taxonomyReferences.find((item) => topic.name.startsWith(item.scope.replace("国家", "").replace("卫生健康委", "卫健委").replace("医疗保障局", "医保局")));
    const fallback = topic.name.startsWith("卫健委") ? taxonomyReferences[0]
      : topic.name.startsWith("医保局") ? taxonomyReferences[1]
      : topic.name.startsWith("疾控局") ? taxonomyReferences[3]
      : topic.name.startsWith("中医药局") ? taxonomyReferences[4]
      : taxonomyReferences[0];
    const basis = reference || fallback;
    return `
      <article class="taxonomy-card">
        <div>
          <h3><i class="swatch" style="background:${topic.color}"></i>${topic.name}</h3>
          <p>${topic.children.join("、")}</p>
        </div>
        <dl>
          <dt>文件数</dt><dd>${count}</dd>
          <dt>依据</dt><dd><a href="${basis.url}" target="_blank" rel="noreferrer">${basis.source}</a></dd>
          <dt>说明</dt><dd>${basis.note}</dd>
        </dl>
      </article>
    `;
  }).join("");
}

function renderMilestones() {
  els.milestoneList.innerHTML = policyMilestones.map((item, index) => `
    <article class="milestone-card">
      <div class="milestone-year">
        <strong>${item.year}</strong>
        <span>${String(index + 1).padStart(2, "0")}</span>
      </div>
      <div class="milestone-body">
        <div class="milestone-stage">${item.stage}</div>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        <div class="milestone-tags">
          ${item.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
        <dl>
          <dt>关联主题</dt>
          <dd>${item.themes.join(" / ")}</dd>
        </dl>
        <a href="${item.source}" target="_blank" rel="noreferrer">查看官方来源</a>
      </div>
    </article>
  `).join("");
}

function matchPolicyKeyword(policy, term) {
  const normalized = term.trim().toLowerCase();
  if (!normalized) return true;
  const haystack = `${policy.title} ${policy.summary} ${policy.keywords} ${policy.agency} ${policy.level} ${topicById.get(policy.topic)?.name || ""} ${policy.secondary}`.toLowerCase();
  const phrases = normalized.split(/[，,；;、|]+/).map((item) => item.trim()).filter(Boolean);
  return phrases.every((phrase) => {
    const aliases = keywordAliases[phrase] || [phrase];
    return aliases.some((alias) => alias.toLowerCase().split(/\s+/).every((piece) => haystack.includes(piece)));
  });
}

function renderForecastPanel(query, matched, activeYears, touchedTopics) {
  const safeQuery = escapeHtml(query);
  const forecastKey = Object.keys(policyForecasts).find((key) => {
    const aliases = keywordAliases[key] || [key];
    return key === query || aliases.includes(query);
  });
  const latestYear = activeYears.at(-1)?.year;
  const recentCount = activeYears.filter((item) => item.year >= Math.max(...years) - 2).reduce((sum, item) => sum + item.count, 0);
  const isRecent = latestYear && latestYear >= Math.max(...years) - 2;
  const crossOffice = touchedTopics.size > 2;
  const evidence = matched.length >= 10 ? "高" : matched.length >= 4 ? "中" : matched.length > 0 ? "低" : "-";
  const generic = [
    ["政策延续", isRecent ? "近三年仍有政策命中，说明该主题仍处在持续推进或制度完善阶段。" : "近三年命中较少，后续可重点观察是否出现新的专项文件或评价指标。"],
    ["协同重点", crossOffice ? "该主题涉及多个司局/处室，后续更可能体现跨部门、跨业务协同治理。" : "该主题当前归口较集中，后续可重点跟踪主管处室的专项通知、标准和评价文件。"],
    ["研究提示", "建议结合文件文号、发布机关、关键词和年度阶段，持续补充政策目标、工具和约束条件。"]
  ];
  const cards = forecastKey ? policyForecasts[forecastKey] : generic;
  return `
    <section class="forecast-box" aria-label="未来方向研判">
      <div class="forecast-head">
        <div>
          <span>未来方向研判</span>
          <h3>${matched.length ? `“${safeQuery}”后续观察重点` : "暂无足够样本形成预测"}</h3>
        </div>
        <dl>
          <div><dt>证据强度</dt><dd>${evidence}</dd></div>
          <div><dt>近三年命中</dt><dd>${recentCount}份</dd></div>
          <div><dt>归口跨度</dt><dd>${touchedTopics.size}组</dd></div>
        </dl>
      </div>
      <div class="forecast-cards">
        ${cards.map(([title, text]) => `<article><strong>${escapeHtml(title)}</strong><p>${escapeHtml(text)}</p></article>`).join("")}
      </div>
    </section>
  `;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderMatrix() {
  const filtered = getKeywordPolicies();
  const matrixCounts = new Map();
  for (const policy of filtered) {
    matrixCounts.set(`${policy.topic}-${policy.year}`, (matrixCounts.get(`${policy.topic}-${policy.year}`) || 0) + 1);
  }
  const max = Math.max(1, ...matrixCounts.values());
  const yearHeads = years.map((year) => `<div class="matrix-head">${year}</div>`).join("");
  const rows = topics.map((topic) => {
    const cells = years.map((year) => {
      const count = matrixCounts.get(`${topic.id}-${year}`) || 0;
      const intensity = count ? 0.18 + (count / max) * 0.72 : 0;
      return `<button class="matrix-cell" type="button" data-topic="${topic.id}" data-year="${year}" title="${topic.name} / ${year}: ${count}份" style="--cell-color:${topic.color};--cell-alpha:${intensity}">${count || ""}</button>`;
    }).join("");
    return `<div class="matrix-topic"><i class="swatch" style="background:${topic.color}"></i>${topic.name}</div>${cells}`;
  }).join("");
  els.matrix.innerHTML = `<div class="matrix-corner">司局</div>${yearHeads}${rows}`;
  els.matrix.querySelectorAll(".matrix-cell").forEach((cell) => {
    cell.addEventListener("click", () => {
      els.topicFilter.value = cell.dataset.topic;
      updateSecondaryOptions();
      els.secondaryFilter.value = "all";
      els.yearFilter.value = cell.dataset.year;
      activeId = null;
      update();
    });
  });
}

function renderSecondaryChips() {
  const selectedTopic = els.topicFilter.value;
  const candidates = selectedTopic === "all"
    ? [...new Set(topics.flatMap((topic) => topic.children))]
    : topicById.get(selectedTopic).children;
  const keywordItems = getKeywordPolicies();
  const counts = new Map();
  for (const policy of keywordItems) {
    if (selectedTopic !== "all" && policy.topic !== selectedTopic) continue;
    counts.set(policy.secondary, (counts.get(policy.secondary) || 0) + 1);
  }
  els.secondaryChips.innerHTML = candidates
    .filter((child) => counts.has(child))
    .sort((a, b) => (counts.get(b) || 0) - (counts.get(a) || 0))
    .map((child) => `<button type="button" class="${els.secondaryFilter.value === child ? "is-selected" : ""}" data-secondary="${child}">${child}<strong>${counts.get(child)}</strong></button>`)
    .join("");
  els.secondaryChips.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      els.secondaryFilter.value = els.secondaryFilter.value === button.dataset.secondary ? "all" : button.dataset.secondary;
      activeId = null;
      update();
    });
  });
}

function miniPolicy(policy) {
  const topic = topicById.get(policy.topic);
  return `<a class="mini-policy" href="${policy.url}" target="_blank" rel="noreferrer" style="border-left:4px solid ${topic.color}"><strong>${policy.title}</strong><span>${topic.name} / ${policy.secondary} / ${policy.date}</span></a>`;
}

function renderSourceList() {
  const filtered = sortPolicies(getFilteredPolicies());
  const visible = showAllSources ? filtered : filtered.slice(0, 60);
  els.sourceCount.textContent = `当前筛选命中 ${filtered.length} 份政策文件${showAllSources || filtered.length <= 60 ? "，已全部显示。" : "，下方先显示前60份。"}`;
  els.toggleSources.hidden = filtered.length <= 60;
  els.toggleSources.textContent = showAllSources ? "收起清单" : "显示全部";
  els.sourceList.innerHTML = visible.map((policy) => {
    const topic = topicById.get(policy.topic);
    return `
      <a class="source-item" href="${policy.url}" target="_blank" rel="noreferrer" style="border-top:4px solid ${topic.color}">
        <span class="source-title">${policy.title}</span>
        <span class="source-no">${policy.documentNo}</span>
        <span class="source-meta">${policy.documentType} / ${policy.validity?.status || "待核验"} / ${policy.agencies?.length || 1} 个发文机关${policy.validity?.effectiveDate ? ` / ${policy.validity.effectiveDate}施行` : ""}</span>
        <p class="source-summary"><strong>主要内容、目标摘要：</strong>${policy.summary}</p>
      </a>
    `;
  }).join("");
}

function renderPolicyStructure(filtered = policies) {
  if (!els.structureMetrics || !els.relationList) return;
  const fieldChecks = filtered.flatMap((policy) => [
    policy.documentNo && policy.documentNo !== "文号待核",
    policy.agencies?.length > 0,
    Boolean(policy.documentType),
    Boolean(policy.validity?.status && policy.validity?.basis),
    Array.isArray(policy.relations)
  ]);
  const completeness = fieldChecks.length ? (fieldChecks.filter(Boolean).length / fieldChecks.length * 100).toFixed(1) : "0.0";
  const jointCount = filtered.filter((policy) => policy.agencies?.length > 1).length;
  const effectiveDateCount = filtered.filter((policy) => policy.validity?.effectiveDate).length;
  const relations = filtered.flatMap((policy) => (policy.relations || []).map((relation) => ({ policy, relation })));
  const verifiedValidity = filtered.filter((policy) => policy.validity?.status !== "待核验").length;
  els.structureMetrics.innerHTML = [
    [`${completeness}%`, "核心字段完整率"],
    [`${jointCount}份`, "联合发文"],
    [`${effectiveDateCount}份`, "明确施行日期"],
    [`${relations.length}条`, "废止/修订关系"],
    [`${verifiedValidity}份`, "效力状态已识别"]
  ].map(([value, label]) => `<article><strong>${value}</strong><span>${label}</span></article>`).join("");
  els.relationList.innerHTML = relations.map(({ policy, relation }) => {
    const target = relation.targetId ? policies.find((item) => item.id === relation.targetId) : null;
    return `
      <article class="relation-card">
        <span>${relation.type} / ${relation.verification === "machine_extracted" ? "机器提取" : "已关联"}</span>
        <a href="${policy.url}" target="_blank" rel="noreferrer">${escapeHtml(policy.title)}</a>
        <p>关联至 ${escapeHtml(relation.targetTitle || relation.targetDocumentNo || "前版文件")}</p>
        ${target ? `<a class="relation-target" href="${target.url}" target="_blank" rel="noreferrer">打开库内关联文件：${escapeHtml(target.documentNo)}</a>` : `<em>目标文件尚未在库内唯一匹配</em>`}
      </article>
    `;
  }).join("") || '<p class="empty-note">当前筛选范围暂无已提取的废止或修订关系。</p>';
  renderRelatedMaterials();
}

function renderRelatedMaterials() {
  if (!els.materialList || !els.materialSummary) return;
  const type = els.documentTypeFilter.value;
  const year = els.yearFilter.value;
  const agency = els.agencyFilter.value;
  const term = els.searchInput.value.trim().toLowerCase();
  const visible = relatedMaterials.filter((material) => {
    const byType = type === "all" || material.documentType === type;
    const byYear = year === "all" || String(material.year) === year;
    const byAgency = agency === "all" || material.agency.includes(agency);
    const haystack = `${material.title} ${material.summary} ${material.agency} ${material.relatedPolicyTitle} ${material.documentType}`.toLowerCase();
    return byType && byYear && byAgency && (!term || haystack.includes(term));
  });
  els.materialSummary.textContent = `关联资料共 ${relatedMaterials.length} 条，当前筛选显示 ${visible.length} 条；不计入正式政策统计。`;
  els.materialList.innerHTML = visible.map((material) => `
    <a class="material-card" href="${material.url}" target="_blank" rel="noreferrer">
      <span>${material.documentType} / ${material.date}</span>
      <strong>${escapeHtml(material.title)}</strong>
      <p>${escapeHtml(material.summary)}</p>
      <em>关联政策：${escapeHtml(material.relatedPolicyTitle || "待关联")}</em>
    </a>
  `).join("") || '<p class="empty-note">当前筛选范围没有关联资料。</p>';
}

function update() {
  const filtered = getFilteredPolicies();
  els.statFiltered.textContent = filtered.length;
  els.topSearchResult.textContent = els.searchInput.value.trim() ? `${filtered.length} 份命中` : `${policies.length} 份政策`;
  els.filterCount.textContent = describeFilters(filtered.length);
  showAllSources = false;
  renderSecondaryChips();
  renderMap();
  renderMatrix();
  renderContinuity();
  renderPolicyStructure(filtered);
  renderTimeline();
  renderSourceList();
  renderMilestones();
  renderPlanTasks();
}

function describeFilters(count) {
  const topic = els.topicFilter.value === "all" ? "全部司局" : topicById.get(els.topicFilter.value).name;
  const secondary = els.secondaryFilter.value === "all" ? "全部处室" : els.secondaryFilter.value;
  const year = els.yearFilter.value === "all" ? "全部年份" : `${els.yearFilter.value}年`;
  const agency = els.agencyFilter.value === "all" ? "全部重点机关" : agencyGroups.find((item) => item.id === els.agencyFilter.value)?.name || els.agencyFilter.value;
  const level = els.levelFilter.value === "all" ? "全部文件类型" : els.levelFilter.value;
  const validity = els.validityFilter.value === "all" ? "全部效力状态" : els.validityFilter.value;
  const documentType = els.documentTypeFilter.value === "all" ? "全部资料类型" : els.documentTypeFilter.value;
  const term = els.searchInput.value.trim();
  const description = `${topic} / ${secondary} / ${year} / ${agency} / ${level} / ${validity} / ${documentType}`;
  return term ? `${description} / “${term}”：${count}份` : `${description}：${count}份`;
}

function reset() {
  els.topicFilter.value = "all";
  updateSecondaryOptions();
  els.secondaryFilter.value = "all";
  els.yearFilter.value = "all";
  els.agencyFilter.value = "all";
  els.levelFilter.value = "all";
  els.validityFilter.value = "all";
  els.documentTypeFilter.value = "all";
  els.sortFilter.value = "date-desc";
  els.searchInput.value = "";
  activeId = null;
  els.detailTopic.textContent = "点击一个节点";
  els.detailTitle.textContent = "查看政策详情";
  els.detailDate.textContent = "节点会轻微漂移；点击后自动置中。";
  els.detailSummary.textContent = "当前政策库包含具体政策文件，可按类别、年份和关键词筛选；点击节点会自动置中。";
  els.detailMeta.innerHTML = "";
  els.detailUrl.href = "#sources";
  els.detailUrl.textContent = "查看官方来源";
  update();
}

function taskMatchedPolicies(task) {
  return policies.filter((policy) => {
    const text = `${policy.title} ${policy.summary} ${policy.keywords} ${policy.documentNo} ${policy.secondary}`;
    return task.keywords.some((keyword) => text.includes(keyword))
      || task.lead.some(([topicId, secondary]) => policy.topic === topicId && policy.secondary === secondary);
  }).sort((a, b) => b.date.localeCompare(a.date));
}

function calculateTaskCoverage(task, matched) {
  const texts = matched.map((policy) => `${policy.title} ${policy.summary} ${policy.keywords} ${policy.documentNo} ${policy.secondary}`);
  const coveredKeywords = task.keywords.filter((keyword) => texts.some((text) => text.includes(keyword)));
  const coveredLeads = task.lead.filter(([topicId, secondary]) => matched.some((policy) => policy.topic === topicId && policy.secondary === secondary));
  const totalDimensions = task.keywords.length + task.lead.length;
  const coveredDimensions = coveredKeywords.length + coveredLeads.length;
  const gaps = [
    ...task.keywords.filter((keyword) => !coveredKeywords.includes(keyword)),
    ...task.lead.filter((lead) => !coveredLeads.includes(lead)).map(([topicId, secondary]) => `${topicById.get(topicId)?.name || topicId}/${secondary}`)
  ];
  return {
    percent: Math.round(coveredDimensions / Math.max(1, totalDimensions) * 100),
    gaps,
    lastUpdated: matched[0]?.date || "暂无"
  };
}

function renderPlanTasks() {
  if (!els.taskBoard) return;
  const allOffices = new Set(nationalHealthPlanTasks.flatMap((task) => task.lead.map(([, office]) => office)));
  const allBureaus = new Set(nationalHealthPlanTasks.flatMap((task) => task.lead.map(([topicId]) => topicId)));
  const matchedTotal = new Set(nationalHealthPlanTasks.flatMap((task) => taskMatchedPolicies(task).map((policy) => policy.id))).size;
  const taskResults = nationalHealthPlanTasks.map((task) => {
    const matched = taskMatchedPolicies(task);
    return { task, matched, coverage: calculateTaskCoverage(task, matched) };
  });
  const averageCoverage = Math.round(taskResults.reduce((sum, item) => sum + item.coverage.percent, 0) / Math.max(1, taskResults.length));
  els.taskOverview.innerHTML = `
    <article><strong>${nationalHealthPlanTasks.length}</strong><span>规划任务</span></article>
    <article><strong>${allBureaus.size}</strong><span>牵头司局</span></article>
    <article><strong>${allOffices.size}</strong><span>落实处室</span></article>
    <article><strong>${matchedTotal}</strong><span>关联政策</span></article>
    <article><strong>${averageCoverage}%</strong><span>平均证据覆盖率</span></article>
  `;
  els.taskBoard.innerHTML = taskResults.map(({ task, matched, coverage }) => {
    const leadHtml = task.lead.map(([topicId, office]) => {
      const topic = topicById.get(topicId);
      return `<button type="button" data-task-topic="${topicId}" data-task-office="${office}"><span>${topic.name}</span><strong>${office}</strong></button>`;
    }).join("");
    const policyHtml = matched.slice(0, 4).map((policy) => `<a href="${policy.url}" target="_blank" rel="noreferrer">${policy.date} ${policy.title}</a>`).join("");
    return `
      <article class="task-card" data-task="${task.id}">
        <div class="task-head">
          <span>${task.stage}</span>
          <em>${coverage.percent}% 证据覆盖</em>
          <strong>${task.task}</strong>
        </div>
        <div class="coverage-bar" aria-label="政策证据覆盖率 ${coverage.percent}%"><i style="width:${coverage.percent}%"></i></div>
        <div class="task-leads">${leadHtml}</div>
        <div class="task-levers">${task.levers.map((item) => `<em>${item}</em>`).join("")}</div>
        <p><b>落地输出：</b>${task.output}</p>
        <div class="task-evidence">
          <strong>关联政策 ${matched.length} 份 / 最近更新 ${coverage.lastUpdated}</strong>
          ${policyHtml || `<span class="muted">暂无直接命中，需人工补充证据。</span>`}
          <span class="task-gaps"><b>证据缺口：</b>${coverage.gaps.length ? coverage.gaps.slice(0, 4).join("、") : "当前维度均有政策命中"}</span>
        </div>
        <button type="button" class="task-filter" data-task-keywords="${task.keywords.join(" ")}">按任务查看政策</button>
      </article>
    `;
  }).join("");
  els.taskBoard.querySelectorAll("[data-task-topic]").forEach((button) => {
    button.addEventListener("click", () => {
      els.topicFilter.value = button.dataset.taskTopic;
      updateSecondaryOptions();
      els.secondaryFilter.value = button.dataset.taskOffice;
      els.searchInput.value = "";
      update();
      document.querySelector("#sources")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  els.taskBoard.querySelectorAll(".task-filter").forEach((button) => {
    button.addEventListener("click", () => {
      els.topicFilter.value = "all";
      updateSecondaryOptions();
      els.secondaryFilter.value = "all";
      els.searchInput.value = button.dataset.taskKeywords.split(" ")[0];
      update();
      document.querySelector("#sources")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function shortLabel(text, length) {
  return text.length > length ? `${text.slice(0, length)}...` : text;
}

function svgEl(name, className = "", attrs = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", name);
  if (className) el.setAttribute("class", className);
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
  return el;
}

function escapeAttr(value) {
  return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function exportCurrentCsv() {
  const rows = sortPolicies(getFilteredPolicies());
  const header = ["年份", "日期", "文号", "效力状态", "施行日期", "资料类型", "联合发文机关", "政策关系", "司局", "处室", "归口方式", "文件层级", "标题", "摘要", "链接", "采集批次", "审核时间"];
  const lines = [header, ...rows.map((policy) => {
    const topic = topicById.get(policy.topic);
    return [policy.year, policy.date, policy.documentNo, policy.validity?.status, policy.validity?.effectiveDate, policy.documentType, policy.agencies?.join("；"), policy.relations?.map((relation) => `${relation.type}:${relation.targetTitle || relation.targetDocumentNo}`).join("；"), topic.name, policy.secondary, policy.assignment, policy.level, policy.title, policy.summary, policy.url, policy.audit?.batchId, policy.audit?.reviewedAt];
  })].map((row) => row.map(csvCell).join(","));
  const blob = new Blob([`\uFEFF${lines.join("\n")}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `卫生健康政策_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function csvCell(value) {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

initControls();
reset();

els.topicFilter.addEventListener("change", () => {
  updateSecondaryOptions();
  activeId = null;
  update();
});
els.secondaryFilter.addEventListener("change", update);
els.yearFilter.addEventListener("change", update);
els.agencyFilter.addEventListener("change", update);
els.levelFilter.addEventListener("change", update);
els.validityFilter.addEventListener("change", update);
els.documentTypeFilter.addEventListener("change", update);
els.sortFilter.addEventListener("change", update);
els.searchInput.addEventListener("input", update);
els.applyContinuity.addEventListener("click", renderContinuity);
els.continuityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") renderContinuity();
});
els.trendPresets.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", () => {
    els.continuityInput.value = button.dataset.keyword;
    renderContinuity();
  });
});
els.resetView.addEventListener("click", reset);
els.exportCsv.addEventListener("click", exportCurrentCsv);
els.toggleSources.addEventListener("click", () => {
  showAllSources = !showAllSources;
  renderSourceList();
});
window.addEventListener("resize", renderMap);
