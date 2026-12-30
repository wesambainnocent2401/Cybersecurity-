
const totalLessonsPerModule = 4;
const totalModules = 3;
const totalLessons = totalLessonsPerModule * totalModules;

function getCompletedLessons(moduleNumber) {
    const progressKey = `masterclass-module-${moduleNumber}-progress`;

    try {
        const savedProgress = JSON.parse(
            localStorage.getItem(progressKey) || "[]"
        );

        if (!Array.isArray(savedProgress)) {
            return [];
        }

        return savedProgress.filter(number =>
            Number.isInteger(number) &&
            number >= 1 &&
            number <= totalLessonsPerModule
        );
    } catch (error) {
        return [];
    }
}

function updateModuleProgress(moduleNumber) {
    const completed = getCompletedLessons(moduleNumber);
    const count = completed.length;

    const percentage = Math.round(
        (count / totalLessonsPerModule) * 100
    );

    document.getElementById(`module${moduleNumber}Text`).textContent =
        `${count} of ${totalLessonsPerModule} lessons completed`;

    document.getElementById(`module${moduleNumber}Bar`).style.width =
        `${percentage}%`;

    return count;
}

function updateDashboard() {
    let totalCompleted = 0;

    for (let moduleNumber = 1; moduleNumber <= totalModules; moduleNumber++) {
        totalCompleted += updateModuleProgress(moduleNumber);
    }

    const overallPercentage = Math.round(
        (totalCompleted / totalLessons) * 100
    );

    document.getElementById("overallProgress").textContent =
        `${overallPercentage}%`;

    document.getElementById("overallProgressBar").style.width =
        `${overallPercentage}%`;

    document.getElementById("completedLessons").textContent =
        `${totalCompleted} / ${totalLessons}`;
}

updateDashboard();
