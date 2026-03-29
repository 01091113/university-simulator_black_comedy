const THEMES = {
  "pastel-sky": { label: "파스텔 스카이", chip: "#87b4ff" },
  "pastel-mint": { label: "파스텔 민트", chip: "#75d6b0" },
  "pastel-lavender": { label: "파스텔 라벤더", chip: "#b49eff" },
  "pastel-peach": { label: "파스텔 피치", chip: "#ffae85" },
  "pastel-lemon": { label: "파스텔 레몬", chip: "#f3c95a" },
  "mono-gray": { label: "모노톤 회색", chip: "#8e8e8e" },
  "mono-navy": { label: "모노톤 곤색", chip: "#5a709e" },
  "cotton-candy": { label: "솜사탕", chip: "#ff95cd" },
  "banana-choco": { label: "바나나", chip: "#8b5a2c" }
};

const COLLEGE_DATA = {
  humanities: {
    name: "인문대학",
    departments: {
      korean: { name: "국어국문학과", description: "문장과 감정, 해석과 상상에 강하다. 연애 감수성과 스토리성이 높아지기 쉽다.", bonus: { gradePoint: 4, love: 5, relationship: 2 }, tags: ["literature", "writing"] },
      english: { name: "영어영문학과", description: "언어와 교류에 유리하다. 대외활동과 글로벌 루트의 출발점이 되기 좋다.", bonus: { career: 4, relationship: 4, love: 2 }, tags: ["language", "global"] },
      history: { name: "사학과", description: "끈기와 탐구심이 강점이다. 학업 루트가 안정적이다.", bonus: { gradePoint: 5, stress: 1 }, tags: ["research", "archive"] },
      philosophy: { name: "철학과", description: "깊게 고민하고 오래 생각한다. 선택지의 결이 미묘하게 달라진다.", bonus: { gradePoint: 3, love: 3, stress: 2 }, tags: ["thinking", "meaning"] }
    }
  },
  social: {
    name: "사회과학대학",
    departments: {
      psychology: { name: "심리학과", description: "인간관계와 상담 계열 이벤트에 유리하다.", bonus: { relationship: 6, love: 4, stress: -2 }, tags: ["mind", "counsel"] },
      sociology: { name: "사회학과", description: "사람과 구조를 읽는 시야가 넓다. 밸런스형 학과.", bonus: { relationship: 4, career: 4, gradePoint: 1 }, tags: ["society", "analysis"] },
      media: { name: "미디어커뮤니케이션학과", description: "발표, 공모전, 콘텐츠 루트에 강하다.", bonus: { career: 6, relationship: 4, stress: 2 }, tags: ["media", "content"] },
      politics: { name: "정치외교학과", description: "토론과 리더십 중심. 명성과 존재감 관련 이벤트에 강하다.", bonus: { career: 5, relationship: 4, stress: 2 }, tags: ["debate", "leadership"] }
    }
  },
  business: {
    name: "경영대학",
    departments: {
      businessAdmin: { name: "경영학과", description: "공모전, 인턴, 취업 루트에 강하다.", bonus: { career: 8, relationship: 3, gradePoint: 1 }, tags: ["business", "intern"] },
      economics: { name: "경제학과", description: "현실 감각과 분석력 중심. 취업 루트가 탄탄하다.", bonus: { career: 6, gradePoint: 3 }, tags: ["market", "analysis"] },
      accounting: { name: "회계학과", description: "성실형 플레이에 유리하고 안정적이다.", bonus: { career: 6, gradePoint: 5, stress: 2 }, tags: ["numbers", "stability"] },
      globalBusiness: { name: "글로벌경영학과", description: "언어와 실무를 섞은 루트에 적합하다.", bonus: { career: 7, relationship: 3, love: 1 }, tags: ["global", "network"] }
    }
  },
  engineering: {
    name: "공과대학",
    departments: {
      computer: { name: "컴퓨터공학과", description: "해커톤, 프로젝트, 인턴 루트에 강하지만 스트레스가 오른다.", bonus: { career: 9, gradePoint: 2, stress: 5 }, tags: ["coding", "hackathon"] },
      mechanical: { name: "기계공학과", description: "실험과 설계 중심. 팀플과 취업 루트가 강하다.", bonus: { career: 7, stress: 4, relationship: 2 }, tags: ["design", "lab"] },
      electronic: { name: "전자공학과", description: "실무형 프로젝트에 유리하다.", bonus: { career: 8, gradePoint: 2, stress: 4 }, tags: ["hardware", "project"] },
      chemical: { name: "화학공학과", description: "실험과 리포트의 연속이다. 성실형 플레이에 적합하다.", bonus: { gradePoint: 4, career: 5, stress: 3 }, tags: ["experiment", "lab"] }
    }
  },
  science: {
    name: "자연과학대학",
    departments: {
      physics: { name: "물리학과", description: "이해가 되는 순간과 안 되는 순간의 온도차가 큰 학과.", bonus: { gradePoint: 4, stress: 3 }, tags: ["theory", "lab"] },
      chemistry: { name: "화학과", description: "실험과 보고서가 많아 체력 관리가 중요하다.", bonus: { gradePoint: 4, stress: 3, career: 2 }, tags: ["lab", "analysis"] },
      biology: { name: "생명과학과", description: "성실함이 곧 생존력이다. 대학원 루트에도 잘 맞는다.", bonus: { gradePoint: 5, career: 2 }, tags: ["bio", "research"] },
      math: { name: "수학과", description: "조용하지만 무서운 집중력을 발휘한다.", bonus: { gradePoint: 6, stress: 2 }, tags: ["logic", "proof"] }
    }
  },
  arts: {
    name: "예술대학",
    departments: {
      visualDesign: { name: "시각디자인학과", description: "포트폴리오와 전시 루트에 강하다. 야작 이벤트 확률이 높다.", bonus: { career: 5, love: 2, stress: 5 }, tags: ["portfolio", "design"] },
      film: { name: "영화영상학과", description: "창작과 협업 중심이다. 팀 프로젝트와 감정선이 진하다.", bonus: { relationship: 5, career: 5, stress: 3 }, tags: ["film", "creation"] },
      acting: { name: "연기예술학과", description: "감정과 발표, 인간관계 특수 루트에 강하다.", bonus: { love: 6, relationship: 6, stress: 1 }, tags: ["performance", "emotion"] },
      music: { name: "실용음악학과", description: "공연과 합주 루트에 강하고 감정형 이벤트가 많다.", bonus: { love: 4, relationship: 5, otaku: 3 }, tags: ["music", "band"] }
    }
  },
  theology: {
    name: "신학대학",
    departments: {
      theology: { name: "신학과", description: "공동체와 사유의 분위기가 강하다. 사람과 삶을 오래 바라보게 된다.", bonus: { relationship: 6, stress: -4, love: 2 }, tags: ["faith", "community"] },
      mission: { name: "선교학과", description: "봉사와 공동체 이벤트에 유리하다.", bonus: { relationship: 5, career: 2 }, tags: ["service", "faith"] },
      religion: { name: "종교학과", description: "텍스트와 해석에 강하다. 학업 루트와 의미 탐색 이벤트가 많다.", bonus: { gradePoint: 4, love: 1 }, tags: ["text", "meaning"] },
      pastoralCounsel: { name: "목회상담학과", description: "상담과 돌봄 계열 루트에 강하다.", bonus: { relationship: 8, love: 3, career: 2 }, tags: ["counsel", "care"] }
    }
  },
  education: {
    name: "사범대학",
    departments: {
      koreanEdu: { name: "국어교육과", description: "학점과 성실형 루트가 안정적이다.", bonus: { gradePoint: 5, relationship: 2 }, tags: ["education", "literature"] },
      englishEdu: { name: "영어교육과", description: "학업과 글로벌 감각이 공존한다.", bonus: { gradePoint: 4, career: 3, relationship: 2 }, tags: ["education", "language"] },
      mathEdu: { name: "수학교육과", description: "꾸준함으로 버틴다. 안정적이지만 압박도 있다.", bonus: { gradePoint: 6, stress: 2 }, tags: ["education", "logic"] },
      historyEdu: { name: "역사교육과", description: "학업 루트와 교직 루트가 자연스럽게 연결된다.", bonus: { gradePoint: 5, career: 2 }, tags: ["education", "history"] }
    }
  }
};

