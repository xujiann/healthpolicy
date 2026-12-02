import assert from "node:assert/strict";
import {
  addPolicyToIndexes,
  classifyRunStatus,
  createPolicyIndexes,
  createStableCandidateId,
  findDuplicateReason,
  normalizeDocumentNo,
  normalizePolicyUrl
} from "./policy-quality.mjs";
import {
  approveCandidate,
  createCandidateItem,
  createEmptyLayer,
  inferSourceId,
  rejectCandidate,
  validateLayerSnapshot
} from "./lifecycle-core.mjs";
import { nhsaSource } from "./sources/nhsa.mjs";
import { ndcpaSource } from "./sources/ndcpa.mjs";
import {
  classifyDocumentType,
  deriveValidity,
  enrichPolicySchema,
  inferPolicyRelations,
  splitAgencies,
  validateP2PolicyFields
} from "./policy-schema.mjs";
import { classifyLinkResult, summarizeLinkHealth, validateLinkHealthReport } from "./link-health.mjs";
import {
  classifyTrustedPolicy,
  evaluateCandidateForAutoPublication,
  extractPageBody,
  extractOfficialTextDownload,
  fetchOfficialPolicyEvidence,
  prepareAutoApprovedPolicy,
  summarizePolicyText
} from "./auto-publication-core.mjs";

const existing = {
  id: "supp-001",
  title: "《关于测试政策的通知》",
  documentNo: "医保发〔2026〕1号",
  url: "https://www.nhsa.gov.cn/art/2026/1/1/art_104_1.html"
};

assert.equal(
  normalizePolicyUrl("http://WWW.NHSA.GOV.CN/art/2026/1/1/art_104_1.html?utm_source=test#top"),
  existing.url
);
assert.equal(normalizeDocumentNo("医保发[2026]1号"), existing.documentNo);

const firstId = createStableCandidateId(existing);
const secondId = createStableCandidateId({ ...existing });
assert.equal(firstId, secondId, "相同政策必须生成稳定候选 ID");
assert.equal(
  firstId,
  createStableCandidateId({ ...existing, title: "《标题格式调整后的测试政策》" }),
  "官方 URL 和文号不变时，标题格式调整不能改变候选 ID"
);

const indexes = createPolicyIndexes([existing]);
assert.equal(findDuplicateReason({ ...existing, id: "new-id" }, indexes), "url");
assert.equal(
  findDuplicateReason({ ...existing, id: "new-id", url: "https://www.nhsa.gov.cn/new.html" }, indexes),
  "documentNo"
);
assert.equal(
  findDuplicateReason({ ...existing, id: "new-id", url: "https://www.nhsa.gov.cn/new.html", documentNo: "" }, indexes),
  "title"
);

const fresh = {
  id: "candidate-fresh",
  title: "《另一项政策》",
  documentNo: "医保发〔2026〕2号",
  url: "https://www.nhsa.gov.cn/art/2026/1/2/art_104_2.html",
  agency: "国家医疗保障局"
};
assert.equal(findDuplicateReason(fresh, indexes), "");
addPolicyToIndexes(fresh, indexes);
assert.equal(findDuplicateReason(fresh, indexes), "id");

assert.equal(classifyRunStatus({ attempted: 3, succeeded: 3, candidates: 1 }), "completed_with_candidates");
assert.equal(classifyRunStatus({ attempted: 3, succeeded: 2, candidates: 0 }), "no_new_policy");
assert.equal(classifyRunStatus({ attempted: 3, succeeded: 0, candidates: 0 }), "source_failure");
assert.equal(classifyRunStatus({ attempted: 3, succeeded: 1, candidates: 0, deadlineReached: true }), "deadline_reached");

const candidate = createCandidateItem(fresh, {
  batchId: "test-batch",
  collectedAt: "2026-08-19T10:00:00+08:00"
});
assert.equal(candidate.review.status, "pending");
assert.equal(inferSourceId(fresh.url), "nhsa");
const approved = approveCandidate(candidate, {
  reviewer: "测试审核员",
  reviewedAt: "2026-08-19T11:00:00+08:00",
  basis: "依据官方原文和机构职责归口。",
  topic: "nhsa_services",
  secondary: "医保目录处"
});
assert.equal(approved.review.status, "approved");
assert.equal(approved.policy.reviewStatus, "已人工核验");
const rejected = rejectCandidate(candidate, {
  reviewer: "测试审核员",
  reviewedAt: "2026-08-19T11:00:00+08:00",
  reason: "页面为政策解读，不属于正式文件。"
});
assert.equal(rejected.review.reason, "页面为政策解读，不属于正式文件。");
const reviewedLayer = createEmptyLayer("reviewed", "2026-08-19T11:00:00+08:00");
reviewedLayer.items.push(approved);
assert.deepEqual(validateLayerSnapshot(reviewedLayer, "reviewed"), []);

