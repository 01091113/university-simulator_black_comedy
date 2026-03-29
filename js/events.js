const GENERAL_EVENTS = [
  {
    "id": "general_1",
    "title": "MT 공지",
    "description": "MT 공지 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": -3,
      "money": -2
    }
  },
  {
    "id": "general_2",
    "title": "수강신청 참사",
    "description": "수강신청 참사 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": 5,
      "money": -2
    }
  },
  {
    "id": "general_3",
    "title": "수강신청 성공",
    "description": "수강신청 성공 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": -3,
      "money": -2
    }
  },
  {
    "id": "general_4",
    "title": "과제 폭탄",
    "description": "과제 폭탄 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 5,
      "money": 0
    }
  },
  {
    "id": "general_5",
    "title": "교양 꿀강 발견",
    "description": "교양 꿀강 발견 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 4,
      "money": -2
    }
  },
  {
    "id": "general_6",
    "title": "교양 지옥",
    "description": "교양 지옥 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": -3,
      "money": 0
    }
  },
  {
    "id": "general_7",
    "title": "단톡 정적",
    "description": "단톡 정적 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 5,
      "money": -2
    }
  },
  {
    "id": "general_8",
    "title": "과방 밤샘",
    "description": "과방 밤샘 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 2,
      "money": 0
    }
  },
  {
    "id": "general_9",
    "title": "축제 부스 지원",
    "description": "축제 부스 지원 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": 5,
      "money": -2
    }
  },
  {
    "id": "general_10",
    "title": "축제에서 길 잃음",
    "description": "축제에서 길 잃음 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 2,
      "money": 2
    }
  },
  {
    "id": "general_11",
    "title": "교수님이 갑자기 출석 체크",
    "description": "교수님이 갑자기 출석 체크 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "study",
    "effect": {
      "gradePoint": -6,
      "stress": 7
    }
  },
  {
    "id": "general_12",
    "title": "발표 담당 걸림",
    "description": "발표 담당 걸림 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": -3,
      "money": 2
    }
  },
  {
    "id": "general_13",
    "title": "팀플 캐리",
    "description": "팀플 캐리 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 5,
      "money": -2
    }
  },
  {
    "id": "general_14",
    "title": "팀플 잠수",
    "description": "팀플 잠수 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": 2,
      "money": -2
    }
  },
  {
    "id": "general_15",
    "title": "카페인 과다",
    "description": "카페인 과다 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 4,
      "money": 0
    }
  },
  {
    "id": "general_16",
    "title": "도서관 자리 전쟁",
    "description": "도서관 자리 전쟁 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": -3,
      "money": 0
    }
  },
  {
    "id": "general_17",
    "title": "장학금 소식",
    "description": "장학금 소식 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 4,
      "money": 2
    }
  },
  {
    "id": "general_18",
    "title": "장학금 탈락",
    "description": "장학금 탈락 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": -3,
      "money": -2
    }
  },
  {
    "id": "general_19",
    "title": "알바 야근",
    "description": "알바 야근 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": -3,
      "money": -2
    }
  },
  {
    "id": "general_20",
    "title": "알바 월급",
    "description": "알바 월급 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 4,
      "money": -2
    }
  },
  {
    "id": "general_21",
    "title": "월세 걱정",
    "description": "월세 걱정 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 5,
      "money": 2
    }
  },
  {
    "id": "general_22",
    "title": "기숙사 룸메 갈등",
    "description": "기숙사 룸메 갈등 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 2,
      "money": -2
    }
  },
  {
    "id": "general_23",
    "title": "자취 로망 붕괴",
    "description": "자취 로망 붕괴 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": -3,
      "money": 2
    }
  },
  {
    "id": "general_24",
    "title": "편의점 폭식",
    "description": "편의점 폭식 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": 4,
      "money": 2
    }
  },
  {
    "id": "general_25",
    "title": "우산 없이 등교",
    "description": "우산 없이 등교 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": 2,
      "money": -2
    }
  },
  {
    "id": "general_26",
    "title": "비 오는 날 지각",
    "description": "비 오는 날 지각 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 5,
      "money": 2
    }
  },
  {
    "id": "general_27",
    "title": "공강 생김",
    "description": "공강 생김 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 4,
      "money": -2
    }
  },
  {
    "id": "general_28",
    "title": "공강인데 할 일 없음",
    "description": "공강인데 할 일 없음 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": -3,
      "money": 2
    }
  },
  {
    "id": "general_29",
    "title": "학생증 분실",
    "description": "학생증 분실 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": 4,
      "money": 2
    }
  },
  {
    "id": "general_30",
    "title": "동아리 술자리",
    "description": "동아리 술자리 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 4,
      "money": -2
    }
  },
  {
    "id": "general_31",
    "title": "동아리 신입 환영",
    "description": "동아리 신입 환영 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": -3,
      "money": 0
    }
  },
  {
    "id": "general_32",
    "title": "동아리 회식",
    "description": "동아리 회식 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": -3,
      "money": 0
    }
  },
  {
    "id": "general_33",
    "title": "과제 제출 직전 인터넷 끊김",
    "description": "과제 제출 직전 인터넷 끊김 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 4,
      "money": 2
    }
  },
  {
    "id": "general_34",
    "title": "노트북 오류",
    "description": "노트북 오류 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": 4,
      "money": 0
    }
  },
  {
    "id": "general_35",
    "title": "PPT 날아감",
    "description": "PPT 날아감 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 5,
      "money": -2
    }
  },
  {
    "id": "general_36",
    "title": "프린트 줄 지옥",
    "description": "프린트 줄 지옥 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": 2,
      "money": -2
    }
  },
  {
    "id": "general_37",
    "title": "중간고사 범위 미정",
    "description": "중간고사 범위 미정 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": -3,
      "money": -2
    }
  },
  {
    "id": "general_38",
    "title": "기말고사 벼락치기",
    "description": "기말고사 벼락치기 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 4,
      "money": 0
    }
  },
  {
    "id": "general_39",
    "title": "시험 망함",
    "description": "시험 망함 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "study",
    "effect": {
      "gradePoint": -6,
      "stress": 5
    }
  },
  {
    "id": "general_40",
    "title": "시험 잘 봄",
    "description": "시험 잘 봄 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "study",
    "effect": {
      "gradePoint": -6,
      "stress": 5
    }
  },
  {
    "id": "general_41",
    "title": "스터디 결성",
    "description": "스터디 결성 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "study",
    "effect": {
      "gradePoint": 6,
      "stress": 9
    }
  },
  {
    "id": "general_42",
    "title": "스터디 탈주",
    "description": "스터디 탈주 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "study",
    "effect": {
      "gradePoint": 6,
      "stress": 7
    }
  },
  {
    "id": "general_43",
    "title": "교수 면담",
    "description": "교수 면담 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "study",
    "effect": {
      "gradePoint": -8,
      "stress": 7
    }
  },
  {
    "id": "general_44",
    "title": "진로 상담",
    "description": "진로 상담 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "career",
    "effect": {
      "career": -4,
      "stress": 7
    }
  },
  {
    "id": "general_45",
    "title": "인턴 공고 발견",
    "description": "인턴 공고 발견 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "career",
    "effect": {
      "career": 10,
      "stress": 7
    }
  },
  {
    "id": "general_46",
    "title": "서류 합격",
    "description": "서류 합격 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": -3,
      "money": 0
    }
  },
  {
    "id": "general_47",
    "title": "서류 탈락",
    "description": "서류 탈락 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 5,
      "money": 0
    }
  },
  {
    "id": "general_48",
    "title": "면접 연락",
    "description": "면접 연락 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "career",
    "effect": {
      "career": 10,
      "stress": 7
    }
  },
  {
    "id": "general_49",
    "title": "면접 탈락",
    "description": "면접 탈락 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "career",
    "effect": {
      "career": 10,
      "stress": 3
    }
  },
  {
    "id": "general_50",
    "title": "면접 합격",
    "description": "면접 합격 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "career",
    "effect": {
      "career": -4,
      "stress": 7
    }
  },
  {
    "id": "general_51",
    "title": "공모전 아이디어",
    "description": "공모전 아이디어 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "career",
    "effect": {
      "career": 10,
      "stress": 5
    }
  },
  {
    "id": "general_52",
    "title": "공모전 팀 결성",
    "description": "공모전 팀 결성 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "career",
    "effect": {
      "career": 8,
      "stress": 7
    }
  },
  {
    "id": "general_53",
    "title": "공모전 폭망",
    "description": "공모전 폭망 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "career",
    "effect": {
      "career": 8,
      "stress": 3
    }
  },
  {
    "id": "general_54",
    "title": "자격증 접수",
    "description": "자격증 접수 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "career",
    "effect": {
      "career": 6,
      "stress": 3
    }
  },
  {
    "id": "general_55",
    "title": "자격증 합격",
    "description": "자격증 합격 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "career",
    "effect": {
      "career": 8,
      "stress": 7
    }
  },
  {
    "id": "general_56",
    "title": "자격증 불합격",
    "description": "자격증 불합격 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "career",
    "effect": {
      "career": -4,
      "stress": 3
    }
  },
  {
    "id": "general_57",
    "title": "토익 보기",
    "description": "토익 보기 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "career",
    "effect": {
      "career": 8,
      "stress": 5
    }
  },
  {
    "id": "general_58",
    "title": "토익 점수 상승",
    "description": "토익 점수 상승 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "career",
    "effect": {
      "career": 10,
      "stress": 5
    }
  },
  {
    "id": "general_59",
    "title": "토익 망함",
    "description": "토익 망함 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "career",
    "effect": {
      "career": 8,
      "stress": 3
    }
  },
  {
    "id": "general_60",
    "title": "포트폴리오 수정",
    "description": "포트폴리오 수정 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": 2,
      "money": -2
    }
  },
  {
    "id": "general_61",
    "title": "야작 시작",
    "description": "야작 시작 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": 2,
      "money": 0
    }
  },
  {
    "id": "general_62",
    "title": "밤샘 작업",
    "description": "밤샘 작업 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": 4,
      "money": 2
    }
  },
  {
    "id": "general_63",
    "title": "친구와 과제 교환",
    "description": "친구와 과제 교환 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 4,
      "money": 2
    }
  },
  {
    "id": "general_64",
    "title": "시험기간 연애 갈등",
    "description": "시험기간 연애 갈등 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "study",
    "effect": {
      "gradePoint": 6,
      "stress": 7
    }
  },
  {
    "id": "general_65",
    "title": "SNS 흑역사",
    "description": "SNS 흑역사 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": 4,
      "money": 0
    }
  },
  {
    "id": "general_66",
    "title": "술김에 고백할 뻔",
    "description": "술김에 고백할 뻔 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "love",
    "effect": {
      "love": 4,
      "stress": 4
    }
  },
  {
    "id": "general_67",
    "title": "소개팅 제안",
    "description": "소개팅 제안 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "love",
    "effect": {
      "love": 4,
      "stress": -3
    }
  },
  {
    "id": "general_68",
    "title": "소개팅 후기",
    "description": "소개팅 후기 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "love",
    "effect": {
      "love": 8,
      "stress": -3
    }
  },
  {
    "id": "general_69",
    "title": "썸 타는 중",
    "description": "썸 타는 중 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "love",
    "effect": {
      "love": 4,
      "stress": 2
    }
  },
  {
    "id": "general_70",
    "title": "눈 마주침 과다",
    "description": "눈 마주침 과다 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 2,
      "money": -2
    }
  },
  {
    "id": "general_71",
    "title": "주말 약속 폭주",
    "description": "주말 약속 폭주 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": 5,
      "money": -2
    }
  },
  {
    "id": "general_72",
    "title": "친구 생일 챙기기",
    "description": "친구 생일 챙기기 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": 4,
      "money": 0
    }
  },
  {
    "id": "general_73",
    "title": "가족 전화",
    "description": "가족 전화 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": 5,
      "money": 0
    }
  },
  {
    "id": "general_74",
    "title": "엄마 잔소리",
    "description": "엄마 잔소리 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": -3,
      "money": 2
    }
  },
  {
    "id": "general_75",
    "title": "생활비 부족",
    "description": "생활비 부족 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": 2,
      "money": 0
    }
  },
  {
    "id": "general_76",
    "title": "택배가 옴",
    "description": "택배가 옴 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": 4,
      "money": 2
    }
  },
  {
    "id": "general_77",
    "title": "굿즈 오픈런",
    "description": "굿즈 오픈런 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "otaku",
    "effect": {
      "otaku": 7,
      "stress": -6,
      "money": -5
    }
  },
  {
    "id": "general_78",
    "title": "최애 컴백",
    "description": "최애 컴백 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "otaku",
    "effect": {
      "otaku": 7,
      "stress": -4,
      "money": 0
    }
  },
  {
    "id": "general_79",
    "title": "최애 열애설",
    "description": "최애 열애설 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "otaku",
    "effect": {
      "otaku": 9,
      "stress": -4,
      "money": 0
    }
  },
  {
    "id": "general_80",
    "title": "콘서트 티켓팅",
    "description": "콘서트 티켓팅 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "otaku",
    "effect": {
      "otaku": 5,
      "stress": -6,
      "money": -5
    }
  },
  {
    "id": "general_81",
    "title": "웹소설 정주행",
    "description": "웹소설 정주행 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "otaku",
    "effect": {
      "otaku": 5,
      "stress": -8,
      "money": 0
    }
  },
  {
    "id": "general_82",
    "title": "웹툰 몰아보기",
    "description": "웹툰 몰아보기 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "otaku",
    "effect": {
      "otaku": 5,
      "stress": -8,
      "money": -3
    }
  },
  {
    "id": "general_83",
    "title": "드라마 밤샘",
    "description": "드라마 밤샘 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "otaku",
    "effect": {
      "otaku": 5,
      "stress": -6,
      "money": -3
    }
  },
  {
    "id": "general_84",
    "title": "영화관 데이",
    "description": "영화관 데이 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "otaku",
    "effect": {
      "otaku": 7,
      "stress": -8,
      "money": 0
    }
  },
  {
    "id": "general_85",
    "title": "팬카페 가입",
    "description": "팬카페 가입 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "otaku",
    "effect": {
      "otaku": 7,
      "stress": -4,
      "money": -5
    }
  },
  {
    "id": "general_86",
    "title": "굿즈 통관 지연",
    "description": "굿즈 통관 지연 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "otaku",
    "effect": {
      "otaku": 9,
      "stress": -8,
      "money": -3
    }
  },
  {
    "id": "general_87",
    "title": "굿즈 파산",
    "description": "굿즈 파산 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "otaku",
    "effect": {
      "otaku": 7,
      "stress": -4,
      "money": -5
    }
  },
  {
    "id": "general_88",
    "title": "덕질 친구 발견",
    "description": "덕질 친구 발견 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "otaku",
    "effect": {
      "otaku": 5,
      "stress": -4,
      "money": -5
    }
  },
  {
    "id": "general_89",
    "title": "덕질 부끄러움",
    "description": "덕질 부끄러움 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "otaku",
    "effect": {
      "otaku": 7,
      "stress": -4,
      "money": 0
    }
  },
  {
    "id": "general_90",
    "title": "최애로 회복",
    "description": "최애로 회복 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "otaku",
    "effect": {
      "otaku": 9,
      "stress": -4,
      "money": -3
    }
  },
  {
    "id": "general_91",
    "title": "몸살",
    "description": "몸살 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": -3,
      "money": 2
    }
  },
  {
    "id": "general_92",
    "title": "감기",
    "description": "감기 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 2,
      "money": 2
    }
  },
  {
    "id": "general_93",
    "title": "병원 다녀옴",
    "description": "병원 다녀옴 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": -3,
      "money": -2
    }
  },
  {
    "id": "general_94",
    "title": "운동 시작",
    "description": "운동 시작 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 4,
      "money": 2
    }
  },
  {
    "id": "general_95",
    "title": "운동 3일컷",
    "description": "운동 3일컷 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 2,
      "money": -2
    }
  },
  {
    "id": "general_96",
    "title": "산책 성공",
    "description": "산책 성공 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": 2,
      "money": 2
    }
  },
  {
    "id": "general_97",
    "title": "새벽 산책",
    "description": "새벽 산책 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 5,
      "money": 0
    }
  },
  {
    "id": "general_98",
    "title": "시험 끝",
    "description": "시험 끝 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "study",
    "effect": {
      "gradePoint": 8,
      "stress": 9
    }
  },
  {
    "id": "general_99",
    "title": "종강",
    "description": "종강 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": 4,
      "money": 2
    }
  },
  {
    "id": "general_100",
    "title": "개강 우울",
    "description": "개강 우울 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 4,
      "money": 2
    }
  },
  {
    "id": "general_101",
    "title": "방학 계획 세움",
    "description": "방학 계획 세움 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": 5,
      "money": 0
    }
  },
  {
    "id": "general_102",
    "title": "방학 계획 파산",
    "description": "방학 계획 파산 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 2,
      "money": -2
    }
  },
  {
    "id": "general_103",
    "title": "교수님 칭찬",
    "description": "교수님 칭찬 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "study",
    "effect": {
      "gradePoint": -8,
      "stress": 5
    }
  },
  {
    "id": "general_104",
    "title": "교수님 한숨",
    "description": "교수님 한숨 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "study",
    "effect": {
      "gradePoint": 6,
      "stress": 7
    }
  },
  {
    "id": "general_105",
    "title": "학사경고 메일",
    "description": "학사경고 메일 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "study",
    "effect": {
      "gradePoint": 6,
      "stress": 9
    }
  },
  {
    "id": "general_106",
    "title": "성적표 공개",
    "description": "성적표 공개 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "study",
    "effect": {
      "gradePoint": 8,
      "stress": 9
    }
  },
  {
    "id": "general_107",
    "title": "수석 후보",
    "description": "수석 후보 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "study",
    "effect": {
      "gradePoint": -8,
      "stress": 5
    }
  },
  {
    "id": "general_108",
    "title": "조별과제 지옥 재개",
    "description": "조별과제 지옥 재개 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 2,
      "money": -2
    }
  },
  {
    "id": "general_109",
    "title": "친구와 화해",
    "description": "친구와 화해 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 2,
      "money": 0
    }
  },
  {
    "id": "general_110",
    "title": "친구와 어색함",
    "description": "친구와 어색함 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": -3,
      "money": -2
    }
  },
  {
    "id": "general_111",
    "title": "인맥 넓힘",
    "description": "인맥 넓힘 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": -3,
      "money": -2
    }
  },
  {
    "id": "general_112",
    "title": "인맥 소모",
    "description": "인맥 소모 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": 4,
      "money": 2
    }
  },
  {
    "id": "general_113",
    "title": "연애 상담해줌",
    "description": "연애 상담해줌 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "love",
    "effect": {
      "love": 8,
      "stress": 4
    }
  },
  {
    "id": "general_114",
    "title": "연애 상담받음",
    "description": "연애 상담받음 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "love",
    "effect": {
      "love": 4,
      "stress": 2
    }
  },
  {
    "id": "general_115",
    "title": "과잠 맞춤",
    "description": "과잠 맞춤 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": 4,
      "money": 2
    }
  },
  {
    "id": "general_116",
    "title": "과티 받음",
    "description": "과티 받음 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": -3,
      "money": 0
    }
  },
  {
    "id": "general_117",
    "title": "학교 굿즈 삼",
    "description": "학교 굿즈 삼 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "otaku",
    "effect": {
      "otaku": 5,
      "stress": -6,
      "money": -5
    }
  },
  {
    "id": "general_118",
    "title": "학식 맛있음",
    "description": "학식 맛있음 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": 4,
      "money": 2
    }
  },
  {
    "id": "general_119",
    "title": "학식 최악",
    "description": "학식 최악 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": -3,
      "money": -2
    }
  },
  {
    "id": "general_120",
    "title": "늦잠",
    "description": "늦잠 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 5,
      "money": 2
    }
  },
  {
    "id": "general_121",
    "title": "출석 체크 실패",
    "description": "출석 체크 실패 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": -3,
      "money": 0
    }
  },
  {
    "id": "general_122",
    "title": "공결 서류 찾는 중",
    "description": "공결 서류 찾는 중 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 2,
      "money": -2
    }
  },
  {
    "id": "general_123",
    "title": "캠퍼스 고양이 발견",
    "description": "캠퍼스 고양이 발견 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": 5,
      "money": 2
    }
  },
  {
    "id": "general_124",
    "title": "동기 모임",
    "description": "동기 모임 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 2,
      "money": 2
    }
  },
  {
    "id": "general_125",
    "title": "선배 밥 약속",
    "description": "선배 밥 약속 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 4,
      "money": -2
    }
  },
  {
    "id": "general_126",
    "title": "후배 생김",
    "description": "후배 생김 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 2,
      "money": 0
    }
  },
  {
    "id": "general_127",
    "title": "졸업 선배 조언",
    "description": "졸업 선배 조언 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": -3,
      "money": 2
    }
  },
  {
    "id": "general_128",
    "title": "막학기 현타",
    "description": "막학기 현타 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 2,
      "money": 0
    }
  },
  {
    "id": "general_129",
    "title": "졸업사진 촬영",
    "description": "졸업사진 촬영 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 5,
      "money": 0
    }
  },
  {
    "id": "general_130",
    "title": "졸업요건 확인",
    "description": "졸업요건 확인 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": -3,
      "money": -2
    }
  },
  {
    "id": "general_131",
    "title": "졸업요건 구멍 발견",
    "description": "졸업요건 구멍 발견 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 5,
      "money": 2
    }
  },
  {
    "id": "general_132",
    "title": "졸업여행 고민",
    "description": "졸업여행 고민 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 5,
      "money": -2
    }
  },
  {
    "id": "general_133",
    "title": "MT 공지 #133",
    "description": "MT 공지 133 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 2,
      "money": 0
    }
  },
  {
    "id": "general_134",
    "title": "수강신청 참사 #134",
    "description": "수강신청 참사 134 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": 5,
      "money": 2
    }
  },
  {
    "id": "general_135",
    "title": "수강신청 성공 #135",
    "description": "수강신청 성공 135 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": 2,
      "money": 0
    }
  },
  {
    "id": "general_136",
    "title": "과제 폭탄 #136",
    "description": "과제 폭탄 136 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 2,
      "money": 2
    }
  },
  {
    "id": "general_137",
    "title": "교양 꿀강 발견 #137",
    "description": "교양 꿀강 발견 137 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": 5,
      "money": 0
    }
  },
  {
    "id": "general_138",
    "title": "교양 지옥 #138",
    "description": "교양 지옥 138 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": 5,
      "money": 0
    }
  },
  {
    "id": "general_139",
    "title": "단톡 정적 #139",
    "description": "단톡 정적 139 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 5,
      "money": 0
    }
  },
  {
    "id": "general_140",
    "title": "과방 밤샘 #140",
    "description": "과방 밤샘 140 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": -3,
      "money": 2
    }
  },
  {
    "id": "general_141",
    "title": "축제 부스 지원 #141",
    "description": "축제 부스 지원 141 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": -4,
      "stress": -3,
      "money": 2
    }
  },
  {
    "id": "general_142",
    "title": "축제에서 길 잃음 #142",
    "description": "축제에서 길 잃음 142 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": 2,
      "money": 0
    }
  },
  {
    "id": "general_143",
    "title": "교수님이 갑자기 출석 체크 #143",
    "description": "교수님이 갑자기 출석 체크 143 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "study",
    "effect": {
      "gradePoint": -6,
      "stress": 9
    }
  },
  {
    "id": "general_144",
    "title": "발표 담당 걸림 #144",
    "description": "발표 담당 걸림 144 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": -3,
      "money": -2
    }
  },
  {
    "id": "general_145",
    "title": "팀플 캐리 #145",
    "description": "팀플 캐리 145 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 2,
      "money": 0
    }
  },
  {
    "id": "general_146",
    "title": "팀플 잠수 #146",
    "description": "팀플 잠수 146 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": -3,
      "money": 0
    }
  },
  {
    "id": "general_147",
    "title": "카페인 과다 #147",
    "description": "카페인 과다 147 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 4,
      "stress": 5,
      "money": 0
    }
  },
  {
    "id": "general_148",
    "title": "도서관 자리 전쟁 #148",
    "description": "도서관 자리 전쟁 148 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 5,
      "money": 2
    }
  },
  {
    "id": "general_149",
    "title": "장학금 소식 #149",
    "description": "장학금 소식 149 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 3,
      "stress": 2,
      "money": 0
    }
  },
  {
    "id": "general_150",
    "title": "장학금 탈락 #150",
    "description": "장학금 탈락 150 사건이 발생했다. 대학생이라면 한 번쯤 겪을 법한, 웃기지만 어쩐지 씁쓸한 상황이다.",
    "category": "life",
    "effect": {
      "relationship": 6,
      "stress": 2,
      "money": 2
    }
  }
];
