
// MASTERCLASS
// Module 8: Routing Fundamentals
// Assessment and progress tracking

const PASS_MARK = 7;
const STORAGE_KEY = "masterclass-network-module-8";

const questions = [
    {
        question: "What is the primary purpose of a router?",
        options: [
            "To connect devices within the same VLAN only",
            "To forward packets between different networks",
            "To convert electrical signals into light",
            "To assign MAC addresses to computers"
        ],
        answer: 1,
        explanation: "A router connects different IP networks and forwards packets towards their destinations."
    },
    {
        question: "Which address does a router primarily examine when forwarding an IPv4 packet?",
        options: [
            "Destination IP address",
            "Source MAC address only",
            "Computer hostname",
            "Monitor IP address"
        ],
        answer: 0,
        explanation: "Routers examine the destination IP address and use their routing table to select a route."
    },
    {
        question: "What is a routing table?",
        options: [
            "A list of computer passwords",
            "A list of Ethernet cables",
            "A collection of routes used to reach networks",
            "A database of website names"
        ],
        answer: 2,
        explanation: "A routing table contains network destinations and information about how to reach them."
    },
    {
        question: "What does a default route do?",
        options: [
            "Blocks all incoming traffic",
            "Provides a route for destinations without a more specific matching route",
            "Assigns IP addresses automatically",
            "Changes a device's MAC address"
        ],
        answer: 1,
        explanation: "A default route is used when no more specific route matches the destination. In IPv4, it is commonly represented as 0.0.0.0/0."
    },
    {
        question: "Which routing method requires an administrator to configure routes manually?",
        options: [
            "Dynamic routing",
            "Automatic addressing",
            "Static routing",
            "Broadcast routing"
        ],
        answer: 2,
        explanation: "Static routes are manually configured by a network administrator."
    },
    {
        question: "What is dynamic routing?",
        options: [
            "Routers learning and updating routes through routing protocols",
            "Manually entering every route",
            "Changing a computer's screen resolution",
            "Connecting two devices with Bluetooth"
        ],
        answer: 0,
        explanation: "Dynamic routing protocols allow routers to exchange routing information and update their routing tables."
    },
    {
        question: "Which routing protocol uses hop count as its main routing metric?",
        options: [
            "OSPF",
            "BGP",
            "RIP",
            "HTTPS"
        ],
        answer: 2,
        explanation: "RIP uses hop count as its metric. Its maximum usable hop count is 15."
    },
    {
        question: "What does OSPF stand for?",
        options: [
            "Open Shortest Path First",
            "Online Secure Packet Forwarding",
            "Open System Port Function",
            "Organised Switching Protocol Framework"
        ],
        answer: 0,
        explanation: "OSPF stands for Open Shortest Path First. It is a link-state interior gateway routing protocol."
    },
    {
        question: "What is the purpose of a next-hop address?",
        options: [
            "It identifies the next router or device to which a packet should be forwarded",
            "It identifies the original computer's username",
            "It stores a website's HTML code",
            "It determines the cable category"
        ],
        answer: 0,
        explanation: "The next hop identifies the next network device that should receive a packet on its journey."
    },
    {
        question: "Which command commonly displays the routing table on Windows?",
        options: [
            "ipconfig /all",
            "route print",
            "mkdir",
            "tasklist"
        ],
        answer: 1,
        explanation: "The Windows command route print displays the IPv4 and IPv6 routing tables."
    }
];

let currentQuestion = 0;
let selectedAnswers = [];
let submitted = false;

const assessment = document.getElementById("networkAssessment");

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

function renderProgress() {
    const progress = getProgress();

    const container = createElement("div", "assessment-progress");

    container.textContent =
        `Best score: ${progress.bestScore}/10 | ` +
        `Attempts: ${progress.attempts} | ` +
        `Status: ${progress.completed ? "Completed" : "Not completed"}`;

    assessment.appendChild(container);
}

