
const questions = [
    {
        question: "How many layers are in the OSI reference model?",
        options: ["Four", "Five", "Seven", "Eight"],
        answer: 2,
        explanation: "The OSI model contains seven layers, from Physical to Application."
    },
    {
        question: "Which organisation developed the OSI reference model?",
        options: [
            "Microsoft",
            "ISO",
            "Cisco",
            "Google"
        ],
        answer: 1,
        explanation: "The International Organization for Standardization (ISO) developed the OSI reference model."
    },
    {
        question: "Which OSI layer is responsible for logical addressing and routing?",
        options: [
            "Physical",
            "Data Link",
            "Network",
            "Application"
        ],
        answer: 2,
        explanation: "The Network layer handles logical addressing and routing. IP operates at this layer."
    },
    {
        question: "Which layer is associated with TCP and UDP?",
        options: [
            "Transport",
            "Session",
            "Presentation",
            "Physical"
        ],
        answer: 0,
        explanation: "TCP and UDP are transport-layer protocols used for communication between application endpoints."
    },
    {
        question: "Which TCP/IP model layer includes HTTP, DNS and SMTP?",
        options: [
            "Internet",
            "Transport",
            "Network Access",
            "Application"
        ],
        answer: 3,
        explanation: "HTTP, DNS and SMTP are application-layer protocols in the TCP/IP model."
    },
    {
        question: "What is encapsulation in networking?",
        options: [
            "Deleting network data",
            "Adding protocol information as data moves down the layers",
            "Turning off a router",
            "Changing an IP address"
        ],
        answer: 1,
        explanation: "Encapsulation involves adding headers, and sometimes trailers, as data moves through the protocol stack."
    },
    {
        question: "What is the Protocol Data Unit at the Ethernet Data Link layer commonly called?",
        options: [
            "Segment",
            "Packet",
            "Frame",
            "Bit"
        ],
        answer: 2,
        explanation: "An Ethernet Data Link PDU is called a frame."
    },
    {
        question: "What does a transport-layer port number help identify?",
        options: [
            "A physical cable",
            "An application communication endpoint",
            "A computer's screen",
            "A wireless signal"
        ],
        answer: 1,
        explanation: "Port numbers identify transport-layer communication endpoints associated with applications."
    },
    {
        question: "Which TCP/IP layer is responsible for IP addressing and packet routing?",
        options: [
            "Application",
            "Transport",
            "Internet",
            "Network Access"
        ],
        answer: 2,
        explanation: "The Internet layer handles IP addressing and forwarding packets between networks."
    },
    {
        question: "What is decapsulation?",
        options: [
            "Processing and removing protocol information at the receiving side",
            "Creating a new network",
            "Installing a network cable",
            "Assigning a MAC address"
        ],
        answer: 0,
        explanation: "Decapsulation is the receiving process in which protocol information is interpreted as data moves up the network layers."
    }
];

const storageKey = "masterclass-network-module-2";

let currentQuestion = 0;
let answers = new Array(questions.length).fill(null);

const questionContainer =
    document.getElementById("assessmentQuestions");

const counter =
    document.getElementById("questionCounter");

const percentage =
    document.getElementById("assessmentPercentage");

const progressBar =
    document.getElementById("assessmentProgressBar");

const previousButton =
    document.getElementById("previousQuestion");

const nextButton =
    document.getElementById("nextQuestion");

const submitButton =
    document.getElementById("submitAssessment");

const assessmentForm =
    document.getElementById("networkAssessment");

const results =
    document.getElementById("assessmentResults");

const completionMessage =
    document.getElementById("completionMessage");


