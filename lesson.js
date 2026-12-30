
const lessons = [
    {
        number: 1,
        title: "What is Cybersecurity?",
        description: "Understand the meaning, purpose and importance of cybersecurity.",
        objectives: [
            "Define cybersecurity.",
            "Identify important digital assets.",
            "Understand why cybersecurity matters.",
            "Recognise the role of security professionals."
        ],
        content: `
            <h2>1. Understanding cybersecurity</h2>
            <p>
                Cybersecurity is the practice of protecting computers,
                networks, applications and information from unauthorised
                access, damage, disruption or theft.
            </p>

            <p>
                As people increasingly use digital services for communication,
                education, banking and business, protecting information
                has become essential.
            </p>

            <h2>2. What are we protecting?</h2>
            <p>Cybersecurity protects several important digital assets:</p>
            <ul>
                <li><strong>Personal information:</strong> Names, addresses and private records.</li>
                <li><strong>Financial information:</strong> Banking and payment records.</li>
                <li><strong>Computer systems:</strong> Devices, servers and networks.</li>
                <li><strong>Business information:</strong> Customer records and company documents.</li>
            </ul>

            <h2>3. Why is cybersecurity important?</h2>
            <p>
                Weak security can lead to data exposure, financial losses,
                service interruptions and damage to an organisation's reputation.
            </p>

            <div class="lesson-example">
                <strong>Practical example</strong>
                <p>
                    A university stores student examination results in an
                    online system. Access controls and backups help protect
                    those records from unauthorised changes and accidental loss.
                </p>
            </div>

            <h2>4. Who works in cybersecurity?</h2>
            <ul>
                <li><strong>Security analyst:</strong> Monitors systems and investigates alerts.</li>
                <li><strong>Security engineer:</strong> Builds and maintains security controls.</li>
                <li><strong>Penetration tester:</strong> Assesses systems with explicit permission.</li>
                <li><strong>Incident responder:</strong> Helps organisations handle security incidents.</li>
            </ul>

            <h2>Lesson summary</h2>
            <p>
                Cybersecurity protects digital systems and information.
                It involves people, processes and technology working together.
            </p>
        `,
        question: "What is the main purpose of cybersecurity?",
        options: [
            "To make computers run faster",
            "To protect systems and information",
            "To create social media accounts",
            "To replace computer hardware"
        ],
        answer: 1,
        explanation: "Cybersecurity protects systems, networks, applications and information from digital threats."
    },

    {
        number: 2,
        title: "The CIA Triad",
        description: "Learn the three fundamental goals of information security.",
        objectives: [
            "Explain confidentiality.",
            "Explain integrity.",
            "Explain availability.",
            "Apply the CIA triad to everyday situations."
        ],
        content: `
            <h2>1. What is the CIA triad?</h2>
            <p>
                The CIA triad is a foundational information security model.
                It describes three important goals: Confidentiality,
                Integrity and Availability.
            </p>

            <h2>2. Confidentiality</h2>
            <p>
                Confidentiality means ensuring that information is only
                accessible to people who are authorised to see it.
            </p>
            <p>
                Common controls include passwords, access permissions
                and encryption.
            </p>

            <div class="lesson-example">
                <strong>Example</strong>
                <p>
                    A student's academic records should only be visible
                    to authorised students and university staff.
                </p>
            </div>

            <h2>3. Integrity</h2>
            <p>
                Integrity means protecting information from unauthorised
                or accidental modification.
            </p>
            <p>
                Controls include file permissions, digital signatures,
                hashes and audit logs.
            </p>

            <div class="lesson-example">
                <strong>Example</strong>
                <p>
                    Examination marks should not be changed by someone
                    without the required authority.
                </p>
            </div>

            <h2>4. Availability</h2>
            <p>
                Availability means ensuring that authorised users can
                access systems and information when they need them.
            </p>
            <p>
                Backups, maintenance, redundancy and recovery planning
                help support availability.
            </p>

            <div class="lesson-example">
                <strong>Example</strong>
                <p>
                    A university learning portal should remain accessible
                    to students during important examination periods.
                </p>
            </div>

            <h2>Lesson summary</h2>
            <ul>
                <li>Confidentiality: Keep information private.</li>
                <li>Integrity: Keep information accurate.</li>
                <li>Availability: Keep services accessible.</li>
            </ul>
        `,
        question: "Which CIA principle ensures information is not changed without permission?",
        options: [
            "Availability",
            "Confidentiality",
            "Integrity",
            "Authentication"
        ],
        answer: 2,
        explanation: "Integrity protects information against unauthorised or accidental changes."
    },

    {
        number: 3,
        title: "Threats, Vulnerabilities and Risks",
        description: "Understand the language used to describe cybersecurity problems.",
        objectives: [
            "Define a cybersecurity threat.",
            "Explain a vulnerability.",
            "Understand cybersecurity risk.",
            "Distinguish between the three concepts."
        ],
        content: `
            <h2>1. What is a threat?</h2>
            <p>
                A threat is a potential cause of harm to a system,
                organisation or information.
            </p>
            <p>
                Examples include malware, phishing, accidental deletion
                and equipment failure.
            </p>

            <h2>2. What is a vulnerability?</h2>
            <p>
                A vulnerability is a weakness that could be exploited
                or could contribute to a security problem.
            </p>
            <p>Examples include:</p>
            <ul>
                <li>Outdated software.</li>
                <li>Weak access controls.</li>
                <li>Unnecessary exposed services.</li>
                <li>Incorrect security configurations.</li>
            </ul>

            <h2>3. What is risk?</h2>
            <p>
                Risk describes the possibility and potential impact
                of a threat exploiting a vulnerability.
            </p>
            <p>
                Security teams assess risks to decide which problems
                need attention first.
            </p>

            <div class="lesson-example">
                <strong>Practical example</strong>
                <p>
                    An organisation uses outdated software. The outdated
                    software is a vulnerability. A threat could exploit
                    that weakness, potentially causing a data breach.
                    The resulting possibility and impact form part of
                    the organisation's risk.
                </p>
            </div>

            <h2>4. How can risk be reduced?</h2>
            <ul>
                <li>Install security updates.</li>
                <li>Use strong authentication.</li>
                <li>Restrict unnecessary access.</li>
                <li>Maintain reliable backups.</li>
                <li>Monitor systems and investigate unusual activity.</li>
            </ul>

            <h2>Lesson summary</h2>
            <p>
                A threat can cause harm, a vulnerability is a weakness,
                and risk considers the likelihood and impact of a problem.
            </p>
        `,
        question: "An outdated application contains a known security weakness. What is this weakness called?",
        options: [
            "A vulnerability",
            "Availability",
            "A backup",
            "Confidentiality"
        ],
        answer: 0,
        explanation: "A vulnerability is a weakness that could contribute to a security incident."
    },

    {
        number: 4,
        title: "Security Principles and Ethics",
        description: "Learn responsible security practices and professional conduct.",
        objectives: [
            "Understand least privilege.",
            "Explain defence in depth.",
            "Understand responsible security testing.",
            "Recognise the importance of permission."
        ],
        content: `
            <h2>1. Least privilege</h2>
            <p>
                The principle of least privilege means giving users
                and applications only the access they need to perform
                their responsibilities.
            </p>

            <div class="lesson-example">
                <strong>Example</strong>
                <p>
                    A university student may view their own academic
                    results but should not have permission to edit
                    the university's records.
                </p>
            </div>

            <h2>2. Defence in depth</h2>
            <p>
                Defence in depth uses multiple security controls
                rather than relying on a single protection mechanism.
            </p>
            <p>Examples include:</p>
            <ul>
                <li>Firewalls.</li>
                <li>Multi-factor authentication.</li>
                <li>Encryption.</li>
                <li>Backups.</li>
                <li>Security monitoring.</li>
            </ul>

            <h2>3. Ethical security testing</h2>
            <p>
                Security testing must have clear authorisation.
                The owner of a system should approve the testing
                activities and define the permitted scope.
            </p>

            <h2>4. Professional responsibility</h2>
            <ul>
                <li>Respect privacy and confidential information.</li>
                <li>Follow applicable laws and organisational rules.</li>
                <li>Report security problems responsibly.</li>
                <li>Do not access systems without permission.</li>
                <li>Keep accurate records of authorised work.</li>
            </ul>

            <div class="lesson-example">
                <strong>Professional example</strong>
                <p>
                    A company hires a security professional to assess
                    its website. The professional agrees on the systems,
                    permitted tests and reporting process before beginning.
                </p>
            </div>

            <h2>Lesson summary</h2>
            <p>
                Good cybersecurity requires technical knowledge,
                responsible behaviour and respect for authorisation.
            </p>
        `,
        question: "What must a security tester obtain before testing someone else's system?",
        options: [
            "A faster computer",
            "Permission from the system owner",
            "A public IP address",
            "A new operating system"
        ],
        answer: 1,
        explanation: "Security testing requires explicit authorisation and an agreed scope."
    }
];

