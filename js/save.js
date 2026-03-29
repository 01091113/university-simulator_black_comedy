function getSaveKey(slot) { return `uni_sim_save_${slot}`; }
function getEndingsKey() { return "uni_sim_endings"; }
function getAchievementsKey() { return "uni_sim_achievements"; }

function saveGameToSlot(slot) {
  player.profile.slot = slot;
  localStorage.setItem(getSaveKey(slot), JSON.stringify(player));
}
function loadGameFromSlot(slot) {
  const raw = localStorage.getItem(getSaveKey(slot));
  if (!raw) return null;
  try { return JSON.parse(raw); } catch (e) { return null; }
}
function getUnlockedEndings() {
  try { return JSON.parse(localStorage.getItem(getEndingsKey()) || "[]"); } catch (e) { return []; }
}
function saveUnlockedEnding(key) {
  const list = getUnlockedEndings();
  if (!list.includes(key)) {
    list.push(key);
    localStorage.setItem(getEndingsKey(), JSON.stringify(list));
  }
}
function getSavedAchievements() {
  try { return JSON.parse(localStorage.getItem(getAchievementsKey()) || "[]"); } catch (e) { return []; }
}
function saveAchievement(name) {
  const list = getSavedAchievements();
  if (!list.includes(name)) {
    list.push(name);
    localStorage.setItem(getAchievementsKey(), JSON.stringify(list));
  }
}
