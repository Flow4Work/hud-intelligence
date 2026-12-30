export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Vendor onboarding",
    "벤더 온보딩"
  ],
  [
    "Buyer discovery & conversion",
    "탐색 및 전환"
  ],
  [
    "Marketplace operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Tour the HUD platform",
    "ko": "HUD 플랫폼 둘러보기",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Run one sample environment and read its traces.",
      "Follow a task from submission through QA to a marketplace listing."
    ],
    "stepsKo": [
      "샘플 환경을 돌려 보고 트레이스를 읽어 봅니다.",
      "태스크가 제출에서 QA를 거쳐 마켓 등록까지 가는 길을 따라갑니다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "buyer-interviews",
    "phase": 0,
    "start": 3,
    "end": 16,
    "kind": "research",
    "en": "Interview research team buyers",
    "ko": "리서치 팀 구매자 인터뷰",
    "channels": [
      "product",
      "gmail"
    ],
    "steps": [
      "Ask six labs how they find, assess and request data.",
      "Separate each stated request from the problem behind it."
    ],
    "stepsKo": [
      "랩 여섯 곳에 탐색과 평가, 요청 방식을 묻습니다.",
      "요청 문장과 그 뒤의 진짜 문제를 나눠 기록합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "map-handoffs",
    "phase": 0,
    "start": 3,
    "end": 9,
    "kind": "planning",
    "en": "Map manual marketplace handoffs",
    "ko": "수동 인계 단계 지도화",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "List every manual step from submission to listing.",
      "Tag each step with its owner and weekly volume."
    ],
    "stepsKo": [
      "제출부터 등록까지 수동 단계를 모두 적습니다.",
      "단계마다 담당자와 주간 처리량을 붙입니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "metrics-baseline",
    "phase": 0,
    "start": 8,
    "end": 22,
    "kind": "analytics",
    "en": "Baseline marketplace health metrics",
    "ko": "마켓플레이스 건강 지표 기준선",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Define six health signals from listing to access.",
      "Fill in a day-one baseline from existing data."
    ],
    "stepsKo": [
      "등록부터 접근까지 지표 여섯 개를 정의합니다.",
      "기존 데이터로 1일차 기준값을 채웁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "vendor-interviews",
    "phase": 0,
    "start": 2,
    "end": 12,
    "kind": "research",
    "en": "Interview active data vendors",
    "ko": "활성 데이터 벤더 인터뷰",
    "channels": [
      "product",
      "gmail"
    ],
    "steps": [
      "Ask eight vendors where submission and review stall.",
      "Tag every friction point by marketplace stage."
    ],
    "stepsKo": [
      "벤더 여덟 곳에 제출과 리뷰의 병목을 묻습니다.",
      "불편 지점마다 마켓 단계 태그를 답니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "vendor-onboarding-flow",
    "phase": 1,
    "start": 14,
    "end": 32,
    "kind": "building",
    "en": "Rebuild vendor onboarding flow",
    "ko": "벤더 온보딩 흐름 재설계",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Cut onboarding to three clear steps with a checklist.",
      "Show one next action on every screen and ship behind a flag."
    ],
    "stepsKo": [
      "온보딩을 체크리스트 있는 세 단계로 줄입니다.",
      "화면마다 다음 행동 하나만 보여 주고 플래그 뒤에 배포합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "vendor-interviews",
      "map-handoffs"
    ]
  },
  {
    "id": "vendor-feedback-guide",
    "phase": 1,
    "start": 24,
    "end": 36,
    "kind": "documentation",
    "en": "Write vendor quality feedback guide",
    "ko": "벤더 품질 피드백 가이드",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "Explain every review verdict in plain vendor language.",
      "Link the guide from each feedback message."
    ],
    "stepsKo": [
      "리뷰 판정마다 쉬운 말로 이유를 설명합니다.",
      "피드백 메시지마다 가이드를 연결합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "quality-feedback-loop",
      "vendor-interviews"
    ]
  },
  {
    "id": "quality-feedback-loop",
    "phase": 1,
    "start": 14,
    "end": 40,
    "kind": "building",
    "en": "Ship structured quality feedback",
    "ko": "품질 피드백 구조화 배포",
    "channels": [
      "product",
      "slack"
    ],
    "steps": [
      "Send vendors a scored rubric after every review.",
      "Show what passed, what failed and the next fix."
    ],
    "stepsKo": [
      "리뷰마다 점수형 루브릭을 벤더에 보냅니다.",
      "통과, 실패, 다음 수정 항목을 함께 보여 줍니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "vendor-interviews",
      "map-handoffs"
    ]
  },
  {
    "id": "vendor-walkthrough-video",
    "phase": 1,
    "start": 38,
    "end": 46,
    "kind": "video",
    "en": "Record a vendor walkthrough video",
    "ko": "벤더 안내 영상 제작",
    "channels": [
      "docs"
    ],
    "steps": [
      "Film a three minute tour of submission and review.",
      "Embed it in onboarding and vendor docs."
    ],
    "stepsKo": [
      "제출과 리뷰 과정을 3분 분량으로 찍습니다.",
      "온보딩과 벤더 문서에 영상을 넣습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "vendor-feedback-guide",
      "vendor-onboarding-flow"
    ]
  },
  {
    "id": "onboarding-usability-test",
    "phase": 1,
    "start": 32,
    "end": 42,
    "kind": "testing",
    "en": "Run vendor onboarding usability test",
    "ko": "벤더 온보딩 사용성 테스트",
    "channels": [
      "product"
    ],
    "steps": [
      "Watch five new vendors finish onboarding unaided.",
      "Log every hesitation and fix the blockers first."
    ],
    "stepsKo": [
      "신규 벤더 다섯 명이 혼자 온보딩을 끝내게 합니다.",
      "망설이는 지점을 기록하고 막는 것부터 고칩니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "vendor-onboarding-flow"
    ]
  },
  {
    "id": "supply-cohort-campaign",
    "phase": 1,
    "start": 60,
    "end": 80,
    "kind": "campaign",
    "en": "Launch a specialist vendor cohort",
    "ko": "전문 벤더 코호트 모집",
    "channels": [
      "gmail",
      "discord"
    ],
    "steps": [
      "Invite domain experts to publish one environment.",
      "Give the cohort the new flow and walkthrough video."
    ],
    "stepsKo": [
      "도메인 전문가에게 환경 하나씩을 권합니다.",
      "코호트에 새 온보딩 흐름과 안내 영상을 제공합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "vendor-onboarding-flow",
      "vendor-walkthrough-video"
    ]
  },
  {
    "id": "discovery-filters",
    "phase": 2,
    "start": 22,
    "end": 44,
    "kind": "building",
    "en": "Improve environment discovery filters",
    "ko": "환경 탐색 필터 개선",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Add domain, difficulty and task type filters for labs.",
      "Sort results by eval outcome so strong assets surface."
    ],
    "stepsKo": [
      "랩을 위해 도메인, 난이도, 유형 필터를 붙입니다.",
      "평가 결과순 정렬로 좋은 자산이 드러나게 합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "buyer-interviews"
    ]
  },
  {
    "id": "access-request-flow",
    "phase": 2,
    "start": 26,
    "end": 48,
    "kind": "conversion",
    "en": "Simplify data access requests",
    "ko": "데이터 접근 요청 간소화",
    "channels": [
      "product"
    ],
    "steps": [
      "Let labs request a dataset in one short form.",
      "Send the vendor the context to approve quickly."
    ],
    "stepsKo": [
      "랩이 짧은 양식 하나로 데이터를 요청합니다.",
      "벤더가 빨리 승인할 맥락을 함께 보냅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "buyer-interviews",
      "discovery-filters"
    ]
  },
  {
    "id": "research-pilot",
    "phase": 2,
    "start": 45,
    "end": 70,
    "kind": "experiment",
    "en": "Pilot a curated lab data bundle",
    "ko": "랩 맞춤 데이터 번들 파일럿",
    "channels": [
      "product",
      "gmail"
    ],
    "steps": [
      "Hand five labs a pre-matched dataset shortlist.",
      "Compare it with labs that browse on their own."
    ],
    "stepsKo": [
      "랩 다섯 곳에 맞춤 데이터 목록을 먼저 보여줍니다.",
      "스스로 탐색하는 랩과 결과를 비교합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "discovery-filters",
      "access-request-flow"
    ]
  },
  {
    "id": "weekly-health-review",
    "phase": 3,
    "start": 15,
    "end": 90,
    "kind": "monitoring",
    "en": "Review marketplace health weekly",
    "ko": "주간 마켓플레이스 건강 점검",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Check approval time and drop-off every Monday.",
      "Flag each anomaly with one owner and decision."
    ],
    "stepsKo": [
      "월요일마다 승인 소요와 이탈을 확인합니다.",
      "이상치마다 담당자와 결정을 하나씩 붙입니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "metrics-baseline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "adoption-dashboard",
    "phase": 3,
    "start": 30,
    "end": 52,
    "kind": "analytics",
    "en": "Build a product adoption dashboard",
    "ko": "제품 도입 대시보드 구축",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Chart weekly active vendors and labs in one view.",
      "Add submissions, review speed and access requests."
    ],
    "stepsKo": [
      "주간 활성 벤더와 랩을 한 화면에 그립니다.",
      "제출, 리뷰 속도, 접근 요청을 함께 붙입니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "metrics-baseline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "vendor-council",
    "phase": 3,
    "start": 42,
    "end": 62,
    "kind": "partner",
    "en": "Start a vendor advisory council",
    "ko": "벤더 자문단 출범",
    "channels": [
      "gmail",
      "slack"
    ],
    "steps": [
      "Recruit six vendors for monthly roadmap input.",
      "Rotate seats so one large vendor cannot dominate."
    ],
    "stepsKo": [
      "벤더 여섯 곳을 모집해 로드맵 의견을 듣습니다.",
      "한 대형 벤더가 주도하지 못하게 자리를 돌립니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "vendor-interviews",
      "vendor-feedback-guide"
    ],
    "repeatEvery": 30
  },
  {
    "id": "vendor-office-hours",
    "phase": 3,
    "start": 30,
    "end": 90,
    "kind": "event",
    "en": "Host monthly vendor office hours",
    "ko": "월간 벤더 오피스 아워",
    "channels": [
      "discord",
      "gmail"
    ],
    "steps": [
      "Invite vendors to ask about reviews and listings.",
      "Log recurring questions and turn them into fixes."
    ],
    "stepsKo": [
      "리뷰와 등록에 대해 벤더가 직접 묻습니다.",
      "반복 질문은 기록해 제품 수정으로 돌립니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "vendor-feedback-guide"
    ],
    "repeatEvery": 30
  },
  {
    "id": "roadmap-prioritization",
    "phase": 3,
    "start": 50,
    "end": 58,
    "kind": "planning",
    "en": "Prioritize the next quarter roadmap",
    "ko": "다음 분기 로드맵 우선순위",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Score each request on user need and impact.",
      "Write the decision with its evidence and constraints."
    ],
    "stepsKo": [
      "요청마다 사용자 니즈와 영향을 점수화합니다.",
      "근거와 제약을 함께 적어 결정을 문서로 남깁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "vendor-council",
      "adoption-dashboard",
      "buyer-interviews"
    ]
  },
  {
    "id": "quarterly-health-review",
    "phase": 3,
    "start": 75,
    "end": 88,
    "kind": "documentation",
    "en": "Publish the marketplace health review",
    "ko": "마켓플레이스 성과 리포트 발행",
    "channels": [
      "docs",
      "analytics"
    ],
    "steps": [
      "Summarize adoption, approval speed and retention.",
      "Close with the next three bets for the marketplace."
    ],
    "stepsKo": [
      "도입, 승인 속도, 재방문을 정리합니다.",
      "마켓플레이스를 위한 다음 베팅 셋으로 맺습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "adoption-dashboard",
      "weekly-health-review"
    ]
  }
];

