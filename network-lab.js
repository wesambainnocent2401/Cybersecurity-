
// MASTERCLASS - Computer Networking Academy
// Module 1: Introduction to Computer Networking

const questions = [
    {
        topic: "Networking fundamentals",
        question: "What is a computer network?",
        options: [
            "A collection of connected computing devices that exchange data",
            "A computer operating system",
            "A programming language",
            "A type of computer monitor"
        ],
        answer: 0,
        explanation: "A computer network connects two or more devices so they can communicate and share information or resources."
    },
    {
        topic: "Purpose of networking",
        question: "Which of the following is an important purpose of computer networks?",
        options: [
            "Preventing all computer communication",
            "Sharing resources and information",
            "Replacing every computer processor",
            "Increasing screen resolution"
        ],
        answer: 1,
        explanation: "Networks allow devices to exchange information and share resources such as printers, files and applications."
    },
    {
        topic: "Network communication",
        question: "What is a network protocol?",
        options: [
            "A physical computer cable",
            "A set of rules governing communication between devices",
            "A type of computer battery",
            "A storage device"
        ],
        answer: 1,
        explanation: "Protocols define how devices format, transmit, receive and interpret information."
    },
    {
        topic: "Network types",
        question: "A network connecting computers inside a university computer laboratory is most likely a:",
        options: [
            "WAN",
            "MAN",
            "LAN",
            "Satellite network"
        ],
        answer: 2,
        explanation: "A LAN connects devices within a limited geographical area, such as a room, building or campus."
    },
    {
        topic: "Network types",
        question: "What does WAN stand for?",
        options: [
            "Wireless Access Node",
            "Wide Area Network",
            "Web Application Network",
            "Wired Access Number"
        ],
        answer: 1,
        explanation: "WAN means Wide Area Network. It connects networks across large geographical distances."
    },
    {
        topic: "Network devices",
        question: "Which device forwards packets between different IP networks?",
        options: [
            "Keyboard",
            "Monitor",
            "Router",
            "Printer"
        ],
        answer: 2,
        explanation: "A router examines network-layer information and forwards packets towards their destination networks."
    },
    {
        topic: "Network topologies",
        question: "In which topology do devices connect to a central networking device?",
        options: [
            "Star topology",
            "Ring topology",
            "Bus topology",
            "Linear topology"
        ],
        answer: 0,
        explanation: "In a star topology, devices connect to a central device, commonly an Ethernet switch."
    },
    {
        topic: "Network architectures",
        question: "In a client-server architecture, what does the server do?",
        options: [
            "Only receives electricity",
            "Provides services or resources to clients",
            "Always replaces the router",
            "Prevents clients from communicating"
        ],
        answer: 1,
        explanation: "A server provides services or resources, while clients request and use those services."
    },
    {
        topic: "Network performance",
        question: "What does network latency measure?",
        options: [
            "The physical size of a router",
            "The time taken for data to travel between endpoints",
            "The number of computer keyboards",
            "The amount of storage on a server"
        ],
        answer: 1,
        explanation: "Latency measures communication delay. High latency can affect applications such as video calls and online games."
    },
    {
        topic: "Network security",
        question: "Which security principle ensures that information is accessible to authorised users when needed?",
        options: [
            "Confidentiality",
            "Integrity",
            "Availability",
            "Compression"
        ],
        answer: 2,
        explanation: "Availability is one of the CIA triad principles. It ensures systems and information remain accessible when required."
    }
];

const assessmentForm = document.getElementById("networkAssessment");
const questionsContainer = document.getElementById("assessmentQuestions");

const previousButton = document.getElementById("previousQuestion");
const nextButton = document.getElementById("nextQuestion");
const submitButton = document.getElementById("submitAssessment");

const counter = document.getElementById("questionCounter");
const percentage = document.getElementById("assessmentPercentage");
const progressBar = document.getElementById("assessmentProgressBar");

const resultsArea = document.getElementById("assessmentResults");
const finalScore = document.getElementById("finalScore");
const finalPercentage = document.getElementById("finalPercentage");
const statusMessage = document.getElementById("assessmentStatus");
const assessmentMessage = document.getElementById("assessmentMessage");
const answerReview = document.getElementById("answerReview");

const retakeButton = document.getElementById("retakeAssessment");
const completionMessage = document.getElementById("completionMessage");

const STORAGE_KEY = "masterclass-network-module-1";

let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);

let previousResult = null;