const nhsaHtml = '<a href="/art/2026/7/17/art_104_21472.html">政策</a><a href="/col/col104/index.html">列表</a>';
assert.deepEqual(nhsaSource.extractUrls(nhsaHtml, nhsaSource.homepage), ["https://www.nhsa.gov.cn/art/2026/7/17/art_104_21472.html"]);
const ndcpaHtml = '<a href="/jbkzzx/c100014/common/content/content_2074752747875766272.html">政策</a>';
assert.deepEqual(ndcpaSource.extractUrls(ndcpaHtml, ndcpaSource.homepage), ["https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_2074752747875766272.html"]);
const ndcpaEmbedded = 'var noticeItem = [{"aU":"{\\"common\\":\\"/jbkzzx/c100014/common/content/content_2101474914952712192.html\\"}"}];';
assert.deepEqual(ndcpaSource.extractUrls(ndcpaEmbedded, ndcpaSource.listUrls[0]), ["https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_2101474914952712192.html"]);
assert.equal(summarizePolicyText(extractPageBody('<p><a>政务公开</a></p><div id="detailContent" class="detailContent"><p>为贯彻落实疾控体系改革要求，国家疾控局制定卫生健康监督规范化建设指导意见，现印发各地认真落实。</p></div>'), "测试政策"), "为贯彻落实疾控体系改革要求，国家疾控局制定卫生健康监督规范化建设指导意见，现印发各地认真落实。");
assert.equal(ndcpaSource.accepts(new URL("https://www.ndcpa.gov.cn/jbkzzx/c100071/common/content/content_1656508289844580352.html")), false);
assert.deepEqual(classifyTrustedPolicy({ sourceId: "ndcpa", sourceDepartment: "综合监督二司", title: "关于印发卫生健康监督规范化建设指导意见的通知" }), {
  topic: "cdc_supervision_2", secondary: "司局统筹", rule: "官方来源：综合监督二司"
});
assert.deepEqual(classifyTrustedPolicy({ sourceId: "ndcpa", sourceDepartment: "综合监督一司", title: "国家疾控局关于印发消毒产品命名指南的通知" }), {
  topic: "cdc_supervision_1", secondary: "司局统筹", rule: "官方来源：综合监督一司"
});
const ndcpaNotice = createCandidateItem({
  year: 2026,
  date: "2026-09-21",
  topic: "cdc_monitoring",
  secondary: "传染病监测处",
  title: "《关于印发《关于加强卫生健康监督规范化建设的指导意见》的通知》",
  agency: "国家疾病预防控制局",
  level: "通知",
  summary: "关于加强卫生健康监督规范化建设的指导意见",
  url: "https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_2101474914952712192.html",
  documentNo: "国疾控监督二发〔2026〕22号"
}, { sourceId: "ndcpa", collectedAt: "2026-10-05T02:00:00.000Z" });
const ndcpaEvidence = {
  ok: true,
  pageTitle: "关于印发《关于加强卫生健康监督规范化建设的指导意见》的通知",
  publishDate: "2026-09-21",
  documentNo: "国疾控监督二发〔2026〕22号",
  sourceDepartment: "综合监督二司",
  summary: "为贯彻落实中央关于疾控体系改革精神，国家疾控局联合国家卫生健康委、国家中医药局制定了关于加强卫生健康监督规范化建设的指导意见。",
  resolvedUrl: ndcpaNotice.policy.url
};
assert.equal(evaluateCandidateForAutoPublication(ndcpaNotice, ndcpaEvidence).eligible, true);
assert.equal(evaluateCandidateForAutoPublication(ndcpaNotice, { ...ndcpaEvidence, sourceDepartment: "传染病防控司" }).eligible, false);
const disinfectionNoticeUrl = "https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_2123258253665538048.html";
const disinfectionNotice = createCandidateItem({
  ...ndcpaNotice.policy,
  date: "2026-11-20",
  title: "《国家疾控局关于印发《消毒产品命名指南》的通知》",
  url: disinfectionNoticeUrl,
  documentNo: "国疾控监督一发〔2026〕28号"
}, { sourceId: "ndcpa", sourceUrl: disinfectionNoticeUrl, collectedAt: "2026-12-02T02:00:00.000Z" });
const disinfectionEvidence = {
  ...ndcpaEvidence,
  pageTitle: "国家疾控局关于印发《消毒产品命名指南》的通知",
  publishDate: "2026-11-20",
  documentNo: "国疾控监督一发〔2026〕28号",
  sourceDepartment: "综合监督一司",
  resolvedUrl: disinfectionNoticeUrl
};
assert.equal(evaluateCandidateForAutoPublication(disinfectionNotice, disinfectionEvidence).eligible, true);
const genericDisinfectionNotice = {
  ...disinfectionNotice,
  policy: { ...disinfectionNotice.policy, documentNo: "国疾控通〔2026〕1号" }
};
const genericDisinfectionEvidence = { ...disinfectionEvidence, documentNo: "国疾控通〔2026〕1号" };
assert.ok(evaluateCandidateForAutoPublication(genericDisinfectionNotice, genericDisinfectionEvidence).errors.includes("文号与官方发布司局不一致"));
const standardsPlanUrl = "https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_2113448759381102592.html";
const standardsPlan = createCandidateItem({
  ...ndcpaNotice.policy,
  date: "2026-10-23",
  title: "《国家疾控局综合司关于印发2026年度疾病预防控制标准项目计划的通知》",
  url: standardsPlanUrl,
  documentNo: "国疾控综法规函〔2026〕250号"
}, { sourceId: "ndcpa", sourceUrl: standardsPlanUrl, collectedAt: "2026-12-02T02:00:00.000Z" });
const standardsPlanEvidence = {
  ...ndcpaEvidence,
  pageTitle: "国家疾控局综合司关于印发2026年度疾病预防控制标准项目计划的通知",
  publishDate: "2026-10-23",
  documentNo: "国疾控综法规函〔2026〕250号",
  sourceDepartment: "规划财务与法规司",
  resolvedUrl: standardsPlanUrl
};
assert.equal(evaluateCandidateForAutoPublication(standardsPlan, standardsPlanEvidence).eligible, true);

