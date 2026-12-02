
/* ============================================================
   ENGLISH LEARNING COMPANION
   VOCABULARY BUILDER
   BIDYUTSCREATIONS
   Create • Inspire • Grow

   English | Assamese | Hindi
   A1 | A2 | B1 | B2 | C1
============================================================ */


/* ===================== 1. STORAGE KEYS ===================== */

const STORAGE_KEYS = {
    theme: "elc_theme",
    language: "elc_language",
    level: "elc_level",
    savedWords: "elc_saved_words",
    learnedWords: "elc_learned_words",
    completedLessons: "elc_completed_lessons",
    completedQuizzes: "elc_completed_quizzes",
    learningStreak: "elc_learning_streak",
    totalPoints: "elc_total_points"
};


/* ===================== 2. APPLICATION STATE ===================== */

const VOCABULARY_PAGE_SIZE = 6;

let currentVocabularyLevel = "A1";
let currentVocabularyFilter = "all";
let currentVocabularyPage = 1;
let currentVocabularySearch = "";

let savedVocabularyIds = [];
let learnedVocabularyIds = [];


/* ===================== 3. ELEMENT REFERENCES ===================== */

const themeToggle =
    document.getElementById("themeToggle");

const supportLanguage =
    document.getElementById("supportLanguage");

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


/* Vocabulary elements */

const vocabularyGrid =
    document.getElementById("vocabularyGrid");

const vocabularySearch =
    document.getElementById("vocabularySearch");

const clearVocabularySearch =
    document.getElementById("clearVocabularySearch");

const vocabularyResultCount =
    document.getElementById("vocabularyResultCount");

const vocabularyEmptyMessage =
    document.getElementById("vocabularyEmptyMessage");

const vocabularyPageNumber =
    document.getElementById("vocabularyPageNumber");

const previousVocabularyPage =
    document.getElementById("previousVocabularyPage");

const nextVocabularyPage =
    document.getElementById("nextVocabularyPage");

const totalVocabularyWords =
    document.getElementById("totalVocabularyWords");

const learnedVocabularyWords =
    document.getElementById("learnedVocabularyWords");

const savedVocabularyWords =
    document.getElementById("savedVocabularyWords");


/* ===================== 4. SAFE STORAGE FUNCTIONS ===================== */

function getStoredValue(key, fallback) {

    try {

        const value = localStorage.getItem(key);

        return value === null ? fallback : value;

    } catch (error) {

        console.warn("Storage unavailable:", error);

        return fallback;

    }

}


function saveStoredValue(key, value) {

    try {

        localStorage.setItem(
            key,
            typeof value === "string"
                ? value
                : JSON.stringify(value)
        );

    } catch (error) {

        console.warn("Could not save data:", error);

    }

}


function getStoredNumber(key) {

    const value = Number(
        getStoredValue(key, "0")
    );

    return Number.isFinite(value) && value >= 0
        ? value
        : 0;

}


function getStoredArray(key) {

    try {

        const value = JSON.parse(
            getStoredValue(key, "[]")
        );

        return Array.isArray(value) ? value : [];

    } catch (error) {

        return [];

    }

}


/* ===================== 5. HTML SAFETY ===================== */

function escapeHTML(value) {

    return String(value ?? "").replace(
        /[&<>"']/g,
        function (character) {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];

        }
    );

}


/* ===================== 6. DARK MODE ===================== */