// Safely read saved progress
function getSavedProgress() {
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


// Save assessment progress
function saveProgress(score) {
    const saved = getSavedProgress();

    saved.attempts += 1;
    saved.bestScore = Math.max(saved.bestScore || 0, score);

    if (score >= 7) {
        saved.completed = true;
        saved.latestPassedScore = score;
    }

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch (error) {
        console.warn("Could not save assessment progress.");
    }

    updateCompletion();
}


// Update module completion information
function updateCompletion() {
    const saved = getSavedProgress();

    if (saved.completed) {
        completionMessage.textContent =
            "✓ Module 1 completed! Your best score is " +
            saved.bestScore + "/10. You can retake the assessment anytime.";
    } else {
        completionMessage.textContent =
            "Complete the assessment with at least 70% to pass Module 1.";
    }
}


// Display one question
function displayQuestion() {
    const question = questions[currentQuestion];

    counter.textContent =
        "Question " + (currentQuestion + 1) +
        " of " + questions.length;

    const progress = ((currentQuestion + 1) / questions.length) * 100;

    percentage.textContent = Math.round(progress) + "%";
    progressBar.style.width = progress + "%";

    questionsContainer.replaceChildren();

    const card = document.createElement("div");
    card.className = "assessment-question-card";

    const topic = document.createElement("p");
    topic.className = "assessment-topic";
    topic.textContent = question.topic;

    const heading = document.createElement("h3");
    heading.textContent = question.question;

    card.append(topic, heading);

    question.options.forEach((option, index) => {
        const label = document.createElement("label");
        label.className = "assessment-option";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "currentAnswer";
        radio.value = index;
        radio.checked = userAnswers[currentQuestion] === index;

        radio.addEventListener("change", () => {
            userAnswers[currentQuestion] = index;
        });

        const text = document.createElement("span");
        text.textContent = option;

        label.append(radio, text);
        card.appendChild(label);
    });

    questionsContainer.appendChild(card);

    previousButton.disabled = currentQuestion === 0;

    nextButton.hidden = currentQuestion === questions.length - 1;
    submitButton.hidden = currentQuestion !== questions.length - 1;
}


// Move to the next question
nextButton.addEventListener("click", () => {
    if (userAnswers[currentQuestion] === null) {
        alert("Please select an answer before continuing.");
        return;
    }

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        displayQuestion();
    }
});


// Move to the previous question
previousButton.addEventListener("click", () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
    }
});


// Submit the assessment
assessmentForm.addEventListener("submit", event => {
    event.preventDefault();

    if (userAnswers.includes(null)) {
        alert("Please answer every question before submitting.");
        return;
    }

    let score = 0;

    questions.forEach((question, index) => {
        if (userAnswers[index] === question.answer) {
            score++;
        }
    });

    const percentageScore = Math.round(
        (score / questions.length) * 100
    );

    const passed = score >= 7;

    previousResult = {
        score: score,
        percentage: percentageScore,
        passed: passed
    };

    saveProgress(score);
    showResults(score, percentageScore, passed);

});


// Display results and answer explanations
function showResults(score, percentageScore, passed) {
    assessmentForm.hidden = true;
    document.querySelector(".assessment-progress").hidden = true;

    resultsArea.hidden = false;

    finalScore.textContent = score + "/10";
    finalPercentage.textContent = percentageScore + "%";

    statusMessage.textContent = passed
        ? "Congratulations! You passed Module 1."
        : "Not quite there yet. Keep practising.";

    assessmentMessage.textContent = passed
        ? "You achieved the required pass mark. Review the explanations to strengthen your understanding."
        : "You need at least 7 correct answers to pass. Study the explanations below and try again.";

    answerReview.replaceChildren();

    questions.forEach((question, index) => {
        const correct = userAnswers[index] === question.answer;

        const review = document.createElement("article");
        review.className = "answer-review-item";

        const heading = document.createElement("h4");
        heading.textContent =
            (index + 1) + ". " + question.question;

        const yourAnswer = document.createElement("p");
        yourAnswer.textContent =
            "Your answer: " +
            (userAnswers[index] === null
                ? "Not answered"
                : question.options[userAnswers[index]]);

        const correctAnswer = document.createElement("p");
        correctAnswer.textContent =
            "Correct answer: " + question.options[question.answer];

        const explanation = document.createElement("p");
        explanation.textContent = "Explanation: " + question.explanation;

        const resultLabel = document.createElement("strong");
        resultLabel.className = correct
            ? "answer-correct"
            : "answer-incorrect";

        resultLabel.textContent = correct ? "Correct" : "Incorrect";

        review.append(
            heading,
            resultLabel,
            yourAnswer,
            correctAnswer,
            explanation
        );

        answerReview.appendChild(review);
    });

    resultsArea.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// Restart the assessment
retakeButton.addEventListener("click", () => {
    currentQuestion = 0;
    userAnswers = new Array(questions.length).fill(null);

    resultsArea.hidden = true;
    assessmentForm.hidden = false;
    document.querySelector(".assessment-progress").hidden = false;

    displayQuestion();

    document.getElementById("module-assessment").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});


// Start the assessment
displayQuestion();
updateCompletion();
