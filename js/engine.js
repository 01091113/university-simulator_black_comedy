let player = deepClone(STARTING_PLAYER);

function initializeGame() {
  populateThemeOptions();
  populateCollegeOptions();
  const firstCollege = getCollegeEntries()[0][0];
  document.getElementById("player-college").value = firstCollege;
  populateMajorOptions(firstCollege);
  document.getElementById("player-theme").value = "pastel-sky";

  document.getElementById("player-college").addEventListener("change", e => populateMajorOptions(e.target.value));
  document.getElementById("player-major").addEventListener("change", updateMajorInfoBox);
  document.getElementById("player-theme").addEventListener("change", e => applyTheme(e.target.value));
  document.getElementById("start-game-btn").addEventListener("click", createPlayerFromForm);
  document.getElementById("load-slot-btn").addEventListener("click", loadSelectedSlot);
  document.getElementById("save-now-btn").addEventListener("click", saveNow);
  document.getElementById("show-gallery-btn").addEventListener("click", openGallery);
  document.getElementById("open-gallery-btn").addEventListener("click", openGallery);
  document.getElementById("close-gallery-btn").addEventListener("click", closeGallery);
  document.getElementById("back-start-btn").addEventListener("click", backToStart);
  document.getElementById("modal-close-btn").addEventListener("click", closeModal);

  renderGallery();
}

function syncTurn() {
  const idx = (player.progress.currentTurn - 1) % TURN_FLOW.length;
  player.progress.currentMonthIndex = idx;
  player.progress.turnType = TURN_FLOW[idx].turnType;
  player.progress.currentGrade = Math.min(4, Math.ceil(player.progress.currentTurn / 7));
}

function createPlayerFromForm() {
  player = deepClone(STARTING_PLAYER);

  const name = document.getElementById("player-name").value.trim() || "플레이어";
  const gender = document.getElementById("player-gender").value;
  const collegeKey = document.getElementById("player-college").value;
  const majorKey = document.getElementById("player-major").value;
  const theme = document.getElementById("player-theme").value;
  const slot = document.getElementById("save-slot").value;

  const college = COLLEGE_DATA[collegeKey];
  const major = getMajorData(collegeKey, majorKey);

  player.profile.name = name;
  player.profile.gender = gender;
  player.profile.collegeKey = collegeKey;
  player.profile.collegeLabel = college.name;
  player.profile.majorKey = majorKey;
  player.profile.majorLabel = major.name;
  player.profile.theme = theme;
  player.profile.slot = slot;

  applyMajorBonus();
  syncTurn();
  addIntroStory();
  updateRelationshipState();
  updateWarningsAndAchievements();
  saveGameToSlot(slot);
  showScreen("game-screen");
  openTurnScene();
  renderAll();
}

function loadSelectedSlot() {
  const slot = document.getElementById("save-slot").value;
  const loaded = loadGameFromSlot(slot);
  if (!loaded) {
    alert("선택한 슬롯에 저장된 데이터가 없다.");
    return;
  }
  player = loaded;
  syncTurn();
  showScreen("game-screen");
  openTurnScene();
  renderAll();
}

function backToStart() {
  closeModal();
  openOverlay("none");
  showScreen("start-screen");
  renderGallery();
}

function openGallery() {
  renderGallery();
  showScreen("gallery-screen");
}
function closeGallery() {
  showScreen(player.progress.gameEnded ? "start-screen" : "game-screen");
}

function saveNow() {
  saveGameToSlot(player.profile.slot);
  addStoryLog("저장 완료", `${player.profile.slot.replace("slot", "슬롯 ")}에 현재 진행 상황을 저장했다.`);
  renderLog();
  flashBanner("저장 완료 💾");
}

function applyMajorBonus() {
  const bonus = getMajorData(player.profile.collegeKey, player.profile.majorKey)?.bonus || {};
  Object.entries(bonus).forEach(([key, value]) => {
    if (player.stats[key] !== undefined) player.stats[key] = clamp(player.stats[key] + value);
  });
}

function addStoryLog(title, body) {
  player.logs.unshift({ title, body });
  if (player.logs.length > 50) player.logs.pop();
}

