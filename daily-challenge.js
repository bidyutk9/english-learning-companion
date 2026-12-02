
/* ============================================================
   ENGLISH LEARNING COMPANION
   DAILY CHALLENGE MODULE
   BIDYUTSCREATIONS
   Create • Inspire • Grow
============================================================ */

(() => {
    "use strict";

    const STORAGE_KEY = "elc_daily_challenges";

    const challenges = [
        {
            category: "Vocabulary",
            question: "Choose the correct meaning of 'Diligent'.",
            assamese: "'Diligent' শব্দটোৰ সঠিক অৰ্থ বাছনি কৰক।",
            hindi: "'Diligent' शब्द का सही अर्थ चुनें।",
            options: [
                "Lazy",
                "Hardworking and careful",
                "Careless",
                "Confused"
            ],
            answer: 1,
            explanation: "Diligent means hardworking, careful and consistent."
        },
        {
            category: "Grammar",
            question: "Choose the correct sentence.",
            assamese: "শুদ্ধ বাক্যটো বাছনি কৰক।",
            hindi: "सही वाक्य चुनें।",
            options: [
                "She go to school every day.",
                "She going to school every day.",
                "She goes to school every day.",
                "She gone to school every day."
            ],
            answer: 2,
            explanation: "With he, she or it in the simple present tense, we generally add -s or -es to the verb."
        },
        {
            category: "Sentence Correction",
            question: "Choose the correct form: 'I have lived here ___ 2020.'",
            assamese: "সঠিক শব্দটো বাছনি কৰক: 'I have lived here ___ 2020.'",
            hindi: "सही शब्द चुनें: 'I have lived here ___ 2020.'",
            options: [
                "for",
                "since",
                "from",
                "during"
            ],
            answer: 1,
            explanation: "Use 'since' with a specific starting point in time."
        },
        {
            category: "Vocabulary",
            question: "What is the opposite of 'Ancient'?",
            assamese: "'Ancient' শব্দটোৰ বিপৰীত অৰ্থ কি?",
            hindi: "'Ancient' का विलोम शब्द क्या है?",
            options: [
                "Old",
                "Historic",
                "Modern",
                "Traditional"
            ],
            answer: 2,
            explanation: "Modern means relating to the present or recent times."
        },
        {
            category: "Grammar",
            question: "Complete the sentence: 'If I were rich, I ___ around the world.'",
            assamese: "বাক্যটো সম্পূৰ্ণ কৰক: 'If I were rich, I ___ around the world.'",
            hindi: "वाक्य पूरा करें: 'If I were rich, I ___ around the world.'",
            options: [
                "travel",
                "will travel",
                "would travel",
                "travelled"
            ],
            answer: 2,
            explanation: "This is a second conditional sentence. The correct form is 'would travel'."
        },
        {
            category: "Translation",
            question: "Choose the correct English translation of 'মই ইংৰাজী শিকি আছোঁ।'",
            assamese: "ইংৰাজী অনুবাদটো বাছনি কৰক।",
            hindi: "'मुझे अंग्रेज़ी सीखना पसंद है।' का सही अनुवाद चुनें।",
            options: [
                "I learn English yesterday.",
                "I am learning English.",
                "I will learning English.",
                "I has learned English."
            ],
            answer: 1,
            explanation: "'I am learning English' expresses an action happening now."
        },
        {
            category: "Vocabulary",
            question: "What does 'Resilient' mean?",
            assamese: "'Resilient' শব্দটোৰ অৰ্থ কি?",
            hindi: "'Resilient' शब्द का अर्थ क्या है?",
            options: [
                "Unable to change",
                "Able to recover from difficulties",
                "Always uncertain",
                "Easily distracted"
            ],
            answer: 1,
            explanation: "Resilient describes someone who can recover and adapt after difficulties."
        },
        {
            category: "Grammar",
            question: "Choose the correct passive voice: 'The teacher praised the student.'",
            assamese: "শুদ্ধ Passive Voice বাছনি কৰক।",
            hindi: "सही Passive Voice चुनें।",
            options: [
                "The student praised the teacher.",
                "The student is praising the teacher.",
                "The student was praised by the teacher.",
                "The student has praise the teacher."
            ],
            answer: 2,
            explanation: "The simple past passive form is was/were + past participle."
        },
        {
            category: "Vocabulary",
            question: "Choose the closest meaning of 'Significant'.",
            assamese: "'Significant' শব্দটোৰ ওচৰৰ অৰ্থ বাছনি কৰক।",
            hindi: "'Significant' का निकटतम अर्थ चुनें।",
            options: [
                "Unimportant",
                "Meaningful or important",
                "Temporary",
                "Ordinary"
            ],
            answer: 1,
            explanation: "Significant means important or having a noticeable effect."
        },
        {
            category: "General English",
            question: "Which expression is most suitable for a formal email?",
            assamese: "আনুষ্ঠানিক ইমেইলৰ বাবে কোনটো বাক্যাংশ অধিক উপযুক্ত?",
            hindi: "औपचारिक ईमेल के लिए कौन-सा वाक्यांश अधिक उपयुक्त है?",
            options: [
                "Hey buddy!",
                "What's up?",
                "Dear Sir or Madam,",
                "Yo!"
            ],
            answer: 2,
            explanation: "'Dear Sir or Madam' is a conventional formal email greeting."
        },
        {
            category: "Vocabulary",
            question: "What does 'Comprehensive' mean?",
            assamese: "'Comprehensive' শব্দটোৰ অৰ্থ কি?",
            hindi: "'Comprehensive' शब्द का अर्थ क्या है?",
            options: [
                "Incomplete",
                "Limited",
                "Complete and including many details",
                "Unclear"
            ],
            answer: 2,
            explanation: "Comprehensive means complete and covering all or nearly all important details."
        },
        {
            category: "Grammar",
            question: "Choose the correct sentence.",
            assamese: "শুদ্ধ বাক্যটো বাছনি কৰক।",
            hindi: "सही वाक्य चुनें।",
            options: [
                "Neither of the answers are correct.",
                "Neither of the answers is correct.",
                "Neither answers is correct.",
                "Neither of answers are correct."
            ],
            answer: 1,
            explanation: "In formal standard English, 'neither' is generally treated as singular here."
        },
        {
            category: "Sentence Correction",
            question: "Choose the correct form: 'She is interested ___ learning languages.'",
            assamese: "সঠিক preposition বাছনি কৰক।",
            hindi: "सही preposition चुनें।",
            options: [
                "on",
                "at",
                "in",
                "for"
            ],
            answer: 2,
            explanation: "The correct expression is 'interested in'."
        },
        {
            category: "Vocabulary",
            question: "What is the closest meaning of 'Inevitable'?",
            assamese: "'Inevitable' শব্দটোৰ ওচৰৰ অৰ্থ কি?",
            hindi: "'Inevitable' का निकटतम अर्थ क्या है?",
            options: [
                "Uncertain",
                "Avoidable",
                "Certain to happen",
                "Unusual"
            ],
            answer: 2,
            explanation: "Inevitable describes something that is certain to happen."
        },
        {
            category: "General English",
            question: "Which sentence expresses a polite request?",
            assamese: "ভদ্ৰ অনুৰোধ প্ৰকাশ কৰা বাক্যটো বাছনি কৰক।",
            hindi: "विनम्र अनुरोध व्यक्त करने वाला वाक्य चुनें।",
            options: [
                "Give me that file now.",
                "Could you please send me the file?",
                "You must send the file.",
                "Send it immediately!"
            ],
            answer: 1,
            explanation: "'Could you please...' is a polite way to make a request."
        }
    ];

    const elements = {
        question: document.getElementById("dailyQuestion"),
        category: document.getElementById("dailyCategory"),
        assamese: document.getElementById("dailyAssamese"),
        hindi: document.getElementById("dailyHindi"),
        options: document.getElementById("dailyOptions"),
        feedback: document.getElementById("dailyFeedback"),
        check: document.getElementById("dailyCheck"),
        next: document.getElementById("dailyNext"),
        current: document.getElementById("dailyCurrent"),
        total: document.getElementById("dailyTotal"),
        score: document.getElementById("dailyScore"),
        status: document.getElementById("dailyStatus")
    };

    let selectedQuestions = [];
    let currentIndex = 0;
    let selectedAnswer = null;
    let answered = false;
    let score = 0;
    let completed = false;

    function getTodayKey() {
        const now = new Date();

        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    function loadHistory() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
        } catch {
            return {};
        }
    }

    function saveCompletion() {
        const history = loadHistory();
        const today = getTodayKey();

        history[today] = {
            completed: true,
            score: score,
            total: selectedQuestions.length
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    }

    function shuffleQuestions() {
        const copy = [...challenges];

        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }

        return copy.slice(0, 5);
    }

    function updateScore() {
        elements.score.textContent = score;
    }

    function showQuestion() {
        const item = selectedQuestions[currentIndex];

        if (!item) return;

        selectedAnswer = null;
        answered = false;

        elements.question.textContent = item.question;
        elements.category.textContent = item.category;
        elements.assamese.textContent = item.assamese;
        elements.hindi.textContent = item.hindi;
        elements.current.textContent = currentIndex + 1;
        elements.total.textContent = selectedQuestions.length;

        elements.feedback.textContent = "";
        elements.options.innerHTML = "";

        item.options.forEach((option, index) => {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "daily-option";
            button.textContent = option;

            button.addEventListener("click", () => {
                if (answered) return;

                selectedAnswer = index;

                elements.options.querySelectorAll("button").forEach(btn => {
                    btn.classList.remove("selected");
                });

                button.classList.add("selected");
            });

            elements.options.appendChild(button);
        });

        elements.check.disabled = false;
        elements.next.disabled = true;
    }

    function checkAnswer() {
        if (selectedAnswer === null || answered) {
            if (selectedAnswer === null) {
                elements.feedback.textContent = "Please select an answer first.";
            }
            return;
        }

        answered = true;

        const item = selectedQuestions[currentIndex];
        const buttons = elements.options.querySelectorAll("button");

        buttons.forEach((button, index) => {
            button.disabled = true;

            if (index === item.answer) {
                button.classList.add("correct");
            } else if (index === selectedAnswer) {
                button.classList.add("incorrect");
            }
        });

        if (selectedAnswer === item.answer) {
            score++;
            elements.feedback.textContent = "Correct! " + item.explanation;
        } else {
            elements.feedback.textContent =
                "Incorrect. Correct answer: " +
                item.options[item.answer] +
                ". " + item.explanation;
        }

        updateScore();

        elements.check.disabled = true;
        elements.next.disabled = false;
    }

    function finishChallenge() {
        completed = true;
        saveCompletion();

        elements.question.textContent = "Daily Challenge Completed!";
        elements.category.textContent = "Your Result";
        elements.assamese.textContent = "আজিৰ অনুশীলন সম্পূৰ্ণ হ'ল।";
        elements.hindi.textContent = "आज का अभ्यास पूरा हो गया है।";

        elements.options.innerHTML = "";

        elements.feedback.textContent =
            `You scored ${score} out of ${selectedQuestions.length}. Keep practising every day!`;

        elements.check.disabled = true;
        elements.next.disabled = true;

        elements.status.textContent = "Completed for today!";
    }

    function nextQuestion() {
        if (!answered) return;

        if (currentIndex < selectedQuestions.length - 1) {
            currentIndex++;
            showQuestion();
        } else {
            finishChallenge();
        }
    }

    function startChallenge() {
        const history = loadHistory();
        const today = getTodayKey();

        if (history[today] && history[today].completed) {
            completed = true;
            score = history[today].score;

            elements.question.textContent = "You have completed today's challenge!";
            elements.category.textContent = "Daily Challenge";
            elements.assamese.textContent = "আজিৰ প্ৰত্যাহ্বান ইতিমধ্যে সম্পূৰ্ণ হৈছে।";
            elements.hindi.textContent = "आज की चुनौती पहले ही पूरी हो चुकी है।";
            elements.options.innerHTML = "";

            elements.feedback.textContent =
                `Your score today: ${history[today].score} / ${history[today].total}. Come back tomorrow for a new challenge!`;

            elements.status.textContent = "Completed for today!";
            elements.score.textContent = history[today].score;

            elements.check.disabled = true;
            elements.next.disabled = true;

            return;
        }

        selectedQuestions = shuffleQuestions();
        currentIndex = 0;
        selectedAnswer = null;
        answered = false;
        score = 0;
        completed = false;

        elements.status.textContent = "Not completed yet";
        updateScore();
        showQuestion();
    }

    if (
        elements.question &&
        elements.category &&
        elements.assamese &&
        elements.hindi &&
        elements.options &&
        elements.feedback &&
        elements.check &&
        elements.next &&
        elements.current &&
        elements.total &&
        elements.score &&
        elements.status
    ) {
        elements.check.addEventListener("click", checkAnswer);
        elements.next.addEventListener("click", nextQuestion);

        startChallenge();
    }

})();
