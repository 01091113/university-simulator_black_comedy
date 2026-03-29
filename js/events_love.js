const LOVE_EVENTS = [
  {
    "id": "love_1",
    "title": "같이 밥 먹자고 왔다",
    "description": "같이 밥 먹자는 연락 하나에 괜히 심장이 빨라진다.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": 5,
          "stress": -2
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": 2,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "love_2",
    "title": "과제 핑계 카페 데이트",
    "description": "분명 과제하러 왔는데 대화가 더 길어졌다.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": 6,
          "money": -2
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": 3,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "love_3",
    "title": "시험기간 서운함",
    "description": "바빠서 답장이 늦어졌고, 별일 아닌데 마음이 복잡해졌다.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": -6,
          "stress": 5
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": -3,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "love_4",
    "title": "캠퍼스 산책",
    "description": "학교 한 바퀴를 같이 도는 일은 생각보다 오래 기억에 남는다.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": 7,
          "stress": -3
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": 3,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "love_5",
    "title": "비 오는 날 우산",
    "description": "우산을 같이 썼다는 사실 하나로 괜히 장면이 영화 같아졌다.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": 6
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": 3,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "love_6",
    "title": "축제 데이트",
    "description": "시끄럽고 정신없었지만, 이상하게 그 사람 얼굴만 또렷했다.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": 7,
          "money": -3
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": 3,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "love_7",
    "title": "친구에게 연애 상담",
    "description": "내 마음이 뭔지도 모르겠는데 남의 조언은 또 잘 들린다.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": 3,
          "relationship": 4
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": 1,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "love_8",
    "title": "질투 이벤트",
    "description": "생각보다 별것 아닌데 신경이 너무 쓰였다.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": -4,
          "stress": 6
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": -2,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "love_9",
    "title": "첫 고백 타이밍",
    "description": "지금 말하면 달라질까, 아니면 다 망칠까.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": "RANDOM_MEDIUM",
          "stress": 5
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": 2,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "love_10",
    "title": "고백 성공",
    "description": "어색하게 웃다가 결국 사귀기로 했다.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": 12,
          "stress": -4
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": 6,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "love_11",
    "title": "고백 실패",
    "description": "집 가는 길이 유독 길게 느껴졌다.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": -15,
          "stress": 10
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": -5,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "love_12",
    "title": "시험기간 화해",
    "description": "둘 다 예민했는데, 솔직하게 말하니 조금 풀렸다.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": 6,
          "stress": -2
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": 3,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "love_13",
    "title": "기념일 준비",
    "description": "크게 대단한 건 아니어도 신경 쓰는 마음이 중요했다.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": 8,
          "money": -4
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": 4,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "love_14",
    "title": "장거리 고민",
    "description": "시간표와 마음이 동시에 맞아떨어지진 않는다.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": -6,
          "stress": 7
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": -3,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "love_15",
    "title": "과 CC 소문",
    "description": "세상은 생각보다 빨리 눈치챈다.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": 4,
          "relationship": -2,
          "stress": 4
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": 2,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "love_16",
    "title": "이별 직전 대화",
    "description": "이쯤 되면 좋았던 기억보다 지친 순간이 먼저 떠오른다.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": -10,
          "stress": 8
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": -5,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "love_17",
    "title": "다시 만나볼까",
    "description": "헤어진 뒤에야 알게 되는 마음도 있다.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": 8,
          "stress": 2
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": 4,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "love_18",
    "title": "졸업 후 이야기",
    "description": "학교 밖의 미래를 같이 상상해보는 순간이 왔다.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": 10
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": 5,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "love_19",
    "title": "부모님 언급",
    "description": "갑자기 관계가 현실이 된 기분이라 조금 무서웠다.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": 7,
          "stress": 3
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": 3,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  },
  {
    "id": "love_20",
    "title": "결혼 이야기",
    "description": "농담처럼 시작했는데 어느새 농담만은 아니게 되었다.",
    "choices": [
      {
        "text": "솔직하게 반응한다",
        "effect": {
          "love": 12,
          "stress": 2
        }
      },
      {
        "text": "애매하게 넘긴다",
        "effect": {
          "love": 6,
          "stress": 2
        }
      },
      {
        "text": "일단 피한다",
        "effect": {
          "love": -4,
          "stress": -1
        }
      }
    ]
  }
];
