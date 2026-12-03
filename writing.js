
/* ============================================================
   ENGLISH LEARNING COMPANION
   WRITING PRACTICE MODULE
   BIDYUTSCREATIONS
   Create • Inspire • Grow
============================================================ */

(function () {
    "use strict";

    const exercises = [
        {
            level: "A1",
            title: "Introduce Yourself",
            instruction: "Write a short introduction about yourself.",
            assamese: "নিজৰ বিষয়ে এটা চমু পৰিচয় লিখক।",
            hindi: "अपने बारे में एक छोटा परिचय लिखें।",
            task: "Write 5 sentences introducing yourself.",
            sample: "My name is Rahul. I live in India. I am a student. I like reading books. I want to improve my English."
        },
        {
            level: "A1",
            title: "My Daily Routine",
            instruction: "Describe what you do every day.",
            assamese: "আপুনি প্ৰতিদিনে কি কি কৰে সেই বিষয়ে লিখক।",
            hindi: "आप प्रतिदिन क्या करते हैं, इसके बारे में लिखें।",
            task: "Write 5 sentences about your daily routine.",
            sample: "I wake up early in the morning. I brush my teeth. I have breakfast. I go to work. I read a book in the evening."
        },
        {
            level: "A2",
            title: "My Favourite Place",
            instruction: "Describe a place that you like.",
            assamese: "আপোনাৰ প্ৰিয় ঠাইখনৰ বিষয়ে বৰ্ণনা কৰক।",
            hindi: "अपनी पसंदीदा जगह का वर्णन करें।",
            task: "Write 6 to 8 sentences about your favourite place.",
            sample: "My favourite place is a beautiful garden near my home. It has many trees and colourful flowers. I visit it whenever I have free time. The fresh air makes me feel relaxed. I enjoy walking there."
        },
        {
            level: "A2",
            title: "A Memorable Day",
            instruction: "Write about a day you will always remember.",
            assamese: "আপুনি সদায় মনত ৰাখিব পৰা এটা দিনৰ বিষয়ে লিখক।",
            hindi: "ऐसे दिन के बारे में लिखें जिसे आप हमेशा याद रखेंगे।",
            task: "Write 6 to 8 sentences about a memorable day.",
            sample: "One of the most memorable days of my life was my birthday. My family and friends celebrated with me. We shared a delicious cake. Everyone was happy. I received lovely gifts. I will always remember that special day."
        },
        {
            level: "B1",
            title: "The Importance of Education",
            instruction: "Explain why education is important in life.",
            assamese: "জীৱনত শিক্ষাৰ গুৰুত্ব কিয় আছে সেই বিষয়ে ব্যাখ্যা কৰক।",
            hindi: "जीवन में शिक्षा क्यों महत्वपूर्ण है, यह समझाइए।",
            task: "Write a paragraph of about 100 words.",
            sample: "Education plays an important role in our lives. It helps us gain knowledge, develop skills and understand the world. Education also teaches us discipline and responsibility. It creates opportunities for better careers and a better future. An educated person can contribute positively to society. Therefore, everyone should have access to quality education."
        },
        {
            level: "B1",
            title: "Technology in Everyday Life",
            instruction: "Discuss how technology affects daily life.",
            assamese: "দৈনন্দিন জীৱনত প্ৰযুক্তিৰ প্ৰভাৱৰ বিষয়ে আলোচনা কৰক।",
            hindi: "दैनिक जीवन में तकनीक के प्रभाव पर चर्चा करें।",
            task: "Write a paragraph of about 100 words.",
            sample: "Technology has become an essential part of everyday life. We use smartphones and computers for communication, education and work. Online services save time and make many tasks easier. However, excessive use of technology can reduce physical activity and face-to-face communication. We should use technology wisely and maintain a healthy balance."
        },
        {
            level: "B2",
            title: "Advantages and Disadvantages of Social Media",
            instruction: "Present both positive and negative effects of social media.",
            assamese: "ছ'চিয়েল মিডিয়াৰ ভাল আৰু বেয়া দুয়োটা দিশ আলোচনা কৰক।",
            hindi: "सोशल मीडिया के सकारात्मक और नकारात्मक दोनों पहलुओं पर चर्चा करें।",
            task: "Write an essay of about 150 words.",
            sample: "Social media has transformed the way people communicate and access information. It allows users to connect with others, share ideas and learn about current events. Businesses also use these platforms to reach customers. However, social media can spread misinformation and encourage unhealthy comparisons. Excessive screen time may affect productivity and personal relationships. Therefore, users should develop responsible habits, verify information and manage their time carefully. Social media can be beneficial when used thoughtfully."
        },
        {
            level: "B2",
            title: "The Value of Time",
            instruction: "Explain why time management is essential.",
            assamese: "সময়ৰ সঠিক ব্যৱহাৰ কিয় প্ৰয়োজনীয় সেই বিষয়ে লিখক।",
            hindi: "समय का सही उपयोग क्यों आवश्यक है, इस पर लिखें।",
            task: "Write an essay of about 150 words.",
            sample: "Time is one of the most valuable resources in life because it cannot be recovered once lost. Effective time management helps individuals organise their responsibilities and achieve their goals. Planning daily activities reduces unnecessary stress and improves productivity. It also creates room for learning, recreation and personal development. Successful people often understand the importance of prioritising tasks and avoiding distractions. Managing time does not mean working continuously; it means using available hours wisely. Developing this habit can lead to a more balanced and productive life."
        },
        {
            level: "C1",
            title: "The Future of Artificial Intelligence",
            instruction: "Discuss the opportunities and challenges of artificial intelligence.",
            assamese: "কৃত্ৰিম বুদ্ধিমত্তাৰ ভৱিষ্যৎ, সুযোগ আৰু প্ৰত্যাহ্বানৰ বিষয়ে আলোচনা কৰক।",
            hindi: "कृत्रिम बुद्धिमत्ता के भविष्य, अवसरों और चुनौतियों पर चर्चा करें।",
            task: "Write an essay of about 200 words.",
            sample: "Artificial intelligence is reshaping industries, education and everyday life. Its ability to analyse large amounts of information and automate repetitive tasks offers significant opportunities for innovation and productivity. In healthcare, AI can support medical research and assist professionals in analysing complex data. In education, it can enable more personalised learning experiences. Nevertheless, these developments raise important concerns about privacy, bias, accountability and employment. The benefits of AI depend on how responsibly it is designed and deployed. Governments, organisations and individuals must work together to establish ethical standards and ensure that technological progress serves society as a whole."
        },
        {
            level: "C1",
            title: "Education and Critical Thinking",
            instruction: "Explain how education can develop independent thinking.",
            assamese: "শিক্ষাই কেনেকৈ স্বাধীন আৰু সমালোচনামূলক চিন্তাধাৰা গঢ়ি তুলিব পাৰে, সেই বিষয়ে লিখক।",
            hindi: "शिक्षा स्वतंत्र और आलोचनात्मक सोच कैसे विकसित कर सकती है, इस पर लिखें।",
            task: "Write an essay of about 200 words.",
            sample: "Education should extend beyond the memorisation of facts. One of its most important purposes is to develop critical thinking, intellectual curiosity and the ability to evaluate information independently. Students who are encouraged to ask questions, examine evidence and consider different perspectives become better equipped to solve complex problems. Such abilities are particularly valuable in a world where information is abundant but not always reliable. Teachers can support this development through discussion, research, practical activities and open-ended questions. Ultimately, meaningful education prepares individuals not merely to pass examinations but to make informed decisions and contribute thoughtfully to society."
        }
    ];

    const STORAGE_KEY = "elc_writing_drafts";

    const levelSelect = document.getElementById("writingLevel");
    const titleElement = document.getElementById("writingTitle");
    const instructionElement = document.getElementById("writingInstruction");
    const assameseElement = document.getElementById("writingAssamese");
    const hindiElement = document.getElementById("writingHindi");
    const taskElement = document.getElementById("writingTask");
    const textarea = document.getElementById("writingAnswer");
    const wordCount = document.getElementById("writingWordCount");
    const currentElement = document.getElementById("writingCurrent");
    const totalElement = document.getElementById("writingTotal");
    const feedbackElement = document.getElementById("writingFeedback");
    const sampleElement = document.getElementById("writingSample");
    const showSampleButton = document.getElementById("writingShowSample");
    const saveButton = document.getElementById("writingSave");
    const clearButton = document.getElementById("writingClear");
    const nextButton = document.getElementById("writingNext");

    const requiredElements = [
        levelSelect, titleElement, instructionElement,
        assameseElement, hindiElement, taskElement,
        textarea, wordCount, currentElement, totalElement,
        feedbackElement, sampleElement, showSampleButton,
        saveButton, clearButton, nextButton
    ];

    if (requiredElements.some(element => !element)) {
        console.error("Writing Practice: Required HTML elements are missing.");
        return;
    }

    let filteredExercises = [];
    let currentIndex = 0;

    function loadDrafts() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
        } catch (error) {
            return {};
        }
    }

    function saveDrafts(drafts) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts));
    }

    function getCurrentExercise() {
        return filteredExercises[currentIndex];
    }

    function updateWordCount() {
        const words = textarea.value.trim()
            ? textarea.value.trim().split(/\s+/).length
            : 0;

        wordCount.textContent = words + " words";
    }

    function displayExercise() {
        const exercise = getCurrentExercise();

        if (!exercise) {
            titleElement.textContent = "No exercises available";
            return;
        }

        const drafts = loadDrafts();

        titleElement.textContent = exercise.title;
        instructionElement.textContent = exercise.instruction;
        assameseElement.textContent = exercise.assamese;
        hindiElement.textContent = exercise.hindi;
        taskElement.textContent = exercise.task;

        currentElement.textContent = currentIndex + 1;
        totalElement.textContent = filteredExercises.length;

        textarea.value = drafts[exercise.title] || "";

        sampleElement.hidden = true;
        const sampleText = sampleElement.querySelector("p");

if (sampleText) {
    sampleText.textContent = exercise.sample;
}

        feedbackElement.textContent = "";

        updateWordCount();

        showSampleButton.textContent = "Show Sample Answer";

        nextButton.disabled = currentIndex >= filteredExercises.length - 1;
    }

    function loadExercises() {
        const level = levelSelect.value;

        filteredExercises = level === "ALL"
            ? exercises
            : exercises.filter(item => item.level === level);

        currentIndex = 0;
        displayExercise();
    }

    function saveCurrentDraft() {
        const exercise = getCurrentExercise();

        if (!exercise) return;

        const drafts = loadDrafts();

        drafts[exercise.title] = textarea.value;

        saveDrafts(drafts);

        feedbackElement.textContent = "Your writing draft has been saved in this browser.";
    }

    function clearCurrentDraft() {
    const exercise = getCurrentExercise();

    if (!exercise) return;

    const drafts = loadDrafts();

    delete drafts[exercise.title];

    saveDrafts(drafts);

    textarea.value = "";

    updateWordCount();

    feedbackElement.textContent = "Your writing area and saved draft have been cleared.";
}
    }

    function showSampleAnswer() {
        const exercise = getCurrentExercise();

        if (!exercise) return;

        sampleElement.hidden = !sampleElement.hidden;

        showSampleButton.textContent = sampleElement.hidden
            ? "Show Sample Answer"
            : "Hide Sample Answer";
    }

    textarea.addEventListener("input", updateWordCount);

    levelSelect.addEventListener("change", loadExercises);

    saveButton.addEventListener("click", saveCurrentDraft);

    clearButton.addEventListener("click", clearCurrentDraft);

    showSampleButton.addEventListener("click", showSampleAnswer);

    nextButton.addEventListener("click", function () {
        if (currentIndex < filteredExercises.length - 1) {
            currentIndex++;
            displayExercise();
        }
    });

    loadExercises();

})();
