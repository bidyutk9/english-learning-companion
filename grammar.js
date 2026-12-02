
/* ============================================================
   ENGLISH LEARNING COMPANION
   GRAMMAR LEARNING CENTRE
   BIDYUTSCREATIONS
============================================================ */

(() => {
    "use strict";

    const grammarLessons = [
        {
            level: "A1",
            topic: "Present Simple Tense",
            explanation: "Use the present simple to describe habits, routines and facts.",
            assamese: "অভ্যাস, দৈনন্দিন কাম আৰু সাধাৰণ সত্য প্ৰকাশ কৰিবলৈ Present Simple ব্যৱহাৰ কৰা হয়।",
            hindi: "आदतों, दिनचर्या और सामान्य तथ्यों को बताने के लिए Present Simple का उपयोग होता है।",
            example: "She goes to school every day.",
            question: "Choose the correct sentence.",
            options: [
                "She go to school every day.",
                "She goes to school every day.",
                "She going to school every day."
            ],
            answer: 1,
            reason: "With he, she and it, we generally add -s or -es to the main verb in the present simple."
        },
        {
            level: "A1",
            topic: "Articles: A, An and The",
            explanation: "Use 'a' before a consonant sound, 'an' before a vowel sound, and 'the' for something specific.",
            assamese: "ব্যঞ্জনধ্বনিৰ আগত 'a', স্বৰধ্বনিৰ আগত 'an' আৰু নিৰ্দিষ্ট বস্তুৰ বাবে 'the' ব্যৱহাৰ কৰা হয়।",
            hindi: "व्यंजन ध्वनि से पहले 'a', स्वर ध्वनि से पहले 'an' और किसी विशेष वस्तु के लिए 'the' का उपयोग होता है।",
            example: "I saw an elephant near the river.",
            question: "Choose the correct article.",
            options: [
                "I ate a apple.",
                "I ate an apple.",
                "I ate the apple every."
            ],
            answer: 1,
            reason: "Apple begins with a vowel sound, so we use 'an'."
        },
        {
            level: "A2",
            topic: "Past Simple Tense",
            explanation: "Use the past simple to describe completed actions in the past.",
            assamese: "অতীতত সম্পূৰ্ণ হোৱা কাম প্ৰকাশ কৰিবলৈ Past Simple ব্যৱহাৰ কৰা হয়।",
            hindi: "अतीत में पूरी हो चुकी क्रियाओं को बताने के लिए Past Simple का उपयोग होता है।",
            example: "They visited Delhi last year.",
            question: "Choose the correct sentence.",
            options: [
                "They visit Delhi last year.",
                "They visited Delhi last year.",
                "They visiting Delhi last year."
            ],
            answer: 1,
            reason: "The action happened last year, so we use the past form 'visited'."
        },
        {
            level: "A2",
            topic: "Prepositions of Place",
            explanation: "Prepositions such as in, on and under describe the position of people or objects.",
            assamese: "in, on আৰু under আদি preposition-এ ব্যক্তি বা বস্তুৰ অৱস্থান প্ৰকাশ কৰে।",
            hindi: "In, on और under जैसे prepositions किसी व्यक्ति या वस्तु की स्थिति बताते हैं।",
            example: "The book is on the table.",
            question: "Complete the sentence: The cat is ___ the box.",
            options: [
                "in",
                "at",
                "between"
            ],
            answer: 0,
            reason: "'In' describes something inside an enclosed space."
        },
        {
            level: "B1",
            topic: "Present Perfect Tense",
            explanation: "Use the present perfect for past actions connected to the present.",
            assamese: "অতীতৰ কোনো কামৰ সৈতে বৰ্তমানৰ সম্পৰ্ক থাকিলে Present Perfect ব্যৱহাৰ কৰা হয়।",
            hindi: "अतीत की ऐसी क्रिया जिसका संबंध वर्तमान से हो, उसके लिए Present Perfect का उपयोग होता है।",
            example: "I have completed my homework.",
            question: "Choose the correct sentence.",
            options: [
                "I have complete my homework.",
                "I has completed my homework.",
                "I have completed my homework."
            ],
            answer: 2,
            reason: "Use have + past participle with 'I'."
        },
        {
            level: "B1",
            topic: "Modal Verbs",
            explanation: "Modal verbs such as can, could, should and must express ability, advice, possibility or necessity.",
            assamese: "can, could, should আৰু must আদি modal verb-এ সামৰ্থ্য, পৰামৰ্শ, সম্ভাৱনা বা বাধ্যবাধকতা প্ৰকাশ কৰে।",
            hindi: "Can, could, should और must जैसे modal verbs क्षमता, सलाह, संभावना या आवश्यकता बताते हैं।",
            example: "You should practise English daily.",
            question: "Which modal verb expresses advice?",
            options: [
                "Should",
                "Must not",
                "Cannot"
            ],
            answer: 0,
            reason: "'Should' is commonly used to give advice or recommendations."
        },
        {
            level: "B2",
            topic: "Passive Voice",
            explanation: "In passive voice, the subject receives the action rather than performing it.",
            assamese: "Passive Voice-ত subject-এ কামটো কৰাৰ পৰিৱৰ্তে কামটোৰ প্ৰভাৱ গ্ৰহণ কৰে।",
            hindi: "Passive Voice में subject स्वयं कार्य करने के बजाय उस कार्य का प्रभाव प्राप्त करता है।",
            example: "The letter was written by Rina.",
            question: "Choose the passive form of 'Rina wrote the letter.'",
            options: [
                "The letter wrote Rina.",
                "The letter was written by Rina.",
                "Rina was written the letter."
            ],
            answer: 1,
            reason: "The object becomes the subject, followed by the correct form of 'be' and the past participle."
        },
        {
            level: "B2",
            topic: "Conditional Sentences",
            explanation: "Conditional sentences describe situations and their possible results.",
            assamese: "Conditional sentence-এ কোনো চৰ্ত আৰু তাৰ সম্ভাৱ্য ফলাফল প্ৰকাশ কৰে।",
            hindi: "Conditional sentences किसी शर्त और उसके संभावित परिणाम को व्यक्त करते हैं।",
            example: "If it rains, we will stay at home.",
            question: "Complete the sentence: If you study hard, you ___ pass.",
            options: [
                "will",
                "would have",
                "had"
            ],
            answer: 0,
            reason: "The first conditional uses present simple in the if-clause and will + base verb in the result clause."
        },
        {
            level: "C1",
            topic: "Inversion for Emphasis",
            explanation: "Inversion changes normal word order to create emphasis, often after negative or restrictive expressions.",
            assamese: "জোৰ দি প্ৰকাশ কৰিবলৈ কেতিয়াবা সাধাৰণ শব্দৰ ক্ৰম সলনি কৰি inversion ব্যৱহাৰ কৰা হয়।",
            hindi: "ज़ोर देने के लिए कभी-कभी सामान्य शब्द क्रम बदलकर inversion का उपयोग किया जाता है।",
            example: "Never have I seen such a beautiful place.",
            question: "Choose the grammatically correct sentence.",
            options: [
                "Never I have seen such a place.",
                "Never have I seen such a place.",
                "Never seen I have such a place."
            ],
            answer: 1,
            reason: "After 'Never' at the beginning, auxiliary verb inversion is used."
        },
        {
            level: "C1",
            topic: "Advanced Relative Clauses",
            explanation: "Relative clauses provide additional information about a noun. Advanced structures can use prepositions and formal relative pronouns.",
            assamese: "Relative clause-এ noun সম্পৰ্কে অতিৰিক্ত তথ্য দিয়ে। উন্নত গঠনত preposition আৰু formal relative pronoun ব্যৱহাৰ হ'ব পাৰে।",
            hindi: "Relative clauses किसी संज्ञा के बारे में अतिरिक्त जानकारी देते हैं। उन्नत संरचनाओं में prepositions और औपचारिक relative pronouns का उपयोग हो सकता है।",
            example: "The proposal, to which we agreed, was approved.",
            question: "Choose the correct formal construction.",
            options: [
                "The proposal to which we agreed was approved.",
                "The proposal which we agreed to it was approved.",
                "The proposal to that we agreed was approved."
            ],
            answer: 0,
            reason: "In formal English, a preposition can come before 'which'."
        }
    ];

    const levelSelect = document.getElementById("grammarLevel");
    const topicElement = document.getElementById("grammarTopic");
    const explanationElement = document.getElementById("grammarExplanation");
    const assameseElement = document.getElementById("grammarAssamese");
    const hindiElement = document.getElementById("grammarHindi");
    const exampleElement = document.getElementById("grammarExample");
    const questionElement = document.getElementById("grammarQuestion");
    const optionsElement = document.getElementById("grammarOptions");
    const feedbackElement = document.getElementById("grammarFeedback");
    const currentElement = document.getElementById("grammarCurrent");
    const totalElement = document.getElementById("grammarTotal");
    const checkButton = document.getElementById("grammarCheck");
    const nextButton = document.getElementById("grammarNext");

    const requiredElements = [
        levelSelect, topicElement, explanationElement,
        assameseElement, hindiElement, exampleElement,
        questionElement, optionsElement, feedbackElement,
        currentElement, totalElement, checkButton, nextButton
    ];

    if (requiredElements.some(element => !element)) {
        console.warn("Grammar Centre: Required HTML elements are missing.");
        return;
    }

    let lessons = [];
    let currentIndex = 0;
    let answered = false;

    function loadLessons() {
        const selectedLevel = levelSelect.value;

        lessons = selectedLevel === "ALL"
            ? grammarLessons
            : grammarLessons.filter(lesson => lesson.level === selectedLevel);

        currentIndex = 0;
        displayLesson();
    }

    function displayLesson() {
        const lesson = lessons[currentIndex];

        if (!lesson) return;

        answered = false;

        topicElement.textContent = lesson.topic;
        explanationElement.textContent = lesson.explanation;
        assameseElement.textContent = "অসমীয়া: " + lesson.assamese;
        hindiElement.textContent = "हिन्दी: " + lesson.hindi;
        exampleElement.textContent = lesson.example;
        questionElement.textContent = lesson.question;

        currentElement.textContent = String(currentIndex + 1);
        totalElement.textContent = String(lessons.length);

        optionsElement.innerHTML = "";

        lesson.options.forEach((option, index) => {
            const label = document.createElement("label");
            label.className = "grammar-option";

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "grammarAnswer";
            radio.value = String(index);

            const text = document.createElement("span");
            text.textContent = option;

            label.append(radio, text);
            optionsElement.appendChild(label);
        });

        feedbackElement.textContent = "";
        checkButton.disabled = false;
        nextButton.disabled = currentIndex === lessons.length - 1;
    }

    function checkAnswer() {
        if (answered) return;

        const selected = document.querySelector(
            'input[name="grammarAnswer"]:checked'
        );

        if (!selected) {
            feedbackElement.textContent = "Please select an answer first.";
            return;
        }

        const lesson = lessons[currentIndex];
        const correct = Number(selected.value) === lesson.answer;

        answered = true;

        feedbackElement.textContent = correct
            ? "Correct! " + lesson.reason
            : "Incorrect. Correct answer: " +
              lesson.options[lesson.answer] + ". " + lesson.reason;

        optionsElement.querySelectorAll("input").forEach(input => {
            input.disabled = true;
        });

        checkButton.disabled = true;
    }

    function nextLesson() {
        if (currentIndex < lessons.length - 1) {
            currentIndex++;
            displayLesson();
        }
    }

    levelSelect.addEventListener("change", loadLessons);
    checkButton.addEventListener("click", checkAnswer);
    nextButton.addEventListener("click", nextLesson);

    loadLessons();

})();