function addIntroStory() {
  const intro = {
    humanities: "인문대 복도를 걸으면 종이 냄새와 오래된 공기가 느껴진다. 조용한데 이상하게 많은 이야기가 숨어 있다.",
    social: "사회과학대에서는 사람을 읽는 일이 곧 생존 기술처럼 느껴진다. 표정과 말투, 공기까지 자꾸 신경 쓰인다.",
    business: "경영대 로비에는 늘 바쁘게 움직이는 사람들이 있다. 여기서는 가만히 있어도 누군가 준비 중인 것처럼 보인다.",
    engineering: "공대 복도는 늘 프로젝트와 피로와 커피 냄새로 가득하다. 밤샘도 실력의 일부처럼 취급된다.",
    science: "자연과학대는 조용해 보이지만 안쪽에서는 늘 실험과 고민이 반복된다.",
    arts: "예술대는 감정과 마감이 같이 움직인다. 아름답고 피곤하고, 그래서 기억에 오래 남는다.",
    theology: "신학대학 건물 앞 공기는 묘하게 고요하다. 사람과 삶을 오래 바라보게 되는 곳이다.",
    education: "사범대는 차분하면서도 단단하다. 누군가를 가르칠 사람이 되기 전에 자신부터 오래 다듬게 된다."
  };
  addStoryLog(
    "새내기의 첫 장면",
    `${player.profile.name}는 ${player.profile.collegeLabel} ${player.profile.majorLabel}의 학생이 되었다.\n${intro[player.profile.collegeKey] || "대학생활은 생각보다 금방 시작되었다."}`
  );
}

function getTurnFlavorText() {
  return sample(TURN_FLAVOR[player.progress.turnType] || ["이번 달에는 무엇을 할까?"]);
}

function getActionPool() {
  let pool = ACTIONS_BY_GRADE[player.progress.currentGrade] || [];

  if (player.profile.gender !== "male") {
    pool = pool.filter(a => a.id !== "militaryThink");
  }

  if (player.progress.turnType === "midterm" || player.progress.turnType === "final") {
    pool = pool.filter(a => !["toeic", "contest", "internship", "travel", "jobSearch"].includes(a.id));
    const testSpecials = [
      { id: "cram", text: "벼락치기한다 ☕", effect: { stress: 12, gradePoint: 20 } },
      { id: "borrowNotes", text: "필기를 빌린다 📝", effect: { stress: 5, gradePoint: 11, relationship: 4 } },
      { id: "guess", text: "감으로 찍는다 🎯", effect: { stress: 6, gradePoint: "RANDOM_LARGE" } },
      { id: "manageCondition", text: "컨디션 관리 😵‍💫", effect: { stress: -8, gradePoint: -4 } }
    ];
    pool = [...pool, ...testSpecials];
  }

  // contextual sleep rename
  pool = pool.map(a => {
    if (a.id !== "sleep") return a;
    const cloned = { ...a };
    if (player.progress.turnType === "vacation") cloned.text = "늦잠 잔다 😪";
    else if (player.progress.turnType === "semester_start") cloned.text = "공강처럼 날려버린다 🛌";
    else if (player.stats.stress >= 70) cloned.text = "기절하듯 잔다 😵";
    else cloned.text = "잠잔다 😪";
    return cloned;
  });

  return shuffle(pool).slice(0, 5);
}

function openTurnScene() {
  const choices = getActionPool();
  renderMainScene(
    `${player.progress.currentGrade}학년 ${TURN_FLOW[player.progress.currentMonthIndex].label}`,
    `${getTurnFlavorText()}\n\n이번 달에는 무엇을 할까?`,
    choices.map(choice => ({
      text: choice.text,
      onClick: () => handleAction(choice)
    }))
  );
}

