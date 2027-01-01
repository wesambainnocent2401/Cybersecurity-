
const questions = [
    {
        question: "What is the primary function of a network switch?",
        options: [
            "Assign public IP addresses",
            "Connect devices and forward Ethernet frames",
            "Translate domain names",
            "Provide internet access automatically"
        ],
        answer: 1,
        explanation: "A network switch connects devices in a LAN and forwards Ethernet frames using MAC address information."
    },
    {
        question: "Which address does a traditional Layer 2 switch primarily use when forwarding Ethernet frames?",
        options: [
            "MAC address",
            "Public IP address",
            "DNS address",
            "URL"
        ],
        answer: 0,
        explanation: "A Layer 2 switch examines destination MAC addresses to determine where Ethernet frames should be forwarded."
    },
    {
        question: "What does VLAN stand for?",
        options: [
            "Virtual Local Access Network",
            "Variable Local Area Node",
            "Virtual Local Area Network",
            "Verified Link Access Network"
        ],
        answer: 2,
        explanation: "VLAN means Virtual Local Area Network. It logically divides a switched network into separate broadcast domains."
    },
    {
        question: "Which IEEE standard is commonly used for VLAN tagging?",
        options: [
            "IEEE 802.11",
            "IEEE 802.1Q",
            "IEEE 802.3af",
            "IEEE 802.15"
        ],
        answer: 1,
        explanation: "IEEE 802.1Q defines VLAN tagging for Ethernet networks."
    },
    {
        question: "What is the usual purpose of an access port?",
        options: [
            "Connect an end device to a particular VLAN",
            "Carry every VLAN between switches",
            "Assign MAC addresses to routers",
            "Replace the default gateway"
        ],
        answer: 0,
        explanation: "An access port normally belongs to one VLAN and commonly connects computers, printers and other end devices."
    },
    {
        question: "What is the primary purpose of a trunk port?",
        options: [
            "Connect only one printer",
            "Disable all broadcast traffic",
            "Carry traffic for multiple VLANs",
            "Replace a Layer 3 router"
        ],
        answer: 2,
        explanation: "A trunk link carries traffic belonging to multiple VLANs, commonly between switches."
    },
    {
        question: "What is required for devices in different VLANs to communicate?",
        options: [
            "A longer Ethernet cable",
            "Inter-VLAN routing",
            "A different MAC address format",
            "Disabling the switch"
        ],
        answer: 1,
        explanation: "Different VLANs are separate Layer 2 networks. A router or Layer 3 switch is required to route traffic between them."
    },
    {
        question: "What is the main purpose of Spanning Tree Protocol?",
        options: [
            "Prevent Layer 2 switching loops",
            "Encrypt all Ethernet frames",
            "Assign IP addresses",
            "Increase DNS resolution speed"
        ],
        answer: 0,
        explanation: "STP creates a loop-free logical topology while allowing redundant physical connections to remain available."
    },
    {
        question: "What does an SVI commonly provide on a Layer 3 switch?",
        options: [
            "A physical fibre connector",
            "A wireless signal",
            "A logical Layer 3 interface associated with a VLAN",
            "A replacement for Ethernet frames"
        ],
        answer: 2,
        explanation: "A Switched Virtual Interface is a logical Layer 3 interface that can provide a VLAN's default gateway."
    },
    {
        question: "Which technology can combine multiple physical Ethernet links into one logical connection?",
        options: [
            "DNS",
            "DHCP",
            "ARP",
            "Link aggregation"
        ],
        answer: 3,
        explanation: "Link aggregation combines physical links into a logical group, providing redundancy and potentially greater aggregate capacity."
    }
];

const PASS_MARK = 7;
const STORAGE_KEY = "masterclass-network-module-7";

const assessment = document.getElementById("networkAssessment");

let currentQuestion = 0;
let selectedAnswers = {};
let submitted = false;

