// 由 tools/build-policy-artifacts.mjs 生成，请勿直接编辑。
const policyGovernance = {
  "generatedAt": "2026-12-22T22:20:35.578Z",
  "dataThrough": "2026-12-22",
  "lastReviewedAt": "2026-12-22T22:20:31.845Z",
  "counts": {
    "candidates": 10,
    "reviewed": 378,
    "rejected": 0
  },
  "p2": {
    "coreFieldCompleteness": 95.4,
    "documentNumbersStructured": 291,
    "explicitEffectiveDates": 9,
    "jointDocuments": 172,
    "relations": 6,
    "resolvedRelations": 2,
    "validityStatuses": {
      "待核验": 368,
      "现行有效": 7,
      "已废止": 1,
      "尚未施行": 2
    },
    "documentTypes": {
      "正式政策": 378
    },
    "materialTypes": {
      "政策解读": 6
    }
  },
  "p3": {
    "collection": {
      "generatedAt": "2026-12-22T22:19:58.213Z",
      "status": "completed_with_candidates",
      "attempted": 44,
      "succeeded": 6,
      "failed": 38,
      "candidatesAdded": 2,
      "successRate": 13.6
    },
    "review": {
      "backlog": 10,
      "approved": 41,
      "automaticApprovals": 20,
      "rejected": 0,
      "decided": 41,
      "approvalRate": 100
    },
    "autoPublication": {
      "generatedAt": "2026-12-22T22:20:31.845Z",
      "mode": "unattended-high-confidence",
      "queuedBefore": 12,
      "evaluated": 12,
      "published": 2,
      "reclassified": 0,
      "classificationRefreshed": 1,
      "quarantined": 10,
      "deferred": 0,
      "remaining": 10
    },
    "linkHealth": {
      "generatedAt": "2026-12-22T22:20:35.578Z",
      "overallStatus": "degraded",
      "total": 375,
      "checked": 372,
      "decisive": 372,
      "reachable": 369,
      "healthy": 366,
      "blocked": 3,
      "unavailable": 3,
      "inconclusive": 0,
      "unchecked": 3,
      "coverageRate": 99.2,
      "availabilityRate": 99.2
    }
  },
  "sourceHealth": {
    "schemaVersion": 1,
    "generatedAt": "2026-12-22T22:19:58.213Z",
    "overallStatus": "healthy",
    "sources": [
      {
        "id": "nhsa",
        "name": "国家医疗保障局",
        "homepage": "https://www.nhsa.gov.cn/",
        "policyList": "https://www.nhsa.gov.cn/col/col104/index.html",
        "status": "healthy",
        "checkedAt": "2026-12-22T22:19:58.213Z",
        "requests": {
          "attempted": 1,
          "succeeded": 1,
          "failed": 0
        },
        "documentsDiscovered": 8,
        "newCandidates": 0,
        "latestKnownPolicyDate": "2026-12-21",
        "reviewedDocuments": 18
      },
      {
        "id": "ndcpa",
        "name": "国家疾病预防控制局",
        "homepage": "https://www.ndcpa.gov.cn/",
        "policyList": "https://www.ndcpa.gov.cn/jbkzzx/c100014/common/list.html",
        "status": "healthy",
        "checkedAt": "2026-12-22T22:19:58.213Z",
        "requests": {
          "attempted": 1,
          "succeeded": 1,
          "failed": 0
        },
        "documentsDiscovered": 8,
        "newCandidates": 2,
        "latestKnownPolicyDate": "2026-12-22",
        "reviewedDocuments": 21
      }
    ]
  }
};
