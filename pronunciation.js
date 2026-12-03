
/* ============================================================
   ENGLISH LEARNING COMPANION
   PRONUNCIATION PRACTICE MODULE
   BIDYUTSCREATIONS
============================================================ */

(() => {
    "use strict";

    const exercises = [
        {
            level: "A1",
            sentence: "Good morning. How are you?",
            assamese: "সুপ্ৰভাত। আপুনি কেনে আছে?",
            hindi: "सुप्रभात। आप कैसे हैं?"
        },
        {
            level: "A1",
            sentence: "My name is Rahul.",
            assamese: "মোৰ নাম ৰাহুল।",
            hindi: "मेरा नाम राहुल है।"
        },
        {
            level: "A2",
            sentence: "I enjoy learning new things every day.",
            assamese: "মই প্ৰতিদিনে নতুন কথা শিকি ভাল পাওঁ।",
            hindi: "मुझे हर दिन नई चीजें सीखना पसंद है।"
        },
        {
            level: "A2",
            sentence: "Could you please help me?",
            assamese: "অনুগ্ৰহ কৰি মোক সহায় কৰিব পাৰিবনে?",
            hindi: "क्या आप कृपया मेरी मदद कर सकते हैं?"
        },
        {
            level: "B1",
            sentence: "Practice makes a person more confident.",
            assamese: "অনুশীলনে মানুহক অধিক আত্মবিশ্বাসী কৰি তোলে।",
            hindi: "अभ्यास व्यक्ति को अधिक आत्मविश्वासी बनाता है।"
        },
        {
            level: "B1",
            sentence: "I would like to improve my communication skills.",
            assamese: "মই মোৰ যোগাযোগৰ দক্ষতা উন্নত কৰিব বিচাৰোঁ।",
            hindi: "मैं अपने संवाद कौशल को बेहतर बनाना चाहता हूँ।"
        },
        {
            level: "B2",
            sentence: "Effective communication is essential for professional growth.",
            assamese: "পেছাগত উন্নতিৰ বাবে ফলপ্ৰসূ যোগাযোগ অতি প্ৰয়োজনীয়।",
            hindi: "व्यावसायिक विकास के लिए प्रभावी संवाद आवश्यक है।"
        },
        {
            level: "B2",
            sentence: "We should consider different perspectives before making a decision.",
            assamese: "সিদ্ধান্ত লোৱাৰ আগতে আমি বিভিন্ন দৃষ্টিভংগী বিবেচনা কৰা উচিত।",
            hindi: "निर्णय लेने से पहले हमें विभिन्न दृष्टिकोणों पर विचार करना चाहिए।"
        },
        {
            level: "C1",
            sentence: "Continuous learning contributes significantly to personal development.",
            assamese: "নিৰন্তৰ শিক্ষাই ব্যক্তিগত বিকাশত যথেষ্ট অৰিহণা যোগায়।",
            hindi: "निरंतर सीखना व्यक्तिगत विकास में महत्वपूर्ण योगदान देता है।"
        },
        {
            level: "C1",
            sentence: "A thoughtful response demonstrates clarity and critical thinking.",
            assamese: "বিবেচনাপূৰ্ণ উত্তৰে স্পষ্টতা আৰু সমালোচনামূলক চিন্তাৰ পৰিচয় দিয়ে।",
            hindi: "विचारपूर्ण उत्तर स्पष्टता और आलोचनात्मक सोच को दर्शाता है।"
        }
    ];

    const level = document.getElementById("pronunciationLevel");
    const sentence = document.getElementById("pronunciationSentence");
    const assamese = document.getElementById("pronunciationAssamese");
    const hindi = document.getElementById("pronunciationHindi");
    const current = document.getElementById("pronunciationCurrent");
    const total = document.getElementById("pronunciationTotal");
    const listenButton = document.getElementById("pronunciationListen");
    const speakButton = document.getElementById("pronunciationSpeak");
    const feedback = document.getElementById("pronunciationFeedback");
    const nextButton = document.getElementById("pronunciationNext");
    const transcript = document.getElementById("pronunciationTranscript");

    const required = [
        level, sentence, assamese, hindi, current, total,
        listenButton, speakButton, feedback, nextButton, transcript
    ];

    if (required.some(element => !element)) {
        console.warn("Pronunciation Practice: Required HTML elements are missing.");
        return;
    }

    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    let selectedExercises = [];
    let index = 0;
    let recognition = null;

    function displayExercise() {
        const exercise = selectedExercises[index];

        if (!exercise) return;

        sentence.textContent = exercise.sentence;
        assamese.textContent = "অসমীয়া: " + exercise.assamese;
        hindi.textContent = "हिन्दी: " + exercise.hindi;

        current.textContent = String(index + 1);
        total.textContent = String(selectedExercises.length);

        transcript.textContent = "";
        feedback.textContent = "Listen first, then try speaking the sentence.";
        speakButton.disabled = !SpeechRecognition;
        nextButton.disabled = index === selectedExercises.length - 1;
    }

    function loadExercises() {
        const selectedLevel = level.value;

        selectedExercises = selectedLevel === "ALL"
            ? exercises
            : exercises.filter(item => item.level === selectedLevel);

        index = 0;
        displayExercise();
    }

    function playExample() {
        if (!("speechSynthesis" in window)) {
            feedback.textContent = "Audio playback is not supported in this browser.";
            return;
        }

        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(
            selectedExercises[index].sentence
        );

        speech.lang = "en-US";

const settings = window.EnglishLearningSettings
    ? window.EnglishLearningSettings.getSettings()
    : { speechRate: 0.85 };

speech.rate = settings.speechRate;

        window.speechSynthesis.speak(speech);
    }

    function compareSpeech(spoken, expected) {
        const normalise = text => text
            .toLowerCase()
            .replace(/[^\w\s']/g, "")
            .replace(/\s+/g, " ")
            .trim();

        const targetWords = normalise(expected).split(" ");
        const spokenWords = normalise(spoken).split(" ");

        const matched = targetWords.filter((word, i) =>
            word === spokenWords[i]
        ).length;

        return Math.round((matched / targetWords.length) * 100);
    }

    function startSpeaking() {
        if (!SpeechRecognition) {
            feedback.textContent =
                "Speech recognition is not supported. Try a compatible browser such as Chrome.";
            return;
        }

        if (recognition) {
            recognition.abort();
        }

        recognition = new SpeechRecognition();
        recognition.lang = "en-US";
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        speakButton.disabled = true;
        feedback.textContent = "Listening... Please speak now.";
        transcript.textContent = "";

        recognition.onresult = event => {
            const spoken = event.results[0][0].transcript;
            const expected = selectedExercises[index].sentence;
            const score = compareSpeech(spoken, expected);

            transcript.textContent = "You said: " + spoken;

            feedback.textContent =
                "Word match: " + score + "%. " +
                (score >= 90
                    ? "Excellent work!"
                    : score >= 65
                        ? "Good effort! Practise once more."
                        : "Keep practising. Listen to the example again.");
        };

        recognition.onerror = event => {
            feedback.textContent =
                event.error === "not-allowed"
                    ? "Microphone permission was denied. Please allow microphone access."
                    : "Could not recognise your speech. Please try again.";
        };

        recognition.onend = () => {
            speakButton.disabled = false;
        };

        try {
            recognition.start();
        } catch (error) {
            speakButton.disabled = false;
            feedback.textContent = "Unable to start the microphone. Please try again.";
        }
    }

    function nextExercise() {
        if (index < selectedExercises.length - 1) {
            index++;
            displayExercise();
        }
    }

    level.addEventListener("change", loadExercises);
    listenButton.addEventListener("click", playExample);
    speakButton.addEventListener("click", startSpeaking);
    nextButton.addEventListener("click", nextExercise);

    loadExercises();

})();