function applyTheme(theme) {

    const isDark = theme === "dark";

    document.body.classList.toggle(
        "dark-theme",
        isDark
    );

    if (themeToggle) {

        themeToggle.textContent =
            isDark ? "☀️" : "🌙";

        themeToggle.setAttribute(
            "aria-label",
            isDark
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

        themeToggle.setAttribute(
            "title",
            isDark ? "Light Mode" : "Dark Mode"
        );

    }

}


function initializeTheme() {

    const savedTheme = getStoredValue(
        STORAGE_KEYS.theme,
        "light"
    );

    applyTheme(savedTheme);

    if (!themeToggle) return;

    themeToggle.addEventListener("click", function () {

        const isDark =
            document.body.classList.contains("dark-theme");

        const newTheme =
            isDark ? "light" : "dark";

        saveStoredValue(
            STORAGE_KEYS.theme,
            newTheme
        );

        applyTheme(newTheme);

    });

}


/* ===================== 7. SUPPORT LANGUAGE ===================== */

function initializeLanguage() {

    if (!supportLanguage) return;

    const savedLanguage = getStoredValue(
        STORAGE_KEYS.language,
        "as"
    );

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


/* ===================== 8. MAIN LEARNING LEVELS ===================== */

function initializeLearningLevel() {

    const levelCards = document.querySelectorAll(
        ".level-card[data-level]"
    );

    const savedLevel = getStoredValue(
        STORAGE_KEYS.level,
        "A1"
    );

    const validLevels = ["A1", "A2", "B1", "B2", "C1"];

    const initialLevel = validLevels.includes(savedLevel)
        ? savedLevel
        : "A1";

    updateMainLearningLevel(initialLevel);

    levelCards.forEach(function (card) {

        card.addEventListener("click", function () {

            const level = card.dataset.level;

            if (!validLevels.includes(level)) return;

            saveStoredValue(
                STORAGE_KEYS.level,
                level
            );

            updateMainLearningLevel(level);

            selectVocabularyLevel(level);

            document.getElementById("vocabulary")
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

        });

    });

}


function updateMainLearningLevel(level) {

    document.querySelectorAll(
        ".level-card[data-level]"
    ).forEach(function (card) {

        const active = card.dataset.level === level;

        card.classList.toggle("active", active);

        card.setAttribute(
            "aria-pressed",
            String(active)
        );

    });

}


/* ===================== 9. LOAD VOCABULARY STORAGE ===================== */

function initializeVocabularyStorage() {

    if (
        typeof vocabularyDatabase === "undefined" ||
        !Array.isArray(vocabularyDatabase)
    ) {

        console.error(
            "Vocabulary database could not be loaded."
        );

        return false;

    }

    savedVocabularyIds = getStoredArray(
        STORAGE_KEYS.savedWords
    );

    learnedVocabularyIds = getStoredArray(
        STORAGE_KEYS.learnedWords
    );

    return true;

}


/* ===================== 10. VOCABULARY STATISTICS ===================== */

function updateVocabularyStatistics() {

    if (totalVocabularyWords) {

        totalVocabularyWords.textContent =
            vocabularyDatabase.length;

    }

    if (learnedVocabularyWords) {

        learnedVocabularyWords.textContent =
            learnedVocabularyIds.length;

    }

    if (savedVocabularyWords) {

        savedVocabularyWords.textContent =
            savedVocabularyIds.length;

    }

}


/* ===================== 11. SELECT VOCABULARY LEVEL ===================== */

function selectVocabularyLevel(level) {

    const validLevels = ["A1", "A2", "B1", "B2", "C1"];

    if (!validLevels.includes(level)) return;

    currentVocabularyLevel = level;

    currentVocabularyPage = 1;

    document.querySelectorAll(
        ".vocabulary-level[data-vocab-level]"
    ).forEach(function (button) {

        const active =
            button.dataset.vocabLevel === level;

        button.classList.toggle("active", active);

        button.setAttribute(
            "aria-pressed",
            String(active)
        );

    });

    renderVocabulary();

}


/* ===================== 12. VOCABULARY FILTERS ===================== */

function initializeVocabularyLevels() {

    const buttons = document.querySelectorAll(
        ".vocabulary-level[data-vocab-level]"
    );

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectVocabularyLevel(
                button.dataset.vocabLevel
            );

        });

    });

}


function initializeVocabularyFilters() {

    const buttons = document.querySelectorAll(
        ".vocabulary-filter[data-vocab-filter]"
    );

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            currentVocabularyFilter =
                button.dataset.vocabFilter;

            currentVocabularyPage = 1;

            buttons.forEach(function (item) {

                item.classList.toggle(
                    "active",
                    item === button
                );

            });

            renderVocabulary();

        });

    });

}


/* ===================== 13. VOCABULARY SEARCH ===================== */

function initializeVocabularySearch() {

    if (vocabularySearch) {

        vocabularySearch.addEventListener(
            "input",
            function () {

                currentVocabularySearch =
                    vocabularySearch.value.trim().toLowerCase();

                currentVocabularyPage = 1;

                renderVocabulary();

            }
        );

    }


    if (clearVocabularySearch) {

        clearVocabularySearch.addEventListener(
            "click",
            function () {

                if (vocabularySearch) {

                    vocabularySearch.value = "";

                }

                currentVocabularySearch = "";

                currentVocabularyPage = 1;

                renderVocabulary();

                vocabularySearch?.focus();

            }
        );

    }

}


/* ===================== 14. FILTER VOCABULARY ===================== */

function getFilteredVocabulary() {

    let words = vocabularyDatabase.filter(
        word => word.level === currentVocabularyLevel
    );


    /* Search */

    if (currentVocabularySearch) {

        words = words.filter(function (word) {

            const searchableText = [

                word.word,
                word.assamese,
                word.hindi,
                word.meaning,
                word.category,
                word.example

            ].join(" ").toLowerCase();

            return searchableText.includes(
                currentVocabularySearch
            );

        });

    }


    /* Saved words */

    if (currentVocabularyFilter === "saved") {

        words = words.filter(function (word) {

            return savedVocabularyIds.includes(word.id);

        });

    }


    /* Learned words */

    if (currentVocabularyFilter === "learned") {

        words = words.filter(function (word) {

            return learnedVocabularyIds.includes(word.id);

        });

    }


    return words;

}