const TURN_FLOW = [
  { label: "겨울방학", turnType: "vacation" },
  { label: "개강", turnType: "semester_start" },
  { label: "일상", turnType: "normal" },
  { label: "중간고사", turnType: "midterm" },
  { label: "축제/팀플", turnType: "festival" },
  { label: "기말고사", turnType: "final" },
  { label: "여름/연말 방학", turnType: "vacation" }
];

const TURN_FLAVOR = {
  vacation: [
    "방학이다. 숨은 좀 돌릴 수 있는데, 이상하게 남들도 다 뭔가를 하고 있어서 괜히 불안하다.",
    "학교 밖으로 나왔는데도 마음이 편하진 않다. 쉬어야 하는데 쉬는 것도 기술이다.",
    "일단 오늘만큼은 알람 없이 살아도 될 것 같다. 그러다 인생 전체가 밀릴 수도 있지만."
  ],
  semester_start: [
    "새 학기가 시작됐다. 이번엔 진짜 잘 살아보겠다고 다짐하지만, 다들 그렇게 시작한다.",
    "강의계획서를 읽는 순간부터 인생 난도가 살짝 올라가는 기분이 든다.",
    "아직은 모두가 단정하고 희망차다. 이때가 제일 위험할지도 모른다."
  ],
  normal: [
    "수업, 과제, 연락, 약속. 평범한 달 같지만 대학생의 평범함은 늘 피곤하다.",
    "아무 일도 없을 것 같은 달인데, 꼭 뭔가 하나는 터진다.",
    "대학생활은 대체로 지루한데 이상하게도 계속 바쁘다."
  ],
  midterm: [
    "시험기간은 늘 갑자기 온다. 분명 지난달엔 아무 생각 없었는데 벌써 망할 준비가 끝났다.",
    "카페, 도서관, 단톡방 공기가 동시에 예민해지는 시즌이다.",
    "중간고사는 인간이 계획을 믿다가 어떻게 무너지는지 보여주는 행사다."
  ],
  festival: [
    "축제, 팀플, 공모전, 과제. 재밌을 수도 있고, 피곤할 수도 있고, 보통은 둘 다다.",
    "사람을 만나기에 좋은 시기이자, 체력을 잃기에 더 좋은 시기다.",
    "그냥 조용히 살고 싶은데 세상이 계속 행사와 마감으로 몰아붙인다."
  ],
  final: [
    "기말은 종강이 보이기 때문에 더 잔인하다. 끝이 보이는데 아직 끝이 아니다.",
    "시험기간에 삶을 되돌아보면 항상 결론은 하나다. 왜 미리 안 했지.",
    "이쯤 되면 모두가 말한다. 이번만 버티자. 그리고 다음에도 똑같이 산다."
  ]
};