const params = new URLSearchParams(window.location.search);
const lessonNumber = Number(params.get("lesson") || 1);

const currentIndex = lessons.findIndex(
    lesson => lesson.number === lessonNumber
);

const currentLesson = lessons[currentIndex];

const el = id => document.getElementById(id);

const completed = new Set(
    JSON.parse(localStorage.getItem("masterclass-module-1-progress") || "[]")
);

function updateProgress() {
    el("lessonProgress").value = completed.size;
    el("progressText").textContent =
        `${completed.size} of ${lessons.length} lessons completed`;
}

function buildNavigation() {
    el("lessonNavigation").replaceChildren();

    lessons.forEach(lesson => {
        const link = document.createElement("a");

        link.href = `lesson.html?module=1&lesson=${lesson.number}`;
        link.className = "lesson-nav-link";

        if (lesson.number === lessonNumber) {
            link.classList.add("active");
        }

        if (completed.has(lesson.number)) {
            link.classList.add("completed");
        }

        link.textContent =
            `${String(lesson.number).padStart(2, "0")}  ${lesson.title}`;

        el("lessonNavigation").appendChild(link);
    });
}

function showUnavailable() {
    el("lessonTitle").textContent = "Lesson not available yet";
    el("lessonDescription").textContent =
        "This lesson is not part of the current module.";
    el("lessonBody").textContent =
        "Please return to the course curriculum.";
    el("lessonObjectives").replaceChildren();
    el("exerciseQuestion").textContent = "";
    el("exerciseOptions").replaceChildren();
    el("checkAnswer").hidden = true;
    el("previousLesson").hidden = true;
    el("nextLesson").hidden = true;
}

