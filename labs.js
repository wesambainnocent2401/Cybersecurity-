
// MASTERCLASS - Password Security Lab

const passwordInput = document.getElementById("passwordInput");
const checkButton = document.getElementById("checkPassword");
const result = document.getElementById("passwordResult");

if (passwordInput && checkButton && result) {

    checkButton.addEventListener("click", () => {

        const password = passwordInput.value;

        if (!password) {
            result.textContent = "Please enter a sample password.";
            return;
        }

        let score = 0;
        const feedback = [];

        // Check password length
        if (password.length >= 12) {
            score++;
        } else {
            feedback.push("Use at least 12 characters.");
        }

        // Check for uppercase letters
        if (/[A-Z]/.test(password)) {
            score++;
        } else {
            feedback.push("Consider adding uppercase letters.");
        }

        // Check for lowercase letters
        if (/[a-z]/.test(password)) {
            score++;
        } else {
            feedback.push("Consider adding lowercase letters.");
        }

        // Check for numbers
        if (/[0-9]/.test(password)) {
            score++;
        } else {
            feedback.push("Consider including numbers.");
        }

        // Check for symbols
        if (/[^A-Za-z0-9]/.test(password)) {
            score++;
        } else {
            feedback.push("Consider including symbols.");
        }

        let strength = "";

        if (score <= 2) {
            strength = "Needs improvement";
        } else if (score <= 3) {
            strength = "Moderate";
        } else if (score === 4) {
            strength = "Good";
        } else {
            strength = "Strong";
        }

        result.replaceChildren();

        const heading = document.createElement("h3");
        heading.textContent = "Result: " + strength;

        const scoreText = document.createElement("p");
        scoreText.textContent = "Security checklist: " + score + "/5";

        result.append(heading, scoreText);

        const feedbackList = document.createElement("ul");

        if (feedback.length === 0) {
            const item = document.createElement("li");
            item.textContent = "All five checks passed!";
            feedbackList.appendChild(item);
        } else {
            feedback.forEach(message => {
                const item = document.createElement("li");
                item.textContent = message;
                feedbackList.appendChild(item);
            });
        }

        result.appendChild(feedbackList);

    });

}
