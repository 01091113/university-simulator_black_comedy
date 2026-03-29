function showScreen(id) {
  document.querySelectorAll(".screen").forEach(el => el.classList.remove("active"));
  const target = document.getElementById(id);
  if (target) target.classList.add("active");
}

function applyTheme(themeKey) {
  document.body.setAttribute("data-theme", themeKey);
}
function openOverlay(mode) {
  if (mode === "love" || mode === "military") document.body.setAttribute("data-overlay", mode);
  else document.body.removeAttribute("data-overlay");
}

function populateThemeOptions() {
  const select = document.getElementById("player-theme");
  const strip = document.getElementById("theme-strip");
  select.innerHTML = "";
  strip.innerHTML = "";
  Object.entries(THEMES).forEach(([key, meta]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = meta.label;
    select.appendChild(option);

    const chip = document.createElement("span");
    chip.className = "theme-chip";
    chip.textContent = meta.label.replace("파스텔 ", "");
    chip.style.background = meta.chip;
    if (key === "pastel-lemon") chip.style.color = "#403210";
    strip.appendChild(chip);
  });
}

function populateCollegeOptions() {
  const select = document.getElementById("player-college");
  select.innerHTML = "";
  getCollegeEntries().forEach(([key, value]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = value.name;
    select.appendChild(option);
  });
}

function populateMajorOptions(collegeKey) {
  const select = document.getElementById("player-major");
  select.innerHTML = "";
  getMajorEntries(collegeKey).forEach(([key, value]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = value.name;
    select.appendChild(option);
  });
  updateMajorInfoBox();
}

function updateMajorInfoBox() {
  const collegeKey = document.getElementById("player-college").value;
  const majorKey = document.getElementById("player-major").value;
  const box = document.getElementById("major-info-box");
  const major = getMajorData(collegeKey, majorKey);
  if (!major) {
    box.textContent = "선택한 학과의 특징과 보정치가 여기에 표시됩니다.";
    return;
  }
  const bonusText = Object.entries(major.bonus).map(([k, v]) => `${translateStatKey(k)} ${v >= 0 ? "+" : ""}${v}`).join(" / ");
  box.innerHTML = `<strong>${major.name}</strong><br>${major.description}<br><br><strong>기본 보정:</strong> ${bonusText}`;
}

function createProgressBar(value) {
  const safe = clamp(value, 0, 100);
  return `
    <div class="progress-line">
      <span>0</span>
      <div class="progress-track">
        <div class="progress-fill" style="width:${safe}%;"></div>
        <div class="progress-dot" style="left:${safe}%;"></div>
      </div>
      <span>100</span>
    </div>
  `;
}

function renderTopBar() {
  document.getElementById("profile-line").textContent =
    `${player.profile.name} / ${getGenderText(player.profile.gender)} / ${player.profile.collegeLabel} ${player.profile.majorLabel}`;
  document.getElementById("grade-pill").textContent = `${player.progress.currentGrade}학년`;
  document.getElementById("turn-pill").textContent = `${Math.min(player.progress.currentTurn, player.progress.totalTurns)} / ${player.progress.totalTurns}턴`;
  document.getElementById("month-pill").textContent = TURN_FLOW[player.progress.currentMonthIndex].label;
  document.getElementById("slot-pill").textContent = player.profile.slot.replace("slot", "슬롯 ");
}

