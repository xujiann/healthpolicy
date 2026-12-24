// 由 tools/build-policy-artifacts.mjs 生成，请勿直接编辑。
const policyGovernance = {
  "generatedAt": "2026-12-24T22:09:57.260Z",
  "dataThrough": "2026-12-24",
  "lastReviewedAt": "2026-12-24T22:09:53.440Z",
  "counts": {
    "candidates": 10,
    "reviewed": 380,
    "rejected": 0
  },
  "p2": {
    "coreFieldCompleteness": 95.4,
    "documentNumbersStructured": 293,
    "explicitEffectiveDates": 9,
    "jointDocuments": 172,
    "relations": 6,
    "resolvedRelations": 2,
    "validityStatuses": {
      "待核验": 370,
      "现行有效": 7,
      "已废止": 1,
      "尚未施行": 2
    },
    "documentTypes": {
      "正式政策": 380
    },
    "materialTypes": {
      "政策解读": 6
    }
  },
  "p3": {
    "collection": {
      "generatedAt": "2026-12-24T22:08:21.972Z",
      "status": "completed_with_candidates",
      "attempted": 46,
      "succeeded": 3,
      "failed": 43,
      "candidatesAdded": 1,
      "successRate": 6.5
    },
    "review": {
      "backlog": 10,
      "approved": 43,
      "automaticApprovals": 22,
      "rejected": 0,
      "decided": 43,
      "approvalRate": 100
    },
    "autoPublication": {
      "generatedAt": "2026-12-24T22:09:53.440Z",
      "mode": "unattended-high-confidence",
      "queuedBefore": 11,
      "evaluated": 11,
      "published": 1,
      "reclassified": 0,
      "classificationRefreshed": 1,
      "quarantined": 10,
      "deferred": 0,
      "remaining": 10
    },
    "linkHealth": {
      "generatedAt": "2026-12-24T22:09:57.260Z",
      "overallStatus": "degraded",
      "total": 377,
      "checked": 372,
      "decisive": 372,
      "reachable": 369,
      "healthy": 366,
      "blocked": 3,
      "unavailable": 3,
      "inconclusive": 0,
      "unchecked": 5,
      "coverageRate": 98.7,
      "availabilityRate": 99.2
    }
  },
  "sourceHealth": {
    "schemaVersion": 1,
    "generatedAt": "2026-12-24T22:08:21.972Z",
    "overallStatus": "degraded",
    "sources": [
      {
        "id": "nhsa",
        "name": "国家医疗保障局",
        "homepage": "https://www.nhsa.gov.cn/",
        "policyList": "https://www.nhsa.gov.cn/col/col104/index.html",
        "status": "unavailable",
        "checkedAt": "2026-12-24T22:08:21.972Z",
        "requests": {
          "attempted": 1,
          "succeeded": 0,
          "failed": 1
        },
        "documentsDiscovered": 0,
        "newCandidates": 0,
        "latestKnownPolicyDate": "2026-12-24",
        "reviewedDocuments": 20
      },
      {
        "id": "ndcpa",
        "name": "国家疾病预防控制局",
        "homepage": "https://www.ndcpa.gov.cn/",
        "policyList": "https://www.ndcpa.gov.cn/jbkzzx/c100014/common/list.html",
        "status": "healthy",
        "checkedAt": "2026-12-24T22:08:21.972Z",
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