function handleAction(action) {
  applyEffect(action.effect);
  addStoryLog(getActionTitle(action.id), getActionStory(action.id, action.text));

  if (action.id === "sleep") {
    player.state.lateChance = 0.7;
  } else {
  else {
    player.state.lateChance = Math.max(0, player.state.lateChance - 0.2);
  }

  if (action.id === "date" || action.id === "confession" || player.state.dating) openOverlay("love");
  else openOverlay("none");

  if (action.id === "militaryThink" && player.profile.gender === "male") {
    openOverlay("military");
    openPopupEvent({
      title: "입대 이야기를 더는 피할 수 없다",
      description: "주변 친구들 사이에서도 군대 이야기가 자연스럽게 나온다. 미뤄왔던 현실이 점점 가까워진다.",
      choices: CHOICE_TEMPLATES.military
    });
    return;
  }

  if (action.id === "confession" && player.stats.love >= 55) {
    openOverlay("love");
    openPopupEvent({
      title: "이제는 말해야 할 것 같다",
      description: "계속 마음에 두고 있던 사람이 있다. 지금 말하면 달라질 수도 있고, 아무 말도 하지 않으면 계속 그대로일 수도 있다.",
      choices: CHOICE_TEMPLATES.confession
    });
    return;
  }

  updateRelationshipState();
  updateWarningsAndAchievements();

  const randomEvent = getRandomEvent();
  if (randomEvent) {
    if (randomEvent.category === "love" || player.state.dating) openOverlay("love");
    else if (randomEvent.id.includes("military")) openOverlay("military");
    else openOverlay("none");
    openPopupEvent(randomEvent);
    return;
  }

  completeTurn();
}

function openPopupEvent(event) {
  addStoryLog(`이벤트: ${event.title}`, event.description);
  const choices = (event.choices || CHOICE_TEMPLATES[event.templateKey] || []).slice(0, 4).map(choice => ({
    text: choice.text,
    onClick: () => {
      closeModal();
      handleEventChoice(choice);
    }
  }));
  renderModal(event.title, event.description, choices);
  renderLog();
}

function handleEventChoice(choice) {
  applyEffect(choice.effect || {});
  addStoryLog(`선택: ${choice.text}`, `${player.profile.name}는 "${choice.text}" 쪽으로 마음을 기울였다. 순간의 선택처럼 보여도 대학 생활은 이런 작은 결정을 꽤 오래 기억한다.`);

  if (choice.specialResult === "ENTER_MILITARY") {
    player.state.military = true;
    addStoryLog("특수 루트 진입", "입대는 대학 생활의 시간을 잠시 다른 방향으로 꺾어놓았다. 주변의 속도와 자신의 시간이 어긋나는 감각이 현실이 되었다.");
    player.progress.currentTurn += 2;
    openOverlay("military");
  }
  if (choice.specialResult === "GRAD_ROUTE") {
    player.state.graduateRoute = true;
  }

  updateRelationshipState();
  updateWarningsAndAchievements();
  completeTurn();
}

function getRandomEvent() {
  // late wake event boost after sleep
  if (player.state.lateChance > 0 && Math.random() < player.state.lateChance) {
    player.state.lateChance = 0;
    return {
      title: "늦잠을 잤다",
      description: "눈을 떴는데 이미 시간은 돌이킬 수 없는 지점까지 와 있었다. 오늘을 살릴지, 포기할지 결정해야 한다.",
      choices: CHOICE_TEMPLATES.oversleep,
      category: "life"
    };
  }

  if (Math.random() > 0.3) return null;

  const majorEvents = buildMajorEvents(player.profile.majorKey);
  const pool = [...EVENT_POOL.filter(eventMatches), ...majorEvents];
  return pool.length ? sample(pool) : null;
}

function eventMatches(event) {
  if (event.grades && !event.grades.includes(player.progress.currentGrade)) return false;
  if (event.turnTypes && !event.turnTypes.includes(player.progress.turnType)) return false;
  if (event.conditions?.gender && event.conditions.gender !== player.profile.gender) return false;
  if (event.conditions?.minLove && player.stats.love < event.conditions.minLove) return false;
  if (event.conditions?.dating && !player.state.dating) return false;
  if (event.conditions?.minOtaku && player.stats.otaku < event.conditions.minOtaku) return false;
  if (event.conditions?.minGradePoint && player.stats.gradePoint < event.conditions.minGradePoint) return false;
  return true;
}

function buildMajorEvents(majorKey) {
  const eventMap = {
    computer: [{
      title: "해커톤 모집 공지가 떴다",
      description: "밤샘은 확정이지만 포트폴리오에 크게 남을 수 있다.",
      category: "career",
      choices: [
        { text: "밤샘 각오하고 참가한다 💻", effect: { career: 16, stress: 10, gradePoint: 2 } },
        { text: "친구랑 팀을 짠다 🤝", effect: { career: 12, relationship: 7, stress: 7 } },
        { text: "구경만 한다 👀", effect: { career: 4, stress: -1 } },
        { text: "체력 이슈로 포기한다 😵", effect: { stress: -4, career: -3 } }
      ]
    }],
    businessAdmin: [{
      title: "케이스 경진대회 제안이 들어왔다",
      description: "경영대 로비에서 선배가 같이 팀을 하자고 한다.",
      category: "career",
      choices: [
        { text: "바로 합류한다 📈", effect: { career: 12, relationship: 5, stress: 6 } },
        { text: "자료 조사만 맡는다 📚", effect: { career: 7, stress: 3, gradePoint: 2 } },
        { text: "발표 맡고 존재감을 챙긴다 🎤", effect: { career: 10, relationship: 8, stress: 7, love: 2 } },
        { text: "이번엔 거절한다 🙅", effect: { stress: -3, career: -2 } }
      ]
    }],
    psychology: [{
      title: "친구가 고민 상담을 요청했다",
      description: "대충 들을 수도 있지만, 진지하게 들어주면 관계가 달라질지도 모른다.",
      category: "relationship",
      choices: [
        { text: "진지하게 들어준다 🫂", effect: { relationship: 10, love: 3, stress: 2 } },
        { text: "현실적인 조언을 해준다 🧠", effect: { relationship: 7, career: 2 } },
        { text: "일단 위로만 해준다 🤍", effect: { relationship: 6, love: 4 } },
        { text: "내가 더 힘들다며 피한다 🫥", effect: { relationship: -6, stress: -1 } }
      ]
    }],
    theology: [{
      title: "수련회 제안이 들어왔다",
      description: "마음을 다잡을 시간일까, 아니면 쉬어갈 시간일까.",
      category: "special",
      choices: [
        { text: "수련회에 참여한다 ⛪", effect: { stress: -12, relationship: 8, love: 2 } },
        { text: "봉사 스태프로 돕는다 🤲", effect: { relationship: 10, career: 2, stress: -4 } },
        { text: "혼자 조용히 쉰다 🌿", effect: { stress: -10, gradePoint: 2 } },
        { text: "아무것도 하지 않는다 😶", effect: { stress: -3, relationship: -2 } }
      ]
    }],
    film: [{
      title: "단편 영화 촬영 제안이 들어왔다",
      description: "밤샘 촬영은 힘들겠지만, 끝나고 나면 분명 남는 게 있을 것 같다.",
      category: "career",
      choices: [
        { text: "주도적으로 참여한다 🎬", effect: { career: 12, relationship: 7, stress: 8 } },
        { text: "스태프로만 돕는다 🎥", effect: { relationship: 5, career: 6, stress: 4 } },
        { text: "아이디어만 보탠다 💡", effect: { career: 4, stress: 1 } },
        { text: "이번엔 패스한다 🙃", effect: { stress: -3, career: -2 } }
      ]
    }],
    visualDesign: [{
      title: "포트폴리오 마감이 다가온다",
      description: "수정에 수정을 거듭하다 보니 새벽이 되어버렸다.",
      category: "career",
      choices: [
        { text: "끝장을 본다 🎨", effect: { career: 14, stress: 12, love: -2 } },
        { text: "피드백을 받아 수정한다 🗂️", effect: { career: 10, relationship: 5, stress: 6 } },
        { text: "지금 버전으로 제출한다 ✅", effect: { career: 7, stress: 3 } },
        { text: "마감 직전까지 미룬다 😵‍💫", effect: { career: 2, stress: 9 } }
      ]
    }]
  };
  return eventMap[majorKey] || [];
}

function applyEffect(effect) {
  Object.entries(effect).forEach(([key, value]) => {
    const resolved = resolveRandomRange(value);
    if (player.stats[key] !== undefined) {
      player.stats[key] = clamp(player.stats[key] + resolved);
    }
  });
}

function getActionTitle(actionId) {
  const map = {
    study: "공부했다",
    play: "놀았다",
    sleep: "잔다는 선택을 했다",
    club: "동아리방으로 향했다",
    friends: "친구를 만났다",
    partTime: "알바를 했다",
    otaku: "덕질에 몰입했다",
    teamProject: "팀플을 붙들었다",
    toeic: "토익 책을 폈다",
    confession: "마음을 들여다봤다",
    militaryThink: "입대를 고민했다",
    contest: "공모전에 집중했다",
    internship: "인턴 지원서를 다시 열었다",
    certificate: "자격증 공부를 했다",
    date: "데이트를 했다",
    interview: "면접을 상상했다",
    jobSearch: "취업 준비를 했다",
    graduatePrep: "대학원을 고민했다",
    travel: "잠시 학교 밖으로 나갔다",
    cram: "벼락치기를 시작했다",
    borrowNotes: "필기를 빌렸다",
    guess: "운명에 맡겼다",
    manageCondition: "컨디션부터 챙겼다"
  };
  return map[actionId] || "이번 달을 보냈다";
}

function getActionStory(actionId, actionText) {
  const dept = player.profile.majorKey;
  const deptStory = {
    computer: {
      study: "에러를 잡고 개념을 다시 훑는 일은 지루하고 피곤했지만, 어느 순간 머릿속에서 연결되는 쾌감이 있었다.",
      internship: "저장소와 프로젝트 파일을 다시 열었다. 정리되지 않은 코드들 사이에서도 지금까지 버텨온 시간이 보였다."
    },
    film: {
      contest: "아이디어를 장면으로 바꾸는 과정은 어렵지만 묘하게 짜릿하다. 이 학과 사람들은 결국 머릿속에서 먼저 영화를 찍는다."
    },
    psychology: {
      friends: "심리학과라고 해서 남의 마음을 다 아는 건 아니지만, 적어도 예전보다 더 오래 들어주게 되긴 했다."
    },
    theology: {
      sleep: "잠깐 멈추는 일이 꼭 나쁜 것만은 아니라는 걸 이 학과는 묘하게 자꾸 떠올리게 만든다."
    },
    visualDesign: {
      study: "시안을 몇 번이고 뒤집어 보며 색과 간격을 다시 맞췄다. 디자인과의 '조금만 더'는 거의 저주에 가깝다."
    }
  };

  const general = {
    study: "하기 싫다는 마음과 해내야 한다는 마음이 부딪혔지만, 오늘은 도망치지 않기로 했다.",
    play: "잠시라도 숨을 돌리기로 했다. 대학 생활은 생각보다 길고, 사람은 계속 긴장만 한 채로 버틸 수 없다.",
    sleep: "모든 걸 잠시 내려놓고 눈을 감았다. 잠은 많은 문제를 해결해주지 않지만, 적어도 살아갈 힘은 남겨준다.",
    club: "동아리방의 어수선한 분위기 속으로 들어갔다. 사람들 사이를 오가며 웃고 떠드는 동안 학교가 조금 덜 낯설게 느껴졌다.",
    friends: "친구를 만나 사소한 이야기를 나눴다. 별것 아닌 대화 같았지만 그런 시간이 대학 생활을 버티게 만든다.",
    partTime: "돈은 있어야 하고 시간은 없고 몸은 피곤하다. 대학생의 알바는 늘 그런 종류의 선택이다.",
    otaku: "한 편만 볼 생각이었는데 어느새 시간이 너무 많이 흘러버렸다. 이상하게도 이런 밤이 지나고 나면 조금은 살 것 같기도 하다.",
    teamProject: "조별과제 채팅방을 열어보며 한숨을 쉬었다. 대학생의 인간관계는 대개 이런 식으로 단련된다.",
    toeic: "미래에 대한 막연한 불안을 점수와 표로 바꾸어보려 했다. 마음은 답답했지만 이것도 준비라고 믿고 싶었다.",
    confession: "말하면 달라질 수도 있고, 아무 말도 하지 않으면 영영 그대로일 수도 있었다.",
    militaryThink: "언젠가는 결론을 내려야 하는 문제였고, 그 시기가 생각보다 빨리 다가오고 있었다.",
    contest: "잘될지 아닐지는 모르지만, 이 시도 하나가 자신을 조금 더 앞으로 밀어줄 것 같았다.",
    internship: "아직은 부족해 보여도, 지금이 아니면 시작조차 못 할 것 같았다.",
    certificate: "자격증 공부는 재미보다 불안이 더 크지만, 그래도 미래를 붙잡는 손잡이처럼 느껴진다.",
    date: "학교 밖으로 잠깐 걸어나온 시간은 의외로 오래 기억에 남는다. 사랑은 대단한 사건보다 작은 장면으로 쌓이는지도 모른다.",
    interview: "예상 질문을 되뇌며 표정과 목소리 톤을 연습했다. 준비된 척하는 일도 준비의 일부였다.",
    jobSearch: "누군가는 벌써 어딘가로 가고 있다는 사실이 자꾸 마음을 흔들었다.",
    graduatePrep: "공부를 더 한다는 건 낭만 같기도 하고, 더 오래 버텨야 한다는 압박 같기도 했다.",
    travel: "학교를 잠시 떠나 다른 풍경 속에 몸을 두는 것만으로도 마음이 조금 가벼워졌다.",
    cram: "책상 위에는 에너지 음료와 절망과 프린트물이 함께 놓였다. 시험기간의 정직한 풍경이다.",
    borrowNotes: "친구의 정리 능력을 존경하게 되는 순간이 있다. 보통 시험 며칠 전이다.",
    guess: "실력보다 운에 기대는 순간 사람은 이상하게 겸손해진다.",
    manageCondition: "지금 필요한 건 마지막 한 시간의 공부보다 멀쩡한 정신일 수도 있다."
  };

  return deptStory?.[dept]?.[actionId] || general[actionId] || `${actionText}를 선택했다. 대학 생활은 이런 사소한 선택들의 누적으로 이상하게 사람을 바꿔놓는다.`;
}

function updateRelationshipState() {
  const love = player.stats.love;
  player.state.some = love >= 40 && love < 70;
  player.state.dating = love >= 70;
  player.state.conflict = player.state.dating && player.stats.stress >= 75;
  player.state.brokenUp = love <= 5;
}

function updateWarningsAndAchievements() {
  player.state.pinnedWarning = "";
  const gpa = Number(convertGradeToDisplay(player.stats.gradePoint));

  if (gpa <= 1.5) {
    player.state.warningCount += 1;
    player.state.pinnedWarning = "❗ 학사경고 위험. 지금부터는 진짜로 학점을 복구해야 한다.";
  }
  if (player.stats.stress >= 65 && !player.state.pinnedWarning) {
    player.state.pinnedWarning = "⚠ 스트레스 경고선 진입. 이쯤 되면 쉬는 것도 계획해야 한다.";
  }
  if (player.stats.stress >= 100) {
    player.state.burnoutCount += 1;
    player.state.pinnedWarning = "⚠ 번아웃 임계치 도달. 이제는 '할 수 있다'보다 '살아남는다'가 중요하다.";
  }

  if (player.stats.love >= 70) unlockAchievement("캠퍼스 커플");
  if (player.stats.otaku >= 70) unlockAchievement("깊어진 덕심");
  if (player.stats.career >= 55) unlockAchievement("스펙의 맛");
  if (gpa >= 4.0) unlockAchievement("성적 장인");
  if (player.stats.money >= 50) unlockAchievement("통장 숨통");
}

function unlockAchievement(name) {
  if (!player.achievements.includes(name)) {
    player.achievements.push(name);
    saveAchievement(name);
  }
}

function completeTurn() {
  const immediate = checkImmediateEnding();
  if (immediate) {
    renderAll();
    renderEnding(immediate);
    return;
  }

  const oldGrade = player.progress.currentGrade;
  player.progress.currentTurn += 1;
  syncTurn();

  if (player.progress.currentTurn > player.progress.totalTurns) {
    renderAll();
    renderEnding(checkFinalEnding());
    return;
  }

  if (player.progress.currentGrade !== oldGrade) {
    openYearReportPopup(oldGrade);
  }

  saveGameToSlot(player.profile.slot);
  openTurnScene();
  renderAll();
}

function openYearReportPopup(gradeFinished) {
  const gpa = convertGradeToDisplay(player.stats.gradePoint);
  const summary = [
    `📚 학점: ${gpa} / 4.5`,
    `😵 스트레스: ${player.stats.stress}`,
    `🫂 인간관계: ${player.stats.relationship}`,
    `💼 취업역량: ${player.stats.career}`,
    `💖 덕질: ${player.stats.otaku}`,
    `💘 연애: ${player.stats.love}`,
    `💸 금전: ${player.stats.money}`
  ].join("\n");

  let comment = "어떻게든 지나갔다. 대학생의 1년은 늘 체감보다 빨랐다.";
  if (player.stats.gradePoint >= 78) comment = "성적은 생각보다 괜찮았다. 문제는 다음 학기도 있다는 점이다.";
  if (player.stats.stress >= 75) comment = "버티긴 했지만, 몸과 마음이 동시에 피곤해 보인다.";
  if (player.stats.love >= 70) comment = "연애는 굴러가고 있지만, 그만큼 신경 쓸 것도 늘었다.";

  renderModal(
    `📄 ${gradeFinished}학년 성적표`,
    `${summary}\n\n총평: ${comment}`,
    [{ text: "다음 학년으로 간다 ➡️", onClick: () => { closeModal(); flashBanner(`${player.progress.currentGrade}학년 시작`); } }]
  );
}

function openOverlayForCurrentState() {
  if (player.state.military) openOverlay("military");
  else if (player.state.dating || player.state.some) openOverlay("love");
  else openOverlay("none");
}