const ACTIONS_BY_GRADE = {
  1: [
    { id: "study", text: "공부한다 📚", effect: { stress: 7, gradePoint: 8, relationship: -2, career: 1 } },
    { id: "play", text: "논다 🎉", effect: { stress: -5, gradePoint: -2, relationship: 8, love: 3 } },
    { id: "sleep", text: "잔다 😪", effect: { stress: -12 } },
    { id: "club", text: "동아리 간다 🫂", effect: { stress: -3, gradePoint: -2, relationship: 10, love: 5 } },
    { id: "friends", text: "친구 만난다 🍜", effect: { stress: -4, relationship: 7, love: 1 } },
    { id: "partTime", text: "알바한다 💸", effect: { stress: 4, money: 9 } },
    { id: "otaku", text: "덕질한다 💖", effect: { stress: -10, gradePoint: -3, otaku: 10, money: -3 } }
  ],
  2: [
    { id: "study", text: "공부한다 📚", effect: { stress: 8, gradePoint: 7, career: 2 } },
    { id: "teamProject", text: "팀플 한다 🤯", effect: { stress: 9, gradePoint: 5, relationship: 4, career: 2 } },
    { id: "sleep", text: "잔다 😪", effect: { stress: -10 } },
    { id: "play", text: "논다 🎉", effect: { stress: -5, gradePoint: -2, relationship: 6, love: 2 } },
    { id: "toeic", text: "토익 준비 ✍️", effect: { stress: 6, career: 7, gradePoint: -1 } },
    { id: "club", text: "동아리 간다 🫂", effect: { stress: -2, gradePoint: -2, relationship: 8, love: 4 } },
    { id: "partTime", text: "알바한다 💸", effect: { stress: 4, money: 9 } },
    { id: "confession", text: "고백한다 💘", effect: { stress: 3, love: 2 } },
    { id: "militaryThink", text: "입대를 고민한다 🪖", effect: { stress: 3 } },
    { id: "otaku", text: "덕질한다 💖", effect: { stress: -10, gradePoint: -3, otaku: 10, money: -3 } }
  ],
  3: [
    { id: "study", text: "공부한다 📚", effect: { stress: 8, gradePoint: 7, career: 2 } },
    { id: "contest", text: "공모전 준비 🏆", effect: { stress: 8, relationship: 4, career: 8, money: -2 } },
    { id: "internship", text: "인턴 지원 💼", effect: { stress: 10, career: 11, love: -2 } },
    { id: "certificate", text: "자격증 공부 📑", effect: { stress: 6, career: 7, gradePoint: 2 } },
    { id: "sleep", text: "잔다 😪", effect: { stress: -10 } },
    { id: "play", text: "논다 🎉", effect: { stress: -4, relationship: 6, love: 2, gradePoint: -2 } },
    { id: "partTime", text: "알바한다 💸", effect: { stress: 4, money: 9 } },
    { id: "date", text: "데이트한다 💞", effect: { stress: -3, love: 7, money: -6 } },
    { id: "militaryThink", text: "입대를 고민한다 🪖", effect: { stress: 3 } },
    { id: "otaku", text: "덕질한다 💖", effect: { stress: -10, gradePoint: -3, otaku: 10, money: -3 } }
  ],
  4: [
    { id: "study", text: "공부한다 📚", effect: { stress: 7, gradePoint: 6, career: 3 } },
    { id: "interview", text: "면접 준비 🎤", effect: { stress: 9, career: 10, love: -2 } },
    { id: "jobSearch", text: "취업 준비 💼", effect: { stress: 8, career: 9 } },
    { id: "graduatePrep", text: "대학원 준비 🧪", effect: { stress: 9, gradePoint: 9, career: 3 } },
    { id: "sleep", text: "잔다 😪", effect: { stress: -9 } },
    { id: "travel", text: "여행 간다 🧳", effect: { stress: -7, love: 2, money: -7 } },
    { id: "partTime", text: "알바한다 💸", effect: { stress: 4, money: 9 } },
    { id: "date", text: "데이트한다 💞", effect: { stress: -3, love: 6, money: -6 } },
    { id: "otaku", text: "덕질한다 💖", effect: { stress: -9, gradePoint: -3, otaku: 9, money: -3 } }
  ]
};

