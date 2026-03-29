const COLLEGE_DATA = {
  "humanities": {
    "name": "인문대학",
    "departments": {
      "korean": {
        "name": "국어국문학과",
        "bonus": {
          "gradePoint": 5,
          "love": 6,
          "relationship": 2
        },
        "desc": "문장과 감정, 해석과 상상에 강하다."
      },
      "english": {
        "name": "영어영문학과",
        "bonus": {
          "career": 4,
          "relationship": 5,
          "love": 3
        },
        "desc": "언어와 교류에 유리하다."
      },
      "history": {
        "name": "사학과",
        "bonus": {
          "gradePoint": 7,
          "stress": 2
        },
        "desc": "끈기와 탐구심이 강점이다."
      },
      "philosophy": {
        "name": "철학과",
        "bonus": {
          "gradePoint": 4,
          "love": 4,
          "stress": 3
        },
        "desc": "깊게 고민하고 오래 생각한다."
      },
      "chinese": {
        "name": "중어중문학과",
        "bonus": {
          "relationship": 3,
          "career": 4
        },
        "desc": "언어와 문화 교류에 강하다."
      },
      "japanese": {
        "name": "일어일문학과",
        "bonus": {
          "otaku": 5,
          "career": 3
        },
        "desc": "문화 소비와 언어 능력이 함께 오른다."
      },
      "german": {
        "name": "독어독문학과",
        "bonus": {
          "gradePoint": 4,
          "career": 3
        },
        "desc": "차분하지만 꾸준한 학업형."
      },
      "french": {
        "name": "불어불문학과",
        "bonus": {
          "love": 4,
          "relationship": 3,
          "career": 2
        },
        "desc": "낭만과 실용이 묘하게 공존한다."
      }
    }
  },
  "social": {
    "name": "사회과학대학",
    "departments": {
      "psychology": {
        "name": "심리학과",
        "bonus": {
          "relationship": 8,
          "love": 5,
          "stress": -2
        },
        "desc": "상담 계열 이벤트에 유리하다."
      },
      "sociology": {
        "name": "사회학과",
        "bonus": {
          "relationship": 5,
          "career": 4,
          "gradePoint": 2
        },
        "desc": "사람과 구조를 읽는 시야가 넓다."
      },
      "media": {
        "name": "미디어커뮤니케이션학과",
        "bonus": {
          "career": 7,
          "relationship": 5,
          "stress": 2
        },
        "desc": "콘텐츠와 발표 루트에 강하다."
      },
      "politics": {
        "name": "정치외교학과",
        "bonus": {
          "career": 6,
          "relationship": 5,
          "stress": 3
        },
        "desc": "토론과 리더십 중심이다."
      },
      "admin": {
        "name": "행정학과",
        "bonus": {
          "career": 6,
          "gradePoint": 3
        },
        "desc": "공공 분야 진로와 안정성이 높다."
      },
      "socialwork": {
        "name": "사회복지학과",
        "bonus": {
          "relationship": 8,
          "career": 3
        },
        "desc": "돌봄과 공동체 루트에 유리하다."
      },
      "journalism": {
        "name": "신문방송학과",
        "bonus": {
          "career": 6,
          "relationship": 4
        },
        "desc": "취재와 발표, 말하기에 강하다."
      },
      "anthropology": {
        "name": "문화인류학과",
        "bonus": {
          "gradePoint": 3,
          "relationship": 4,
          "love": 2
        },
        "desc": "사람 관찰과 의미 해석이 자연스럽다."
      }
    }
  },
  "business": {
    "name": "경영대학",
    "departments": {
      "businessAdmin": {
        "name": "경영학과",
        "bonus": {
          "career": 10,
          "relationship": 3,
          "gradePoint": 2
        },
        "desc": "공모전, 인턴, 취업 루트에 강하다."
      },
      "economics": {
        "name": "경제학과",
        "bonus": {
          "career": 8,
          "gradePoint": 4
        },
        "desc": "현실 감각과 분석력 중심이다."
      },
      "accounting": {
        "name": "회계학과",
        "bonus": {
          "career": 7,
          "gradePoint": 6,
          "stress": 3
        },
        "desc": "성실형 플레이에 유리하다."
      },
      "globalBusiness": {
        "name": "글로벌경영학과",
        "bonus": {
          "career": 8,
          "relationship": 4,
          "love": 2
        },
        "desc": "언어와 실무를 섞은 루트에 적합하다."
      },
      "marketing": {
        "name": "마케팅학과",
        "bonus": {
          "relationship": 5,
          "career": 7
        },
        "desc": "대외활동과 발표, 감각형 이벤트에 강하다."
      },
      "finance": {
        "name": "금융학과",
        "bonus": {
          "career": 8,
          "gradePoint": 4,
          "stress": 2
        },
        "desc": "취업 준비의 압박이 있지만 보상도 크다."
      },
      "trade": {
        "name": "무역학과",
        "bonus": {
          "career": 7,
          "relationship": 3
        },
        "desc": "실무와 글로벌 루트에 잘 맞는다."
      },
      "startup": {
        "name": "창업학과",
        "bonus": {
          "career": 9,
          "stress": 4,
          "money": 5
        },
        "desc": "위험하지만 한 번 터지면 크다."
      }
    }
  },
  "engineering": {
    "name": "공과대학",
    "departments": {
      "computer": {
        "name": "컴퓨터공학과",
        "bonus": {
          "career": 10,
          "gradePoint": 3,
          "stress": 6
        },
        "desc": "해커톤, 프로젝트, 인턴 루트에 강하다."
      },
      "mechanical": {
        "name": "기계공학과",
        "bonus": {
          "career": 8,
          "stress": 5,
          "relationship": 2
        },
        "desc": "실험과 설계 중심이다."
      },
      "electronic": {
        "name": "전자공학과",
        "bonus": {
          "career": 9,
          "gradePoint": 3,
          "stress": 5
        },
        "desc": "실무형 프로젝트에 유리하다."
      },
      "chemical": {
        "name": "화학공학과",
        "bonus": {
          "gradePoint": 5,
          "career": 6,
          "stress": 4
        },
        "desc": "실험과 리포트의 연속이다."
      },
      "civil": {
        "name": "토목공학과",
        "bonus": {
          "career": 7,
          "stress": 4
        },
        "desc": "꾸준하고 현실적인 루트에 강하다."
      },
      "architecture": {
        "name": "건축학과",
        "bonus": {
          "career": 7,
          "stress": 7,
          "love": 2
        },
        "desc": "야작과 포트폴리오가 따라온다."
      },
      "industrial": {
        "name": "산업공학과",
        "bonus": {
          "career": 8,
          "gradePoint": 4
        },
        "desc": "밸런스형 실무 루트에 강하다."
      },
      "material": {
        "name": "신소재공학과",
        "bonus": {
          "gradePoint": 5,
          "career": 6,
          "stress": 4
        },
        "desc": "조용하지만 빡센 공대의 맛이 있다."
      }
    }
  },
  "science": {
    "name": "자연과학대학",
    "departments": {
      "physics": {
        "name": "물리학과",
        "bonus": {
          "gradePoint": 6,
          "stress": 4
        },
        "desc": "이해되는 순간과 안 되는 순간의 온도차가 크다."
      },
      "chemistry": {
        "name": "화학과",
        "bonus": {
          "gradePoint": 5,
          "stress": 4,
          "career": 3
        },
        "desc": "실험과 보고서가 많다."
      },
      "biology": {
        "name": "생명과학과",
        "bonus": {
          "gradePoint": 6,
          "career": 3
        },
        "desc": "성실함이 곧 생존력이다."
      },
      "math": {
        "name": "수학과",
        "bonus": {
          "gradePoint": 7,
          "stress": 3
        },
        "desc": "조용하지만 무서운 집중력을 발휘한다."
      },
      "stats": {
        "name": "통계학과",
        "bonus": {
          "career": 7,
          "gradePoint": 4
        },
        "desc": "데이터와 현실적인 진로가 강점이다."
      },
      "astronomy": {
        "name": "천문학과",
        "bonus": {
          "gradePoint": 5,
          "love": 3
        },
        "desc": "새벽과 낭만, 보고서가 함께 온다."
      },
      "geology": {
        "name": "지질학과",
        "bonus": {
          "career": 5,
          "stress": 2
        },
        "desc": "현장 실습과 학문이 묘하게 공존한다."
      },
      "envSci": {
        "name": "환경과학과",
        "bonus": {
          "career": 5,
          "relationship": 3
        },
        "desc": "현실 문제를 다루는 감각이 빨리 붙는다."
      }
    }
  },
  "arts": {
    "name": "예술대학",
    "departments": {
      "visualDesign": {
        "name": "시각디자인학과",
        "bonus": {
          "career": 7,
          "love": 3,
          "stress": 7
        },
        "desc": "포트폴리오와 전시 루트에 강하다."
      },
      "film": {
        "name": "영화영상학과",
        "bonus": {
          "relationship": 6,
          "career": 6,
          "stress": 4
        },
        "desc": "창작과 협업 중심이다."
      },
      "acting": {
        "name": "연기예술학과",
        "bonus": {
          "love": 8,
          "relationship": 7,
          "stress": 2
        },
        "desc": "감정과 발표 루트에 강하다."
      },
      "music": {
        "name": "실용음악학과",
        "bonus": {
          "love": 5,
          "relationship": 6,
          "otaku": 4
        },
        "desc": "공연과 합주 루트에 강하다."
      },
      "painting": {
        "name": "회화과",
        "bonus": {
          "stress": 5,
          "career": 6,
          "love": 2
        },
        "desc": "혼자 깊게 파고드는 시간이 많다."
      },
      "sculpture": {
        "name": "조소과",
        "bonus": {
          "stress": 4,
          "career": 6
        },
        "desc": "체력과 작업량이 동시에 요구된다."
      },
      "animation": {
        "name": "애니메이션과",
        "bonus": {
          "otaku": 8,
          "career": 5,
          "stress": 4
        },
        "desc": "덕질과 창작의 경계가 흐려진다."
      },
      "fashion": {
        "name": "패션디자인과",
        "bonus": {
          "career": 6,
          "love": 3,
          "stress": 5
        },
        "desc": "감각과 마감이 같이 온다."
      }
    }
  },
  "theology": {
    "name": "신학대학",
    "departments": {
      "theology": {
        "name": "신학과",
        "bonus": {
          "relationship": 8,
          "stress": -5,
          "love": 3
        },
        "desc": "공동체와 사유의 분위기가 강하다."
      },
      "mission": {
        "name": "선교학과",
        "bonus": {
          "relationship": 7,
          "career": 3
        },
        "desc": "봉사와 공동체 이벤트에 유리하다."
      },
      "religion": {
        "name": "종교학과",
        "bonus": {
          "gradePoint": 5,
          "love": 2
        },
        "desc": "텍스트와 해석에 강하다."
      },
      "pastoralCounsel": {
        "name": "목회상담학과",
        "bonus": {
          "relationship": 10,
          "love": 4,
          "career": 3
        },
        "desc": "상담과 돌봄 계열 루트에 강하다."
      },
      "churchMusic": {
        "name": "교회음악과",
        "bonus": {
          "relationship": 5,
          "love": 4,
          "otaku": 3
        },
        "desc": "공연과 공동체가 같이 간다."
      },
      "christianEdu": {
        "name": "기독교교육과",
        "bonus": {
          "gradePoint": 4,
          "relationship": 5
        },
        "desc": "교육형 루트가 안정적이다."
      },
      "biblicalStudies": {
        "name": "성서학과",
        "bonus": {
          "gradePoint": 6,
          "stress": -1
        },
        "desc": "차분한 고학점형 플레이가 가능하다."
      },
      "worshipArts": {
        "name": "예배예술학과",
        "bonus": {
          "love": 3,
          "relationship": 6,
          "stress": 2
        },
        "desc": "예술과 공동체가 섞인 독특한 분위기다."
      }
    }
  },
  "education": {
    "name": "사범대학",
    "departments": {
      "koreanEdu": {
        "name": "국어교육과",
        "bonus": {
          "gradePoint": 6,
          "relationship": 3
        },
        "desc": "학점과 성실형 루트가 안정적이다."
      },
      "englishEdu": {
        "name": "영어교육과",
        "bonus": {
          "gradePoint": 5,
          "career": 4,
          "relationship": 2
        },
        "desc": "학업과 글로벌 감각이 공존한다."
      },
      "mathEdu": {
        "name": "수학교육과",
        "bonus": {
          "gradePoint": 7,
          "stress": 3
        },
        "desc": "꾸준함으로 버티는 타입이다."
      },
      "historyEdu": {
        "name": "역사교육과",
        "bonus": {
          "gradePoint": 6,
          "career": 3
        },
        "desc": "교직 루트가 자연스럽게 연결된다."
      },
      "scienceEdu": {
        "name": "과학교육과",
        "bonus": {
          "gradePoint": 6,
          "career": 3
        },
        "desc": "실험과 교육이 함께 간다."
      },
      "ethicsEdu": {
        "name": "윤리교육과",
        "bonus": {
          "gradePoint": 5,
          "love": 2
        },
        "desc": "사유형 플레이와 안정성이 공존한다."
      },
      "peEdu": {
        "name": "체육교육과",
        "bonus": {
          "stress": -5,
          "relationship": 4
        },
        "desc": "몸 쓰는 활동과 관계형 플레이에 좋다."
      },
      "earlyChildhood": {
        "name": "유아교육과",
        "bonus": {
          "relationship": 8,
          "career": 3
        },
        "desc": "돌봄과 인간관계형 플레이에 강하다."
      }
    }
  },
  "nursing": {
    "name": "간호대학",
    "departments": {
      "nursing": {
        "name": "간호학과",
        "bonus": {
          "career": 8,
          "stress": 8,
          "gradePoint": 4
        },
        "desc": "피곤하지만 취업 강점이 큰 학과다."
      },
      "emergency": {
        "name": "응급구조학과",
        "bonus": {
          "career": 7,
          "stress": 8
        },
        "desc": "긴장감과 실무가 함께 온다."
      },
      "healthAdmin": {
        "name": "보건행정학과",
        "bonus": {
          "career": 6,
          "relationship": 2
        },
        "desc": "안정적인 보건 분야 진로와 잘 맞는다."
      },
      "medicalIT": {
        "name": "의료정보학과",
        "bonus": {
          "career": 7,
          "gradePoint": 3
        },
        "desc": "실무와 데이터가 같이 간다."
      },
      "physicalTherapy": {
        "name": "물리치료학과",
        "bonus": {
          "career": 7,
          "relationship": 4,
          "stress": 4
        },
        "desc": "관계와 실무가 함께 움직인다."
      },
      "occupationalTherapy": {
        "name": "작업치료학과",
        "bonus": {
          "career": 7,
          "relationship": 4
        },
        "desc": "사람 중심 실무형 플레이에 강하다."
      },
      "dentalHygiene": {
        "name": "치위생학과",
        "bonus": {
          "career": 7,
          "gradePoint": 3
        },
        "desc": "취업 안정성과 학업이 균형적이다."
      },
      "radiology": {
        "name": "방사선학과",
        "bonus": {
          "career": 7,
          "stress": 5
        },
        "desc": "안정적이지만 피로가 있다."
      }
    }
  },
  "law": {
    "name": "법과대학",
    "departments": {
      "law": {
        "name": "법학과",
        "bonus": {
          "gradePoint": 8,
          "career": 4,
          "stress": 4
        },
        "desc": "학점과 논리형 플레이의 끝판왕."
      },
      "police": {
        "name": "경찰행정학과",
        "bonus": {
          "career": 6,
          "stress": 3
        },
        "desc": "공무원·공공 루트에 유리하다."
      },
      "correction": {
        "name": "교정행정학과",
        "bonus": {
          "career": 5,
          "relationship": 2
        },
        "desc": "현실적인 공공 진로와 맞는다."
      },
      "crimPsych": {
        "name": "범죄심리학과",
        "bonus": {
          "relationship": 5,
          "career": 4
        },
        "desc": "심리와 법의 중간 지점이다."
      },
      "intlLaw": {
        "name": "국제법학과",
        "bonus": {
          "career": 6,
          "gradePoint": 4
        },
        "desc": "글로벌 지향 진로에 잘 맞는다."
      },
      "forensic": {
        "name": "과학수사학과",
        "bonus": {
          "career": 6,
          "stress": 4
        },
        "desc": "실무와 학문이 함께 간다."
      },
      "publicLaw": {
        "name": "공공인재법학과",
        "bonus": {
          "career": 6,
          "gradePoint": 3
        },
        "desc": "안정적인 시험형 플레이에 적합하다."
      },
      "legalAdmin": {
        "name": "법무행정학과",
        "bonus": {
          "career": 5,
          "relationship": 2
        },
        "desc": "현실형 진로 설계에 유리하다."
      }
    }
  },
  "itfusion": {
    "name": "IT융합대학",
    "departments": {
      "ai": {
        "name": "AI학과",
        "bonus": {
          "career": 10,
          "stress": 4
        },
        "desc": "미래 유망하지만 과제도 유망하게 많다."
      },
      "gameDev": {
        "name": "게임개발학과",
        "bonus": {
          "otaku": 10,
          "career": 6,
          "stress": 4
        },
        "desc": "덕질과 개발이 이어질 수 있다."
      },
      "dataSci": {
        "name": "데이터사이언스학과",
        "bonus": {
          "career": 8,
          "gradePoint": 4
        },
        "desc": "현실적인 데이터 진로에 강하다."
      },
      "security": {
        "name": "정보보안학과",
        "bonus": {
          "career": 8,
          "stress": 5
        },
        "desc": "긴장감과 실무 능력이 같이 올라간다."
      },
      "software": {
        "name": "소프트웨어학과",
        "bonus": {
          "career": 9,
          "gradePoint": 3,
          "stress": 4
        },
        "desc": "프로젝트와 실무의 균형형."
      },
      "smartMedia": {
        "name": "스마트미디어학과",
        "bonus": {
          "career": 6,
          "relationship": 4,
          "otaku": 3
        },
        "desc": "콘텐츠와 IT를 같이 잡는다."
      },
      "robotics": {
        "name": "로봇공학과",
        "bonus": {
          "career": 7,
          "stress": 5,
          "gradePoint": 3
        },
        "desc": "공대 감성과 미래 기술이 같이 온다."
      },
      "ux": {
        "name": "UXUI학과",
        "bonus": {
          "career": 6,
          "love": 2,
          "relationship": 4
        },
        "desc": "사람 보는 감각이 중요하다."
      }
    }
  },
  "agriculture": {
    "name": "농생명대학",
    "departments": {
      "agriculture": {
        "name": "농업학과",
        "bonus": {
          "stress": -4,
          "career": 4
        },
        "desc": "자연 속 루트와 안정감이 있다."
      },
      "nutrition": {
        "name": "식품영양학과",
        "bonus": {
          "career": 5,
          "gradePoint": 4
        },
        "desc": "건강과 실무 루트가 자연스럽다."
      },
      "horticulture": {
        "name": "원예학과",
        "bonus": {
          "stress": -5,
          "relationship": 2
        },
        "desc": "조용히 힐링되는 학과 분위기."
      },
      "animal": {
        "name": "동물자원학과",
        "bonus": {
          "relationship": 5,
          "career": 4
        },
        "desc": "동물과 현장 감각이 함께 간다."
      },
      "foodSci": {
        "name": "식품공학과",
        "bonus": {
          "career": 6,
          "gradePoint": 4
        },
        "desc": "이과형 실무 감각이 붙기 좋다."
      },
      "biotech": {
        "name": "생명자원학과",
        "bonus": {
          "career": 5,
          "gradePoint": 5
        },
        "desc": "연구와 현장의 중간 지점이다."
      },
      "forest": {
        "name": "산림자원학과",
        "bonus": {
          "stress": -3,
          "career": 4
        },
        "desc": "도시형 스트레스가 조금 줄어든다."
      },
      "agroEconomics": {
        "name": "농업경제학과",
        "bonus": {
          "career": 5,
          "money": 5
        },
        "desc": "현실형 운영 감각이 붙는다."
      }
    }
  }
};
