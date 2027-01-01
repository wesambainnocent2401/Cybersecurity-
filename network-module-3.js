
const questions = [
    {
        question: "What is the main purpose of transmission media?",
        options: [
            "To store computer files",
            "To carry signals between network devices",
            "To create passwords",
            "To manage operating systems"
        ],
        answer: 1,
        explanation: "Transmission media provide the path through which signals travel between communicating network devices."
    },
    {
        question: "Which of the following is a guided transmission medium?",
        options: [
            "Radio waves",
            "Microwaves",
            "Twisted-pair cable",
            "Infrared signals"
        ],
        answer: 2,
        explanation: "Twisted-pair cable is a guided medium because signals travel through physical copper conductors."
    },
    {
        question: "What does UTP stand for?",
        options: [
            "Universal Transmission Protocol",
            "Unshielded Twisted Pair",
            "Unified Transfer Path",
            "Unprotected Transmission Port"
        ],
        answer: 1,
        explanation: "UTP means Unshielded Twisted Pair. It is commonly used in Ethernet cabling."
    },
    {
        question: "What is one purpose of twisting copper wire pairs?",
        options: [
            "To increase cable weight",
            "To reduce electromagnetic interference",
            "To store network information",
            "To generate wireless signals"
        ],
        answer: 1,
        explanation: "Twisting helps reduce electromagnetic interference and crosstalk between cable pairs."
    },
    {
        question: "Which type of signal does fibre-optic cable use?",
        options: [
            "Electrical signals",
            "Sound waves",
            "Light pulses",
            "Magnetic signals"
        ],
        answer: 2,
        explanation: "Fibre-optic cables transmit information using light travelling through optical fibres."
    },
    {
        question: "What is the central light-carrying region of an optical fibre called?",
        options: [
            "Outer jacket",
            "Core",
            "Connector",
            "Coating"
        ],
        answer: 1,
        explanation: "The core is the central region through which light travels in an optical fibre."
    },
    {
        question: "Which wireless technology is commonly used for local area networking?",
        options: [
            "Wi-Fi",
            "SATA",
            "HDMI",
            "USB"
        ],
        answer: 0,
        explanation: "Wi-Fi provides wireless local area network connectivity."
    },
    {
        question: "What is the main function of a Network Interface Card?",
        options: [
            "To edit documents",
            "To connect a device to a network",
            "To increase screen brightness",
            "To compress photographs"
        ],
        answer: 1,
        explanation: "A NIC provides a network interface that enables a device to send and receive network data."
    },
    {
        question: "What does attenuation mean in networking?",
        options: [
            "An increase in IP addresses",
            "A reduction in signal strength",
            "A change in computer language",
            "An increase in storage capacity"
        ],
        answer: 1,
        explanation: "Attenuation is the reduction of signal strength as a signal travels through a transmission medium."
    },
    {
        question: "What does full-duplex communication allow?",
        options: [
            "Communication in one direction only",
            "Communication in both directions, but not simultaneously",
            "Simultaneous transmission and reception",
            "Communication without network interfaces"
        ],
        answer: 2,
        explanation: "Full-duplex allows both communicating devices to transmit and receive simultaneously."
    }
];

const storageKey = "masterclass-network-module-3";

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

    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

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

    const radioButtons =
        questionContainer.querySelectorAll('input[name="answer"]');

    radioButtons.forEach(radio => {

        radio.addEventListener("change", () => {
            answers[currentQuestion] = Number(radio.value);
        });

    });

    previousButton.disabled = currentQuestion === 0;

    const lastQuestion =
        currentQuestion === questions.length - 1;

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

    const unanswered =
        answers.some(answer => answer === null);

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

    const status =
        document.getElementById("assessmentStatus");

    status.textContent = passed
        ? "Congratulations! Module 3 passed."
        : "Not passed yet. Review the lessons and try again.";

    status.className = passed
        ? "answer-correct"
        : "answer-incorrect";

    document.getElementById("assessmentMessage").textContent =
        passed
            ? "You achieved the required 70%. Your completion has been saved on this device."
            : "You need at least 7 correct answers to pass. Review the explanations and retake the assessment.";

    const review =
        document.getElementById("answerReview");

    review.innerHTML = "";

    questions.forEach((question, index) => {

        const correct =
            answers[index] === question.answer;

        const yourAnswer = answers[index] === null
            ? "Not answered"
            : question.options[answers[index]];

        const item = document.createElement("div");

        item.className = correct
            ? "answer-review-item answer-correct"
            : "answer-review-item answer-incorrect";

        const heading = document.createElement("h4");
        heading.textContent = `${index + 1}. ${question.question}`;

        const answer = document.createElement("p");
        answer.textContent = `Your answer: ${yourAnswer}`;

        const correctAnswer = document.createElement("p");
        correctAnswer.textContent =
            `Correct answer: ${question.options[question.answer]}`;

        const explanation = document.createElement("p");
        explanation.textContent =
            `Explanation: ${question.explanation}`;

        const result = document.createElement("p");
        result.textContent = correct ? "Correct" : "Incorrect";

        item.append(
            heading,
            answer,
            correctAnswer,
            explanation,
            result
        );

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
            `Module 3 completed! Best score: ${saved.bestScore}/10. Attempts: ${saved.attempts}.`;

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
