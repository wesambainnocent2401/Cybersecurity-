
// MASTERCLASS - Phishing Awareness Lab

const quiz = document.getElementById("phishingQuiz");
const result = document.getElementById("phishingResult");

if (quiz && result) {

    quiz.addEventListener("submit", function(event) {
        event.preventDefault();

        const selected = Array.from(
            quiz.querySelectorAll('input[name="warning"]:checked')
        ).map(input => input.value);

        const correct = ["urgency", "generic", "threat"];

        const score = selected.filter(
            answer => correct.includes(answer)
        ).length;

        const hasIncorrect = selected.includes("normal");

        result.replaceChildren();

        const heading = document.createElement("h3");
        heading.textContent = "Your score: " + score + "/3";

        const explanation = document.createElement("p");

        if (score === 3 && !hasIncorrect) {
            explanation.textContent =
                "Excellent! You identified all the warning signs.";
        } else {
            explanation.textContent =
                "Good attempt. Review the warning signs and try again.";
        }

        const details = document.createElement("p");
        details.textContent =
            "The warning signs include urgency, a generic greeting " +
            "and threats of account restrictions.";

        result.append(heading, explanation, details);
    });

}
