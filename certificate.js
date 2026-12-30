
const TOTAL_MODULES = 3;
const LESSONS_PER_MODULE = 4;
const TOTAL_LESSONS = 12;

const certificateProgress = document.getElementById("certificateProgress");
const certificateMessage = document.getElementById("certificateMessage");
const generateButton = document.getElementById("generateCertificate");

function getCompletedCount(moduleNumber) {
    const key = `masterclass-module-${moduleNumber}-progress`;

    try {
        const progress = JSON.parse(localStorage.getItem(key) || "[]");

        if (!Array.isArray(progress)) {
            return 0;
        }

        const validLessons = progress.filter(number =>
            Number.isInteger(number) &&
            number >= 1 &&
            number <= LESSONS_PER_MODULE
        );

        return new Set(validLessons).size;
    } catch (error) {
        return 0;
    }
}

function getTotalCompleted() {
    let total = 0;

    for (let module = 1; module <= TOTAL_MODULES; module++) {
        total += getCompletedCount(module);
    }

    return total;
}

function checkCertificateEligibility() {
    const completed = getTotalCompleted();

    certificateProgress.textContent =
        `${completed} / ${TOTAL_LESSONS} lessons completed`;

    generateButton.disabled = completed !== TOTAL_LESSONS;

    if (completed === TOTAL_LESSONS) {
        certificateMessage.textContent =
            "Congratulations! You have completed all lessons. You can generate your certificate.";
    } else {
        certificateMessage.textContent =
            `Complete ${TOTAL_LESSONS - completed} more lesson(s) to unlock your certificate.`;
    }
}

function generateCertificate() {
    if (getTotalCompleted() !== TOTAL_LESSONS) {
        certificateMessage.textContent =
            "You must complete all 12 lessons first.";
        return;
    }

    const nameInput = document.getElementById("learnerName");
    const name = nameInput.value.trim();

    if (name.length < 2) {
        certificateMessage.textContent =
            "Please enter your full name.";
        return;
    }

    document.getElementById("recipientName").textContent = name;

    const today = new Date();

    document.getElementById("completionDate").textContent =
        today.toLocaleDateString("en-KE", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    const reference = "MC-" +
        today.getFullYear() + "-" +
        Math.random().toString(36).substring(2, 10).toUpperCase();

    document.getElementById("certificateId").textContent = reference;

    document.getElementById("certificateForm").hidden = true;
    document.getElementById("certificate").hidden = false;
}

generateButton.addEventListener("click", generateCertificate);

checkCertificateEligibility();
