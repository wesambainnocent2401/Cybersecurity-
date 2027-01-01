
const questions = [
    {
        question: "What is Ethernet primarily used for?",
        options: [
            "Connecting devices in a network",
            "Creating computer passwords",
            "Managing operating systems",
            "Encrypting hard drives"
        ],
        correct: 0,
        explanation: "Ethernet is a family of networking technologies commonly used to connect devices in local area networks."
    },
    {
        question: "What does MAC stand for?",
        options: [
            "Machine Access Computer",
            "Media Access Control",
            "Multiple Address Connection",
            "Main Access Communication"
        ],
        correct: 1,
        explanation: "MAC stands for Media Access Control. MAC addresses identify network interfaces for local network communication."
    },
    {
        question: "How long is a traditional MAC address?",
        options: [
            "16 bits",
            "32 bits",
            "48 bits",
            "128 bits"
        ],
        correct: 2,
        explanation: "A traditional MAC address is 48 bits long, usually written as six pairs of hexadecimal characters."
    },
    {
        question: "Which is the standard Ethernet broadcast MAC address?",
        options: [
            "00:00:00:00:00:00",
            "FF:FF:FF:FF:FF:FF",
            "11:11:11:11:11:11",
            "AA:BB:CC:DD:EE:FF"
        ],
        correct: 1,
        explanation: "FF:FF:FF:FF:FF:FF is the Ethernet broadcast destination address."
    },
    {
        question: "What is the purpose of an Ethernet frame?",
        options: [
            "To carry data across an Ethernet link",
            "To store computer programs",
            "To increase screen resolution",
            "To manage computer memory"
        ],
        correct: 0,
        explanation: "An Ethernet frame carries network-layer data and includes source and destination MAC addresses."
    },
    {
        question: "What information does a switch learn from an incoming Ethernet frame?",
        options: [
            "The source MAC address and incoming port",
            "The user's password",
            "The computer's screen size",
            "The destination website's password"
        ],
        correct: 0,
        explanation: "A learning switch records the source MAC address and the port where the frame arrived."
    },
    {
        question: "What does ARP help an IPv4 device discover?",
        options: [
            "A device's operating system",
            "The MAC address associated with a local IPv4 address",
            "The Wi-Fi password",
            "The computer's processor speed"
        ],
        correct: 1,
        explanation: "ARP resolves IPv4 addresses to MAC addresses on a local network."
    },
    {
        question: "Which command displays the ARP cache on Windows?",
        options: [
            "ipconfig",
            "ping",
            "arp -a",
            "mkdir"
        ],
        correct: 2,
        explanation: "The arp -a command displays the IPv4-to-MAC mappings currently available in the Windows ARP cache."
    },
    {
        question: "What normally separates broadcast domains?",
        options: [
            "A router or Layer 3 boundary",
            "A keyboard",
            "A monitor",
            "A USB cable"
        ],
        correct: 0,
        explanation: "Routers separate broadcast domains. VLANs also create separate Layer 2 broadcast domains."
    },
    {
        question: "What does full-duplex Ethernet allow?",
        options: [
            "Sending data only",
            "Receiving data only",
            "Sending and receiving data simultaneously",
            "Connecting without a network interface"
        ],
        correct: 2,
        explanation: "Full-duplex communication allows a network interface to transmit and receive at the same time."
    }
];

const PASS_MARK = 7;
const STORAGE_KEY = "masterclass-network-module-4";

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let answered = false;
let answerHistory = [];

const questionCounter = document.getElementById("questionCounter");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const answerFeedback = document.getElementById("answerFeedback");
const submitButton = document.getElementById("submitAnswer");
const nextButton = document.getElementById("nextQuestion");
const progressBar = document.getElementById("assessmentProgress");

const assessmentContainer = document.getElementById("assessmentContainer");
const assessmentResult = document.getElementById("assessmentResult");
const resultHeading = document.getElementById("resultHeading");
const resultScore = document.getElementById("resultScore");
const resultMessage = document.getElementById("resultMessage");
const answerReview = document.getElementById("answerReview");
const retakeButton = document.getElementById("retakeAssessment");

