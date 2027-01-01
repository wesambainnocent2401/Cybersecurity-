
const questions = [
    {
        question: "What is subnetting?",
        options: [
            "Connecting computers using Bluetooth",
            "Dividing a larger IP network into smaller logical networks",
            "Encrypting network passwords",
            "Increasing internet speed"
        ],
        answer: 1,
        explanation: "Subnetting divides a larger IP network into smaller logical networks called subnets."
    },
    {
        question: "How many bits are contained in an IPv4 address?",
        options: [
            "8 bits",
            "16 bits",
            "32 bits",
            "128 bits"
        ],
        answer: 2,
        explanation: "IPv4 uses 32 bits divided into four octets, each containing eight bits."
    },
    {
        question: "What is the subnet mask for a /24 network?",
        options: [
            "255.255.0.0",
            "255.255.255.0",
            "255.255.255.128",
            "255.0.0.0"
        ],
        answer: 1,
        explanation: "A /24 prefix contains 24 network bits and has the subnet mask 255.255.255.0."
    },
    {
        question: "How many host bits are available in a /26 IPv4 subnet?",
        options: [
            "4",
            "6",
            "8",
            "26"
        ],
        answer: 1,
        explanation: "IPv4 has 32 bits. Subtracting the 26 network bits leaves 6 host bits."
    },
    {
        question: "How many traditional usable host addresses are available in an ordinary /27 subnet?",
        options: [
            "14",
            "30",
            "32",
            "62"
        ],
        answer: 1,
        explanation: "A /27 has 5 host bits. 2^5 gives 32 total addresses. Subtracting the network and broadcast addresses leaves 30 usable hosts."
    },
    {
        question: "What is the block size of a /26 subnet?",
        options: [
            "16",
            "32",
            "64",
            "128"
        ],
        answer: 2,
        explanation: "The /26 mask is 255.255.255.192. The block size is 256 - 192 = 64."
    },
    {
        question: "Which address is the network address for 192.168.1.70/26?",
        options: [
            "192.168.1.0",
            "192.168.1.64",
            "192.168.1.70",
            "192.168.1.127"
        ],
        answer: 1,
        explanation: "A /26 has a block size of 64. Address 70 falls within the 64-127 block, so the network address is 192.168.1.64."
    },
    {
        question: "What does FLSM stand for?",
        options: [
            "Fast Local Switching Method",
            "Fixed-Length Subnet Masking",
            "Flexible Local Security Management",
            "Forward Link Subnet Mapping"
        ],
        answer: 1,
        explanation: "FLSM means Fixed-Length Subnet Masking. All subnets created use the same subnet mask and size."
    },
    {
        question: "What is the main advantage of VLSM?",
        options: [
            "It removes the need for routers",
            "It allows different subnet sizes according to network requirements",
            "It changes IPv4 into IPv6",
            "It automatically encrypts network traffic"
        ],
        answer: 1,
        explanation: "VLSM allows different subnet prefix lengths, helping administrators allocate IP addresses more efficiently."
    },
    {
        question: "What is the broadcast address of 192.168.1.64/26?",
        options: [
            "192.168.1.64",
            "192.168.1.65",
            "192.168.1.126",
            "192.168.1.127"
        ],
        answer: 3,
        explanation: "The /26 block covers addresses 192.168.1.64 through 192.168.1.127. The final address is the broadcast address."
    }
];

const PASS_MARK = 7;
const STORAGE_KEY = "masterclass-network-module-6";

const assessment = document.getElementById("networkAssessment");

let currentQuestion = 0;
let selectedAnswers = new Array(questions.length).fill(null);
let submitted = false;

function getProgress() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

        if (
            saved &&
            typeof saved === "object" &&
            !Array.isArray(saved)
        ) {
            return {
                completed: Boolean(saved.completed),
                bestScore: Number(saved.bestScore) || 0,
                attempts: Number(saved.attempts) || 0
            };
        }
    } catch (error) {
        console.warn("Could not read Module 6 progress:", error);
    }

    return {
        completed: false,
        bestScore: 0,
        attempts: 0
    };
}

function saveProgress(score, passed) {
    const previous = getProgress();

    const progress = {
        completed: previous.completed || passed,
        bestScore: Math.max(previous.bestScore, score),
        attempts: previous.attempts + 1
    };

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
        console.warn("Could not save Module 6 progress:", error);
    }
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

function renderProgress() {
    const progress = getProgress();

    const info = createElement(
        "p",
        "subnet-note",
        `Previous attempts: ${progress.attempts} | Best score: ${progress.bestScore}/10 | Status: ${progress.completed ? "Completed" : "In progress"}`
    );

    assessment.appendChild(info);
}