function getProgress() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
            completed: false,
            bestScore: 0,
            attempts: 0
        };
    } catch (error) {
        return {
            completed: false,
            bestScore: 0,
            attempts: 0
        };
    }
}

function saveProgress(score) {
    const progress = getProgress();

    progress.attempts += 1;
    progress.bestScore = Math.max(progress.bestScore, score);

    if (score >= PASS_MARK) {
        progress.completed = true;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}

function renderQuestion() {
    if (!assessment) return;

    assessment.replaceChildren();

    const question = questions[currentQuestion];

    const progress = createElement(
        "p",
        "sw-label",
        `QUESTION ${currentQuestion + 1} OF ${questions.length}`
    );

    assessment.appendChild(progress);

    const progressBar = createElement("div");
    progressBar.style.cssText =
        "height:8px;background:#29314b;border-radius:10px;overflow:hidden;margin:12px 0 22px;";

    const progressFill = createElement("div");
    progressFill.style.cssText =
        `height:100%;width:${((currentQuestion + 1) / questions.length) * 100}%;background:linear-gradient(90deg,#9165ff,#ed55c7);transition:width .3s;`;

    progressBar.appendChild(progressFill);
    assessment.appendChild(progressBar);

    assessment.appendChild(
        createElement("h3", "", question.question)
    );

    const optionsContainer = createElement("div");
    optionsContainer.style.cssText =
        "display:grid;gap:10px;margin:20px 0;";

    question.options.forEach((option, index) => {
        const label = createElement("label");
        label.style.cssText = `
            display:flex;
            align-items:center;
            gap:12px;
            padding:14px;
            border:1px solid rgba(255,255,255,.13);
            border-radius:10px;
            background:${selectedAnswers[currentQuestion] === index
                ? "rgba(145,101,255,.22)"
                : "#1b2540"};
            color:#f0efff;
            cursor:pointer;
        `;

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "networkAnswer";
        radio.value = index;
        radio.checked = selectedAnswers[currentQuestion] === index;
        radio.disabled = submitted;

        radio.addEventListener("change", () => {
            selectedAnswers[currentQuestion] = index;
            renderQuestion();
        });

        label.appendChild(radio);
        label.appendChild(document.createTextNode(option));

        optionsContainer.appendChild(label);
    });

    assessment.appendChild(optionsContainer);

    const navigation = createElement("div");
    navigation.style.cssText =
        "display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:22px;";

    const previousButton = createButton(
        "Previous",
        () => {
            currentQuestion--;
            renderQuestion();
        }
    );

    previousButton.disabled = currentQuestion === 0 || submitted;

    navigation.appendChild(previousButton);

    if (currentQuestion < questions.length - 1) {
        const nextButton = createButton(
            "Next Question",
            () => {
                currentQuestion++;
                renderQuestion();
            }
        );

        nextButton.disabled = submitted;
        navigation.appendChild(nextButton);
    } else if (!submitted) {
        const submitButton = createButton(
            "Submit Assessment",
            submitAssessment
        );

        navigation.appendChild(submitButton);
    }

    assessment.appendChild(navigation);

    if (submitted) {
        showExplanation();
    }
}

function createButton(text, action) {
    const button = createElement("button", "", text);

    button.type = "button";
    button.style.cssText = `
        padding:12px 18px;
        border:0;
        border-radius:9px;
        background:linear-gradient(100deg,#9165ff,#ed55c7);
        color:white;
        font-weight:bold;
        cursor:pointer;
    `;

    button.addEventListener("click", action);

    return button;
}

function submitAssessment() {
    const unanswered = questions.some(
        (_, index) => selectedAnswers[index] === undefined
    );

    if (unanswered) {
        alert("Please answer all 10 questions before submitting.");
        return;
    }

    submitted = true;

    const score = questions.reduce((total, question, index) => {
        return total + (
            selectedAnswers[index] === question.answer ? 1 : 0
        );
    }, 0);

    saveProgress(score);

    renderQuestion();
    showResult(score);
}

function showExplanation() {
    const explanation = createElement("div");
    explanation.style.cssText =
        "margin-top:20px;padding:16px;background:#10182c;border-radius:12px;";

    const heading = createElement("h3", "", "Answer Explanation");
    explanation.appendChild(heading);

    const question = questions[currentQuestion];
    const userAnswer = selectedAnswers[currentQuestion];

    const result = createElement(
        "p",
        "",
        userAnswer === question.answer
            ? "Correct answer!"
            : "Not quite. Review the correct answer below."
    );

    result.style.color =
        userAnswer === question.answer ? "#65e6b5" : "#ff9aab";

    explanation.appendChild(result);

    explanation.appendChild(
        createElement(
            "p",
            "",
            "Correct answer: " + question.options[question.answer]
        )
    );

    explanation.appendChild(
        createElement("p", "", question.explanation)
    );

    const reviewButton = createButton(
        "View Assessment Results",
        () => {
            const score = questions.reduce((total, item, index) => {
                return total + (
                    selectedAnswers[index] === item.answer ? 1 : 0
                );
            }, 0);

            showResult(score);
        }
    );

    explanation.appendChild(reviewButton);
    assessment.appendChild(explanation);
}

function showResult(score) {
    assessment.replaceChildren();

    const passed = score >= PASS_MARK;
    const percentage = score * 10;

    const resultBox = createElement("div");
    resultBox.style.cssText = `
        text-align:center;
        padding:25px;
        border-radius:14px;
        background:#1b2540;
        border:1px solid ${passed ? "#65e6b5" : "#ed7b91"};
    `;

    resultBox.appendChild(
        createElement("h2", "", passed ? "Module Completed!" : "Keep Practising!")
    );

    const scoreText = createElement(
        "p",
        "",
        `Your score: ${score}/10 (${percentage}%)`
    );

    scoreText.style.fontSize = "1.5rem";
    scoreText.style.fontWeight = "bold";

    resultBox.appendChild(scoreText);

    resultBox.appendChild(
        createElement(
            "p",
            "",
            passed
                ? "Congratulations! You have passed Module 7."
                : "You need at least 7 correct answers to pass. Review the explanations and try again."
        )
    );

    resultBox.appendChild(
        createElement("p", "", `Passing score: ${PASS_MARK}/10`)
    );

    const reviewHeading = createElement("h3", "", "Your Answer Review");
    reviewHeading.style.marginTop = "25px";

    resultBox.appendChild(reviewHeading);

    questions.forEach((question, index) => {
        const correct = selectedAnswers[index] === question.answer;

        const item = createElement("div");
        item.style.cssText = `
            text-align:left;
            padding:13px;
            margin:12px 0;
            border-radius:9px;
            background:#10182c;
            border-left:4px solid ${correct ? "#65e6b5" : "#ed7b91"};
        `;

        item.appendChild(
            createElement("strong", "", `${index + 1}. ${question.question}`)
        );

        item.appendChild(
            createElement(
                "p",
                "",
                `Your answer: ${question.options[selectedAnswers[index]]}`
            )
        );

        item.appendChild(
            createElement(
                "p",
                "",
                `Correct answer: ${question.options[question.answer]}`
            )
        );

        item.appendChild(
            createElement("p", "", question.explanation)
        );

        resultBox.appendChild(item);
    });

    const progress = getProgress();

    resultBox.appendChild(
        createElement("p", "", `Best score: ${progress.bestScore}/10`)
    );

    resultBox.appendChild(
        createElement("p", "", `Attempts: ${progress.attempts}`)
    );

    resultBox.appendChild(
        createButton("Retake Assessment", resetAssessment)
    );

    assessment.appendChild(resultBox);
}

function resetAssessment() {
    currentQuestion = 0;
    selectedAnswers = {};
    submitted = false;

    renderQuestion();
}

renderQuestion();