function loadLesson() {
    if (!currentLesson) {
        showUnavailable();
        return;
    }

    document.title = `${currentLesson.title} | MASTERCLASS`;

    el("lessonNumber").textContent =
        `MODULE 01 · LESSON ${String(lessonNumber).padStart(2, "0")}`;

    el("lessonTitle").textContent = currentLesson.title;
    el("lessonDescription").textContent = currentLesson.description;
    el("lessonObjectives").replaceChildren();

    currentLesson.objectives.forEach(objective => {
        const item = document.createElement("li");
        item.textContent = objective;
        el("lessonObjectives").appendChild(item);
    });

    el("lessonBody").innerHTML = currentLesson.content;
    el("exerciseQuestion").textContent = currentLesson.question;
    el("exerciseFeedback").textContent = "";

    const options = el("exerciseOptions");
    options.replaceChildren();

    currentLesson.options.forEach((option, index) => {
        const label = document.createElement("label");
        label.className = "lesson-option";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "lesson-answer";
        radio.value = index;

        label.append(radio, document.createTextNode(option));
        options.appendChild(label);
    });

    const checkButton = el("checkAnswer");

    checkButton.onclick = () => {
        const selected = document.querySelector(
            'input[name="lesson-answer"]:checked'
        );

        const feedback = el("exerciseFeedback");

        if (!selected) {
            feedback.textContent = "Please select an answer first.";
            feedback.className = "feedback incorrect";
            return;
        }

        if (Number(selected.value) === currentLesson.answer) {
            completed.add(lessonNumber);

            localStorage.setItem(
                "masterclass-module-1-progress",
                JSON.stringify([...completed])
            );

            feedback.textContent =
                "Correct! " + currentLesson.explanation;

            feedback.className = "feedback correct";

            updateProgress();
            buildNavigation();
        } else {
            feedback.textContent =
                "Not quite. Review the lesson and try again.";

            feedback.className = "feedback incorrect";
        }
    };

    el("previousLesson").disabled = currentIndex === 0;
    el("nextLesson").disabled = currentIndex === lessons.length - 1;

    el("previousLesson").onclick = () => {
        if (currentIndex > 0) {
            window.location.href =
                `lesson.html?module=1&lesson=${lessons[currentIndex - 1].number}`;
        }
    };

    el("nextLesson").onclick = () => {
        if (currentIndex < lessons.length - 1) {
            window.location.href =
                `lesson.html?module=1&lesson=${lessons[currentIndex + 1].number}`;
        }
    };

    buildNavigation();
    updateProgress();
}

loadLesson();
