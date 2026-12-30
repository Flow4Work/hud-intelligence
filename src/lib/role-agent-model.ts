type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "vendor-onboarding",
    "name": [
      "Vendor onboarding loop",
      "벤더 온보딩 루프"
    ],
    "steps": [
      "Weekly, pull onboarding drop-off by step, pair it with vendor interview notes, and open one fix for each step where vendors stall.",
      "매주 단계별 온보딩 이탈을 뽑아 벤더 인터뷰 메모와 겹쳐 보고, 벤더가 막히는 단계마다 수정 하나를 엽니다."
    ],
    "measurement": [
      "Onboarding completion rate and median days to first submission",
      "온보딩 완료율과 첫 제출까지 걸린 중앙값 일수"
    ],
    "channels": [
      "product",
      "analytics",
      "slack"
    ]
  },
  {
    "id": "quality-feedback",
    "name": [
      "Quality feedback loop",
      "품질 피드백 루프"
    ],
    "steps": [
      "Cluster rejection reasons from reviews each week, rewrite the rubric or guide for the largest cluster, and check whether resubmissions then pass.",
      "매주 리뷰의 반려 사유를 묶고 가장 큰 묶음에 맞춰 루브릭이나 가이드를 고친 뒤, 재제출이 통과하는지 확인합니다."
    ],
    "measurement": [
      "Share of vendors who resubmit successfully within 14 days",
      "14일 안에 재제출해 성공한 벤더 비율"
    ],
    "channels": [
      "product",
      "docs",
      "slack"
    ]
  },
  {
    "id": "buyer-discovery",
    "name": [
      "Buyer discovery loop",
      "구매자 탐색 루프"
    ],
    "steps": [
      "Read search queries and zero-result searches weekly, ask research teams what they were looking for, and turn answers into filter or curation changes.",
      "매주 검색어와 결과 없는 검색을 읽고 리서치 팀에 무엇을 찾고 있었는지 물어, 필터나 큐레이션 변경으로 바꿉니다."
    ],
    "measurement": [
      "Search to access request conversion and zero-result share",
      "검색에서 접근 요청 전환율과 결과 없는 검색 비율"
    ],
    "channels": [
      "analytics",
      "product"
    ]
  },
  {
    "id": "marketplace-health",
    "name": [
      "Weekly marketplace health review",
      "주간 마켓 건강 리뷰"
    ],
    "steps": [
      "Every Monday summarize supply, quality, discovery and access metrics, flag anomalies, and assign one owner to each.",
      "매주 월요일 공급, 품질, 탐색, 접근 지표를 요약하고 이상치를 표시해 담당자를 하나씩 붙입니다."
    ],
    "measurement": [
      "Review published every week; anomalies closed within 7 days",
      "매주 리뷰 발행, 이상치 7일 안에 종결"
    ],
    "channels": [
      "analytics",
      "slack",
      "docs"
    ]
  },
  {
    "id": "roadmap",
    "name": [
      "Evidence-based roadmap loop",
      "근거 기반 로드맵 루프"
    ],
    "steps": [
      "Collect requests from the vendor council, office hours, interviews and dashboards, score them on need and impact, and publish the decision with reasons.",
      "벤더 자문단, 오피스 아워, 인터뷰, 대시보드에서 요청을 모아 니즈와 영향으로 점수화하고, 결정과 이유를 공개합니다."
    ],
    "measurement": [
      "Share of roadmap items with a linked evidence record",
      "근거 기록이 연결된 로드맵 항목 비율"
    ],
    "channels": [
      "docs",
      "slack"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "marketplace-health",
  "buyer-interviews": "buyer-discovery",
  "map-handoffs": "vendor-onboarding",
  "metrics-baseline": "marketplace-health",
  "vendor-interviews": "vendor-onboarding",
  "vendor-onboarding-flow": "vendor-onboarding",
  "vendor-feedback-guide": "quality-feedback",
  "quality-feedback-loop": "quality-feedback",
  "vendor-walkthrough-video": "vendor-onboarding",
  "onboarding-usability-test": "vendor-onboarding",
  "supply-cohort-campaign": "vendor-onboarding",
  "discovery-filters": "buyer-discovery",
  "access-request-flow": "buyer-discovery",
  "research-pilot": "buyer-discovery",
  "weekly-health-review": "marketplace-health",
  "adoption-dashboard": "marketplace-health",
  "vendor-council": "roadmap",
  "vendor-office-hours": "roadmap",
  "roadmap-prioritization": "roadmap",
  "quarterly-health-review": "marketplace-health"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
