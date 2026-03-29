const MILITARY_EVENTS = [
  {
    "id": "mil_1",
    "title": "입대 통지서",
    "description": "이제는 더 미루기 어려운 현실이 왔다.",
    "choices": [
      {
        "text": "버틴다",
        "effect": {
          "stress": 10
        }
      },
      {
        "text": "무덤덤한 척한다",
        "effect": {
          "stress": 8,
          "relationship": 0
        }
      },
      {
        "text": "속으로 욕한다",
        "effect": {
          "stress": 12
        }
      }
    ]
  },
  {
    "id": "mil_2",
    "title": "훈련소 적응",
    "description": "시간 감각이 이상해지고 모든 것이 단순해진다.",
    "choices": [
      {
        "text": "버틴다",
        "effect": {
          "stress": 8,
          "relationship": -4
        }
      },
      {
        "text": "무덤덤한 척한다",
        "effect": {
          "stress": 6,
          "relationship": -4
        }
      },
      {
        "text": "속으로 욕한다",
        "effect": {
          "stress": 10
        }
      }
    ]
  },
  {
    "id": "mil_3",
    "title": "첫 휴가",
    "description": "짧은 자유가 이렇게 소중할 줄 몰랐다.",
    "choices": [
      {
        "text": "버틴다",
        "effect": {
          "stress": -12,
          "relationship": 6,
          "love": 4
        }
      },
      {
        "text": "무덤덤한 척한다",
        "effect": {
          "stress": 0,
          "relationship": 6
        }
      },
      {
        "text": "속으로 욕한다",
        "effect": {
          "stress": -10
        }
      }
    ]
  },
  {
    "id": "mil_4",
    "title": "PX 천국",
    "description": "작은 것들이 지나치게 반가운 세계다.",
    "choices": [
      {
        "text": "버틴다",
        "effect": {
          "stress": -4
        }
      },
      {
        "text": "무덤덤한 척한다",
        "effect": {
          "stress": 0,
          "relationship": 0
        }
      },
      {
        "text": "속으로 욕한다",
        "effect": {
          "stress": -2
        }
      }
    ]
  },
  {
    "id": "mil_5",
    "title": "전화 한 통",
    "description": "예상보다 짧은 통화가 오래 남는다.",
    "choices": [
      {
        "text": "버틴다",
        "effect": {
          "love": 3,
          "relationship": 2
        }
      },
      {
        "text": "무덤덤한 척한다",
        "effect": {
          "stress": 0,
          "relationship": 2
        }
      },
      {
        "text": "속으로 욕한다",
        "effect": {
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "mil_6",
    "title": "군대 친구",
    "description": "이상한 방식으로 진해지는 관계가 있다.",
    "choices": [
      {
        "text": "버틴다",
        "effect": {
          "relationship": 7
        }
      },
      {
        "text": "무덤덤한 척한다",
        "effect": {
          "stress": 0,
          "relationship": 7
        }
      },
      {
        "text": "속으로 욕한다",
        "effect": {
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "mil_7",
    "title": "선임 스트레스",
    "description": "분위기 하나가 하루 전체를 무겁게 만든다.",
    "choices": [
      {
        "text": "버틴다",
        "effect": {
          "stress": 10
        }
      },
      {
        "text": "무덤덤한 척한다",
        "effect": {
          "stress": 8,
          "relationship": 0
        }
      },
      {
        "text": "속으로 욕한다",
        "effect": {
          "stress": 12
        }
      }
    ]
  },
  {
    "id": "mil_8",
    "title": "후임 등장",
    "description": "이제는 내가 적응할 차례가 아니라 챙길 차례가 되었다.",
    "choices": [
      {
        "text": "버틴다",
        "effect": {
          "relationship": 4,
          "stress": 3
        }
      },
      {
        "text": "무덤덤한 척한다",
        "effect": {
          "stress": 1,
          "relationship": 4
        }
      },
      {
        "text": "속으로 욕한다",
        "effect": {
          "stress": 5
        }
      }
    ]
  },
  {
    "id": "mil_9",
    "title": "훈련 마침",
    "description": "힘들었는데 지나고 나니 또 기억이 남는다.",
    "choices": [
      {
        "text": "버틴다",
        "effect": {
          "stress": -5,
          "career": 3
        }
      },
      {
        "text": "무덤덤한 척한다",
        "effect": {
          "stress": 0,
          "relationship": 0
        }
      },
      {
        "text": "속으로 욕한다",
        "effect": {
          "stress": -3
        }
      }
    ]
  },
  {
    "id": "mil_10",
    "title": "휴가 복귀",
    "description": "집을 뒤로하고 다시 복귀하는 길은 늘 묘하게 조용하다.",
    "choices": [
      {
        "text": "버틴다",
        "effect": {
          "stress": 6
        }
      },
      {
        "text": "무덤덤한 척한다",
        "effect": {
          "stress": 4,
          "relationship": 0
        }
      },
      {
        "text": "속으로 욕한다",
        "effect": {
          "stress": 8
        }
      }
    ]
  },
  {
    "id": "mil_11",
    "title": "전역 D-100",
    "description": "이제 진짜 끝이 보이기 시작했다.",
    "choices": [
      {
        "text": "버틴다",
        "effect": {
          "stress": -3,
          "love": 2
        }
      },
      {
        "text": "무덤덤한 척한다",
        "effect": {
          "stress": 0,
          "relationship": 0
        }
      },
      {
        "text": "속으로 욕한다",
        "effect": {
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "mil_12",
    "title": "전역 직전 허무",
    "description": "끝나간다는 사실이 오히려 더 낯설게 느껴진다.",
    "choices": [
      {
        "text": "버틴다",
        "effect": {
          "stress": 2
        }
      },
      {
        "text": "무덤덤한 척한다",
        "effect": {
          "stress": 0,
          "relationship": 0
        }
      },
      {
        "text": "속으로 욕한다",
        "effect": {
          "stress": 4
        }
      }
    ]
  },
  {
    "id": "mil_13",
    "title": "전역",
    "description": "세상이 그대로인데 나만 조금 달라진 기분이다.",
    "choices": [
      {
        "text": "버틴다",
        "effect": {
          "stress": -10,
          "relationship": 5,
          "career": 5
        }
      },
      {
        "text": "무덤덤한 척한다",
        "effect": {
          "stress": 0,
          "relationship": 5
        }
      },
      {
        "text": "속으로 욕한다",
        "effect": {
          "stress": -8
        }
      }
    ]
  },
  {
    "id": "mil_14",
    "title": "복학 준비",
    "description": "친구들은 앞서가 있고 나는 다시 시작점에 선 느낌이다.",
    "choices": [
      {
        "text": "버틴다",
        "effect": {
          "stress": 5,
          "relationship": -2
        }
      },
      {
        "text": "무덤덤한 척한다",
        "effect": {
          "stress": 3,
          "relationship": -2
        }
      },
      {
        "text": "속으로 욕한다",
        "effect": {
          "stress": 7
        }
      }
    ]
  },
  {
    "id": "mil_15",
    "title": "복학생 첫 수업",
    "description": "분명 같은 학교인데 분위기가 예전과 다르다.",
    "choices": [
      {
        "text": "버틴다",
        "effect": {
          "stress": 4,
          "career": 2
        }
      },
      {
        "text": "무덤덤한 척한다",
        "effect": {
          "stress": 2,
          "relationship": 0
        }
      },
      {
        "text": "속으로 욕한다",
        "effect": {
          "stress": 6
        }
      }
    ]
  }
];