assert.deepEqual(splitAgencies("国家医疗保障局,财政部、国家卫生健康委员会"), ["国家医疗保障局", "财政部", "国家卫生健康委员会"]);
assert.equal(classifyDocumentType({ title: "《行政执法公示制度实施办法》" }), "正式政策");
assert.equal(classifyDocumentType({ title: "关于某事项公开征求意见的公告" }), "征求意见");
assert.equal(deriveValidity({ title: "测试", summary: "自2026年9月1日起施行。" }, "2026-08-19").status, "尚未施行");
assert.equal(inferPolicyRelations({ summary: "新版自2026年1月1日起执行，《旧版目录》同时废止。" })[0].type, "废止");
const enriched = enrichPolicySchema({ ...fresh, summary: "自2026年1月2日起施行。" }, { enrichedAt: "2026-08-19T11:00:00+08:00" });
assert.deepEqual(validateP2PolicyFields(enriched), []);

assert.equal(classifyLinkResult({ httpStatus: 200 }), "healthy");
assert.equal(classifyLinkResult({ httpStatus: 403 }), "blocked");
assert.equal(classifyLinkResult({ httpStatus: 404 }), "unavailable");
assert.equal(classifyLinkResult({ error: "TimeoutError" }), "inconclusive");
const linkSummary = summarizeLinkHealth([
  { status: "healthy" },
  { status: "blocked" },
  { status: "unavailable" },
  { status: "inconclusive" },
  { status: "not_checked" }
]);
assert.equal(linkSummary.coverageRate, 80);
assert.equal(linkSummary.availabilityRate, 66.7);
assert.deepEqual(validateLinkHealthReport({
  schemaVersion: 1,
  items: [{ url: existing.url, status: "healthy", recordIds: [existing.id] }]
}), []);

