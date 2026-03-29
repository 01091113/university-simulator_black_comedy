const OTAKU_EVENTS = [
  {
    "id": "otaku_1",
    "title": "최애 컴백",
    "description": "알림 하나로 하루 컨디션이 바뀌었다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 10,
          "stress": -8
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 5,
          "stress": -4,
          "money": 0
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "otaku_2",
    "title": "굿즈 예약",
    "description": "정신 차려 보니 결제가 끝나 있었다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 8,
          "money": -6
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 4,
          "stress": 0,
          "money": -3
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "otaku_3",
    "title": "티켓팅 성공",
    "description": "오늘 하루는 진짜 살아볼 만하다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 12,
          "stress": -10,
          "money": -8
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 6,
          "stress": -5,
          "money": -4
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "otaku_4",
    "title": "티켓팅 실패",
    "description": "침대에 누워 천장을 오래 봤다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 4,
          "stress": 7
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 3,
          "stress": 3,
          "money": 0
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "otaku_5",
    "title": "웹소설 밤샘",
    "description": "한 화만 더가 결국 새벽까지 이어졌다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 9,
          "stress": -7,
          "gradePoint": -3
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 4,
          "stress": -4,
          "money": 0
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "otaku_6",
    "title": "웹툰 몰아보기",
    "description": "이건 쉬는 게 아니라 생존에 필요한 감정 회복이다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 8,
          "stress": -6
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 4,
          "stress": -3,
          "money": 0
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "otaku_7",
    "title": "굿즈 통관 지연",
    "description": "오지도 않을 물건을 하루 종일 조회했다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 5,
          "stress": 4
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 3,
          "stress": 2,
          "money": 0
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "otaku_8",
    "title": "최애 열애설",
    "description": "이성적이려 했지만 쉽지 않았다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 6,
          "stress": 6
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 3,
          "stress": 3,
          "money": 0
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "otaku_9",
    "title": "팬아트 저장 폴더",
    "description": "정신 차려보니 폴더가 너무 풍성해졌다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 7,
          "stress": -3
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 3,
          "stress": -2,
          "money": 0
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "otaku_10",
    "title": "드라마 정주행",
    "description": "한 편만 보려고 했는데 그런 거 없었다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 8,
          "stress": -6
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 4,
          "stress": -3,
          "money": 0
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "otaku_11",
    "title": "게임 밤샘",
    "description": "승급은 했는데 수업은 못 갔다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 9,
          "stress": -4,
          "gradePoint": -4
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 4,
          "stress": -2,
          "money": 0
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "otaku_12",
    "title": "덕질 친구 발견",
    "description": "같은 장르를 좋아한다는 사실만으로도 친해질 수 있다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 7,
          "relationship": 6
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 3,
          "stress": 0,
          "money": 0
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "otaku_13",
    "title": "굿즈 파산",
    "description": "행복했지만 통장 잔고는 행복하지 않았다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 10,
          "money": -10
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 5,
          "stress": 0,
          "money": -5
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "otaku_14",
    "title": "오프라인 행사",
    "description": "현실에서 최애 관련 사람들을 만나는 건 생각보다 벅찬 일이다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 9,
          "relationship": 4
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 4,
          "stress": 0,
          "money": 0
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "otaku_15",
    "title": "최애 덕분에 회복",
    "description": "오늘은 진짜 버틸 수 있을 것 같다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 6,
          "stress": -10
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 3,
          "stress": -5,
          "money": 0
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "otaku_16",
    "title": "덕질 부끄러움",
    "description": "너무 진지하게 좋아한 나머지 갑자기 민망해졌다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 4,
          "stress": 1
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 3,
          "stress": 0,
          "money": 0
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "otaku_17",
    "title": "커뮤 과몰입",
    "description": "댓글 하나에 하루 기분이 출렁였다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 7,
          "stress": 5
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 3,
          "stress": 2,
          "money": 0
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "otaku_18",
    "title": "과제 대신 덕질",
    "description": "분명 잠깐만 보려 했는데 과제가 사라질 리는 없었다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 8,
          "gradePoint": -5
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 4,
          "stress": 0,
          "money": 0
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "otaku_19",
    "title": "콘서트 후유증",
    "description": "행복한데 너무 피곤하고, 피곤한데 또 행복하다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 10,
          "stress": -3
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 5,
          "stress": -2,
          "money": 0
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  },
  {
    "id": "otaku_20",
    "title": "최애 생일",
    "description": "오늘만큼은 세상이 조금 부드럽게 느껴진다.",
    "choices": [
      {
        "text": "끝까지 달린다",
        "effect": {
          "otaku": 9,
          "stress": -5
        }
      },
      {
        "text": "적당히 즐긴다",
        "effect": {
          "otaku": 4,
          "stress": -3,
          "money": 0
        }
      },
      {
        "text": "이성을 찾는다",
        "effect": {
          "otaku": -1,
          "gradePoint": 2,
          "stress": 2
        }
      }
    ]
  }
];