// Template choice groups
const CHOICE_TEMPLATES = {
  mt: [
    { text: "열심히 참여한다 🍻", effect: { relationship: 10, stress: 4, love: 2 } },
    { text: "적당히만 어울린다 🙂", effect: { relationship: 6, stress: 1 } },
    { text: "안 간다 🛏️", effect: { stress: -2, gradePoint: 2, relationship: -4 } },
    { text: "술자리만 간다 🍺", effect: { relationship: 5, stress: -1, gradePoint: -3, love: 3 } }
  ],
  exam: [
    { text: "벼락치기한다 ☕", effect: { gradePoint: 18, stress: 11 } },
    { text: "친구 필기 빌린다 📝", effect: { gradePoint: 10, relationship: 4, stress: 4 } },
    { text: "오늘은 포기하고 찍는다 🎯", effect: { gradePoint: "RANDOM_LARGE", stress: 5 } },
    { text: "컨디션부터 챙긴다 😵‍💫", effect: { gradePoint: -4, stress: -8 } }
  ],
  confession: [
    { text: "솔직하게 고백한다 💘", effect: { love: "RANDOM_LARGE", stress: 6, relationship: -3 } },
    { text: "조금 더 썸을 탄다 👀", effect: { love: 8, stress: 2 } },
    { text: "아무 일도 없던 척한다 🙃", effect: { love: -6, stress: -3 } }
  ],
  military: [
    { text: "입대한다 🪖", effect: { stress: 12, relationship: -10, love: -14 }, specialResult: "ENTER_MILITARY" },
    { text: "조금 더 미룬다 😬", effect: { stress: 5, career: -2 } },
    { text: "못 본 척한다 🙈", effect: { stress: 7, career: -2 } }
  ],
  dateConflict: [
    { text: "솔직하게 말한다 🫠", effect: { love: 5, relationship: 4, stress: 2 } },
    { text: "무조건 사과한다 🥲", effect: { love: 3, stress: 4 } },
    { text: "연락을 피한다 📵", effect: { love: -8, stress: -1 } },
    { text: "친구에게 하소연한다 ☎️", effect: { relationship: 5, love: -2 } }
  ],
  otakuBinge: [
    { text: "끝까지 달린다 📺", effect: { otaku: 12, stress: -8, gradePoint: -5 } },
    { text: "적당히 보고 끈다 😌", effect: { otaku: 6, stress: -4 } },
    { text: "다음 화를 참는다 🧘", effect: { otaku: -1, gradePoint: 2, stress: 1 } },
    { text: "최애 굿즈를 산다 🛍️", effect: { otaku: 8, money: -6, stress: -3 } }
  ],
  gradOffer: [
    { text: "대학원에 간다 🧪", effect: { gradePoint: 4, career: 4 }, specialResult: "GRAD_ROUTE" },
    { text: "정중히 거절한다 🙇", effect: { career: 10, relationship: 2 } },
    { text: "대답을 피한다 😅", effect: { stress: 6 } }
  ],
  oversleep: [
    { text: "그냥 오늘은 버린다 🛌", effect: { stress: -5, gradePoint: -8 } },
    { text: "늦었지만 간다 🏃", effect: { stress: 4, gradePoint: 2 } },
    { text: "자체 공강이라 합리화한다 😶", effect: { stress: -2, gradePoint: -4, relationship: -1 } },
    { text: "친구에게 출석 부탁한다 😇", effect: { relationship: 3, stress: 2, gradePoint: -2 } }
  ]
};

