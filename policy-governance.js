// 由 tools/build-policy-artifacts.mjs 生成，请勿直接编辑。
const policyGovernance = {
  "generatedAt": "2026-12-23T22:06:37.133Z",
  "dataThrough": "2026-12-23",
  "lastReviewedAt": "2026-12-23T22:06:28.866Z",
  "counts": {
    "candidates": 10,
    "reviewed": 379,
    "rejected": 0
  },
  "p2": {
    "coreFieldCompleteness": 95.4,
    "documentNumbersStructured": 292,
    "explicitEffectiveDates": 9,
    "jointDocuments": 172,
    "relations": 6,
    "resolvedRelations": 2,
    "validityStatuses": {
      "待核验": 369,
      "现行有效": 7,
      "已废止": 1,
      "尚未施行": 2
    },
    "documentTypes": {
      "正式政策": 379
    },
    "materialTypes": {
      "政策解读": 6
    }
  },
  "p3": {
    "collection": {
      "generatedAt": "2026-12-23T22:05:45.828Z",
      "status": "completed_with_candidates",
      "attempted": 44,
      "succeeded": 6,
      "failed": 38,
      "candidatesAdded": 1,
      "successRate": 13.6
    },
    "review": {
      "backlog": 10,
      "approved": 42,
      "automaticApprovals": 21,
      "rejected": 0,
      "decided": 42,
      "approvalRate": 100
    },
    "autoPublication": {
      "generatedAt": "2026-12-23T22:06:28.866Z",
      "mode": "unattended-high-confidence",
      "queuedBefore": 11,
      "evaluated": 11,
      "published": 1,
      "reclassified": 0,
      "classificationRefreshed": 2,
      "quarantined": 10,
      "deferred": 0,
      "remaining": 10
    },
    "linkHealth": {
      "generatedAt": "2026-12-23T22:06:37.133Z",
      "overallStatus": "degraded",
      "total": 376,
      "checked": 372,
      "decisive": 372,
      "reachable": 369,
      "healthy": 366,
      "blocked": 3,
      "unavailable": 3,
      "inconclusive": 0,
      "unchecked": 4,
      "coverageRate": 98.9,
      "availabilityRate": 99.2
    }
  },
  "sourceHealth": {
    "schemaVersion": 1,
    "generatedAt": "2026-12-23T22:05:45.828Z",
    "overallStatus": "healthy",
    "sources": [
      {
        "id": "nhsa",
        "name": "国家医疗保障局",
        "homepage": "https://www.nhsa.gov.cn/",
        "policyList": "https://www.nhsa.gov.cn/col/col104/index.html",
        "status": "healthy",
        "checkedAt": "2026-12-23T22:05:45.828Z",
        "requests": {
          "attempted": 1,
          "succeeded": 1,
          "failed": 0
        },
        "documentsDiscovered": 8,
        "newCandidates": 1,
        "latestKnownPolicyDate": "2026-12-23",
        "reviewedDocuments": 19
      },
      {
        "id": "ndcpa",
        "name": "国家疾病预防控制局",
        "homepage": "https://www.ndcpa.gov.cn/",
        "policyList": "https://www.ndcpa.gov.cn/jbkzzx/c100014/common/list.html",
        "status": "healthy",
        "checkedAt": "2026-12-23T22:05:45.828Z",
        "requests": {
          "attempted": 1,
          "succeeded": 1,
          "failed": 0
        },
        "documentsDiscovered": 8,
        "newCandidates": 0,
        "latestKnownPolicyDate": "2026-12-22",
        "reviewedDocuments": 21
      }
    ]
  }
};
