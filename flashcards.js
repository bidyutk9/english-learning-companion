
/* ============================================================
   ENGLISH LEARNING COMPANION
   VOCABULARY FLASHCARD ENGINE
   BIDYUTSCREATIONS
   Create • Inspire • Grow
============================================================ */

(function () {

    "use strict";

    /* ===================== STORAGE ===================== */

    const STORAGE_KEY = "elc_flashcard_practised";

    function loadPractisedWords() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            );

            return Array.isArray(saved) ? saved : [];

        } catch (error) {

            return [];

        }

    }

    let practisedWords = loadPractisedWords();


    function savePractisedWords() {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(practisedWords)
        );

    }


    /* ===================== ELEMENTS ===================== */

    const elements = {

        level: document.getElementById("flashcardLevel"),

        current: document.getElementById("flashcardCurrent"),

        total: document.getElementById("flashcardTotal"),

        practised: document.getElementById("flashcardPractised"),

        levelLabel: document.getElementById("flashcardLevelLabel"),

        word: document.getElementById("flashcardWord"),

        pronunciation: document.getElementById("flashcardPronunciation"),

        reveal: document.getElementById("flashcardReveal"),

        back: document.getElementById("flashcardBack"),

        meaning: document.getElementById("flashcardMeaning"),

        assamese: document.getElementById("flashcardAssamese"),

        hindi: document.getElementById("flashcardHindi"),

        example: document.getElementById("flashcardExample"),

        exampleAssamese: document.getElementById("flashcardExampleAssamese"),

        exampleHindi: document.getElementById("flashcardExampleHindi"),

        previous: document.getElementById("flashcardPrevious"),

        next: document.getElementById("flashcardNext"),

        message: document.getElementById("flashcardMessage")

    };


    /* ===================== STATE ===================== */

    let flashcardWords = [];

    let currentIndex = 0;

    let isRevealed = false;


    /* ===================== HELPERS ===================== */

    function escapeHTML(value) {

        return String(value ?? "").replace(/[&<>"']/g, character => {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };

            return entities[character];

        });

    }


    function updateStatistics() {

        elements.current.textContent =
            flashcardWords.length ? currentIndex + 1 : 0;

        elements.total.textContent =
            flashcardWords.length;

        elements.practised.textContent =
            practisedWords.length;

    }


    function resetCard() {

        isRevealed = false;

        elements.back.classList.remove("show");

        elements.reveal.textContent = "Reveal Meaning";

    }


    /* ===================== LOAD LEVEL ===================== */

    function loadFlashcards() {

        const selectedLevel = elements.level.value;

        if (selectedLevel === "ALL") {

            flashcardWords = [...vocabularyDatabase];

        } else {

            flashcardWords = vocabularyDatabase.filter(
                item => item.level === selectedLevel
            );

        }

        currentIndex = 0;

        resetCard();

        displayFlashcard();

    }


    /* ===================== DISPLAY CARD ===================== */

    function displayFlashcard() {

        if (!flashcardWords.length) {

            elements.word.textContent = "No Words Available";

            elements.levelLabel.textContent = "";

            elements.pronunciation.textContent = "";

            elements.meaning.textContent = "";

            elements.assamese.textContent = "";

            elements.hindi.textContent = "";

            elements.example.textContent = "";

            elements.exampleAssamese.textContent = "";

            elements.exampleHindi.textContent = "";

            elements.message.textContent =
                "No vocabulary words are available for this level.";

            elements.previous.disabled = true;

            elements.next.disabled = true;

            elements.reveal.disabled = true;

            updateStatistics();

            return;

        }

        const item = flashcardWords[currentIndex];

        elements.levelLabel.textContent = item.level;

        elements.word.textContent = item.word;

        elements.pronunciation.textContent =
            item.pronunciation || "";

        elements.meaning.textContent = item.meaning;

        elements.assamese.textContent =
            "অসমীয়া: " + item.assamese;

        elements.hindi.textContent =
            "हिन्दी: " + item.hindi;

        elements.example.textContent = item.example;

        elements.exampleAssamese.textContent =
            item.exampleAssamese;

        elements.exampleHindi.textContent =
            item.exampleHindi;

        elements.message.textContent =
            "Study the word and reveal its meaning.";

        elements.previous.disabled = currentIndex === 0;

        elements.next.disabled =
            currentIndex === flashcardWords.length - 1;

        elements.reveal.disabled = false;

        resetCard();

        updateStatistics();

    }


    /* ===================== REVEAL MEANING ===================== */

    function revealMeaning() {

        if (!flashcardWords.length) return;

        isRevealed = !isRevealed;

        elements.back.classList.toggle("show", isRevealed);

        elements.reveal.textContent =
            isRevealed ? "Hide Meaning" : "Reveal Meaning";

        if (isRevealed) {

            const currentWord = flashcardWords[currentIndex];

            if (!practisedWords.includes(currentWord.id)) {

                practisedWords.push(currentWord.id);

                savePractisedWords();

            }

            elements.message.textContent =
                "Great! You have practised this word.";

            updateStatistics();

        } else {

            elements.message.textContent =
                "Try to remember the meaning before revealing it again.";

        }

    }


    /* ===================== PREVIOUS CARD ===================== */

    function previousCard() {

        if (currentIndex > 0) {

            currentIndex--;

            displayFlashcard();

        }

    }


    /* ===================== NEXT CARD ===================== */

    function nextCard() {

        if (currentIndex < flashcardWords.length - 1) {

            currentIndex++;

            displayFlashcard();

        }

    }


    /* ===================== EVENT LISTENERS ===================== */

    elements.level.addEventListener(
        "change",
        loadFlashcards
    );

    elements.reveal.addEventListener(
        "click",
        revealMeaning
    );

    elements.previous.addEventListener(
        "click",
        previousCard
    );

    elements.next.addEventListener(
        "click",
        nextCard
    );


    /* ===================== INITIALIZE ===================== */

    if (typeof vocabularyDatabase !== "undefined") {

        loadFlashcards();

    } else {

        elements.message.textContent =
            "Vocabulary database could not be loaded.";

    }

})();
