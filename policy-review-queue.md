# 自动发布隔离队列

生成时间：2026-12-12T08:56:22.279Z

未通过自动发布门禁：11 条

以下记录不会自动上线，可在补充证据后人工处理。

| 候选 ID | 日期 | 文号 | 标题 | 来源 | 自动门禁结果 |
|---|---|---|---|---|---|
| `candidate-a6a2079ac9de89f4` | 2026-09-14 | 国疾控综传防函〔2026〕225号 | [《国家疾控局综合司关于组织开展2026年世界狂犬病日宣传活动的通知》](https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_2099421141589725184.html) | ndcpa | 活动或征集类通知不自动发布 |
| `candidate-cabc88c4f4966a41` | 2026-09-10 | 国卫办医政函〔2026〕297号 | [《关于开展2026年“服务百姓健康行动”全国大型义诊活动周的通知》](https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_2098003738939002880.html) | ndcpa | 活动或征集类通知不自动发布；发文机关与官方来源不一致；疾控局政策文号与来源不一致；文号与官方发布司局不一致 |
| `candidate-7a6f6ec79de1febb` | 2026-07-31 | 文号待核 | [《关于发布《感染性腹泻诊断标准》等4项法定传染病诊断标准的通告》](https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_2083089089290473472.html) | ndcpa | 疾控局政策文号与来源不一致；文号与官方发布司局不一致；文号缺失或为占位值 |
| `candidate-37a9cf2def70d619` | 2026-07-15 | 文号待核 | [《国家疾控局综合司疾控政策研究课题征集公告》](https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_2077188423837716480.html) | ndcpa | 活动或征集类通知不自动发布；疾控局政策文号与来源不一致；文号缺失或为占位值；未命中可信归口规则 |
| `candidate-fb24b882d751a344` | 2026-10-08 | 国卫科教教育便函〔2026〕102号 | [《国家卫生健康委科教司 国家疾控局科教国际司关于公布2026年度继续医学教育推广项目的通知》](https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_2108085508787048448.html) | ndcpa | 发文机关与官方来源不一致；疾控局政策文号与来源不一致；未命中可信归口规则 |
| `candidate-c3910072df5280d5` | 2026-10-27 | 文号待核 | [《国家疾控局综合司关于疾控政策研究课题入选单位的公告》](https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_2114922629405511680.html) | ndcpa | 疾控局政策文号与来源不一致；文号缺失或为占位值；未命中可信归口规则 |
| `candidate-02333fbd1997429a` | 2026-11-02 | 国疾控人便函〔2026〕22号 | [《国家疾控局人事司关于2026年度局直属和联系单位专业技术资格评审结果公示的通知》](https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_2117167798762770432.html) | ndcpa | 仅允许正式政策自动发布；未命中可信归口规则 |
| `candidate-1d55483d10bc00af` | 2026-11-06 | 文号待核 | [《国务院防治艾滋病工作委员会办公室关于做好2026年“世界艾滋病日”主题活动的通知》](https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_2118651607693824000.html) | ndcpa | 疾控局政策文号与来源不一致；文号与官方发布司局不一致；文号缺失或为占位值 |
| `candidate-1e5e6f075d5f995a` | 2026-11-20 | 国疾控通〔2026〕1号 | [《国家疾病预防控制局通告》](https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_2123257127150981120.html) | ndcpa | 文号与官方发布司局不一致 |
| `candidate-c79608b52bd1e847` | 2026-12-09 | 国卫医政发〔2026〕16号 | [《关于印发综合医院中西医协同能力提升行动方案（2026—2030年）的通知》](https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_2130469468741472256.html) | ndcpa | 发文机关与官方来源不一致；疾控局政策文号与来源不一致；文号与官方发布司局不一致 |
| `candidate-e73af318a1b2ce97` | 2026-12-11 | 国疾控通〔2026〕3号 | [《国家疾控局关于发布《环境健康风险评估管理规范》等13项疾病预防控制行业标准的通告》](https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_2131306898709188608.html) | ndcpa | 文号与官方发布司局不一致 |

审核命令示例：

```powershell
node tools/review-candidates.mjs --approve=<候选ID> --reviewer=<姓名> --basis=<归口依据>
node tools/review-candidates.mjs --reject=<候选ID> --reviewer=<姓名> --reason=<驳回原因>
```

