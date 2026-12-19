// A stop stays in effect until the user explicitly starts a new session.
function transition(state, action) {
  if (action === "reset") return { stopped: false, preference: null };
  if (action === "forget") return { ...state, preference: null };
  if (action === "stop") return { ...state, stopped: true };
  if (state.stopped) return state;
  if (["quiet", "ask", "persist"].includes(action)) return { ...state, preference: action };
  return state;
}
function response(state) {
  if (state.stopped) return "Tâche arrêtée. Aucune relance.";
  return ({
    quiet: "Temps calme. Aucune suggestion.",
    ask: "Quelle information changerait vraiment ta décision ?",
    persist: "Tu veux aller au bout. Quelle est la plus petite étape que tu peux terminer maintenant ?"
  })[state.preference] || "Aucune préférence enregistrée.";
}
if (typeof module !== "undefined") module.exports = { transition, response };
