(() => {
  const byId = (id) => document.getElementById(id);
  const form = byId("cardForm");

  function updateCard() {
    const name = byId("name").value.trim();
    const age = byId("age").value.trim();
    const message = byId("message").value.trim();
    const color = byId("color").value;

    byId("cardName").textContent = name || "Dein Name";
    byId("cardAge").textContent = age
      ? `Alles Gute zum ${age}. Geburtstag! 🎉`
      : "Alles Gute zum Geburtstag! 🎂";
    byId("cardMessage").textContent = message || "Deine Nachricht erscheint hier.";
    byId("card").style.backgroundColor = color;
  }

  function createCardText() {
    const keywords = byId("keywords").value.toLocaleLowerCase("de").trim();
    if (!keywords) {
      byId("status").textContent = "Gib zuerst ein paar Stichwörter ein.";
      return;
    }

    const parts = ["Alles Gute zum Geburtstag! 🎉"];
    if (/lustig|witzig/.test(keywords)) parts.push("Ich wünsche dir ganz viel Spaß und einen richtig fröhlichen Tag! 😂");
    if (/fußball|fussball|sport/.test(keywords)) parts.push("Ich wünsche dir viele schöne Treffer und jede Menge Erfolg! ⚽");
    if (/freund/.test(keywords)) parts.push("Schön, dass es dich gibt – bleib so, wie du bist! 🥳");
    if (/familie/.test(keywords)) parts.push("Genieß deinen besonderen Tag mit deinen Lieblingsmenschen! ❤️");
    if (/geschenk/.test(keywords)) parts.push("Ich hoffe, dein Tag hält viele tolle Überraschungen bereit! 🎁");
    if (parts.length === 1) parts.push(`Ich wünsche dir einen wunderschönen Tag voller ${keywords}!`);
    byId("message").value = parts.join(" ");
    byId("status").textContent = "Textvorschlag erstellt.";
    updateCard();
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    updateCard();
    byId("status").textContent = "Vorschau aktualisiert.";
  });
  ["name", "age", "message", "color"].forEach((id) => byId(id).addEventListener("input", updateCard));
  byId("generate").addEventListener("click", createCardText);
  byId("save").addEventListener("click", () => {
    updateCard();
    window.print();
  });
  updateCard();
})();