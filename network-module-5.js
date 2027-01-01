
const questions = [
    {
        question: "What does IP stand for?",
        options: [
            "Internet Process",
            "Internet Protocol",
            "Internal Programming",
            "Information Protection"
        ],
        answer: 1,
        explanation: "IP stands for Internet Protocol. It provides logical addressing and packet-forwarding rules for network communication."
    },
    {
        question: "How many bits does an IPv4 address contain?",
        options: [
            "16 bits",
            "32 bits",
            "64 bits",
            "128 bits"
        ],
        answer: 1,
        explanation: "IPv4 addresses contain 32 bits divided into four octets, with each octet containing eight bits."
    },
    {
        question: "How many bits does an IPv6 address contain?",
        options: [
            "32 bits",
            "48 bits",
            "64 bits",
            "128 bits"
        ],
        answer: 3,
        explanation: "IPv6 uses 128-bit addresses, providing a much larger address space than IPv4."
    },
    {
        question: "What is the decimal value of binary 11000000?",
        options: [
            "128",
            "192",
            "200",
            "224"
        ],
        answer: 1,
        explanation: "The binary digits represent 128 + 64, which equals decimal 192."
    },
    {
        question: "Which of these is a private IPv4 address?",
        options: [
            "8.8.8.8",
            "192.168.1.10",
            "203.0.113.20",
            "1.1.1.1"
        ],
        answer: 1,
        explanation: "192.168.1.10 belongs to the private 192.168.0.0/16 IPv4 address range."
    },
    {
        question: "What does a /24 CIDR prefix mean?",
        options: [
            "24 host bits",
            "24 network bits",
            "24 total addresses",
            "24 routers"
        ],
        answer: 1,
        explanation: "A /24 prefix means that the first 24 bits identify the network. The remaining eight bits form the host portion."
    },
    {
        question: "What is the common IPv4 loopback address?",
        options: [
            "192.168.1.1",
            "10.0.0.1",
            "127.0.0.1",
            "255.255.255.255"
        ],
        answer: 2,
        explanation: "127.0.0.1 is the commonly used IPv4 loopback address. It allows a device to communicate with its own networking stack."
    },
    {
        question: "What does DHCP commonly provide to network devices?",
        options: [
            "Automatic network configuration",
            "Physical cable connections",
            "Antivirus protection",
            "Website development tools"
        ],
        answer: 0,
        explanation: "DHCP can automatically provide an IP address, subnet mask, default gateway and DNS server information."
    },
    {
        question: "Which IPv6 address represents loopback?",
        options: [
            "fe80::1",
            "2001:db8::1",
            "::1",
            "ff02::1"
        ],
        answer: 2,
        explanation: "::1 is the IPv6 loopback address. It serves a similar purpose to 127.0.0.1 in IPv4."
    },
    {
        question: "What is the main purpose of a default gateway?",
        options: [
            "To store passwords",
            "To connect a host to other networks",
            "To convert binary into decimal",
            "To replace a subnet mask"
        ],
        answer: 1,
        explanation: "A default gateway is normally the router or Layer 3 device a host uses to send traffic outside its local subnet."
    }
];

const PASS_MARK = 7;
const STORAGE_KEY = "masterclass-network-module-5";

const assessment = document.getElementById("networkAssessment");

let currentQuestion = 0;
let selectedAnswers = [];
let submitted = false;

function getSavedProgress() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) {
            return {
                completed: false,
                bestScore: 0,
                attempts: 0
            };
        }

        const data = JSON.parse(saved);

        return {
            completed: Boolean(data.completed),
            bestScore: Number(data.bestScore) || 0,
            attempts: Number(data.attempts) || 0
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
    const previous = getSavedProgress();

    const progress = {
        completed: previous.completed || score >= PASS_MARK,
        bestScore: Math.max(previous.bestScore, score),
        attempts: previous.attempts + 1
    };

    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(progress)
        );
    } catch (error) {
        console.warn("Progress could not be saved.", error);
    }

    return progress;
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

