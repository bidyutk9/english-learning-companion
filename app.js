
/* ============================================================
   ENGLISH LEARNING COMPANION
   BIDYUTSCREATIONS
   Create • Inspire • Grow

   English | Assamese | Hindi
   Beginner to Advanced
============================================================ */


/* ===================== 1. STORAGE KEYS ===================== */

const STORAGE_KEYS = {
    theme: "elc_theme",
    language: "elc_language",
    level: "elc_level",
    completedLessons: "elc_completed_lessons",
    completedQuizzes: "elc_completed_quizzes",
    learningStreak: "elc_learning_streak",
    totalPoints: "elc_total_points"
};


/* ===================== 2. ELEMENT REFERENCES ===================== */

const themeToggle = document.getElementById("themeToggle");
const supportLanguage = document.getElementById("supportLanguage");

const completedLessonsElement =
    document.getElementById("completedLessons");

const completedQuizzesElement =
    document.getElementById("completedQuizzes");

const learningStreakElement =
    document.getElementById("learningStreak");

const totalPointsElement =
    document.getElementById("totalPoints");

const overallProgressElement =
    document.getElementById("overallProgress");

const progressFillElement =
    document.getElementById("progressFill");

const levelCards = document.querySelectorAll("[data-level]");


/* ===================== 3. SAFE STORAGE ===================== */

function getStoredValue(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : value;
    } catch (error) {
        return fallback;
    }
}


function saveStoredValue(key, value) {
    try {
        localStorage.setItem(key, String(value));
    } catch (error) {
        console.warn("Could not save preference:", error);
    }
}


function getStoredNumber(key) {
    const value = Number(getStoredValue(key, 0));

    return Number.isFinite(value) && value >= 0
        ? value
        : 0;
}


/* ===================== 4. DARK MODE ===================== */

function applyTheme(theme) {

    const isDark = theme === "dark";

    document.body.classList.toggle("dark-theme", isDark);

    if (themeToggle) {
        themeToggle.textContent = isDark ? "☀️" : "🌙";

        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );

        themeToggle.setAttribute(
            "title",
            isDark ? "Light Mode" : "Dark Mode"
        );
    }
}


function initializeTheme() {

    const savedTheme = getStoredValue("elc_theme", "light");

    applyTheme(savedTheme);

    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            const isDark =
                document.body.classList.contains("dark-theme");

            const newTheme = isDark ? "light" : "dark";

            saveStoredValue(STORAGE_KEYS.theme, newTheme);

            applyTheme(newTheme);
        });
    }
}


/* ===================== 5. SUPPORT LANGUAGE ===================== */

function initializeLanguage() {

    if (!supportLanguage) return;

    const savedLanguage =
        getStoredValue(STORAGE_KEYS.language, "as");

    const availableLanguages = ["as", "en", "hi"];

    supportLanguage.value =
        availableLanguages.includes(savedLanguage)
            ? savedLanguage
            : "as";

    supportLanguage.addEventListener("change", function () {

        saveStoredValue(
            STORAGE_KEYS.language,
            supportLanguage.value
        );

    });
}


/* ===================== 6. LEARNING LEVEL ===================== */

function initializeLearningLevel() {

    const savedLevel = getStoredValue(
        STORAGE_KEYS.level,
        "A1"
    );

    updateActiveLevel(savedLevel);

    levelCards.forEach(function (card) {

        card.addEventListener("click", function () {

            const selectedLevel =
                card.getAttribute("data-level");

            if (!selectedLevel) return;

            saveStoredValue(
                STORAGE_KEYS.level,
                selectedLevel
            );

            updateActiveLevel(selectedLevel);

        });

    });
}


function updateActiveLevel(selectedLevel) {

    levelCards.forEach(function (card) {

        const cardLevel =
            card.getAttribute("data-level");

        const isActive = cardLevel === selectedLevel;

        card.classList.toggle("active", isActive);

        card.setAttribute(
            "aria-pressed",
            String(isActive)
        );

    });

}


/* ===================== 7. DASHBOARD STATISTICS ===================== */

function updateDashboard() {

    const lessons = getStoredNumber(
        STORAGE_KEYS.completedLessons
    );

    const quizzes = getStoredNumber(
        STORAGE_KEYS.completedQuizzes
    );

    const streak = getStoredNumber(
        STORAGE_KEYS.learningStreak
    );

    const points = getStoredNumber(
        STORAGE_KEYS.totalPoints
    );


    if (completedLessonsElement) {
        completedLessonsElement.textContent = lessons;
    }

    if (completedQuizzesElement) {
        completedQuizzesElement.textContent = quizzes;
    }

    if (learningStreakElement) {
        learningStreakElement.textContent = streak;
    }

    if (totalPointsElement) {
        totalPointsElement.textContent = points;
    }

}


/* ===================== 8. LEARNING PROGRESS ===================== */

function updateProgress() {

    const lessons = getStoredNumber(
        STORAGE_KEYS.completedLessons
    );

    const quizzes = getStoredNumber(
        STORAGE_KEYS.completedQuizzes
    );

    /*
       Initial progress model:
       100 completed learning activities = 100% progress.

       This will be connected to actual lesson and quiz
       completion in later development stages.
    */

    const totalActivities = lessons + quizzes;

    const progress = Math.min(
        100,
        Math.round(totalActivities)
    );


    if (overallProgressElement) {

        overallProgressElement.textContent =
            progress + "%";

    }


    if (progressFillElement) {

        progressFillElement.style.width =
            progress + "%";

        progressFillElement.setAttribute(
            "aria-valuenow",
            progress
        );

    }

}


/* ===================== 9. NAVIGATION ===================== */

function initializeNavigation() {

    const navigationLinks =
        document.querySelectorAll(".nav-links a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navigationLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            link.classList.add("active");

        });

    });

}


/* ===================== 10. INITIALIZE APPLICATION ===================== */

function initializeApp() {

    initializeTheme();

    initializeLanguage();

    initializeLearningLevel();

    initializeNavigation();

    updateDashboard();

    updateProgress();

    console.log(
        "English Learning Companion initialized successfully."
    );

}


/* ===================== START APPLICATION ===================== */

document.addEventListener(
    "DOMContentLoaded",
    initializeApp
);
