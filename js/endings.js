function checkImmediateEnding() {
  const displayGrade = Number(convertGradeToDisplay(player.stats.gradePoint));
  if (displayGrade <= 0.5) return "expelled";
  if (player.state.burnoutCount >= 3) return "burnout";
  return null;
}

function checkFinalEnding() {
  if (player.progress.currentTurn <= player.progress.totalTurns) return null;
  if (player.stats.otaku >= 100 && player.stats.relationship <= 30 && player.stats.stress <= 15) return "otaku";
  if (player.stats.love >= 100) return "marriage";
  if (player.state.graduateRoute && player.stats.gradePoint >= 82) return "graduateSchool";
  if (player.stats.career >= 90) return "earlyEmployment";
  if (player.stats.career >= 70) return "employment";
  if (player.stats.gradePoint >= 50) return "graduate";
  return "unemployed";
}

function renderEnding(endingKey) {
  const ending = ENDINGS[endingKey];
  if (!ending) return;
  player.progress.gameEnded = true;
  saveUnlockedEnding(endingKey);
  openOverlay("none");
  renderModal(
    ending.title,
    sample(ending.variants) + "\n\n이 엔딩은 엔딩 갤러리에 기록되었다.",
    [{ text: "처음 화면으로 돌아가기", onClick: () => { closeModal(); backToStart(); } }]
  );
  renderGallery();
}