const roadmapVersion = "20261229-hud-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'hud-growth-strategy-v1';
    const revisionKey = 'hud-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Day-one orientation for the new PM: build a sample environment, read its traces, run QA, and follow a task from vendor submission to a marketplace listing so both sides of the platform are concrete.",
    "briefKo": "신규 PM의 첫날 오리엔테이션입니다. 샘플 환경을 만들고 트레이스를 읽고 QA를 돌린 뒤, 태스크가 벤더 제출에서 마켓 등록까지 가는 길을 따라가며 플랫폼 양면을 직접 봅니다.",
    "kpi": "Every vendor and buyer surface documented",
    "kpiKo": "벤더·구매자 화면 전부 문서화",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "buyer-interviews": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Talk to six research-team users about how they discover, assess and request environments and training data. Separate each stated request from the underlying problem before scoring anything.",
    "briefKo": "리서치 팀 사용자 여섯 명과 인터뷰해 환경과 학습 데이터를 찾고 평가하고 요청하는 방식을 듣습니다. 점수화 전에 요청 문장과 그 뒤의 진짜 문제를 분리해 기록합니다.",
    "kpi": "6 interviews completed; top 5 buyer pain points ranked",
    "kpiKo": "인터뷰 6건 완료, 구매자 불편 상위 5개 정리",
    "gate": "Buyer journey map reviewed with the research team",
    "gateKo": "구매자 여정 지도를 리서치 팀과 검토",
    "url": "/market-research/search"
  },
  "map-handoffs": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Shadow the current marketplace operations process end to end and write down every manual handoff between vendors, reviewers, research teams and GTM. Each manual step becomes a candidate reliable platform workflow.",
    "briefKo": "현재 마켓 운영 과정을 끝까지 따라가며 벤더, 리뷰어, 리서치 팀, GTM 사이의 수동 인계를 모두 적습니다. 수동 단계마다 플랫폼 워크플로 후보를 붙입니다.",
    "kpi": "Manual handoff list with owner and weekly volume per step",
    "kpiKo": "수동 인계 목록과 단계별 담당자·주간 처리량",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "metrics-baseline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Define the marketplace health, product adoption and user experience measures this role answers for, and compute a first baseline from existing data. Six signals covering supply, quality, discovery and access.",
    "briefKo": "이 역할이 책임질 마켓 건강, 제품 도입, 사용자 경험 지표를 정의하고 기존 데이터로 첫 기준선을 계산합니다. 공급, 품질, 탐색, 접근을 덮는 여섯 신호입니다.",
    "kpi": "Six metrics defined with day-one baseline values",
    "kpiKo": "지표 6개 정의와 1일차 기준값",
    "gate": "Metric definitions signed off with product and data leads",
    "gateKo": "프로덕트·데이터 리드와 지표 정의 합의",
    "url": "/market-research/opportunities"
  },
  "vendor-interviews": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Interview eight active data vendors about onboarding, submission, quality feedback and how they manage their offerings. Tag each friction point by stage so it can be scored later.",
    "briefKo": "활성 데이터 벤더 여덟 곳과 온보딩, 제출, 품질 피드백, 상품 관리 방식을 인터뷰합니다. 불편 지점마다 단계 태그를 달아 나중에 점수화합니다.",
    "kpi": "8 interviews completed; friction points tagged by stage",
    "kpiKo": "인터뷰 8건 완료, 단계별 불편 지점 태그",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "vendor-onboarding-flow": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn the onboarding interview findings into a shorter self-serve vendor onboarding flow: three steps, one checklist, one clear next action per screen. Ship behind a flag and roll out to new vendors first.",
    "briefKo": "온보딩 인터뷰 결과를 짧은 셀프서브 벤더 온보딩 흐름으로 바꿉니다. 세 단계, 체크리스트 하나, 화면마다 다음 행동 하나. 플래그 뒤에 배포하고 신규 벤더부터 적용합니다.",
    "kpi": "Onboarding completion rate; median time to first submission",
    "kpiKo": "온보딩 완료율, 첫 제출까지 걸리는 중앙값",
    "gate": "Usability test has no open blocker findings before full rollout",
    "gateKo": "전체 배포 전 사용성 테스트 치명 이슈 0건",
    "url": "/creator-scout"
  },
  "vendor-feedback-guide": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write the vendor-facing guide that explains each review verdict and quality criterion in plain language. Link it from every feedback message so vendors know exactly what to fix.",
    "briefKo": "리뷰 판정과 품질 기준을 쉬운 말로 풀어 쓴 벤더용 가이드를 씁니다. 모든 피드백 메시지에서 이 가이드로 연결해 무엇을 고칠지 분명히 합니다.",
    "kpi": "Guide linked from 100% of review feedback messages",
    "kpiKo": "리뷰 피드백 메시지 전부에 가이드 연결",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "quality-feedback-loop": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Replace ad-hoc review notes with a structured scored feedback rubric that vendors receive after each submission. Each message covers what passed, what failed and the single next fix.",
    "briefKo": "제출마다 벤더가 받는 피드백을 임시 메모 대신 점수형 루브릭으로 바꿉니다. 통과 항목, 실패 항목, 다음에 고칠 한 가지를 담습니다.",
    "kpi": "Feedback coverage rate; resubmission success within 14 days",
    "kpiKo": "피드백 발송률, 14일 내 재제출 성공률",
    "gate": "Vendor-facing rubric wording checked for contractual and data-ownership terms",
    "gateKo": "벤더 노출 루브릭 문구의 계약·데이터 소유권 표현 검토",
    "url": "/creator-scout"
  },
  "vendor-walkthrough-video": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Record a three-minute screen walkthrough of submission, review and quality feedback. Embed it in onboarding and the vendor docs so new vendors do not need a live call to start.",
    "briefKo": "제출, 리뷰, 품질 피드백 과정을 3분 화면 영상으로 찍습니다. 온보딩과 벤더 문서에 넣어 신규 벤더가 통화 없이도 시작하게 합니다.",
    "kpi": "Video completion rate; onboarding calls avoided",
    "kpiKo": "영상 완주율, 줄어든 온보딩 통화 수",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "onboarding-usability-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run moderated usability tests with five new vendors on the rebuilt onboarding flow. Measure whether they finish unaided and where they hesitate.",
    "briefKo": "새로 만든 온보딩 흐름을 신규 벤더 다섯 명에게 직접 써 보게 합니다. 도움 없이 끝내는지, 어디서 망설이는지 측정합니다.",
    "kpi": "Task success rate; clicks and minutes to first submission",
    "kpiKo": "과제 성공률, 첫 제출까지 클릭·소요 시간",
    "gate": "All blocker findings fixed before full rollout",
    "gateKo": "전체 배포 전 막는 이슈 모두 수정",
    "url": "/creator-scout"
  },
  "supply-cohort-campaign": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Recruit a cohort of domain specialists to publish their first environment or dataset on HUD. Use the shortened onboarding flow and walkthrough video as their first experience.",
    "briefKo": "도메인 전문가 코호트를 모집해 첫 환경이나 데이터셋을 HUD에 올리게 합니다. 짧아진 온보딩 흐름과 안내 영상을 첫 경험으로 씁니다.",
    "kpi": "Cohort vendors with a published listing",
    "kpiKo": "등록을 올린 코호트 벤더 수",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "discovery-filters": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Give research teams better ways to find relevant environments and training data: filter by domain, difficulty and task type, and sort by eval results. Start from the search behavior captured in buyer interviews.",
    "briefKo": "리서치 팀이 필요한 환경과 학습 데이터를 더 잘 찾도록 도메인, 난이도, 태스크 유형 필터와 평가 결과 정렬을 붙입니다. 구매자 인터뷰에서 나온 탐색 행동에서 출발합니다.",
    "kpi": "Search to asset view rate; zero-result search share",
    "kpiKo": "검색 후 자산 조회율, 결과 없는 검색 비율",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "access-request-flow": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Collapse the steps a research team takes to request access to a dataset into one short form. Route the request to the vendor with the context needed to approve quickly.",
    "briefKo": "리서치 팀이 데이터 접근을 요청할 때 거치는 단계를 짧은 양식 하나로 줄입니다. 벤더가 빨리 승인할 수 있는 맥락과 함께 요청을 전달합니다.",
    "kpi": "Request to approval time; request completion rate",
    "kpiKo": "요청에서 승인까지 걸린 시간, 요청 완료율",
    "gate": "Vendor consent and data access terms confirmed before launch",
    "gateKo": "출시 전 벤더 동의·데이터 접근 조건 확인",
    "url": "/market-research/opportunities"
  },
  "research-pilot": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pilot a curated bundle for five research teams: a pre-matched shortlist of environments and training data based on their training goal. Compare it with teams that browse on their own.",
    "briefKo": "리서치 팀 다섯 곳에 학습 목표에 맞춰 고른 환경·학습 데이터 목록을 먼저 제안하는 파일럿을 합니다. 스스로 탐색하는 팀과 결과를 비교합니다.",
    "kpi": "Shortlist to access request rate; time to first useful dataset",
    "kpiKo": "추천 목록에서 접근 요청 전환율, 첫 유용 데이터까지 걸린 시간",
    "gate": "Pilot readout shared with the research team",
    "gateKo": "파일럿 결과를 리서치 팀과 공유",
    "url": "/market-research/search"
  },
  "weekly-health-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Every Monday review marketplace health, product adoption and user experience signals and flag anomalies. Post a short note with one owner or decision per anomaly.",
    "briefKo": "매주 월요일 마켓 건강, 제품 도입, 사용자 경험 신호를 보고 이상치를 표시합니다. 이상치마다 담당자나 결정을 하나 붙인 짧은 메모를 공유합니다.",
    "kpi": "Weekly review shipped; anomalies closed within 7 days",
    "kpiKo": "주간 리뷰 발행, 이상치 7일 내 종결",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "adoption-dashboard": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build a single product adoption view for the marketplace: weekly active vendors, weekly active research teams, submission volume, review speed and access requests. Share it with engineering, research and GTM.",
    "briefKo": "마켓플레이스 제품 도입을 한눈에 보는 대시보드를 만듭니다. 주간 활성 벤더, 주간 활성 리서치 팀, 제출 건수, 리뷰 속도, 접근 요청을 담고 엔지니어링·리서치·GTM과 공유합니다.",
    "kpi": "Dashboard live and used in weekly review; weekly active users per side",
    "kpiKo": "대시보드 오픈 및 주간 리뷰 활용, 공급·수요 측 주간 활성 수",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "vendor-council": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Form a small advisory council of active vendors to review roadmap priorities monthly. Rotate membership so feedback is not dominated by one large vendor.",
    "briefKo": "활성 벤더로 작은 자문단을 만들어 매달 로드맵 우선순위를 검토합니다. 한 대형 벤더에 의견이 쏠리지 않게 멤버를 돌립니다.",
    "kpi": "6 council vendors recruited; monthly roadmap input delivered",
    "kpiKo": "자문 벤더 6곳 모집, 매달 로드맵 의견 수렴",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "vendor-office-hours": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Hold monthly open office hours where vendors can raise review, quality feedback and listing questions. Log recurring questions and feed them into docs or product fixes.",
    "briefKo": "매달 열린 오피스 아워를 열어 벤더가 리뷰, 품질 피드백, 등록에 대해 묻게 합니다. 반복 질문은 기록해 문서나 제품 수정으로 넘깁니다.",
    "kpi": "Attendance per session; recurring questions resolved in docs",
    "kpiKo": "회차별 참석자 수, 문서로 해결된 반복 질문",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "roadmap-prioritization": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn interview, council, dashboard and feedback evidence into a scored written roadmap for the next quarter. Weigh user need, business impact and engineering constraints explicitly.",
    "briefKo": "인터뷰, 자문단, 대시보드, 피드백 근거를 점수화된 다음 분기 로드맵 문서로 정리합니다. 사용자 니즈, 사업 영향, 엔지니어링 제약을 명시적으로 견줍니다.",
    "kpi": "Roadmap signed off with linked evidence for every item",
    "kpiKo": "항목마다 근거가 연결된 로드맵 승인",
    "gate": "Engineering feasibility reviewed before sign-off",
    "gateKo": "승인 전 엔지니어링 실현 가능성 검토",
    "url": "/market-research/opportunities"
  },
  "quarterly-health-review": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Publish a written review of marketplace health at day 90: adoption, approval speed, quality feedback outcomes and retention. Close with the next three bets.",
    "briefKo": "90일 차에 마켓 건강 리포트를 발행합니다. 도입, 승인 속도, 품질 피드백 결과, 재방문을 정리하고 다음 세 가지 베팅으로 맺습니다.",
    "kpi": "Report published; three next bets agreed with leadership",
    "kpiKo": "리포트 발행, 리더십과 다음 베팅 3개 합의",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  }
};
