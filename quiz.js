
/* ============================================================
   ENGLISH LEARNING COMPANION
   INTERACTIVE QUIZ CENTRE
   BIDYUTSCREATIONS
   Create • Inspire • Grow
============================================================ */

(function () {
    "use strict";

    const quizDatabase = [
        // A1 - BEGINNER
        {
            level: "A1",
            question: "Choose the correct sentence.",
            options: [
                "She are happy.",
                "She is happy.",
                "She am happy.",
                "She be happy."
            ],
            answer: 1,
            explanation: "Use 'is' with he, she and it.",
            assamese: "He, She আৰু It-ৰ সৈতে 'is' ব্যৱহাৰ কৰা হয়।",
            hindi: "He, She और It के साथ 'is' का प्रयोग होता है।"
        },
        {
            level: "A1",
            question: "What is the plural of 'Book'?",
            options: ["Bookes", "Books", "Bookies", "Book"],
            answer: 1,
            explanation: "The plural of most regular nouns is formed by adding 's'.",
            assamese: "সাধাৰণতে এটা noun-ৰ বহুবচন কৰিবলৈ 's' যোগ কৰা হয়।",
            hindi: "अधिकांश सामान्य संज्ञाओं का बहुवचन बनाने के लिए 's' जोड़ते हैं।"
        },
        {
            level: "A1",
            question: "Fill in the blank: I ___ a student.",
            options: ["is", "are", "am", "be"],
            answer: 2,
            explanation: "Use 'am' with the subject 'I'.",
            assamese: "'I'-ৰ সৈতে 'am' ব্যৱহাৰ কৰা হয়।",
            hindi: "'I' के साथ 'am' का प्रयोग होता है।"
        },
        {
            level: "A1",
            question: "Choose the opposite of 'Hot'.",
            options: ["Warm", "Cold", "Heat", "Boiling"],
            answer: 1,
            explanation: "'Cold' is the opposite of 'Hot'.",
            assamese: "'Hot'-ৰ বিপৰীত শব্দ হৈছে 'Cold'।",
            hindi: "'Hot' का विपरीत शब्द 'Cold' है।"
        },

        // A2 - ELEMENTARY
        {
            level: "A2",
            question: "Choose the correct past tense of 'Go'.",
            options: ["Goed", "Gone", "Went", "Going"],
            answer: 2,
            explanation: "'Went' is the simple past form of 'Go'.",
            assamese: "'Go'-ৰ simple past form হৈছে 'Went'।",
            hindi: "'Go' का simple past form 'Went' है।"
        },
        {
            level: "A2",
            question: "Fill in the blank: She has lived here ___ 2020.",
            options: ["for", "since", "from", "at"],
            answer: 1,
            explanation: "Use 'since' with a specific starting point in time.",
            assamese: "নিৰ্দিষ্ট সময়ৰ আৰম্ভণি বুজাবলৈ 'since' ব্যৱহাৰ কৰা হয়।",
            hindi: "समय की निश्चित शुरुआत बताने के लिए 'since' का प्रयोग होता है।"
        },
        {
            level: "A2",
            question: "Choose the correct comparative form of 'Good'.",
            options: ["Gooder", "More good", "Best", "Better"],
            answer: 3,
            explanation: "'Better' is the comparative form of 'Good'.",
            assamese: "'Good'-ৰ comparative form হৈছে 'Better'।",
            hindi: "'Good' का comparative form 'Better' है।"
        },
        {
            level: "A2",
            question: "Which word is an adverb?",
            options: ["Beautiful", "Quickly", "Happiness", "Strong"],
            answer: 1,
            explanation: "'Quickly' is an adverb describing how an action happens.",
            assamese: "'Quickly' এটা adverb, যিয়ে কামটো কেনেকৈ কৰা হয় বুজায়।",
            hindi: "'Quickly' एक adverb है, जो बताता है कि कोई काम कैसे होता है।"
        },

        // B1 - INTERMEDIATE
        {
            level: "B1",
            question: "Choose the correct passive voice: 'They built the bridge.'",
            options: [
                "The bridge built them.",
                "The bridge was built by them.",
                "The bridge is build by them.",
                "The bridge has building."
            ],
            answer: 1,
            explanation: "Simple past passive uses was/were + past participle.",
            assamese: "Simple Past Passive-ত was/were + past participle ব্যৱহাৰ কৰা হয়।",
            hindi: "Simple Past Passive में was/were + past participle का प्रयोग होता है।"
        },
        {
            level: "B1",
            question: "Choose the correct conditional sentence.",
            options: [
                "If I will study, I pass.",
                "If I study, I will pass.",
                "If I studied, I will passed.",
                "If I studies, I pass."
            ],
            answer: 1,
            explanation: "The first conditional uses present simple in the if-clause and will + verb in the main clause.",
            assamese: "First Conditional-ত if-clause-ত present simple আৰু main clause-ত will + verb ব্যৱহাৰ কৰা হয়।",
            hindi: "First Conditional में if-clause में present simple और main clause में will + verb आता है।"
        },
        {
            level: "B1",
            question: "Choose the correct reported speech: He said, 'I am tired.'",
            options: [
                "He said that he is tired.",
                "He said that I was tired.",
                "He said that he was tired.",
                "He says that he tired."
            ],
            answer: 2,
            explanation: "In traditional backshifted reported speech, 'am' changes to 'was'.",
            assamese: "Reported Speech-ত 'am' সাধাৰণতে 'was'-লৈ সলনি হয়।",
            hindi: "Reported Speech में 'am' सामान्यतः 'was' में बदल जाता है।"
        },
        {
            level: "B1",
            question: "Choose the correct word: She is interested ___ music.",
            options: ["on", "at", "in", "for"],
            answer: 2,
            explanation: "The correct expression is 'interested in'.",
            assamese: "সঠিক expression হৈছে 'interested in'।",
            hindi: "सही expression 'interested in' है।"
        },

        // B2 - UPPER INTERMEDIATE
        {
            level: "B2",
            question: "Choose the grammatically correct sentence.",
            options: [
                "Neither of the answers are correct.",
                "Neither of the answers is correct.",
                "Neither answers is correct.",
                "Neither answer are correct."
            ],
            answer: 1,
            explanation: "'Neither' is generally treated as singular in formal English.",
            assamese: "Formal English-ত 'Neither' সাধাৰণতে singular হিচাপে ব্যৱহাৰ কৰা হয়।",
            hindi: "औपचारिक अंग्रेज़ी में 'Neither' को सामान्यतः एकवचन माना जाता है।"
        },
        {
            level: "B2",
            question: "Choose the closest meaning of 'Reluctant'.",
            options: [
                "Unwilling",
                "Excited",
                "Confident",
                "Careless"
            ],
            answer: 0,
            explanation: "'Reluctant' means unwilling or hesitant to do something.",
            assamese: "'Reluctant' মানে কোনো কাম কৰিবলৈ অনিচ্ছুক বা দ্বিধাগ্ৰস্ত।",
            hindi: "'Reluctant' का अर्थ किसी काम को करने में अनिच्छुक या हिचकिचाने वाला है।"
        },
        {
            level: "B2",
            question: "Choose the correct sentence using 'Despite'.",
            options: [
                "Despite he was tired, he worked.",
                "Despite of being tired, he worked.",
                "Despite being tired, he worked.",
                "Despite he tired, he worked."
            ],
            answer: 2,
            explanation: "'Despite' is followed by a noun or gerund, not a complete clause directly.",
            assamese: "'Despite'-ৰ পিছত noun বা gerund ব্যৱহাৰ কৰা হয়।",
            hindi: "'Despite' के बाद noun या gerund का प्रयोग होता है।"
        },
        {
            level: "B2",
            question: "Choose the correct form: By next year, I ___ here for ten years.",
            options: [
                "will work",
                "will have worked",
                "worked",
                "am working"
            ],
            answer: 1,
            explanation: "Future perfect describes an action completed by a future point.",
            assamese: "Future Perfect-এ ভৱিষ্যতৰ এটা নিৰ্দিষ্ট সময়ৰ আগতে সম্পূৰ্ণ হোৱা কাম বুজায়।",
            hindi: "Future Perfect भविष्य के किसी निश्चित समय तक पूरा हो चुके काम को दर्शाता है।"
        },

        // C1 - ADVANCED
        {
            level: "C1",
            question: "Choose the correct meaning of 'Ubiquitous'.",
            options: [
                "Rare and unusual",
                "Present everywhere",
                "Extremely expensive",
                "Difficult to understand"
            ],
            answer: 1,
            explanation: "'Ubiquitous' means appearing or existing everywhere.",
            assamese: "'Ubiquitous' মানে সকলো ঠাইতে উপস্থিত বা পোৱা যায়।",
            hindi: "'Ubiquitous' का अर्थ है हर जगह मौजूद होना।"
        },
        {
            level: "C1",
            question: "Choose the correct sentence.",
            options: [
                "Had I known, I would have acted differently.",
                "Had I knew, I would act differently.",
                "If I had knew, I would acted differently.",
                "Had I know, I would have acted different."
            ],
            answer: 0,
            explanation: "This is an inverted third conditional structure.",
            assamese: "এইটো Inverted Third Conditional-ৰ গঠন।",
            hindi: "यह Inverted Third Conditional की संरचना है।"
        },
        {
            level: "C1",
            question: "Choose the closest meaning of 'Ambiguous'.",
            options: [
                "Completely clear",
                "Open to more than one interpretation",
                "Scientifically proven",
                "Unimportant"
            ],
            answer: 1,
            explanation: "'Ambiguous' means unclear or having multiple possible meanings.",
            assamese: "'Ambiguous' মানে অস্পষ্ট বা একাধিক অৰ্থ থাকিব পৰা।",
            hindi: "'Ambiguous' का अर्थ अस्पष्ट या एक से अधिक अर्थ वाला है।"
        },
        {
            level: "C1",
            question: "Choose the correct expression.",
            options: [
                "Were I to accept the offer, I would relocate.",
                "Was I to accepted the offer, I relocate.",
                "If I were accept the offer, I would relocate.",
                "Were I accepting the offer, I relocated."
            ],
            answer: 0,
            explanation: "'Were I to...' is a formal inverted conditional structure.",
            assamese: "'Were I to...' এটা formal inverted conditional structure।",
            hindi: "'Were I to...' एक औपचारिक inverted conditional structure है।"
        }
    ];

    const STORAGE_KEY = "elc_quiz_results";

    const levelSelect = document.getElementById("quizLevel");
    const questionElement = document.getElementById("quizQuestion");
    const optionsElement = document.getElementById("quizOptions");
    const feedbackElement = document.getElementById("quizFeedback");
    const currentElement = document.getElementById("quizCurrent");
    const totalElement = document.getElementById("quizTotal");
    const scoreElement = document.getElementById("quizScore");
    const checkButton = document.getElementById("quizCheck");
    const nextButton = document.getElementById("quizNext");
    const restartButton = document.getElementById("quizRestart");
    const explanationElement = document.getElementById("quizExplanation");
    const assameseElement = document.getElementById("quizAssamese");
    const hindiElement = document.getElementById("quizHindi");

    const requiredElements = [
        levelSelect, questionElement, optionsElement,
        feedbackElement, currentElement, totalElement,
        scoreElement, checkButton, nextButton,
        restartButton, explanationElement,
        assameseElement, hindiElement
    ];

    if (requiredElements.some(element => !element)) {
        console.error("Quiz Centre: Required HTML elements are missing.");
        return;
    }

    let questions = [];
    let currentIndex = 0;
    let score = 0;
    let answered = false;
    let completed = 0;

    function loadResults() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
                attempts: 0,
                correct: 0,
                bestScore: 0
            };
        } catch (error) {
            return {
                attempts: 0,
                correct: 0,
                bestScore: 0
            };
        }
    }

    function saveResults() {
        const results = loadResults();

        results.attempts += 1;
        results.correct += score;
        results.bestScore = Math.max(results.bestScore, score);
        results.lastScore = score;
        results.lastTotal = questions.length;

        localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
    }

    function updateScore() {
        scoreElement.textContent = score;
    }

    function loadQuestion() {
        const question = questions[currentIndex];

        if (!question) return;

        answered = false;

        currentElement.textContent = currentIndex + 1;
        totalElement.textContent = questions.length;
        questionElement.textContent = question.question;

        optionsElement.innerHTML = "";

        question.options.forEach((option, index) => {
            const label = document.createElement("label");
            label.className = "quiz-option";

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "quizAnswer";
            radio.value = index;

            const text = document.createElement("span");
            text.textContent = option;

            label.appendChild(radio);
            label.appendChild(text);

            optionsElement.appendChild(label);
        });

        feedbackElement.textContent = "";
        explanationElement.textContent = "";
        assameseElement.textContent = "";
        hindiElement.textContent = "";

        checkButton.disabled = false;
        nextButton.disabled = true;
        nextButton.textContent = "Next Question";
    }

    function checkAnswer() {
        if (answered) return;

        const selected = optionsElement.querySelector(
            'input[name="quizAnswer"]:checked'
        );

        if (!selected) {
            feedbackElement.textContent = "Please select an answer first.";
            return;
        }

        const question = questions[currentIndex];
        const selectedAnswer = Number(selected.value);
        const correct = selectedAnswer === question.answer;

        answered = true;
        completed++;

        if (correct) {
            score++;
            feedbackElement.textContent = "Correct! Excellent work!";
        } else {
            feedbackElement.textContent =
                "Not quite. Correct answer: " +
                question.options[question.answer];
        }

        updateScore();

        explanationElement.textContent = question.explanation;
        assameseElement.textContent = question.assamese;
        hindiElement.textContent = question.hindi;

        optionsElement.querySelectorAll("input").forEach(input => {
            input.disabled = true;
        });

        checkButton.disabled = true;
        nextButton.disabled = false;

        if (completed === questions.length) {
            saveResults();
            nextButton.textContent = "View Results";
        }
    }

    function showResults() {
        questionElement.textContent = "Quiz Completed!";
        optionsElement.innerHTML = "";

        const percentage = Math.round(
            (score / questions.length) * 100
        );

        feedbackElement.textContent =
            "You scored " + score + " out of " +
            questions.length + " (" + percentage + "%).";

        explanationElement.textContent =
            percentage >= 80
                ? "Excellent performance! Keep practising."
                : percentage >= 50
                    ? "Good effort! Review your answers and try again."
                    : "Keep learning. Practise again to improve your score.";

        assameseElement.textContent = "";
        hindiElement.textContent = "";

        checkButton.disabled = true;
        nextButton.disabled = true;
    }

    function nextQuestion() {
        if (!answered) return;

        if (currentIndex === questions.length - 1) {
            showResults();
            return;
        }

        currentIndex++;
        loadQuestion();
    }

    function startQuiz() {
        const level = levelSelect.value;

        questions = level === "ALL"
            ? [...quizDatabase]
            : quizDatabase.filter(item => item.level === level);

        currentIndex = 0;
        score = 0;
        completed = 0;

        updateScore();

        if (questions.length === 0) {
            questionElement.textContent = "No questions available.";
            optionsElement.innerHTML = "";
            return;
        }

        loadQuestion();
    }

    checkButton.addEventListener("click", checkAnswer);
    nextButton.addEventListener("click", nextQuestion);
    restartButton.addEventListener("click", startQuiz);
    levelSelect.addEventListener("change", startQuiz);

    startQuiz();

})();