function getSavedProgress() {
    try {
        return JSON.parse(localStorage.getItem(storageKey)) || {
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
    const saved = getSavedProgress();

    const passed = score >= 7;

    saved.attempts += 1;
    saved.bestScore = Math.max(saved.bestScore, score);
    saved.completed = saved.completed || passed;

    localStorage.setItem(storageKey, JSON.stringify(saved));
}


function renderQuestion() {
    const item = questions[currentQuestion];

    counter.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    const progress = ((currentQuestion + 1) / questions.length) * 100;

    percentage.textContent = `${Math.round(progress)}%`;
    progressBar.style.width = `${progress}%`;

    let optionsHTML = "";

    item.options.forEach((option, index) => {
        const checked = answers[currentQuestion] === index
            ? "checked"
            : "";

        optionsHTML += `
            <label class="assessment-option">
                <input
                    type="radio"
                    name="answer"
                    value="${index}"
                    ${checked}
                >
                <span>${option}</span>
            </label>
        `;
    });

    questionContainer.innerHTML = `
        <div class="assessment-question-card">

            <span class="question-number">
                QUESTION ${currentQuestion + 1}
            </span>

            <h3>${item.question}</h3>

            <div class="assessment-options">
                ${optionsHTML}
            </div>

        </div>
    `;

    const radioButtons = questionContainer.querySelectorAll(
        'input[name="answer"]'
    );

    radioButtons.forEach(radio => {
        radio.addEventListener("change", () => {
            answers[currentQuestion] = Number(radio.value);
        });
    });

    previousButton.disabled = currentQuestion === 0;

    const lastQuestion = currentQuestion === questions.length - 1;

    nextButton.hidden = lastQuestion;
    submitButton.hidden = !lastQuestion;
}


nextButton.addEventListener("click", () => {
    if (answers[currentQuestion] === null) {
        alert("Please select an answer before continuing.");
        return;
    }

    currentQuestion++;
    renderQuestion();
});


previousButton.addEventListener("click", () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
    }
});


assessmentForm.addEventListener("submit", event => {
    event.preventDefault();

    if (answers[currentQuestion] === null) {
        alert("Please answer the final question.");
        return;
    }

    const unanswered = answers.some(answer => answer === null);

    if (unanswered) {
        alert("Please answer all questions before submitting.");
        return;
    }

    let score = 0;

    questions.forEach((question, index) => {
        if (answers[index] === question.answer) {
            score++;
        }
    });

    showResults(score);
});


function showResults(score) {
    const passed = score >= 7;
    const finalPercentage = Math.round(
        (score / questions.length) * 100
    );

    saveProgress(score);

    document.getElementById("finalScore").textContent =
        `${score}/${questions.length}`;

    document.getElementById("finalPercentage").textContent =
        `${finalPercentage}%`;

    const status = document.getElementById("assessmentStatus");

    status.textContent = passed
        ? "Congratulations! Module 2 passed."
        : "Not passed yet. Keep learning and try again.";

    status.className = passed
        ? "answer-correct"
        : "answer-incorrect";

    document.getElementById("assessmentMessage").textContent =
        passed
            ? "You have achieved the required 70% score. Your completion is saved on this device."
            : "You need at least 7 correct answers to pass. Review the explanations and retake the assessment.";

    const review = document.getElementById("answerReview");

    review.innerHTML = "";

    questions.forEach((question, index) => {
        const correct = answers[index] === question.answer;

        const item = document.createElement("div");

        item.className = correct
            ? "answer-review-item answer-correct"
            : "answer-review-item answer-incorrect";

        const yourAnswer = answers[index] === null
            ? "Not answered"
            : question.options[answers[index]];

        item.innerHTML = `
            <h4>${index + 1}. ${question.question}</h4>
            <p><strong>Your answer:</strong> ${yourAnswer}</p>
            <p><strong>Correct answer:</strong> ${question.options[question.answer]}</p>
            <p><strong>Explanation:</strong> ${question.explanation}</p>
            <p>${correct ? "Correct" : "Incorrect"}</p>
        `;

        review.appendChild(item);
    });

    assessmentForm.hidden = true;
    document.querySelector(".assessment-progress").hidden = true;
    results.hidden = false;

    updateCompletion();

    results.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


function updateCompletion() {
    const saved = getSavedProgress();

    if (saved.completed) {
        completionMessage.textContent =
            `Module 2 completed! Best score: ${saved.bestScore}/10. Attempts: ${saved.attempts}.`;
    } else {
        completionMessage.textContent =
            `Not completed yet. Best score: ${saved.bestScore}/10. Attempts: ${saved.attempts}. You need at least 7/10 to pass.`;
    }
}


document.getElementById("retakeAssessment")
    .addEventListener("click", () => {
        currentQuestion = 0;
        answers = new Array(questions.length).fill(null);

        results.hidden = true;
        assessmentForm.hidden = false;

        document.querySelector(".assessment-progress").hidden = false;

        renderQuestion();
    });


renderQuestion();
updateCompletion();