const STARTING_PLAYER = {
  profile: {
    name: "",
    gender: "female",
    collegeKey: "",
    collegeLabel: "",
    majorKey: "",
    majorLabel: "",
    theme: "pastel-sky",
    slot: "slot1"
  },
  progress: {
    currentGrade: 1,
    currentTurn: 1,
    totalTurns: 28,
    currentMonthIndex: 0,
    turnType: "vacation",
    gameEnded: false
  },
  stats: {
    stress: 20,
    gradePoint: 56,
    relationship: 50,
    career: 0,
    otaku: 25,
    love: 25,
    money: 10
  },
  state: {
    some: false,
    dating: false,
    conflict: false,
    brokenUp: false,
    military: false,
    warningCount: 0,
    burnoutCount: 0,
    graduateOffer: false,
    lateChance: 0,
    pinnedWarning: ""
  },
  achievements: [],
  logs: [],
  unlockedEndings: []
};

const ENDINGS = {
  expelled: { title: "제적 엔딩", variants: ["계속 미뤄둔 대가가 결국 성적표 위에 남았다. 학교는 더 이상 기다려주지 않았다.", "이번 학기는 진짜 다르게 살겠다는 다짐도, 결국은 현실 과제 앞에서 무너졌다."] },
  burnout: { title: "번아웃 엔딩", variants: ["버티는 게 습관이 된 순간부터 이미 위험했다. 몸과 마음 중 하나가 먼저 멈춰섰다.", "할 수 있다고 믿었던 것과, 실제로 버틸 수 있는 건 늘 같지 않았다."] },
  graduate: { title: "졸업 엔딩", variants: ["완벽하진 않았지만 무너지지도 않았다. 그 자체로 꽤 괜찮은 대학 생활이었다.", "빛나는 순간만 있었던 건 아니지만, 그래도 끝까지 걸어와 졸업장을 손에 쥐었다."] },
  employment: { title: "취업 엔딩", variants: ["준비해온 시간은 생각보다 단단했다. 결국 원하는 방향으로 한 걸음을 내디뎠다.", "불안과 준비의 시간을 지나 결국 자리를 얻었다. 꽤 많은 밤이 헛되지 않았다."] },
  graduateSchool: { title: "대학원 엔딩", variants: ["대학은 끝났지만 공부는 끝나지 않았다. 더 오래, 더 깊게 파고들기로 했다.", "교수님의 권유는 결국 현실이 되었다. 당신은 익숙한 학교를 조금 다른 얼굴로 다시 마주한다."] },
  unemployed: { title: "백수 엔딩", variants: ["졸업은 했지만 다음 장은 아직 비어 있었다. 그래도 이야기가 끝난 건 아니다.", "조금 늦었을 뿐이다. 아직 선택지는 남아 있고, 인생은 생각보다 길다."] },
  otaku: { title: "오타쿠 엔딩", variants: ["사회보다 최애를 택했다. 의외로 그 선택은 꽤 오래 당신을 웃게 만들었다.", "남들이 보기엔 현실도피였을지 몰라도, 당신에겐 분명한 행복이었다."] },
  marriage: { title: "결혼 엔딩", variants: ["수많은 선택 끝에 남은 건 사람 하나였다. 그리고 그 사람은 앞으로의 날들까지 함께하자고 말했다.", "대학생활은 끝났지만, 둘의 이야기는 이제부터가 시작이었다."] },
  earlyEmployment: { title: "조기취업 엔딩", variants: ["누구보다 빠르게 현실로 뛰어들었다. 대학 생활의 끝은 곧바로 사회의 시작이었다.", "아직 학생 같은 얼굴로 사회의 문을 먼저 두드렸다. 준비해온 시간은 생각보다 단단했다."] }
};

