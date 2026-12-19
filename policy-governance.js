// 由 tools/build-policy-artifacts.mjs 生成，请勿直接编辑。
const policyGovernance = {
  "generatedAt": "2026-12-19T16:08:49.514Z",
  "dataThrough": "2026-12-16",
  "lastReviewedAt": "2026-12-19T16:06:50.201Z",
  "counts": {
    "candidates": 10,
    "reviewed": 375,
    "rejected": 0
  },
  "p2": {
    "coreFieldCompleteness": 95.4,
    "documentNumbersStructured": 288,
    "explicitEffectiveDates": 9,
    "jointDocuments": 172,
    "relations": 6,
    "resolvedRelations": 2,
    "validityStatuses": {
      "待核验": 365,
      "现行有效": 7,
      "已废止": 1,
      "尚未施行": 2
    },
    "documentTypes": {
      "正式政策": 375
    },
    "materialTypes": {
      "政策解读": 6
    }
  },
  "p3": {
    "collection": {
      "generatedAt": "2026-12-19T16:07:58.221Z",
      "status": "no_new_policy",
      "attempted": 44,
      "succeeded": 6,
      "failed": 38,
      "candidatesAdded": 0,
      "successRate": 13.6
    },
    "review": {
      "backlog": 10,
      "approved": 38,
      "automaticApprovals": 17,
      "rejected": 0,
      "decided": 38,
      "approvalRate": 100
    },
    "autoPublication": {
      "generatedAt": "2026-12-19T16:08:40.093Z",
      "mode": "unattended-high-confidence",
      "queuedBefore": 10,
      "evaluated": 10,
      "published": 0,
      "reclassified": 0,
      "classificationRefreshed": 0,
      "quarantined": 10,
      "deferred": 0,
      "remaining": 10
    },
    "linkHealth": {
      "generatedAt": "2026-12-19T16:08:49.514Z",
      "overallStatus": "degraded",
      "total": 372,
      "checked": 369,
      "decisive": 369,
      "reachable": 366,
      "healthy": 365,
      "blocked": 1,
      "unavailable": 3,
      "inconclusive": 0,
      "unchecked": 3,
      "coverageRate": 99.2,
      "availabilityRate": 99.2
    }
  },
  "sourceHealth": {
    "schemaVersion": 1,
    "generatedAt": "2026-12-19T16:07:58.221Z",
    "overallStatus": "healthy",
    "sources": [
      {
        "id": "nhsa",
        "name": "国家医疗保障局",
        "homepage": "https://www.nhsa.gov.cn/",
        "policyList": "https://www.nhsa.gov.cn/col/col104/index.html",
        "status": "healthy",
        "checkedAt": "2026-12-19T16:07:58.221Z",
        "requests": {
          "attempted": 1,
          "succeeded": 1,
          "failed": 0
        },
        "documentsDiscovered": 8,
        "newCandidates": 0,
        "latestKnownPolicyDate": "2026-11-14",
        "reviewedDocuments": 17
      },
      {
        "id": "ndcpa",
        "name": "国家疾病预防控制局",
        "homepage": "https://www.ndcpa.gov.cn/",
        "policyList": "https://www.ndcpa.gov.cn/jbkzzx/c100014/common/list.html",
        "status": "healthy",
        "checkedAt": "2026-12-19T16:07:58.221Z",
        "requests": {
          "attempted": 1,
          "succeeded": 1,
          "failed": 0
        },
        "documentsDiscovered": 8,
        "newCandidates": 0,
        "latestKnownPolicyDate": "2026-12-11",
        "reviewedDocuments": 19
      }
    ]
  }
};
