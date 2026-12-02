
/* ============================================================
   ENGLISH LEARNING COMPANION
   LEARNING PROGRESS MODULE
   BIDYUTSCREATIONS
   Create • Inspire • Grow
============================================================ */

(() => {
    "use strict";

    const STORAGE_KEYS = {
        learnedWords: "elc_learned_words",
        savedWords: "elc_saved_words",
        flashcards: "elc_flashcard_practised",
        quiz: "elc_quiz_results",
        reading: "elc_reading_results",
        daily: "elc_daily_challenges",
        writing: "elc_writing_drafts"
    };

    const elements = {
        learnedWords: document.getElementById("progressLearnedWords"),
        savedWords: document.getElementById("progressSavedWords"),
        flashcards: document.getElementById("progressFlashcards"),
        quizAttempts: document.getElementById("progressQuizAttempts"),
        quizBest: document.getElementById("progressQuizBest"),
        readingAttempts: document.getElementById("progressReadingAttempts"),
        readingBest: document.getElementById("progressReadingBest"),
        dailyCompleted: document.getElementById("progressDailyCompleted"),
        writingDrafts: document.getElementById("progressWritingDrafts"),
        overall: document.getElementById("progressOverall"),
        refresh: document.getElementById("progressRefresh"),
        reset: document.getElementById("progressReset"),
        message: document.getElementById("progressMessage")
    };

    function readStorage(key, fallback) {
        try {
            const value = localStorage.getItem(key);

            if (value === null) {
                return fallback;
            }

            return JSON.parse(value);
        } catch {
            return fallback;
        }
    }

    function getArrayCount(key) {
        const value = readStorage(key, []);

        return Array.isArray(value) ? value.length : 0;
    }

    function getNumber(value) {
        const number = Number(value);

        return Number.isFinite(number) ? number : 0;
    }

    function getDailyCompletedCount() {
        const history = readStorage(STORAGE_KEYS.daily, {});

        if (!history || typeof history !== "object") {
            return 0;
        }

        return Object.values(history).filter(item =>
            item && item.completed === true
        ).length;
    }

    function getWritingDraftCount() {
        const drafts = readStorage(STORAGE_KEYS.writing, {});

        if (Array.isArray(drafts)) {
            return drafts.length;
        }

        if (drafts && typeof drafts === "object") {
            return Object.keys(drafts).length;
        }

        return 0;
    }

    function getQuizStatistics() {
        const data = readStorage(STORAGE_KEYS.quiz, {});

        return {
            attempts: getNumber(data.attempts),
            bestScore: getNumber(data.bestScore)
        };
    }

    function getReadingStatistics() {
        const data = readStorage(STORAGE_KEYS.reading, {});

        return {
            attempts: getNumber(data.attempts),
            bestScore: getNumber(data.bestScore)
        };
    }

    function getOverallActivity(stats) {
        return (
            stats.learnedWords +
            stats.flashcards +
            stats.quizAttempts +
            stats.readingAttempts +
            stats.dailyCompleted
        );
    }

    function collectStatistics() {
        const quiz = getQuizStatistics();
        const reading = getReadingStatistics();

        return {
            learnedWords: getArrayCount(STORAGE_KEYS.learnedWords),
            savedWords: getArrayCount(STORAGE_KEYS.savedWords),
            flashcards: getNumber(
                readStorage(STORAGE_KEYS.flashcards, 0)
            ),
            quizAttempts: quiz.attempts,
            quizBest: quiz.bestScore,
            readingAttempts: reading.attempts,
            readingBest: reading.bestScore,
            dailyCompleted: getDailyCompletedCount(),
            writingDrafts: getWritingDraftCount()
        };
    }

    function displayStatistics() {
        const stats = collectStatistics();

        const values = {
            learnedWords: stats.learnedWords,
            savedWords: stats.savedWords,
            flashcards: stats.flashcards,
            quizAttempts: stats.quizAttempts,
            quizBest: stats.quizBest,
            readingAttempts: stats.readingAttempts,
            readingBest: stats.readingBest,
            dailyCompleted: stats.dailyCompleted,
            writingDrafts: stats.writingDrafts,
            overall: getOverallActivity(stats)
        };

        Object.entries(values).forEach(([key, value]) => {
            const element = elements[key];

            if (element) {
                element.textContent = value;
            }
        });

        if (elements.message) {
            elements.message.textContent =
                "Your learning progress has been updated.";
        }

        return stats;
    }

    function resetProgress() {
        const confirmed = window.confirm(
            "Are you sure you want to reset your learning progress? " +
            "Your saved words, practice records, quiz results, reading results, " +
            "daily challenges and writing drafts will be cleared."
        );

        if (!confirmed) return;

        Object.values(STORAGE_KEYS).forEach(key => {
            localStorage.removeItem(key);
        });

        displayStatistics();

        if (elements.message) {
            elements.message.textContent =
                "Learning progress has been reset.";
        }
    }

    function initialise() {
        displayStatistics();

        if (elements.refresh) {
            elements.refresh.addEventListener("click", displayStatistics);
        }

        if (elements.reset) {
            elements.reset.addEventListener("click", resetProgress);
        }

        window.addEventListener("storage", displayStatistics);
    }

    initialise();

    // Public function for other learning modules.
    window.EnglishLearningProgress = {
        refresh: displayStatistics,
        getStatistics: collectStatistics
    };

})();