function renderQuestion() {
    if (!assessment) return;

    assessment.innerHTML = "";

    if (submitted) {
        showResults();
        return;
    }

    const question = questions[currentQuestion];

    const progress = createElement(
        "p",
        "subnet-number",
        `QUESTION ${currentQuestion + 1} OF ${questions.length}`
    );

    const heading = createElement("h3", "", question.question);

    const progressBar = createElement("div", "subnet-progress-line");

    for (let i = 0; i < questions.length; i++) {
        const segment = createElement("span");

        if (i <= currentQuestion) {
            segment.style.background = "#ec4899";
        }

        progressBar.appendChild(segment);
    }

    assessment.appendChild(progress);
    assessment.appendChild(heading);
    assessment.appendChild(progressBar);

    const optionsContainer = createElement("div", "subnet-grid");

    question.options.forEach((option, index) => {
        const button = createElement(
            "button",
            "subnet-mini-card",
            `${String.fromCharCode(65 + index)}. ${option}`
        );

        button.type = "button";
        button.style.width = "100%";
        button.style.textAlign = "left";
        button.style.cursor = "pointer";
        button.style.color = "#f3f0ff";
        button.style.fontSize = "15px";

        if (selectedAnswers[currentQuestion] === index) {
            button.style.border = "2px solid #ec4899";
            button.style.background = "rgba(236,72,153,.15)";
        }

        button.addEventListener("click", () => {
            selectedAnswers[currentQuestion] = index;
            renderQuestion();
        });

        optionsContainer.appendChild(button);
    });

    assessment.appendChild(optionsContainer);

    const navigation = createElement("div", "subnet-range");

    const previousButton = createElement(
        "button",
        "subnet-flow-box",
        "← Previous"
    );

    previousButton.type = "button";
    previousButton.disabled = currentQuestion === 0;

    previousButton.style.cursor = "pointer";
    previousButton.style.opacity =
        currentQuestion === 0 ? "0.4" : "1";

    previousButton.addEventListener("click", () => {
        if (currentQuestion > 0) {
            currentQuestion--;
            renderQuestion();
        }
    });

    const nextButton = createElement(
        "button",
        "subnet-flow-box",
        currentQuestion === questions.length - 1
            ? "Submit Assessment"
            : "Next →"
    );

    nextButton.type = "button";
    nextButton.style.cursor = "pointer";

    nextButton.addEventListener("click", () => {
        if (selectedAnswers[currentQuestion] === null) {
            alert("Please select an answer before continuing.");
            return;
        }

        if (currentQuestion < questions.length - 1) {
            currentQuestion++;
            renderQuestion();
        } else {
            submitAssessment();
        }
    });

    navigation.appendChild(previousButton);
    navigation.appendChild(nextButton);

    assessment.appendChild(navigation);

    const reminder = createElement(
        "p",
        "subnet-caption",
        "Choose one answer for each question. Your progress is saved after submission."
    );

    assessment.appendChild(reminder);
}

function submitAssessment() {
    const unanswered = selectedAnswers.some(
        answer => answer === null
    );

    if (unanswered) {
        alert("Please answer all questions before submitting.");
        return;
    }

    submitted = true;

    const score = questions.reduce((total, question, index) => {
        return total + (
            selectedAnswers[index] === question.answer ? 1 : 0
        );
    }, 0);

    const passed = score >= PASS_MARK;

    saveProgress(score, passed);
    showResults();
}

function showResults() {
    assessment.innerHTML = "";

    const score = questions.reduce((total, question, index) => {
        return total + (
            selectedAnswers[index] === question.answer ? 1 : 0
        );
    }, 0);

    const passed = score >= PASS_MARK;

    const heading = createElement(
        "h2",
        "",
        passed ? "Congratulations! You passed." : "Keep learning and try again."
    );

    const scoreDisplay = createElement(
        "div",
        "subnet-formula",
        `Your score: ${score}/10`
    );

    const status = createElement(
        "p",
        passed ? "subnet-note" : "subnet-warning",
        passed
            ? "You have achieved the required 70% pass mark."
            : "You need at least 7 correct answers to pass. Review the explanations and try again."
    );

    assessment.appendChild(heading);
    assessment.appendChild(scoreDisplay);
    assessment.appendChild(status);

    const reviewHeading = createElement(
        "h3",
        "",
        "Answer Review and Explanations"
    );

    assessment.appendChild(reviewHeading);

    questions.forEach((question, index) => {
        const correct = selectedAnswers[index] === question.answer;

        const review = createElement("div", "subnet-task");

        const questionTitle = createElement(
            "strong",
            "",
            `${index + 1}. ${question.question}`
        );

        const yourAnswer = createElement(
            "p",
            "",
            `Your answer: ${question.options[selectedAnswers[index]]}`
        );

        const correctAnswer = createElement(
            "p",
            "",
            `Correct answer: ${question.options[question.answer]}`
        );

        const result = createElement(
            "p",
            correct ? "subnet-note" : "subnet-warning",
            correct ? "Correct answer" : "Incorrect answer"
        );

        const explanation = createElement(
            "p",
            "",
            `Explanation: ${question.explanation}`
        );

        review.appendChild(questionTitle);
        review.appendChild(result);
        review.appendChild(yourAnswer);
        review.appendChild(correctAnswer);
        review.appendChild(explanation);

        assessment.appendChild(review);
    });

    const progress = getProgress();

    const summary = createElement(
        "div",
        "subnet-note",
        `Attempts: ${progress.attempts} | Best score: ${progress.bestScore}/10 | Module status: ${progress.completed ? "Completed" : "Not completed"}`
    );

    assessment.appendChild(summary);

    const retryButton = createElement(
        "button",
        "subnet-flow-box",
        "Retake Assessment ↻"
    );

    retryButton.type = "button";
    retryButton.style.cursor = "pointer";
    retryButton.style.border = "none";
    retryButton.style.marginTop = "15px";

    retryButton.addEventListener("click", () => {
        currentQuestion = 0;
        selectedAnswers = new Array(questions.length).fill(null);
        submitted = false;
        renderQuestion();
    });

    assessment.appendChild(retryButton);
}

if (assessment) {
    renderQuestion();
    renderProgress();
}