function renderQuestion() {
    assessment.innerHTML = "";

    const question = questions[currentQuestion];

    const heading = createElement(
        "h3",
        "assessment-question",
        `Question ${currentQuestion + 1} of ${questions.length}`
    );

    assessment.appendChild(heading);

    const progressText = createElement(
        "p",
        "assessment-progress-text",
        `Progress: ${currentQuestion + 1}/${questions.length}`
    );

    assessment.appendChild(progressText);

    const questionText = createElement(
        "h4",
        "question-text",
        question.question
    );

    assessment.appendChild(questionText);

    const optionsContainer = createElement("div", "question-options");

    question.options.forEach((option, index) => {
        const button = createElement(
            "button",
            "answer-option",
            option
        );

        button.type = "button";
        button.disabled = submitted;

        if (selectedAnswers[currentQuestion] === index) {
            button.classList.add("selected");
        }

        if (submitted) {
            if (index === question.answer) {
                button.classList.add("correct");
            } else if (selectedAnswers[currentQuestion] === index) {
                button.classList.add("incorrect");
            }
        }

        button.addEventListener("click", () => {
            if (submitted) return;

            selectedAnswers[currentQuestion] = index;
            renderQuestion();
        });

        optionsContainer.appendChild(button);
    });

    assessment.appendChild(optionsContainer);

    if (submitted) {
        const explanation = createElement(
            "div",
            "answer-explanation",
            question.explanation
        );

        assessment.appendChild(explanation);
    }

    const navigation = createElement("div", "assessment-navigation");

    if (currentQuestion > 0) {
        const previousButton = createElement(
            "button",
            "assessment-button",
            "Previous"
        );

        previousButton.type = "button";
        previousButton.addEventListener("click", () => {
            currentQuestion--;
            renderQuestion();
        });

        navigation.appendChild(previousButton);
    }

    if (currentQuestion < questions.length - 1) {
        const nextButton = createElement(
            "button",
            "assessment-button",
            "Next"
        );

        nextButton.type = "button";
        nextButton.addEventListener("click", () => {
            currentQuestion++;
            renderQuestion();
        });

        navigation.appendChild(nextButton);
    }

    assessment.appendChild(navigation);

    if (!submitted && currentQuestion === questions.length - 1) {
        const submitButton = createElement(
            "button",
            "assessment-button submit-button",
            "Submit Assessment"
        );

        submitButton.type = "button";
        submitButton.addEventListener("click", submitAssessment);

        assessment.appendChild(submitButton);
    }

    if (submitted) {
        const review = createElement(
            "p",
            "review-notice",
            "Review the explanation before moving on."
        );

        assessment.appendChild(review);
    }
}

function submitAssessment() {
    const unanswered = selectedAnswers.filter(
        answer => answer === undefined
    ).length;

    if (unanswered > 0) {
        alert(`Please answer all ${questions.length} questions before submitting.`);
        return;
    }

    submitted = true;

    const score = questions.reduce((total, question, index) => {
        return total + (
            selectedAnswers[index] === question.answer ? 1 : 0
        );
    }, 0);

    saveProgress(score);
    showResult(score);
}

function showResult(score) {
    assessment.innerHTML = "";

    const passed = score >= PASS_MARK;

    const heading = createElement(
        "h3",
        passed ? "assessment-passed" : "assessment-failed",
        passed ? "Assessment Passed!" : "Keep Practising!"
    );

    assessment.appendChild(heading);

    assessment.appendChild(
        createElement(
            "p",
            "assessment-score",
            `Your score: ${score}/${questions.length}`
        )
    );

    assessment.appendChild(
        createElement(
            "p",
            "assessment-feedback",
            passed
                ? "Excellent work! You have passed Module 8."
                : `You need at least ${PASS_MARK}/10 to pass. Review the lessons and try again.`
        )
    );

    const reviewHeading = createElement("h4", "", "Answer Review");
    assessment.appendChild(reviewHeading);

    questions.forEach((question, index) => {
        const reviewItem = createElement("div", "answer-review-item");

        reviewItem.appendChild(
            createElement("h5", "", `${index + 1}. ${question.question}`)
        );

        reviewItem.appendChild(
            createElement(
                "p",
                "",
                `Your answer: ${question.options[selectedAnswers[index]} }`
            )
        );

        reviewItem.appendChild(
            createElement(
                "p",
                "correct-answer",
                `Correct answer: ${question.options[question.answer]}`
            )
        );

        reviewItem.appendChild(
            createElement("p", "answer-explanation", question.explanation)
        );

        assessment.appendChild(reviewItem);
    });

    const progress = getProgress();

    assessment.appendChild(
        createElement(
            "p",
            "assessment-progress",
            `Best score: ${progress.bestScore}/10 | Attempts: ${progress.attempts}`
        )
    );

    const retryButton = createElement(
        "button",
        "assessment-button",
        "Retake Assessment"
    );

    retryButton.type = "button";
    retryButton.addEventListener("click", resetAssessment);

    assessment.appendChild(retryButton);
}

function resetAssessment() {
    currentQuestion = 0;
    selectedAnswers = [];
    submitted = false;

    renderQuestion();
}

if (assessment) {
    renderProgress();
    renderQuestion();
}