/* ===================== 15. CREATE VOCABULARY CARD ===================== */

function createVocabularyCard(word) {

    const saved = savedVocabularyIds.includes(word.id);

    const learned = learnedVocabularyIds.includes(word.id);

    return `

        <article class="vocabulary-card"
            data-word-id="${Number(word.id)}">

            <div class="vocabulary-card-header">

                <h3>${escapeHTML(word.word)}</h3>

                <span class="vocabulary-card-level">
                    ${escapeHTML(word.level)}
                </span>

            </div>


            <span class="vocabulary-category">
                ${escapeHTML(word.category)}
            </span>


            <p class="vocabulary-pronunciation">
                🔊 ${escapeHTML(word.pronunciation)}
            </p>


            <p class="vocabulary-meaning">
                ${escapeHTML(word.meaning)}
            </p>


            <div class="vocabulary-translation">

                <div>

                    <small>অসমীয়া</small>

                    <p>${escapeHTML(word.assamese)}</p>

                </div>


                <div>

                    <small>हिन्दी</small>

                    <p>${escapeHTML(word.hindi)}</p>

                </div>

            </div>


            <div class="vocabulary-example">

                <strong>Example Sentence</strong>

                <p>${escapeHTML(word.example)}</p>

                <small>
                    অসমীয়া: ${escapeHTML(word.exampleAssamese)}
                </small>

                <small>
                    हिन्दी: ${escapeHTML(word.exampleHindi)}
                </small>

            </div>


            <div class="vocabulary-actions">

                <button type="button"
                    class="pronounce-button"
                    data-action="pronounce"
                    data-id="${Number(word.id)}">

                    🔊 Listen

                </button>


                <button type="button"
                    class="saved-button ${saved ? "active" : ""}"
                    data-action="save"
                    data-id="${Number(word.id)}">

                    ${saved ? "★ Saved" : "☆ Save Word"}

                </button>


                <button type="button"
                    class="learned-button ${learned ? "active" : ""}"
                    data-action="learn"
                    data-id="${Number(word.id)}">

                    ${learned ? "✓ Learned" : "Mark Learned"}

                </button>

            </div>

        </article>

    `;

}


/* ===================== 16. RENDER VOCABULARY ===================== */

function renderVocabulary() {

    if (!vocabularyGrid) return;

    const filteredWords = getFilteredVocabulary();

    const totalResults = filteredWords.length;

    const totalPages = Math.max(
        1,
        Math.ceil(totalResults / VOCABULARY_PAGE_SIZE)
    );

    if (currentVocabularyPage > totalPages) {

        currentVocabularyPage = totalPages;

    }


    const startIndex =
        (currentVocabularyPage - 1) * VOCABULARY_PAGE_SIZE;

    const visibleWords = filteredWords.slice(
        startIndex,
        startIndex + VOCABULARY_PAGE_SIZE
    );


    vocabularyGrid.innerHTML = visibleWords
        .map(createVocabularyCard)
        .join("");


    if (vocabularyResultCount) {

        vocabularyResultCount.textContent =
            `${totalResults} ${totalResults === 1 ? "word" : "words"}`;

    }


    if (vocabularyEmptyMessage) {

        vocabularyEmptyMessage.hidden =
            totalResults !== 0;

    }


    if (vocabularyPageNumber) {

        vocabularyPageNumber.textContent =
            `Page ${currentVocabularyPage} of ${totalPages}`;

    }


    if (previousVocabularyPage) {

        previousVocabularyPage.disabled =
            currentVocabularyPage <= 1;

    }


    if (nextVocabularyPage) {

        nextVocabularyPage.disabled =
            currentVocabularyPage >= totalPages;

    }


    updateVocabularyStatistics();

    updateDashboard();

    updateProgress();

}


/* ===================== 17. PAGINATION ===================== */

function initializeVocabularyPagination() {

    if (previousVocabularyPage) {

        previousVocabularyPage.addEventListener(
            "click",
            function () {

                if (currentVocabularyPage > 1) {

                    currentVocabularyPage--;

                    renderVocabulary();

                }

            }
        );

    }


    if (nextVocabularyPage) {

        nextVocabularyPage.addEventListener(
            "click",
            function () {

                const totalPages = Math.ceil(
                    getFilteredVocabulary().length /
                    VOCABULARY_PAGE_SIZE
                );

                if (currentVocabularyPage < totalPages) {

                    currentVocabularyPage++;

                    renderVocabulary();

                }

            }
        );

    }

}


/* ===================== 18. SAVE WORDS ===================== */

