// Practice data: add a new object here to add a new scenario.
// Each answer is [text, isCorrect].
const scenarios = [
  {
    title: "Urgent account email",
    from: "support@example-security.test",
    subject: "Urgent Account Verification",
    body: "Hello Customer,\nWe noticed unusual activity on your account. Verify immediately to avoid temporary restrictions.\nSecurity Support Team",
    answers: [
      ["It creates urgency and pressure", true],
      ["It threatens account restrictions", true],
      ["It uses a generic greeting (a weak clue)", true],
      ["It is safe because it sounds professional", false]
    ],
    lesson: "Do not use the message's link. Open the service yourself and check."
  },
  {
    title: "Money sent by mistake",
    from: "+254 700 000 000 (a personal number)",
    subject: "SMS",
    body: "Confirmed. You have received Ksh 4,500.\nSorry, I sent it by mistake. Please send it back now, my child is in hospital.",
    answers: [
      ["A payment notice came from a personal number", true],
      ["It uses an emotional story to rush you", true],
      ["Send the money first, then check your balance", false],
      ["Check your real balance and statement before doing anything", true]
    ],
    lesson: "Forward the number or message to 333. For a real wrong payment, use the official reversal process."
  },
  {
    title: "Class representative needs help",
    from: "Class Rep <classrep.office@freemail.test>",
    subject: "Quick favour",
    body: "I am in a meeting and can't talk. Buy airtime worth Ksh 2,000 and send it to this new number. I will refund you today. Keep it between us.",
    answers: [
      ["It asks for secrecy", true],
      ["It blocks you from calling to confirm", true],
      ["The address and number are unfamiliar", true],
      ["A familiar name proves who sent it", false]
    ],
    lesson: "This is impersonation. Call the person on the number you already have."
  },
  {
    title: "Poster with a QR code",
    from: "Poster on a noticeboard",
    subject: "Free campus Wi-Fi",
    body: "Scan the code, then sign in with your student email and password to connect.",
    answers: [
      ["You cannot see the destination before scanning", true],
      ["It asks for your student password", true],
      ["Printed posters are always official", false],
      ["Confirm with the ICT office first", true]
    ],
    lesson: "Preview the link before opening it, and never type a password on an unverified page."
  },
  {
    title: "Timetable notice",
    from: "registry@example.com",
    subject: "Timetable update",
    body: "Dear students,\nThe revised timetable is now on the student portal. Sign in the way you normally do to view it.",
    answers: [
      ["It asks you to send your password", false],
      ["It gives no urgent threat", true],
      ["It lets you use your usual route to the portal", true],
      ["It is phishing just because it mentions signing in", false]
    ],
    lesson: "This looks routine. Using your own bookmark keeps you safe even if you are wrong."
  }
];

// [link, isSuspicious, explanation]
const links = [
  ["https://portal.example.com/login", false, "portal is a subdomain of example.com."],
  ["https://example.com.verify-user.test/login", true, "The real domain is verify-user.test."],
  ["https://examp1e.com/reset", true, "The number 1 replaces the letter l."],
  ["https://example.com@files.test/doc", true, "Everything before @ is not the host. You would visit files.test."],
  ["https://help.example.com/passwords", false, "help is a subdomain of example.com."],
  ["https://example-com.support.test", true, "The real domain is support.test."]
];

const total = scenarios.reduce((n, s) => n + s.answers.filter(a => a[1]).length, 0) + links.length;
const points = new Map();

function add(parent, tag, text = "", className = "") {
  const el = document.createElement(tag);
  el.textContent = text;
  if (className) el.className = className;
  parent.appendChild(el);
  return el;
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function updateScore() {
  const score = [...points.values()].reduce((a, b) => a + b, 0);
  const done = points.size === scenarios.length + links.length;
  let text = `Score: ${score} / ${total}`;
  if (done) {
    const percent = Math.round((score / total) * 100);
    text += ` (${percent}%). ` + (percent >= 80 ? "Strong work." : "Review the guide and try again.");
  }
  document.getElementById("score").textContent = text;
}

function buildScenario(s, index) {
  const card = add(document.getElementById("scenarios"), "div", "", "extra-card");
  add(card, "h3", `Scenario ${index + 1}: ${s.title}`);
  const mail = add(card, "div", "", "phishing-email");
  add(mail, "p", `From: ${s.from}`);
  add(mail, "p", `Subject: ${s.subject}`);
  add(mail, "div", s.body, "email-body");

  const form = add(card, "form");
  const choices = shuffle(s.answers).map(([text, correct]) => {
    const label = add(form, "label", "", "phishing-option");
    const box = add(label, "input");
    box.type = "checkbox";
    const span = add(label, "span", text);
    return { box, span, correct };
  });
  const button = add(form, "button", "Check my answers", "primary-button");
  const result = add(card, "div", "", "lab-result");
  result.setAttribute("aria-live", "polite");

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!choices.some(c => c.box.checked)) {
      result.textContent = "Tick at least one answer first.";
      return;
    }
    let right = 0, wrong = 0;
    choices.forEach(({ box, span, correct }) => {
      if (box.checked && correct) { right++; span.className = "good"; span.textContent += " ✓ Correct"; }
      else if (box.checked) { wrong++; span.className = "bad"; span.textContent += " ✗ Not correct"; }
      else if (correct) { span.className = "warn"; span.textContent += " ! You missed this"; }
      box.disabled = true;
    });
    button.disabled = true;
    const earned = Math.max(0, right - wrong);
    points.set(`s${index}`, earned);
    result.textContent = `You earned ${earned} of ${choices.filter(c => c.correct).length}. ${s.lesson}`;
    updateScore();
  });
}

function buildLink([url, suspicious, why], index) {
  const card = add(document.getElementById("linkQuiz"), "div", "", "extra-card");
  add(card, "code", url, "url");
  const buttons = ["Looks genuine", "Suspicious"].map((name, i) => {
    const b = add(card, "button", name, "choice");
    b.type = "button";
    b.addEventListener("click", () => {
      const correct = (i === 1) === suspicious;
      points.set(`l${index}`, correct ? 1 : 0);
      buttons.forEach(x => (x.disabled = true));
      result.textContent = `${correct ? "Correct." : "Not quite."} ${why}`;
      result.className = `lab-result ${correct ? "good" : "bad"}`;
      updateScore();
    });
    return b;
  });
  const result = add(card, "div", "", "lab-result");
  result.setAttribute("aria-live", "polite");
}

function start() {
  points.clear();
  document.getElementById("scenarios").replaceChildren();
  document.getElementById("linkQuiz").replaceChildren();
  scenarios.forEach(buildScenario);
  links.forEach(buildLink);
  updateScore();
}

document.getElementById("restart").addEventListener("click", () => {
  start();
  document.getElementById("practice").scrollIntoView();
});

start();
