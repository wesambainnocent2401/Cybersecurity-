
// MASTERCLASS - Main Website Functions

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");

if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
        const isOpen = sidebar.classList.toggle("open");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );
    });

    sidebar.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            sidebar.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// Automatic copyright year
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

// Course search
const search = document.getElementById("siteSearch");
const courseCards = document.querySelectorAll(".course-card");

if (search) {
    search.addEventListener("input", () => {
        const query = search.value.trim().toLowerCase();
        let visibleCourses = 0;

        courseCards.forEach(card => {
            const matches = card.textContent
                .toLowerCase()
                .includes(query);

            card.hidden = !matches;

            if (matches) {
                visibleCourses++;
            }
        });

        let message = document.getElementById("searchStatus");

        if (!message && search.parentElement) {
            message = document.createElement("p");
            message.id = "searchStatus";
            message.className = "search-status";
            search.parentElement.insertAdjacentElement(
                "afterend",
                message
            );
        }

        if (message) {
            message.textContent = query && visibleCourses === 0
                ? "No matching courses found."
                : query
                    ? `${visibleCourses} course(s) found.`
                    : "";
        }
    });
}

// Read saved lesson progress
function getModuleProgress(moduleNumber) {
    const key = `masterclass-module-${moduleNumber}-progress`;

    try {
        const saved = JSON.parse(localStorage.getItem(key) || "[]");

        if (!Array.isArray(saved)) {
            return [];
        }

        return [...new Set(saved)].filter(number =>
            Number.isInteger(number) &&
            number >= 1 &&
            number <= 4
        );
    } catch (error) {
        return [];
    }
}

// Update the homepage learning section
function updateLearningSection() {
    const learningArea = document.querySelector(".empty-learning");

    if (!learningArea) return;

    const modules = [
        {
            number: 1,
            title: "Introduction to Cybersecurity"
        },
        {
            number: 2,
            title: "Computer and Networking Fundamentals"
        },
        {
            number: 3,
            title: "Linux Fundamentals"
        }
    ];

    let totalCompleted = 0;
    let moduleContent = "";

    modules.forEach(module => {
        const completed = getModuleProgress(module.number);
        const count = completed.length;

        totalCompleted += count;

        const percentage = Math.round((count / 4) * 100);

        const nextLesson = [1, 2, 3, 4].find(
            number => !completed.includes(number)
        );

        const lessonToOpen = nextLesson || 4;

        moduleContent += `
            <div class="home-progress-item">
                <div class="home-progress-heading">
                    <strong>${module.title}</strong>
                    <span>${count}/4</span>
                </div>

                <div class="progress-track">
                    <div class="progress-fill"
                         style="width: ${percentage}%"></div>
                </div>

                <a href="lesson.html?module=${module.number}&lesson=${lessonToOpen}">
                    ${count === 4 ? "Review module →" : "Continue learning →"}
                </a>
            </div>
        `;
    });

    learningArea.innerHTML = `
        <div class="home-learning-summary">
            <h3>Your learning progress</h3>
            <p>${totalCompleted} of 12 lessons completed</p>

            <div class="progress-track">
                <div class="progress-fill"
                     style="width: ${(totalCompleted / 12) * 100}%"></div>
            </div>
        </div>

        ${moduleContent}

        <a href="dashboard.html" class="secondary-button">
            View full dashboard →
        </a>
    `;
}

// Run homepage progress update
updateLearningSection();
