import fs from "node:fs/promises";
import path from "node:path";
import { createCandidateItem, approveCandidate, inferSourceId, validateLayerSnapshot } from "./lifecycle-core.mjs";
import { addPolicyToIndexes, createPolicyIndexes, findDuplicateReason, normalizeDocumentNo, normalizePolicyTitle, normalizePolicyUrl } from "./policy-quality.mjs";
import { enrichPolicySchema } from "./policy-schema.mjs";

const root = path.resolve(import.meta.dirname, "..");
const manifestArg = process.argv.find((arg) => arg.startsWith("--manifest="))?.slice("--manifest=".length);
if (!manifestArg) throw new Error("用法：node tools/import-verified-policies.mjs --manifest=<JSON文件> [--dry-run]");
const dryRun = process.argv.includes("--dry-run");
const manifest = JSON.parse(await fs.readFile(path.resolve(root, manifestArg), "utf8"));
if (manifest.schemaVersion !== 1 || !Array.isArray(manifest.items) || !manifest.items.length) {
  throw new Error("核验清单格式无效");
}
const lifecycleDir = path.join(root, "policy-lifecycle");
const candidatesPath = path.join(lifecycleDir, "candidates.json");
const reviewedPath = path.join(lifecycleDir, "reviewed.json");
const candidates = JSON.parse(await fs.readFile(candidatesPath, "utf8"));
const reviewed = JSON.parse(await fs.readFile(reviewedPath, "utf8"));
const indexes = createPolicyIndexes(reviewed.items.map((item) => item.policy));
const timestamp = new Date().toISOString();
const imported = [];

for (const entry of manifest.items) {
  let candidate;
  if (entry.candidateId) {
    const index = candidates.items.findIndex((item) => item.policy.id === entry.candidateId);
    if (index < 0) throw new Error(`候选不存在：${entry.candidateId}`);
    candidate = candidates.items.splice(index, 1)[0];
    if (entry.policyPatch) {
      candidate.policy = enrichPolicySchema({ ...candidate.policy, ...entry.policyPatch }, { enrichedAt: timestamp, referenceDate: timestamp.slice(0, 10) });
    }
  } else {
    if (!entry.policy) throw new Error("新增条目缺少 policy");
    candidate = createCandidateItem(entry.policy, {
      batchId: `verified-intake-${timestamp.slice(0, 10)}`,
      sourceId: inferSourceId(entry.policy.url),
      sourceUrl: entry.policy.url,
      collectedAt: timestamp
    });
  }
  const policy = candidate.policy;
  const evidence = entry.evidence || {};
  if (normalizePolicyUrl(evidence.sourceUrl) !== normalizePolicyUrl(policy.url)
    || normalizePolicyTitle(evidence.pageTitle) !== normalizePolicyTitle(policy.title)
    || evidence.publishDate !== policy.date
    || normalizeDocumentNo(evidence.documentNo) !== normalizeDocumentNo(policy.documentNo)) {
    throw new Error(`官方证据与条目不一致：${policy.title}`);
  }
  if (String(policy.summary || "").length < 40) throw new Error(`摘要不足：${policy.title}`);
  const approved = approveCandidate(candidate, {
    reviewer: "Codex 逐项核验",
    reviewedAt: timestamp,
    basis: entry.basis,
    topic: entry.classification?.topic,
    secondary: entry.classification?.secondary,
    evidence: { ...evidence, verifiedAt: timestamp }
  });
  const duplicate = findDuplicateReason(approved.policy, indexes);
  if (duplicate) throw new Error(`正式库已有重复条目（${duplicate}）：${policy.title}`);
  reviewed.items.push(approved);
  imported.push(policy.title);
  addPolicyToIndexes(policy, indexes);
}

candidates.updatedAt = timestamp;
reviewed.updatedAt = timestamp;
for (const [layer, snapshot] of [["candidates", candidates], ["reviewed", reviewed]]) {
  const errors = validateLayerSnapshot(snapshot, layer);
  if (errors.length) throw new Error(`${layer} 校验失败：\n${errors.join("\n")}`);
}
if (!dryRun) {
  await fs.writeFile(candidatesPath, `${JSON.stringify(candidates, null, 2)}\n`, "utf8");
  await fs.writeFile(reviewedPath, `${JSON.stringify(reviewed, null, 2)}\n`, "utf8");
}
console.log(`${dryRun ? "预演" : "已核验入库"} ${imported.length} 条：\n${imported.join("\n")}`);
