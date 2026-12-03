
/* ============================================================
   ENGLISH LEARNING COMPANION
   REAL-LIFE CONVERSATION MODULE
   BIDYUTSCREATIONS
============================================================ */

(() => {
    "use strict";

    const conversations = [
        {
            level: "A1",
            title: "Meeting Someone for the First Time",
            category: "Greetings",
            dialogue: [
                {
                    speaker: "A",
                    english: "Hello! My name is Rahul. What is your name?",
                    assamese: "নমস্কাৰ! মোৰ নাম ৰাহুল। আপোনাৰ নাম কি?",
                    hindi: "नमस्ते! मेरा नाम राहुल है। आपका नाम क्या है?"
                },
                {
                    speaker: "B",
                    english: "Hi, Rahul! I am Priya. Nice to meet you.",
                    assamese: "হাই, ৰাহুল! মই প্ৰিয়া। আপোনাক লগ পাই ভাল লাগিল।",
                    hindi: "नमस्ते, राहुल! मैं प्रिया हूँ। आपसे मिलकर अच्छा लगा।"
                },
                {
                    speaker: "A",
                    english: "Nice to meet you too. Where are you from?",
                    assamese: "মোৰো আপোনাক লগ পাই ভাল লাগিল। আপুনি ক'ৰ পৰা আহিছে?",
                    hindi: "मुझे भी आपसे मिलकर अच्छा लगा। आप कहाँ से हैं?"
                },
                {
                    speaker: "B",
                    english: "I am from Assam.",
                    assamese: "মই অসমৰ পৰা আহিছোঁ।",
                    hindi: "मैं असम से हूँ।"
                }
            ],
            question: "Where is Priya from?",
            options: ["Delhi", "Assam", "Mumbai"],
            answer: 1
        },

        {
            level: "A1",
            title: "At a Restaurant",
            category: "Food and Dining",
            dialogue: [
                {
                    speaker: "Customer",
                    english: "Good evening. Can I see the menu, please?",
                    assamese: "শুভ সন্ধিয়া। অনুগ্ৰহ কৰি মেনুখন চাব পাৰিমনে?",
                    hindi: "शुभ संध्या। क्या मैं मेन्यू देख सकता हूँ?"
                },
                {
                    speaker: "Waiter",
                    english: "Of course. Here is the menu.",
                    assamese: "নিশ্চয়। এইয়া মেনুখন।",
                    hindi: "बिल्कुल। यह रहा मेन्यू।"
                },
                {
                    speaker: "Customer",
                    english: "I would like a vegetable sandwich.",
                    assamese: "মই এখন শাক-পাচলিৰ চেণ্ডউইচ বিচাৰিছোঁ।",
                    hindi: "मुझे एक वेजिटेबल सैंडविच चाहिए।"
                },
                {
                    speaker: "Waiter",
                    english: "Certainly. Anything else?",
                    assamese: "নিশ্চয়। আন কিবা লাগিবনে?",
                    hindi: "ज़रूर। और कुछ चाहिए?"
                }
            ],
            question: "What does the customer order?",
            options: ["A pizza", "A vegetable sandwich", "A burger"],
            answer: 1
        },

        {
            level: "A2",
            title: "Asking for Directions",
            category: "Travel",
            dialogue: [
                {
                    speaker: "A",
                    english: "Excuse me, could you tell me how to reach the railway station?",
                    assamese: "ক্ষমা কৰিব, ৰে'ল ষ্টেচনলৈ কেনেকৈ যাব পাৰি ক'ব পাৰিবনে?",
                    hindi: "माफ कीजिए, क्या आप बता सकते हैं कि रेलवे स्टेशन कैसे पहुँचा जाए?"
                },
                {
                    speaker: "B",
                    english: "Go straight and turn left at the traffic signal.",
                    assamese: "পোনে পোনে গৈ ট্ৰেফিক ছিগনেলত বাওঁফালে ঘূৰিব।",
                    hindi: "सीधे जाइए और ट्रैफिक सिग्नल पर बाएँ मुड़िए।"
                },
                {
                    speaker: "A",
                    english: "Is it far from here?",
                    assamese: "ইয়াৰ পৰা দূৰ নেকি?",
                    hindi: "क्या यह यहाँ से दूर है?"
                },
                {
                    speaker: "B",
                    english: "No, it is about ten minutes away.",
                    assamese: "নহয়, প্ৰায় দহ মিনিটৰ বাট।",
                    hindi: "नहीं, यह लगभग दस मिनट की दूरी पर है।"
                }
            ],
            question: "Where should the person turn left?",
            options: ["At the school", "At the traffic signal", "At the market"],
            answer: 1
        },

        {
            level: "A2",
            title: "Shopping for Clothes",
            category: "Shopping",
            dialogue: [
                {
                    speaker: "Customer",
                    english: "How much does this shirt cost?",
                    assamese: "এই চাৰ্টটোৰ দাম কিমান?",
                    hindi: "इस शर्ट की कीमत कितनी है?"
                },
                {
                    speaker: "Shopkeeper",
                    english: "It costs eight hundred rupees.",
                    assamese: "ইয়াৰ দাম আঠশ টকা।",
                    hindi: "इसकी कीमत आठ सौ रुपये है।"
                },
                {
                    speaker: "Customer",
                    english: "Do you have it in a larger size?",
                    assamese: "ইয়াতকৈ ডাঙৰ আকাৰত পাবনে?",
                    hindi: "क्या यह बड़े साइज़ में उपलब्ध है?"
                },
                {
                    speaker: "Shopkeeper",
                    english: "Yes, let me check.",
                    assamese: "হয়, মই চাই দিছোঁ।",
                    hindi: "हाँ, मैं देखता हूँ।"
                }
            ],
            question: "What size does the customer want?",
            options: ["A smaller size", "A larger size", "The same size"],
            answer: 1
        },

        {
            level: "B1",
            title: "A Job Interview",
            category: "Workplace",
            dialogue: [
                {
                    speaker: "Interviewer",
                    english: "Could you briefly introduce yourself?",
                    assamese: "আপুনি নিজৰ বিষয়ে চমুকৈ ক'ব পাৰিবনে?",
                    hindi: "क्या आप अपना संक्षिप्त परिचय दे सकते हैं?"
                },
                {
                    speaker: "Candidate",
                    english: "Certainly. I am a graduate with an interest in technology and communication.",
                    assamese: "নিশ্চয়। মই প্ৰযুক্তি আৰু যোগাযোগৰ প্ৰতি আগ্ৰহী এগৰাকী স্নাতক।",
                    hindi: "ज़रूर। मैं प्रौद्योगिकी और संचार में रुचि रखने वाला स्नातक हूँ।"
                },
                {
                    speaker: "Interviewer",
                    english: "What are your greatest strengths?",
                    assamese: "আপোনাৰ আটাইতকৈ ডাঙৰ শক্তিশালী দিশবোৰ কি?",
                    hindi: "आपकी सबसे बड़ी खूबियाँ क्या हैं?"
                },
                {
                    speaker: "Candidate",
                    english: "I am adaptable, organised and willing to learn new skills.",
                    assamese: "মই পৰিস্থিতিৰ সৈতে খাপ খাব পৰা, শৃংখলাবদ্ধ আৰু নতুন দক্ষতা শিকিবলৈ আগ্ৰহী।",
                    hindi: "मैं परिस्थितियों के अनुसार ढल सकता हूँ, व्यवस्थित हूँ और नए कौशल सीखने के लिए उत्सुक हूँ।"
                }
            ],
            question: "What qualities does the candidate mention?",
            options: [
                "Adaptability, organisation and willingness to learn",
                "Wealth and popularity",
                "Travel and entertainment"
            ],
            answer: 0
        },

        {
            level: "B1",
            title: "Making a Telephone Call",
            category: "Communication",
            dialogue: [
                {
                    speaker: "A",
                    english: "Hello, may I speak to Mr. Sharma?",
                    assamese: "হেল্ল', মই শ্ৰী শৰ্মাৰ সৈতে কথা পাতিব পাৰিমনে?",
                    hindi: "हैलो, क्या मेरी बात श्री शर्मा से हो सकती है?"
                },
                {
                    speaker: "B",
                    english: "Speaking. Who is calling, please?",
                    assamese: "মই কৈছোঁ। অনুগ্ৰহ কৰি কোনে ফোন কৰিছে ক'বনে?",
                    hindi: "जी, मैं ही बोल रहा हूँ। कृपया बताइए कौन बोल रहे हैं?"
                },
                {
                    speaker: "A",
                    english: "This is Amit. I am calling about tomorrow's meeting.",
                    assamese: "মই অমিত। কাইলৈৰ সভাৰ বিষয়ে ফোন কৰিছোঁ।",
                    hindi: "मैं अमित बोल रहा हूँ। मैं कल की बैठक के बारे में फोन कर रहा हूँ।"
                },
                {
                    speaker: "B",
                    english: "Yes, I remember. The meeting is at ten in the morning.",
                    assamese: "হয়, মোৰ মনত আছে। সভাখন ৰাতিপুৱা দহ বজাত।",
                    hindi: "हाँ, मुझे याद है। बैठक सुबह दस बजे है।"
                }
            ],
            question: "What time is the meeting?",
            options: ["Nine in the morning", "Ten in the morning", "Two in the afternoon"],
            answer: 1
        },

        {
            level: "B2",
            title: "Discussing Career Goals",
            category: "Professional English",
            dialogue: [
                {
                    speaker: "A",
                    english: "Where do you see yourself professionally in five years?",
                    assamese: "পাঁচ বছৰৰ পিছত আপুনি নিজৰ পেছাগত জীৱনক ক'ত দেখিবলৈ বিচাৰে?",
                    hindi: "पाँच साल बाद आप अपने पेशेवर जीवन को कहाँ देखना चाहते हैं?"
                },
                {
                    speaker: "B",
                    english: "I hope to take on greater responsibilities and contribute to meaningful projects.",
                    assamese: "মই অধিক দায়িত্ব গ্ৰহণ কৰি অৰ্থপূৰ্ণ প্ৰকল্পত অৱদান আগবঢ়াব বিচাৰোঁ।",
                    hindi: "मैं अधिक जिम्मेदारियाँ लेना और सार्थक परियोजनाओं में योगदान देना चाहता हूँ।"
                },
                {
                    speaker: "A",
                    english: "What are you doing to achieve that goal?",
                    assamese: "সেই লক্ষ্যত উপনীত হ'বলৈ আপুনি কি কৰি আছে?",
                    hindi: "उस लक्ष्य को प्राप्त करने के लिए आप क्या कर रहे हैं?"
                },
                {
                    speaker: "B",
                    english: "I am continuously improving my skills and learning from experienced professionals.",
                    assamese: "মই নিৰন্তৰ নিজৰ দক্ষতা উন্নত কৰি অভিজ্ঞ পেছাদাৰীসকলৰ পৰা শিকি আছোঁ।",
                    hindi: "मैं लगातार अपने कौशल में सुधार कर रहा हूँ और अनुभवी पेशेवरों से सीख रहा हूँ।"
                }
            ],
            question: "How is the speaker preparing for the future?",
            options: [
                "By avoiding responsibilities",
                "By improving skills and learning from professionals",
                "By changing careers every month"
            ],
            answer: 1
        },

        {
            level: "B2",
            title: "Solving a Workplace Problem",
            category: "Workplace",
            dialogue: [
                {
                    speaker: "Manager",
                    english: "We seem to be falling behind schedule. What do you suggest?",
                    assamese: "আমি যেন নিৰ্ধাৰিত সময়সূচীতকৈ পিছ পৰি আছোঁ। আপোনাৰ পৰামৰ্শ কি?",
                    hindi: "लगता है कि हम तय समय से पीछे चल रहे हैं। आपका क्या सुझाव है?"
                },
                {
                    speaker: "Employee",
                    english: "I suggest prioritising the urgent tasks and redistributing the workload.",
                    assamese: "মই জৰুৰী কামবোৰক অগ্ৰাধিকাৰ দি কামৰ বোজা পুনৰ বিতৰণ কৰাৰ পৰামৰ্শ দিছোঁ।",
                    hindi: "मेरा सुझाव है कि जरूरी कामों को प्राथमिकता दें और कार्यभार फिर से बाँटें।"
                },
                {
                    speaker: "Manager",
                    english: "That sounds reasonable. Can you prepare a revised plan?",
                    assamese: "সেয়া যুক্তিসংগত যেন লাগিছে। আপুনি সংশোধিত পৰিকল্পনা প্ৰস্তুত কৰিব পাৰিবনে?",
                    hindi: "यह उचित लगता है। क्या आप एक संशोधित योजना तैयार कर सकते हैं?"
                },
                {
                    speaker: "Employee",
                    english: "Certainly. I will share it with the team this afternoon.",
                    assamese: "নিশ্চয়। মই আজি দুপৰীয়া দলটোৰ সৈতে সেইখন ভাগ-বতৰা কৰিম।",
                    hindi: "ज़रूर। मैं आज दोपहर इसे टीम के साथ साझा करूँगा।"
                }
            ],
            question: "What does the employee suggest?",
            options: [
                "Cancelling the project",
                "Prioritising urgent tasks and redistributing work",
                "Hiring a new manager"
            ],
            answer: 1
        },

        {
            level: "C1",
            title: "Expressing a Thoughtful Opinion",
            category: "Advanced Communication",
            dialogue: [
                {
                    speaker: "A",
                    english: "Do you believe technological advancement always leads to social progress?",
                    assamese: "আপুনি ভাবেনে যে প্ৰযুক্তিগত উন্নতিয়ে সদায় সামাজিক প্ৰগতি আনে?",
                    hindi: "क्या आपको लगता है कि तकनीकी प्रगति हमेशा सामाजिक विकास लाती है?"
                },
                {
                    speaker: "B",
                    english: "Not necessarily. Its impact largely depends on how responsibly it is developed and used.",
                    assamese: "সদায় নহয়। ইয়াৰ প্ৰভাৱ বহু পৰিমাণে নিৰ্ভৰ কৰে ইয়াক কিমান দায়িত্বশীলভাৱে বিকশিত আৰু ব্যৱহাৰ কৰা হয় তাৰ ওপৰত।",
                    hindi: "जरूरी नहीं। इसका प्रभाव काफी हद तक इस बात पर निर्भर करता है कि इसे कितनी जिम्मेदारी से विकसित और उपयोग किया जाता है।"
                },
                {
                    speaker: "A",
                    english: "So, would you say that ethical considerations should guide innovation?",
                    assamese: "তেন্তে আপুনি ক'বনে যে নৈতিক বিবেচনাই উদ্ভাৱনক পথ প্ৰদৰ্শন কৰা উচিত?",
                    hindi: "तो क्या आप कहेंगे कि नैतिक विचारों को नवाचार का मार्गदर्शन करना चाहिए?"
                },
                {
                    speaker: "B",
                    english: "Absolutely. Progress should benefit society without compromising fundamental values.",
                    assamese: "নিশ্চয়। মৌলিক মূল্যবোধৰ সৈতে আপোচ নকৰাকৈ প্ৰগতিয়ে সমাজৰ উপকাৰ কৰা উচিত।",
                    hindi: "बिल्कुल। प्रगति से समाज को लाभ होना चाहिए, बिना बुनियादी मूल्यों से समझौता किए।"
                }
            ],
            question: "According to the speaker, what should guide innovation?",
            options: [
                "Competition alone",
                "Ethical considerations",
                "Financial success alone"
            ],
            answer: 1
        },

        {
            level: "C1",
            title: "Discussing Education and Lifelong Learning",
            category: "Advanced Communication",
            dialogue: [
                {
                    speaker: "A",
                    english: "Do you think formal education is sufficient for long-term professional success?",
                    assamese: "আপুনি ভাবেনে যে দীৰ্ঘম্যাদী পেছাগত সফলতাৰ বাবে আনুষ্ঠানিক শিক্ষা যথেষ্ট?",
                    hindi: "क्या आपको लगता है कि दीर्घकालिक पेशेवर सफलता के लिए औपचारिक शिक्षा पर्याप्त है?"
                },
                {
                    speaker: "B",
                    english: "Formal education provides a valuable foundation, but it cannot replace continuous learning.",
                    assamese: "আনুষ্ঠানিক শিক্ষাই এক মূল্যৱান ভেটি প্ৰদান কৰে, কিন্তু ই নিৰন্তৰ শিক্ষাৰ বিকল্প হ'ব নোৱাৰে।",
                    hindi: "औपचारिक शिक्षा एक मूल्यवान आधार प्रदान करती है, लेकिन निरंतर सीखने का विकल्प नहीं हो सकती।"
                },
                {
                    speaker: "A",
                    english: "Why is continuous learning so important?",
                    assamese: "নিৰন্তৰ শিক্ষা ইমান গুৰুত্বপূৰ্ণ কিয়?",
                    hindi: "निरंतर सीखना इतना महत्वपूर्ण क्यों है?"
                },
                {
                    speaker: "B",
                    english: "Because knowledge evolves, industries change, and professionals must adapt.",
                    assamese: "কাৰণ জ্ঞানৰ বিকাশ ঘটে, উদ্যোগৰ পৰিৱৰ্তন হয় আৰু পেছাদাৰীসকলে নিজকে খাপ খুৱাব লাগিব।",
                    hindi: "क्योंकि ज्ञान विकसित होता है, उद्योग बदलते हैं और पेशेवरों को परिस्थितियों के अनुसार ढलना पड़ता है।"
                }
            ],
            question: "Why does the speaker consider continuous learning important?",
            options: [
                "Because formal education has no value",
                "Because knowledge and industries keep changing",
                "Because professional work never changes"
            ],
            answer: 1
        }
    ];

    const levelSelect = document.getElementById("conversationLevel");
    const categorySelect = document.getElementById("conversationCategory");
    const titleElement = document.getElementById("conversationTitle");
    const dialogueElement = document.getElementById("conversationDialogue");
    const questionElement = document.getElementById("conversationQuestion");
    const optionsElement = document.getElementById("conversationOptions");
    const feedbackElement = document.getElementById("conversationFeedback");
    const currentElement = document.getElementById("conversationCurrent");
    const totalElement = document.getElementById("conversationTotal");
    const checkButton = document.getElementById("conversationCheck");
    const nextButton = document.getElementById("conversationNext");

    const requiredElements = [
        levelSelect, categorySelect, titleElement, dialogueElement,
        questionElement, optionsElement, feedbackElement,
        currentElement, totalElement, checkButton, nextButton
    ];

    if (requiredElements.some(element => !element)) {
        console.warn("Conversation module: Required HTML elements are missing.");
        return;
    }

    let filteredConversations = [];
    let currentIndex = 0;
    let answered = false;

    function loadConversations() {
        const selectedLevel = levelSelect.value;
        const selectedCategory = categorySelect.value;

        filteredConversations = conversations.filter(item => {
            const levelMatches =
                selectedLevel === "ALL" || item.level === selectedLevel;

            const categoryMatches =
                selectedCategory === "ALL" || item.category === selectedCategory;

            return levelMatches && categoryMatches;
        });

        currentIndex = 0;
        displayConversation();
    }

    function displayConversation() {
        const item = filteredConversations[currentIndex];

        if (!item) {
            titleElement.textContent = "No conversations found.";
            dialogueElement.innerHTML = "";
            questionElement.textContent = "";
            optionsElement.innerHTML = "";
            feedbackElement.textContent = "";
            currentElement.textContent = "0";
            totalElement.textContent = "0";
            checkButton.disabled = true;
            nextButton.disabled = true;
            return;
        }

        answered = false;

        titleElement.textContent = item.title;
        currentElement.textContent = String(currentIndex + 1);
        totalElement.textContent = String(filteredConversations.length);

        dialogueElement.innerHTML = "";

        item.dialogue.forEach(line => {
            const card = document.createElement("div");
            card.className = "conversation-line";

            const speaker = document.createElement("strong");
            speaker.textContent = line.speaker;

            const english = document.createElement("p");
            english.textContent = line.english;

            const assamese = document.createElement("p");
            assamese.textContent = "অসমীয়া: " + line.assamese;

            const hindi = document.createElement("p");
            hindi.textContent = "हिन्दी: " + line.hindi;

            const speakButton = document.createElement("button");
            speakButton.type = "button";
            speakButton.className = "conversation-speak";
            speakButton.textContent = "▶ Listen";
            speakButton.addEventListener("click", () => {
                if (!("speechSynthesis" in window)) {
                    feedbackElement.textContent =
                        "Audio playback is not supported in this browser.";
                    return;
                }

                window.speechSynthesis.cancel();

                const speech = new SpeechSynthesisUtterance(line.english);
                speech.lang = "en-US";

const settings = window.EnglishLearningSettings
    ? window.EnglishLearningSettings.getSettings()
    : { speechRate: 0.85 };

speech.rate = settings.speechRate;

window.speechSynthesis.speak(speech);
            });

            card.append(speaker, english, assamese, hindi, speakButton);
            dialogueElement.appendChild(card);
        });

        questionElement.textContent = item.question;
        optionsElement.innerHTML = "";

        item.options.forEach((option, index) => {
            const label = document.createElement("label");
            label.className = "conversation-option";

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "conversationAnswer";
            radio.value = String(index);

            const text = document.createElement("span");
            text.textContent = option;

            label.append(radio, text);
            optionsElement.appendChild(label);
        });

        feedbackElement.textContent = "";
        checkButton.disabled = false;
        nextButton.disabled = currentIndex === filteredConversations.length - 1;
    }

    function checkAnswer() {
        if (answered) return;

        const selected = document.querySelector(
            'input[name="conversationAnswer"]:checked'
        );

        if (!selected) {
            feedbackElement.textContent = "Please select an answer first.";
            return;
        }

        const item = filteredConversations[currentIndex];
        const correct = Number(selected.value) === item.answer;

        answered = true;

        feedbackElement.textContent = correct
            ? "Correct! Well done."
            : "Incorrect. The correct answer is: " +
              item.options[item.answer];

        optionsElement.querySelectorAll("input").forEach(input => {
            input.disabled = true;
        });

        checkButton.disabled = true;
    }

    function nextConversation() {
        if (currentIndex < filteredConversations.length - 1) {
            currentIndex++;
            displayConversation();
        }
    }

    levelSelect.addEventListener("change", loadConversations);
    categorySelect.addEventListener("change", loadConversations);
    checkButton.addEventListener("click", checkAnswer);
    nextButton.addEventListener("click", nextConversation);

    loadConversations();

})();