function renderStatus() {
  document.getElementById("status-title").textContent = `${player.profile.name}의 상태`;

  const gpa = Number(convertGradeToDisplay(player.stats.gradePoint));
  const gradeCls = gpa >= 4.0 ? "grade-strong" : "";
  const cards = [
    { label:"스트레스 😵", value: player.stats.stress, bar: true },
    { label:"학점 📚", value: `${gpa} / 4.5`, cls: gradeCls },
    { label:"인간관계 🫂", value: player.stats.relationship },
    { label:"취업역량 💼", value: player.stats.career },
    { label:"덕질 농도 💖", value: player.stats.otaku, bar: true },
    { label:"연애 수치 💘", value: player.stats.love, bar: true },
    { label:"금전 💸", value: player.stats.money }
  ];
  const box = document.getElementById("status-list");
  box.innerHTML = cards.map(card => `
    <div class="status-card">
      <div class="status-head">
        <span class="status-label">${card.label}</span>
        <span class="status-value ${card.cls || ""}">${card.value}</span>
      </div>
      ${card.bar ? createProgressBar(Number(card.value)) : ""}
    </div>
  `).join("");

  const stressState = getStressState(player.stats.stress);
  const badges = [`<span class="badge ${stressState.cls}">${stressState.text}</span>`];
  if (player.state.some) badges.push(`<span class="badge love">썸 👀</span>`);
  if (player.state.dating) badges.push(`<span class="badge love">연애중 💞</span>`);
  if (player.state.conflict) badges.push(`<span class="badge warning">갈등중 😵‍💫</span>`);
  if (player.state.military) badges.push(`<span class="badge special">군복무중 🪖</span>`);
  if (player.state.graduateRoute) badges.push(`<span class="badge special">대학원 제안 ☕</span>`);
  document.getElementById("state-badges").innerHTML = badges.join("");

  const warnings = [];
  if (gpa <= 1.5) warnings.push("❗ 학사경고 위험. 이제부터는 진짜로 공부를 해야 한다.");
  if (player.stats.stress >= 70) warnings.push("⚠ 스트레스가 상당히 높다. 이쯤 되면 쉬는 것도 능력이다.");
  if (player.state.burnoutCount >= 2) warnings.push("⚠ 번아웃 직전. 지금은 버티는 것보다 회복이 먼저다.");
  document.getElementById("warning-box").innerHTML = warnings.length
    ? warnings.map(t => `<div class="warning-card">${t}</div>`).join("")
    : `<span class="badge">현재 큰 경고 없음</span>`;

  const achievements = [...new Set([...player.achievements, ...getSavedAchievements()])];
  document.getElementById("achievement-box").innerHTML = achievements.length
    ? achievements.map(a => `<span class="badge achievement">${a}</span>`).join("")
    : `<span class="badge">아직 해금된 업적 없음</span>`;
}

function renderMainScene(title, desc, choices) {
  const panel = document.getElementById("event-panel");
  panel.classList.remove("fade-change");
  void panel.offsetWidth;
  panel.classList.add("fade-change");

  document.getElementById("event-title").textContent = title;
  document.getElementById("event-description").textContent = desc;

  const box = document.getElementById("choice-buttons");
  box.innerHTML = "";
  choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choice.text;
    btn.addEventListener("click", choice.onClick);
    box.appendChild(btn);
  });
}

function renderLog() {
  document.getElementById("log-warning-pin").innerHTML =
    player.state.pinnedWarning ? `<div class="warning-card">${player.state.pinnedWarning}</div>` : "";
  const box = document.getElementById("story-log");
  box.innerHTML = player.logs.map(item => `
    <div class="log-card">
      <div class="log-title"><span class="log-dot"></span>${item.title}</div>
      <div class="log-body">${item.body}</div>
    </div>
  `).join("");
}

function renderGallery() {
  const unlocked = getUnlockedEndings();
  const box = document.getElementById("gallery-list");
  box.innerHTML = Object.entries(ENDINGS).map(([key, value]) => {
    const open = unlocked.includes(key);
    return `<div class="gallery-item ${open ? "" : "locked"}"><strong>${open ? value.title : "??? 잠김"}</strong><br>${open ? value.variants[0] : "아직 해금하지 못한 엔딩이다."}</div>`;
  }).join("");
}

function renderAll() {
  applyTheme(player.profile.theme);
  renderTopBar();
  renderStatus();
  renderLog();
}

function flashBanner(text) {
  const el = document.getElementById("flash-banner");
  el.textContent = text;
  el.classList.remove("hidden");
  setTimeout(() => el.classList.add("hidden"), 1300);
}

function renderModal(title, desc, choices) {
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-description").textContent = desc;
  const box = document.getElementById("modal-choices");
  box.innerHTML = "";
  choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choice.text;
    btn.addEventListener("click", choice.onClick);
    box.appendChild(btn);
  });
  document.getElementById("modal-backdrop").classList.remove("hidden");
}
function closeModal() {
  document.getElementById("modal-backdrop").classList.add("hidden");
}