function loadQuestion() {
    const question = questions[currentQuestion];

    selectedAnswer = null;
    answered = false;

    questionCounter.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionText.textContent = question.question;

    answerFeedback.textContent = "";
    answerOptions.innerHTML = "";

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    question.options.forEach((option, index) => {
        const label = document.createElement("label");
        label.className = "assessment-option";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "assessmentAnswer";
        input.value = index;

        input.addEventListener("change", () => {
            selectedAnswer = index;
        });

        const text = document.createElement("span");
        text.textContent = ` ${option}`;

        label.appendChild(input);
        label.appendChild(text);

        answerOptions.appendChild(label);
    });

    submitButton.hidden = false;
    submitButton.disabled = false;
    nextButton.hidden = true;
}

function checkAnswer() {
    if (selectedAnswer === null) {
        answerFeedback.textContent =
            "Please select an answer before continuing.";
        return;
    }

    if (answered) return;

    answered = true;

    const question = questions[currentQuestion];
    const isCorrect = selectedAnswer === question.correct;

    if (isCorrect) {
        score++;
        answerFeedback.textContent = "Correct! " + question.explanation;
    } else {
        answerFeedback.textContent =
            "Incorrect. Correct answer: " +
            question.options[question.correct] +
            ". " + question.explanation;
    }

    answerHistory.push({
        question: question.question,
        selected: question.options[selectedAnswer],
        correctAnswer: question.options[question.correct],
        explanation: question.explanation,
        isCorrect: isCorrect
    });

    submitButton.hidden = true;
    nextButton.hidden = false;

    const radios = answerOptions.querySelectorAll("input");

    radios.forEach(radio => {
        radio.disabled = true;
    });

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "View Results"
            : "Next Question";
}

function nextQuestion() {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function saveProgress(passed) {
    let previousProgress = {};

    try {
        previousProgress = JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        ) || {};
    } catch (error) {
        previousProgress = {};
    }

    const progress = {
        completed: previousProgress.completed === true || passed,
        bestScore: Math.max(previousProgress.bestScore || 0, score),
        attempts: (previousProgress.attempts || 0) + 1,
        lastScore: score,
        totalQuestions: questions.length,
        updatedAt: new Date().toISOString()
    };

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
        console.error("Could not save assessment progress:", error);
    }
}

function showResults() {
    const percentage = Math.round(
        (score / questions.length) * 100
    );

    const passed = score >= PASS_MARK;

    saveProgress(passed);

    assessmentContainer.hidden = true;
    assessmentResult.hidden = false;

    resultHeading.textContent = passed
        ? "Congratulations! You passed."
        : "Keep learning. You can try again.";

    resultScore.textContent =
        `Your score: ${score}/${questions.length} (${percentage}%)`;

    resultMessage.textContent = passed
        ? "You have successfully completed the Module 4 assessment."
        : `You need at least ${PASS_MARK} correct answers to pass. Review the explanations and retake the assessment.`;

    showAnswerReview();
}

function showAnswerReview() {
    answerReview.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "Answer Review";

    answerReview.appendChild(heading);

    answerHistory.forEach((item, index) => {
        const section = document.createElement("div");
        section.className = "lesson-note";

        const question = document.createElement("p");
        question.textContent =
            `${index + 1}. ${item.question}`;

        const selected = document.createElement("p");
        selected.textContent =
            `Your answer: ${item.selected}`;

        const correct = document.createElement("p");
        correct.textContent =
            `Correct answer: ${item.correctAnswer}`;

        const explanation = document.createElement("p");
        explanation.textContent =
            `Explanation: ${item.explanation}`;

        const status = document.createElement("strong");
        status.textContent = item.isCorrect ? "Correct" : "Incorrect";
        status.style.color = item.isCorrect ? "#20c878" : "#ff7777";

        section.appendChild(question);
        section.appendChild(status);
        section.appendChild(selected);
        section.appendChild(correct);
        section.appendChild(explanation);

        answerReview.appendChild(section);
    });
}

function restartAssessment() {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    answered = false;
    answerHistory = [];

    assessmentResult.hidden = true;
    assessmentContainer.hidden = false;

    loadQuestion();

    document.getElementById("assessment").scrollIntoView({
        behavior: "smooth"
    });
}

submitButton.addEventListener("click", checkAnswer);
nextButton.addEventListener("click", nextQuestion);
retakeButton.addEventListener("click", restartAssessment);

// Start the assessment.
loadQuestion();