const autoCandidate = createCandidateItem({
  year: 2026,
  date: "2026-08-26",
  topic: "nhsa_services",
  secondary: "医保目录处",
  title: "《国家医疗保障局关于做好长期护理保险支付管理工作的指导意见》",
  agency: "国家医疗保障局",
  level: "意见",
  summary: "候选摘要",
  url: "https://www.nhsa.gov.cn/art/2026/8/26/art_104_21907.html",
  keywords: "长期护理保险支付管理",
  documentNo: "医保发〔2026〕19号"
}, {
  batchId: "policy-scan-2026-08-31",
  sourceId: "nhsa",
  sourceUrl: "https://www.nhsa.gov.cn/art/2026/8/26/art_104_21907.html",
  collectedAt: "2026-08-31T02:13:46.887Z"
});
const autoEvidence = {
  ok: true,
  sourceUrl: autoCandidate.policy.url,
  resolvedUrl: autoCandidate.policy.url,
  pageTitle: "国家医疗保障局关于做好长期护理保险支付管理工作的指导意见",
  publishDate: "2026-08-26",
  documentNo: "医保发〔2026〕19号",
  summary: "为深入贯彻有关制度要求，建立健全长期护理保险支付管理机制，现就做好长期护理保险支付管理工作提出指导意见。",
  summarySource: "official-download",
  contentUrl: "https://www.nhsa.gov.cn/module/download/downfile.jsp?filename=test.txt",
  verifiedAt: "2026-08-31T03:00:00.000Z"
};
const autoEvaluation = evaluateCandidateForAutoPublication(autoCandidate, autoEvidence, { now: new Date("2026-08-31T03:00:00.000Z") });
assert.equal(autoEvaluation.eligible, true);
assert.deepEqual(classifyTrustedPolicy({ ...autoCandidate.policy, sourceId: "nhsa" }), {
  topic: "nhsa_benefits",
  secondary: "长期护理保险处",
  rule: "长期护理保险"
});
assert.deepEqual(classifyTrustedPolicy({
  ...autoCandidate.policy,
  sourceId: "nhsa",
  title: "《国家医疗保障局办公室关于印发《“医保病理云索引”编码规范》的通知》",
  summary: "为推进医保病理云建设，对参保人员病理检查数据赋予统一索引。",
  keywords: ""
}), {
  topic: "nhsa_planning",
  secondary: "信息化处",
  rule: "医保信息化"
});
const autoPolicy = prepareAutoApprovedPolicy(autoCandidate, autoEvidence, autoEvaluation.classification, autoEvidence.verifiedAt);
const automaticApproval = approveCandidate({ ...autoCandidate, policy: autoPolicy }, {
  reviewer: "GitHub Actions 自动发布器",
  reviewedAt: autoEvidence.verifiedAt,
  basis: "自动发布门禁测试。",
  topic: autoEvaluation.classification.topic,
  secondary: autoEvaluation.classification.secondary,
  method: "automatic",
  confidence: "high",
  evidence: autoEvidence
});
assert.equal(automaticApproval.policy.reviewStatus, "已自动核验");
assert.equal(automaticApproval.policy.assignment, "规则归口");
assert.equal(automaticApproval.review.method, "automatic");
const automaticLayer = createEmptyLayer("reviewed", autoEvidence.verifiedAt);
automaticLayer.items.push(automaticApproval);
assert.deepEqual(validateLayerSnapshot(automaticLayer, "reviewed"), []);
assert.equal(
  evaluateCandidateForAutoPublication(autoCandidate, { ...autoEvidence, documentNo: "医保发〔2026〕99号" }).eligible,
  false
);
assert.equal(
  summarizePolicyText("国家医疗保障局关于某工作的通知各省医疗保障局：为推进测试工作，现印发有关规范，请认真贯彻执行。", "国家医疗保障局关于某工作的通知"),
  "为推进测试工作，现印发有关规范，请认真贯彻执行。"
);
const mockOfficialHtml = `
  <meta name="ArticleTitle" content="国家医疗保障局关于做好长期护理保险支付管理工作的指导意见">
  <meta name="PubDate" content="2026-08-26 12:00">
  <div>发文字号：医保发〔2026〕19号</div>
  <meta name="ContentStart"><p>文件下载链接：<a href="/module/download/downfile.jsp?filename=test.txt">正文</a></p><meta name="ContentEnd">
`;
const mockOfficialText = "国家医疗保障局关于做好长期护理保险支付管理工作的指导意见各省医疗保障局：为深入贯彻有关制度要求，建立健全长期护理保险支付管理机制，在总结前期试点经验基础上，现提出以下意见。";
assert.match(summarizePolicyText(mockOfficialText, autoEvidence.pageTitle), /^为深入贯彻/);
const mockedEvidence = await fetchOfficialPolicyEvidence(autoCandidate, {
  fetchImpl: async (url) => new Response(
    String(url).includes("downfile.jsp")
      ? mockOfficialText
      : mockOfficialHtml,
    { status: 200 }
  )
});
assert.equal(
  extractOfficialTextDownload(mockOfficialHtml, autoCandidate.policy.url),
  "https://www.nhsa.gov.cn/module/download/downfile.jsp?filename=test.txt"
);
assert.equal(mockedEvidence.ok, true);
assert.equal(mockedEvidence.documentNo, "医保发〔2026〕19号");
assert.equal(mockedEvidence.publishDate, "2026-08-26");
assert.deepEqual(mockedEvidence.warnings, []);
assert.match(mockedEvidence.summary, /^为深入贯彻/);

console.log("Policy update quality tests passed.");