function toggleSavedWord(id) {

    if (savedVocabularyIds.includes(id)) {

        savedVocabularyIds =
            savedVocabularyIds.filter(
                wordId => wordId !== id
            );

    } else {

        savedVocabularyIds.push(id);

    }

    saveStoredValue(
        STORAGE_KEYS.savedWords,
        savedVocabularyIds
    );

    renderVocabulary();

}


/* ===================== 19. MARK WORDS AS LEARNED ===================== */

function toggleLearnedWord(id) {

    if (learnedVocabularyIds.includes(id)) {

        learnedVocabularyIds =
            learnedVocabularyIds.filter(
                wordId => wordId !== id
            );

    } else {

        learnedVocabularyIds.push(id);

    }

    saveStoredValue(
        STORAGE_KEYS.learnedWords,
        learnedVocabularyIds
    );

    renderVocabulary();

}


/* ===================== 20. PRONUNCIATION ===================== */

function pronounceWord(id) {

    const word = vocabularyDatabase.find(
        item => item.id === id
    );

    if (!word) return;


    if (!("speechSynthesis" in window)) {

        alert(
            "Speech pronunciation is not supported by this browser."
        );

        return;

    }


    window.speechSynthesis.cancel();


    const speech = new SpeechSynthesisUtterance(
        word.word
    );

    speech.lang = "en-US";

    speech.rate = 0.85;

    speech.pitch = 1;

    window.speechSynthesis.speak(speech);

}


/* ===================== 21. VOCABULARY CARD ACTIONS ===================== */

function initializeVocabularyActions() {

    if (!vocabularyGrid) return;

    vocabularyGrid.addEventListener(
        "click",
        function (event) {

            const button = event.target.closest(
                "button[data-action]"
            );

            if (!button) return;

            const action = button.dataset.action;

            const id = Number(button.dataset.id);

            if (!Number.isInteger(id)) return;


            if (action === "save") {

                toggleSavedWord(id);

            }


            if (action === "learn") {

                toggleLearnedWord(id);

            }


            if (action === "pronounce") {

                pronounceWord(id);

            }

        }
    );

}


/* ===================== 22. DASHBOARD STATISTICS ===================== */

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


/* ===================== 23. LEARNING PROGRESS ===================== */

function updateProgress() {

    /*
       Current progress is based on vocabulary words learned.

       As more learning modules are developed, this will be
       expanded to include grammar, conversations and quizzes.
    */

    const totalWords = vocabularyDatabase.length;

    const learnedWords = learnedVocabularyIds.length;

    const progress = totalWords > 0
        ? Math.min(
            100,
            Math.round((learnedWords / totalWords) * 100)
        )
        : 0;


    if (overallProgressElement) {

        overallProgressElement.textContent =
            `${progress}%`;

    }


    if (progressFillElement) {

        progressFillElement.style.width =
            `${progress}%`;

        progressFillElement.setAttribute(
            "role",
            "progressbar"
        );

        progressFillElement.setAttribute(
            "aria-valuemin",
            "0"
        );

        progressFillElement.setAttribute(
            "aria-valuemax",
            "100"
        );

        progressFillElement.setAttribute(
            "aria-valuenow",
            String(progress)
        );

    }

}


/* ===================== 24. NAVIGATION ===================== */

function initializeNavigation() {

    const navigationLinks = document.querySelectorAll(
        ".main-navigation a"
    );

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navigationLinks.forEach(function (item) {

                item.classList.remove("active");

            });

            link.classList.add("active");

        });

    });

}


/* ===================== 25. INITIALIZE VOCABULARY ===================== */

function initializeVocabulary() {

    if (!initializeVocabularyStorage()) {

        if (vocabularyGrid) {

            vocabularyGrid.innerHTML = `
                <p>Vocabulary database could not be loaded.
                Please check vocabulary.js.</p>
            `;

        }

        return;

    }


    const savedLevel = getStoredValue(
        STORAGE_KEYS.level,
        "A1"
    );

    const validLevels = ["A1", "A2", "B1", "B2", "C1"];

    currentVocabularyLevel =
        validLevels.includes(savedLevel)
            ? savedLevel
            : "A1";


    initializeVocabularyLevels();

    initializeVocabularyFilters();

    initializeVocabularySearch();

    initializeVocabularyPagination();

    initializeVocabularyActions();


    selectVocabularyLevel(
        currentVocabularyLevel
    );

}


/* ===================== 26. START APPLICATION ===================== */

function initializeApp() {

    initializeTheme();

    initializeLanguage();

    initializeLearningLevel();

    initializeNavigation();

    initializeVocabulary();

    updateDashboard();

    updateProgress();

    console.log(
        "English Learning Companion is ready."
    );

}


if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeApp
    );

} else {

    initializeApp();

}