function renderAssessment() {
    if (!assessment) {
        return;
    }

    assessment.innerHTML = "";

    const progress = getSavedProgress();

    const heading = createElement(
        "h3",
        "",
        "Your Module 5 Assessment"
    );

    assessment.appendChild(heading);

    const savedInfo = createElement(
        "p",
        "",
        `Previous attempts: ${progress.attempts} | Best score: ${progress.bestScore}/${questions.length}`
    );

    assessment.appendChild(savedInfo);

    if (progress.completed) {
        assessment.appendChild(
            createElement(
                "p",
                "ip-note",
                "You have previously passed this module. You can still retake the assessment to improve your score."
            )
        );
    }

    const question = questions[currentQuestion];

    const progressText = createElement(
        "p",
        "",
        `Question ${currentQuestion + 1} of ${questions.length}`
    );

    assessment.appendChild(progressText);

    const progressTrack = createElement("div");
    progressTrack.style.height = "8px";
    progressTrack.style.background = "#29213e";
    progressTrack.style.borderRadius = "10px";
    progressTrack.style.overflow = "hidden";
    progressTrack.style.marginBottom = "20px";

    const progressFill = createElement("div");
    progressFill.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;
    progressFill.style.height = "100%";
    progressFill.style.background =
        "linear-gradient(90deg, #a855f7, #ec4899)";

    progressTrack.appendChild(progressFill);
    assessment.appendChild(progressTrack);

    const questionTitle = createElement(
        "h3",
        "",
        question.question
    );

    assessment.appendChild(questionTitle);

    const optionsContainer = createElement("div");

    question.options.forEach((option, index) => {
        const label = createElement("label");

        label.style.display = "flex";
        label.style.alignItems = "center";
        label.style.gap = "12px";
        label.style.padding = "13px";
        label.style.margin = "10px 0";
        label.style.background = "#1c2038";
        label.style.border = "1px solid rgba(168,85,247,.25)";
        label.style.borderRadius = "9px";
        label.style.cursor = "pointer";

        const radio = document.createElement("input");

        radio.type = "radio";
        radio.name = "module5Answer";
        radio.value = index;
        radio.checked = selectedAnswers[currentQuestion] === index;
        radio.disabled = submitted;

        radio.addEventListener("change", () => {
            selectedAnswers[currentQuestion] = index;
        });

        const text = createElement("span", "", option);

        label.appendChild(radio);
        label.appendChild(text);

        optionsContainer.appendChild(label);
    });

    assessment.appendChild(optionsContainer);

    const controls = createElement("div");

    controls.style.display = "flex";
    controls.style.flexWrap = "wrap";
    controls.style.gap = "10px";
    controls.style.marginTop = "20px";

    if (currentQuestion > 0) {
        const previousButton = createElement(
            "button",
            "",
            "Previous"
        );

        previousButton.type = "button";
        previousButton.style.padding = "11px 18px";
        previousButton.style.borderRadius = "8px";
        previousButton.style.border = "0";
        previousButton.style.cursor = "pointer";

        previousButton.addEventListener("click", () => {
            currentQuestion--;
            renderAssessment();
        });

        controls.appendChild(previousButton);
    }

    if (currentQuestion < questions.length - 1) {
        const nextButton = createElement(
            "button",
            "",
            "Next Question"
        );

        nextButton.type = "button";
        nextButton.style.padding = "11px 18px";
        nextButton.style.borderRadius = "8px";
        nextButton.style.border = "0";
        nextButton.style.background = "#9333ea";
        nextButton.style.color = "#fff";
        nextButton.style.cursor = "pointer";

        nextButton.addEventListener("click", () => {
            if (selectedAnswers[currentQuestion] === undefined) {
                alert("Please select an answer first.");
                return;
            }

            currentQuestion++;
            renderAssessment();
        });

        controls.appendChild(nextButton);
    } else {
        const submitButton = createElement(
            "button",
            "",
            "Submit Assessment"
        );

        submitButton.type = "button";
        submitButton.style.padding = "11px 18px";
        submitButton.style.borderRadius = "8px";
        submitButton.style.border = "0";
        submitButton.style.background =
            "linear-gradient(90deg, #9333ea, #db2777)";
        submitButton.style.color = "#fff";
        submitButton.style.fontWeight = "700";
        submitButton.style.cursor = "pointer";

        submitButton.addEventListener("click", submitAssessment);

        controls.appendChild(submitButton);
    }

    assessment.appendChild(controls);
}