// Build 100+ events procedurally
const EVENT_POOL = [];
(function buildEventPool(){
  const commonStudyTitles = [
    ["교수님이 갑자기 퀴즈를 공지했다", "수업 끝나기 10분 전에 공지가 올라왔다. 다들 눈빛이 급격히 죽었다."],
    ["과제 마감이 겹쳤다", "왜 항상 마감은 한 주에 몰려드는지 설명할 수 있는 사람은 아직 없다."],
    ["조별과제 팀원이 잠수 탔다", "읽씹도 아니고 그냥 세상에서 사라진 것 같다."],
    ["수업이 생각보다 어렵다", "강의계획서만 읽을 땐 쉬워 보였는데 실제론 전혀 아니었다."],
    ["발표 순서가 생각보다 빨리 왔다", "아직 마음의 준비도 안 됐는데 이름이 불렸다."]
  ];
  const relationshipTitles = [
    ["과 단톡방이 불타고 있다", "별거 아닌 말로 시작했는데 분위기가 조금 미묘해졌다."],
    ["친구가 갑자기 서운하다고 한다", "생각보다 오래 쌓인 것이 있었던 모양이다."],
    ["어색한 술자리가 잡혔다", "안 가면 아쉽고, 가면 피곤할 것 같은 모임이다."],
    ["누가 누구 좋아한대", "학교의 소문은 늘 과제보다 빨리 퍼진다."],
    ["오랜만에 반가운 연락이 왔다", "생각보다 작은 연락 하나가 하루의 기분을 바꿔놓는다."]
  ];
  const lifeTitles = [
    ["생활비가 바닥나고 있다", "돈이 없을 때 세상은 이상하게 더 시끄러워 보인다."],
    ["기숙사/자취방 청소가 필요하다", "정리되지 않은 방은 생각보다 멘탈을 깎는다."],
    ["몸살 기운이 있다", "무리한 일정은 늘 몸이 먼저 기억한다."],
    ["배달앱을 켰다가 후회했다", "돈은 줄고 만족감은 짧다. 하지만 또 시킬지도 모른다."],
    ["알람을 여러 개 맞췄는데도 불안하다", "잠드는 순간부터 이미 내일이 걱정된다."]
  ];
  const careerTitles = [
    ["선배가 인턴 공고를 보내줬다", "생각보다 현실적인 링크라서 더 무섭다."],
    ["공모전 팀원을 구해야 한다", "능력도 중요하지만 결국 사람을 모으는 일이 제일 어렵다."],
    ["취업 박람회 공지가 떴다", "입장만 해도 기가 빨릴 것 같은데 안 가면 더 불안하다."],
    ["자소서를 다시 열었다", "몇 줄 안 되는 글 안에 삶 전체를 우겨 넣어야 하는 기분이다."],
    ["면접 스터디 제안이 왔다", "같이 준비하면 덜 무서울까, 더 비교하게 될까."]
  ];
  const loveTitles = [
    ["괜히 신경 쓰이는 사람이 있다", "별말 아닌데도 계속 머리에 남는다."],
    ["둘이 밥을 먹게 됐다", "특별한 일은 아닌데 이상하게 특별하게 느껴진다."],
    ["답장이 늦다", "두 시간쯤 지나면 사람은 별의별 상상을 다 하게 된다."],
    ["같이 걷다가 어색한 침묵이 흘렀다", "침묵이 나쁜 건 아닌데, 해석이 많아지는 순간이 있다."],
    ["시험기간인데 보고 싶다", "사랑은 늘 타이밍이 안 좋을 때 더 크게 느껴진다."]
  ];
  const otakuTitles = [
    ["신작이 나왔다", "한 편만 볼 생각이었지만 이 정도 퀄리티면 그건 예의가 아닐 수도 있다."],
    ["최애의 새 사진이 떴다", "지금 중요한 건 과제가 아니라 저장공간일지도 모른다."],
    ["굿즈 공구가 열렸다", "지갑이 위험하다는 걸 아는데도 손이 먼저 움직인다."],
    ["팬아트/팬픽을 보다 밤이 됐다", "분명 잠깐만 볼 생각이었다. 언제나 그렇듯."],
    ["콘서트/행사 소식이 떴다", "현실은 바쁜데 마음은 이미 현장에 가 있다."]
  ];

  function pushEvents(list, category, grades, turnTypes, templateKey, conditionBuilder = null){
    list.forEach((item, idx) => {
      const event = {
        id: `${category}_${idx}`,
        title: item[0],
        description: item[1],
        category,
        grades,
        turnTypes,
        templateKey
      };
      if (conditionBuilder) event.conditions = conditionBuilder(idx);
      EVENT_POOL.push(event);
    });
  }

  // multiply variations to exceed 100
  for (let i=0; i<4; i++) {
    pushEvents(commonStudyTitles, "study", [1,2,3,4], ["normal","festival","midterm","final"], "exam");
    pushEvents(relationshipTitles, "relationship", [1,2,3,4], ["normal","festival","semester_start"], "mt");
    pushEvents(lifeTitles, "life", [1,2,3,4], ["vacation","normal"], i % 2 === 0 ? "oversleep" : "mt");
    pushEvents(careerTitles, "career", [2,3,4], ["normal","festival"], "gradOffer");
    pushEvents(loveTitles, "love", [1,2,3,4], ["normal","vacation","festival"], "confession", () => ({ minLove: 35 }));
    pushEvents(otakuTitles, "otaku", [1,2,3,4], ["vacation","normal"], "otakuBinge", () => ({ minOtaku: 25 }));
  }

  // Special curated entries
  EVENT_POOL.push(
    { id:"grad_offer_special", title:"교수님이 면담을 요청했다", description:"팥차를 내밀며 은근한 눈빛으로 대학원 이야기를 꺼낸다. 이런 순간이 정말 오긴 오는구나 싶다.", category:"career", grades:[4], turnTypes:["final","normal"], templateKey:"gradOffer", conditions:{ minGradePoint:82 } },
    { id:"date_conflict_special", title:"연애가 달콤하기만 하진 않다", description:"시험기간과 약속이 겹치고, 서운함은 생각보다 쉽게 쌓인다. 이제는 대충 넘어갈 수 없을지도 모른다.", category:"love", grades:[2,3,4], turnTypes:["midterm","final","normal"], templateKey:"dateConflict", conditions:{ dating:true } },
    { id:"military_notice_special", title:"입대 이야기를 더는 피할 수 없다", description:"주변 친구들 사이에서도 군대 이야기가 자연스럽게 나온다. 미뤄왔던 현실이 점점 가까워진다.", category:"special", grades:[2,3], turnTypes:["normal","semester_start"], templateKey:"military", conditions:{ gender:"male" } }
  );
})();
