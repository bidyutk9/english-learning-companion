
/* ============================================================
   ENGLISH LEARNING COMPANION
   LISTENING PRACTICE MODULE
   BIDYUTSCREATIONS
   Create • Inspire • Grow
============================================================ */

(() => {
    "use strict";

    /* ===================== 1. LISTENING EXERCISES ===================== */

    const listeningExercises = [
        {
            level: "A1",
            sentence: "I wake up early every morning.",
            assamese: "মই প্ৰতিদিনে পুৱা সোনকালে সাৰ পাওঁ।",
            hindi: "मैं हर सुबह जल्दी उठता हूँ।",
            question: "When does the speaker wake up?",
            options: [
                "Late at night",
                "Early every morning",
                "In the afternoon"
            ],
            answer: 1
        },
        {
            level: "A1",
            sentence: "My sister is reading a book.",
            assamese: "মোৰ ভনীয়ে এখন কিতাপ পঢ়ি আছে।",
            hindi: "मेरी बहन एक किताब पढ़ रही है।",
            question: "What is the speaker's sister doing?",
            options: [
                "Cooking food",
                "Watching television",
                "Reading a book"
            ],
            answer: 2
        },
        {
            level: "A2",
            sentence: "We visited our grandparents last weekend.",
            assamese: "আমি যোৱা সপ্তাহৰ শেষত আমাৰ ককা-আইতাক লগ কৰিবলৈ গৈছিলোঁ।",
            hindi: "हम पिछले सप्ताहांत अपने दादा-दादी से मिलने गए थे।",
            question: "Whom did they visit?",
            options: [
                "Their grandparents",
                "Their teachers",
                "Their neighbours"
            ],
            answer: 0
        },
        {
            level: "A2",
            sentence: "She usually travels to work by bus.",
            assamese: "তাই সাধাৰণতে বাছেৰে কামলৈ যায়।",
            hindi: "वह आमतौर पर बस से काम पर जाती है।",
            question: "How does she usually travel to work?",
            options: [
                "By train",
                "By bus",
                "By bicycle"
            ],
            answer: 1
        },
        {
            level: "B1",
            sentence: "Learning a new language requires patience and regular practice.",
            assamese: "নতুন ভাষা শিকিবলৈ ধৈৰ্য আৰু নিয়মীয়া অনুশীলনৰ প্ৰয়োজন।",
            hindi: "नई भाषा सीखने के लिए धैर्य और नियमित अभ्यास की आवश्यकता होती है।",
            question: "What does learning a new language require?",
            options: [
                "Money and travel",
                "Patience and regular practice",
                "Only natural talent"
            ],
            answer: 1
        },
        {
            level: "B1",
            sentence: "The meeting was postponed because several team members were absent.",
            assamese: "দলৰ কেইবাজনো সদস্য অনুপস্থিত থকাৰ বাবে সভাখন পিছুৱাই দিয়া হৈছিল।",
            hindi: "टीम के कई सदस्य अनुपस्थित थे, इसलिए बैठक स्थगित कर दी गई।",
            question: "Why was the meeting postponed?",
            options: [
                "The room was unavailable",
                "The manager resigned",
                "Several team members were absent"
            ],
            answer: 2
        },
        {
            level: "B2",
            sentence: "Technology has transformed the way people communicate and exchange information.",
            assamese: "প্ৰযুক্তিয়ে মানুহৰ যোগাযোগ আৰু তথ্য বিনিময়ৰ পদ্ধতি সলনি কৰিছে।",
            hindi: "प्रौद्योगिकी ने लोगों के संवाद और जानकारी साझा करने के तरीके को बदल दिया है।",
            question: "What has technology transformed?",
            options: [
                "The way people communicate and exchange information",
                "The weather",
                "The way people sleep"
            ],
            answer: 0
        },
        {
            level: "B2",
            sentence: "Despite facing numerous challenges, the organisation successfully completed its project.",
            assamese: "বহুতো প্ৰত্যাহ্বানৰ সন্মুখীন হোৱাৰ পিছতো সংস্থাটোৱে সফলতাৰে প্ৰকল্পটো সম্পূৰ্ণ কৰিলে।",
            hindi: "कई चुनौतियों का सामना करने के बावजूद, संगठन ने अपना प्रोजेक्ट सफलतापूर्वक पूरा किया।",
            question: "What did the organisation successfully complete?",
            options: [
                "A training programme",
                "Its project",
                "A recruitment campaign"
            ],
            answer: 1
        },
        {
            level: "C1",
            sentence: "Critical thinking enables individuals to evaluate evidence before reaching conclusions.",
            assamese: "সমালোচনামূলক চিন্তাই ব্যক্তিক সিদ্ধান্তত উপনীত হোৱাৰ আগতে প্ৰমাণ মূল্যায়ন কৰিবলৈ সক্ষম কৰে।",
            hindi: "आलोचनात्मक सोच व्यक्तियों को निष्कर्ष पर पहुँचने से पहले प्रमाणों का मूल्यांकन करने में सक्षम बनाती है।",
            question: "What does critical thinking help individuals do?",
            options: [
                "Avoid all discussions",
                "Memorise every detail",
                "Evaluate evidence before reaching conclusions"
            ],
            answer: 2
        },
        {
            level: "C1",
            sentence: "Sustainable development seeks to balance economic growth with environmental protection.",
            assamese: "বহনক্ষম উন্নয়নে অৰ্থনৈতিক বিকাশ আৰু পৰিৱেশ সুৰক্ষাৰ মাজত ভাৰসাম্য ৰখাৰ চেষ্টা কৰে।",
            hindi: "सतत विकास आर्थिक वृद्धि और पर्यावरण संरक्षण के बीच संतुलन बनाने का प्रयास करता है।",
            question: "What does sustainable development seek to balance?",
            options: [
                "Economic growth and environmental protection",
                "Education and entertainment",
                "Travel and tourism"
            ],
            answer: 0
        }
    ];


    /* ===================== 2. HTML ELEMENTS ===================== */

    const levelSelect = document.getElementById("listeningLevel");
    const sentenceElement = document.getElementById("listeningSentence");
    const assameseElement = document.getElementById("listeningAssamese");
    const hindiElement = document.getElementById("listeningHindi");
    const questionElement = document.getElementById("listeningQuestion");
    const optionsElement = document.getElementById("listeningOptions");
    const feedbackElement = document.getElementById("listeningFeedback");
    const currentElement = document.getElementById("listeningCurrent");
    const totalElement = document.getElementById("listeningTotal");
    const playButton = document.getElementById("listeningPlay");
    const checkButton = document.getElementById("listeningCheck");
    const nextButton = document.getElementById("listeningNext");

    const elements = [
        levelSelect,
        sentenceElement,
        assameseElement,
        hindiElement,
        questionElement,
        optionsElement,
        feedbackElement,
        currentElement,
        totalElement,
        playButton,
        checkButton,
        nextButton
    ];

    if (elements.some(element => !element)) {
        console.warn(
            "Listening Practice: Required HTML elements are missing."
        );
        return;
    }


    /* ===================== 3. MODULE STATE ===================== */

    let exercises = [];
    let currentIndex = 0;
    let answered = false;
    let speechRate = 0.85;


    /* ===================== 4. SPEECH RATE SETTINGS ===================== */

    function getSpeechRate() {
        if (
            window.EnglishLearningSettings &&
            typeof window.EnglishLearningSettings.getSettings === "function"
        ) {
            const settings =
                window.EnglishLearningSettings.getSettings();

            const rate = Number(settings.speechRate);

            if (Number.isFinite(rate)) {
                return Math.min(1.5, Math.max(0.5, rate));
            }
        }

        return speechRate;
    }

    document.addEventListener(
        "learningSpeechRateChanged",
        function (event) {
            const rate = Number(event.detail?.speechRate);

            if (Number.isFinite(rate)) {
                speechRate = Math.min(
                    1.5,
                    Math.max(0.5, rate)
                );
            }
        }
    );


    /* ===================== 5. LOAD EXERCISES ===================== */

    function loadExercises() {
        const selectedLevel = levelSelect.value;

        exercises = selectedLevel === "ALL"
            ? listeningExercises
            : listeningExercises.filter(
                item => item.level === selectedLevel
            );

        currentIndex = 0;
        displayExercise();
    }


    /* ===================== 6. DISPLAY EXERCISE ===================== */

    function displayExercise() {
        const exercise = exercises[currentIndex];

        if (!exercise) {
            sentenceElement.textContent = "No exercises available.";
            assameseElement.textContent = "";
            hindiElement.textContent = "";
            questionElement.textContent = "";
            optionsElement.innerHTML = "";
            feedbackElement.textContent = "";

            currentElement.textContent = "0";
            totalElement.textContent = "0";

            playButton.disabled = true;
            checkButton.disabled = true;
            nextButton.disabled = true;

            return;
        }

        answered = false;

        sentenceElement.textContent =
            "Listen carefully to the sentence.";

        assameseElement.textContent = "";
        hindiElement.textContent = "";

        questionElement.textContent = exercise.question;

        currentElement.textContent = String(currentIndex + 1);
        totalElement.textContent = String(exercises.length);

        optionsElement.innerHTML = "";

        exercise.options.forEach((option, index) => {
            const label = document.createElement("label");
            label.className = "listening-option";

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "listeningAnswer";
            radio.value = String(index);

            const text = document.createElement("span");
            text.textContent = option;

            label.append(radio, text);
            optionsElement.appendChild(label);
        });

        feedbackElement.textContent = "";

        playButton.disabled = false;
        checkButton.disabled = false;

        nextButton.disabled =
            currentIndex === exercises.length - 1;
    }


    /* ===================== 7. PLAY SENTENCE ===================== */

    function playSentence() {
        if (!("speechSynthesis" in window)) {
            feedbackElement.textContent =
                "Speech playback is not supported by this browser.";
            return;
        }

        const exercise = exercises[currentIndex];

        if (!exercise) return;

        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(
            exercise.sentence
        );

        speech.lang = "en-US";

        // Uses the speech rate selected in Settings.
        speech.rate = getSpeechRate();

        speech.pitch = 1;

        window.speechSynthesis.speak(speech);
    }


    /* ===================== 8. CHECK ANSWER ===================== */

    function checkAnswer() {
        if (answered) return;

        const selected = document.querySelector(
            'input[name="listeningAnswer"]:checked'
        );

        if (!selected) {
            feedbackElement.textContent =
                "Please select an answer first.";
            return;
        }

        const exercise = exercises[currentIndex];

        if (!exercise) return;

        const correct =
            Number(selected.value) === exercise.answer;

        answered = true;

        feedbackElement.textContent = correct
            ? "Correct! Well done."
            : "Not quite. The correct answer is: " +
              exercise.options[exercise.answer];

        sentenceElement.textContent = exercise.sentence;

        assameseElement.textContent =
            "অসমীয়া: " + exercise.assamese;

        hindiElement.textContent =
            "हिन्दी: " + exercise.hindi;

        optionsElement.querySelectorAll("input").forEach(input => {
            input.disabled = true;
        });

        checkButton.disabled = true;
    }


    /* ===================== 9. NEXT EXERCISE ===================== */

    function nextExercise() {
        if (currentIndex < exercises.length - 1) {
            currentIndex++;
            displayExercise();
        }
    }


    /* ===================== 10. EVENT LISTENERS ===================== */

    levelSelect.addEventListener("change", loadExercises);

    playButton.addEventListener("click", playSentence);

    checkButton.addEventListener("click", checkAnswer);

    nextButton.addEventListener("click", nextExercise);


    /* ===================== 11. INITIALIZE MODULE ===================== */

    loadExercises();

})();