function submitAssessment() {
    if (selectedAnswers.some(answer => answer === undefined)) {
        alert("Please answer all questions before submitting.");
        return;
    }

    submitted = true;

    let score = 0;

    questions.forEach((question, index) => {
        if (selectedAnswers[index] === question.answer) {
            score++;
        }
    });

    const passed = score >= PASS_MARK;
    const progress = saveProgress(score);

    renderResults(score, passed, progress);
}

function renderResults(score, passed, progress) {
    assessment.innerHTML = "";

    const resultTitle = createElement(
        "h2",
        "",
        passed ? "Congratulations! You passed." : "Keep practising!"
    );

    resultTitle.style.color = passed ? "#34d399" : "#f472b6";

    assessment.appendChild(resultTitle);

    const scoreText = createElement(
        "p",
        "",
        `Your score: ${score}/${questions.length}`
    );

    assessment.appendChild(scoreText);

    const percentage = Math.round(
        (score / questions.length) * 100
    );

    assessment.appendChild(
        createElement("p", "", `Percentage: ${percentage}%`)
    );

    assessment.appendChild(
        createElement(
            "p",
            "ip-note",
            passed
                ? "You achieved the required score of 70%. Your successful completion has been saved in this browser."
                : "You need at least 7 correct answers to pass. Review the explanations below and try again."
        )
    );

    assessment.appendChild(
        createElement(
            "p",
            "",
            `Best score: ${progress.bestScore}/${questions.length} | Total attempts: ${progress.attempts}`
        )
    );

    const reviewTitle = createElement(
        "h3",
        "",
        "Answer Review and Explanations"
    );

    assessment.appendChild(reviewTitle);

    questions.forEach((question, index) => {
        const correct = selectedAnswers[index] === question.answer;

        const review = createElement("div");

        review.style.background = "#1c2038";
        review.style.border = "1px solid rgba(168,85,247,.2)";
        review.style.borderRadius = "10px";
        review.style.padding = "15px";
        review.style.margin = "13px 0";

        review.appendChild(
            createElement(
                "h4",
                "",
                `${index + 1}. ${question.question}`
            )
        );

        review.appendChild(
            createElement(
                "p",
                "",
                `Your answer: ${question.options[selectedAnswers[index]]}`
            )
        );

        review.appendChild(
            createElement(
                "p",
                "",
                `Correct answer: ${question.options[question.answer]}`
            )
        );

        const status = createElement(
            "p",
            "",
            correct ? "Correct answer" : "Incorrect answer"
        );

        status.style.color = correct ? "#34d399" : "#f472b6";
        status.style.fontWeight = "bold";

        review.appendChild(status);

        review.appendChild(
            createElement(
                "p",
                "",
                `Explanation: ${question.explanation}`
            )
        );

        assessment.appendChild(review);
    });

    const retakeButton = createElement(
        "button",
        "",
        "Retake Assessment"
    );

    retakeButton.type = "button";
    retakeButton.style.padding = "12px 20px";
    retakeButton.style.marginTop = "15px";
    retakeButton.style.border = "0";
    retakeButton.style.borderRadius = "8px";
    retakeButton.style.background =
        "linear-gradient(90deg, #9333ea, #db2777)";
    retakeButton.style.color = "#fff";
    retakeButton.style.fontWeight = "700";
    retakeButton.style.cursor = "pointer";

    retakeButton.addEventListener("click", () => {
        currentQuestion = 0;
        selectedAnswers = [];
        submitted = false;

        renderAssessment();

        document.getElementById("assessment").scrollIntoView({
            behavior: "smooth"
        });
    });

    assessment.appendChild(retakeButton);
}

if (assessment) {
    renderAssessment();
}
