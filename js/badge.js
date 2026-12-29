import { getSavedBooks } from "./storage.js";

// shows how many books are saved
export function updateBadge() {
  const count = getSavedBooks().length;
  const badge = document.querySelector("#list-count");
  badge.textContent = count;
  badge.hidden = count === 0;
}

updateBadge();