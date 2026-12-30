
const cybersecurityLessons = [
    {
        module: 1,
        lesson: 1,
        title: "What is Cybersecurity?",
        topic: "Introduction to Cybersecurity"
    },
    {
        module: 1,
        lesson: 2,
        title: "The CIA Triad",
        topic: "Introduction to Cybersecurity"
    },
    {
        module: 1,
        lesson: 3,
        title: "Threats, Vulnerabilities and Risks",
        topic: "Introduction to Cybersecurity"
    },
    {
        module: 1,
        lesson: 4,
        title: "Security Principles and Ethics",
        topic: "Introduction to Cybersecurity"
    },
    {
        module: 2,
        lesson: 1,
        title: "Computer Systems and Hardware",
        topic: "Computer and Networking Fundamentals"
    },
    {
        module: 2,
        lesson: 2,
        title: "IP Addresses and MAC Addresses",
        topic: "Computer and Networking Fundamentals"
    },
    {
        module: 2,
        lesson: 3,
        title: "DNS, HTTP and HTTPS",
        topic: "Computer and Networking Fundamentals"
    },
    {
        module: 2,
        lesson: 4,
        title: "TCP and UDP Protocols",
        topic: "Computer and Networking Fundamentals"
    },
    {
        module: 3,
        lesson: 1,
        title: "Introduction to Linux",
        topic: "Linux Fundamentals"
    },
    {
        module: 3,
        lesson: 2,
        title: "The Linux Terminal and Basic Commands",
        topic: "Linux Fundamentals"
    },
    {
        module: 3,
        lesson: 3,
        title: "Linux Files, Directories and Permissions",
        topic: "Linux Fundamentals"
    },
    {
        module: 3,
        lesson: 4,
        title: "Linux Processes and Services",
        topic: "Linux Fundamentals"
    }
];

const searchInput = document.getElementById("lessonSearch");
const searchResults = document.getElementById("searchResults");
const searchMessage = document.getElementById("searchMessage");

function displayLessons(lessons) {
    searchResults.innerHTML = "";

    if (lessons.length === 0) {
        searchMessage.textContent = "No matching lessons found.";
        return;
    }

    searchMessage.textContent = `${lessons.length} lesson(s) found.`;

    lessons.forEach(lesson => {
        const card = document.createElement("div");
        card.className = "search-result-card";

        const title = document.createElement("h3");
        title.textContent = lesson.title;

        const topic = document.createElement("p");
        topic.textContent = lesson.topic;

        const link = document.createElement("a");
        link.href = `lesson.html?module=${lesson.module}&lesson=${lesson.lesson}`;
        link.textContent = "Open Lesson →";

        card.append(title, topic, link);
        searchResults.appendChild(card);
    });
}

searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();

    if (!query) {
        searchResults.innerHTML = "";
        searchMessage.textContent = "";
        return;
    }

    const filteredLessons = cybersecurityLessons.filter(lesson =>
        lesson.title.toLowerCase().includes(query) ||
        lesson.topic.toLowerCase().includes(query)
    );

    displayLessons(filteredLessons);
});
