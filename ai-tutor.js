// Adds the tutor chat. Include on any page: <script src="ai-tutor.js"></script>
(() => {
  const style = document.createElement("style");
  style.textContent = `
    .tutor{border:1px solid #8b7cf6;border-radius:14px;padding:16px;margin:24px 0;background:#15132a;color:#f1efff}
    .tutor h2{margin:0 0 6px}
    .tutor-log{max-height:360px;overflow-y:auto;margin:12px 0;display:flex;flex-direction:column;gap:8px}
    .tutor-log div{padding:10px 12px;border-radius:10px;white-space:pre-wrap;overflow-wrap:anywhere;background:#26224a;max-width:90%}
    .tutor-log .you{align-self:flex-end;background:#4c3fb5}
    .tutor form{display:flex;gap:8px}
    .tutor input{flex:1;min-width:0;padding:11px;border-radius:8px;border:1px solid #8b7cf6;background:#0b0a16;color:inherit;font:inherit}
    .tutor button{padding:11px 16px;border:0;border-radius:8px;background:#8b7cf6;color:#0b0a16;font:inherit;font-weight:700}
    .tutor button:disabled{opacity:.5}`;
  document.head.appendChild(style);

  const box = document.createElement("div");
  box.className = "tutor";
  box.innerHTML = `
    <h2>AI Learning Assistant</h2>
    <p>Ask about any cybersecurity topic. AI can be wrong, and you shouldn't type private information.</p>
    <div class="tutor-log" aria-live="polite"></div>
    <form>
      <input aria-label="Your question" placeholder="e.g. What is the CIA triad?" maxlength="1000" required>
      <button type="submit">Ask</button>
    </form>`;

  // Replaces the "under development" banner on the home page; other pages get it at the end.
  const section = document.getElementById("assistant");
  if (section) section.replaceChildren(box);
  else (document.querySelector(".main-content") || document.body).appendChild(box);

  const log = box.querySelector(".tutor-log");
  const form = box.querySelector("form");
  const input = box.querySelector("input");
  const button = box.querySelector("button");
  const history = [];

  function show(text, who) {
    const bubble = document.createElement("div");
    bubble.textContent = text;
    if (who) bubble.className = who;
    log.appendChild(bubble);
    log.scrollTop = log.scrollHeight;
    return bubble;
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question || button.disabled) return;
    show(question, "you");
    history.push({ role: "user", text: question });
    input.value = "";
    button.disabled = true;
    const answer = show("Thinking...");
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-8), lesson: document.querySelector("h1")?.textContent })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      answer.textContent = data.text;
      history.push({ role: "model", text: data.text });
    } catch (error) {
      answer.textContent = error.message || "Something went wrong. Try again.";
      history.pop();
      input.value = question;
    } finally {
      button.disabled = false;
      log.scrollTop = log.scrollHeight;
    }
  });
})();
