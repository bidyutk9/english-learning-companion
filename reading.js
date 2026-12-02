
/* ============================================================
   ENGLISH LEARNING COMPANION
   READING COMPREHENSION MODULE
   BIDYUTSCREATIONS
   Create • Inspire • Grow
============================================================ */

(() => {
    "use strict";

    const STORAGE_KEY = "elc_reading_results";

    const passages = [
        {
            level: "A1",
            title: "My Daily Routine",
            passage: "I wake up at six o'clock every morning. I brush my teeth and take a bath. Then I have breakfast. I go to work at nine o'clock. In the evening, I read a book and spend time with my family.",
            assamese: "মই প্ৰতিদিনে পুৱা ছয় বজাত সাৰ পাওঁ। মই দাঁত ব্ৰাছ কৰোঁ আৰু গা ধুওঁ। তাৰ পিছত ব্ৰেকফাষ্ট কৰোঁ। মই ন বজাত কামলৈ যাওঁ। সন্ধিয়া কিতাপ পঢ়োঁ আৰু পৰিয়ালৰ সৈতে সময় কটাওঁ।",
            hindi: "मैं हर सुबह छह बजे उठता हूँ। मैं अपने दाँत साफ करता हूँ और नहाता हूँ। फिर नाश्ता करता हूँ। मैं नौ बजे काम पर जाता हूँ। शाम को किताब पढ़ता हूँ और अपने परिवार के साथ समय बिताता हूँ।",
            question: "What does the writer do in the evening?",
            options: [
                "Goes to work",
                "Reads a book and spends time with family",
                "Has breakfast",
                "Takes a bath"
            ],
            answer: 1,
            explanation: "The writer reads a book and spends time with family in the evening."
        },
        {
            level: "A1",
            title: "A Visit to the Market",
            passage: "Rina goes to the market every Sunday. She buys vegetables, fruits and milk. The market is near her house. She likes talking to the shopkeepers. She always carries a shopping bag.",
            assamese: "ৰীণাই প্ৰতি দেওবাৰে বজাৰলৈ যায়। তাই শাক-পাচলি, ফল-মূল আৰু গাখীৰ কিনে। বজাৰখন তাইৰ ঘৰৰ ওচৰতে। তাই দোকানীসকলৰ সৈতে কথা পাতি ভাল পায়। তাই সদায় এখন বজাৰৰ মোনা লৈ যায়।",
            hindi: "रीना हर रविवार बाजार जाती है। वह सब्जियाँ, फल और दूध खरीदती है। बाजार उसके घर के पास है। उसे दुकानदारों से बात करना पसंद है। वह हमेशा एक थैला लेकर जाती है।",
            question: "When does Rina visit the market?",
            options: [
                "Every Monday",
                "Every Friday",
                "Every Sunday",
                "Every Saturday"
            ],
            answer: 2,
            explanation: "The passage says that Rina goes to the market every Sunday."
        },
        {
            level: "A2",
            title: "The Helpful Neighbour",
            passage: "Mr. Das is a kind neighbour. Last week, his elderly neighbour was feeling unwell. Mr. Das helped him visit the doctor and bought his medicines. He also prepared some food for him. The elderly man thanked Mr. Das for his kindness.",
            assamese: "মি. দাস এজন দয়ালু ওচৰ-চুবুৰীয়া। যোৱা সপ্তাহত তেওঁৰ এজন বৃদ্ধ ওচৰ-চুবুৰীয়া অসুস্থ অনুভৱ কৰিছিল। মি. দাসে তেওঁক চিকিৎসকৰ ওচৰলৈ যোৱাত সহায় কৰিলে আৰু ঔষধ কিনি দিলে। তেওঁ তেওঁৰ বাবে কিছু খাদ্যও প্ৰস্তুত কৰিলে। বৃদ্ধজনে তেওঁৰ সহায়ৰ বাবে ধন্যবাদ জনালে।",
            hindi: "श्री दास एक दयालु पड़ोसी हैं। पिछले सप्ताह उनके एक बुजुर्ग पड़ोसी की तबीयत ठीक नहीं थी। श्री दास ने उन्हें डॉक्टर के पास जाने में मदद की और दवाइयाँ खरीदीं। उन्होंने उनके लिए कुछ खाना भी बनाया। बुजुर्ग व्यक्ति ने उनकी दयालुता के लिए धन्यवाद दिया।",
            question: "How did Mr. Das help his neighbour?",
            options: [
                "He gave him a new house",
                "He helped him visit the doctor and bought medicines",
                "He took him on a trip",
                "He repaired his car"
            ],
            answer: 1,
            explanation: "Mr. Das helped his neighbour visit the doctor and bought his medicines."
        },
        {
            level: "A2",
            title: "Learning a New Skill",
            passage: "Anita wanted to improve her computer skills. She joined an online course that offered lessons in the evening. She practised for thirty minutes every day. At first, she found some topics difficult, but she continued learning. After three months, she became more confident.",
            assamese: "অনিতাই নিজৰ কম্পিউটাৰ দক্ষতা উন্নত কৰিব বিচাৰিছিল। তাই সন্ধিয়া পাঠদান কৰা এটা অনলাইন পাঠ্যক্ৰমত যোগ দিলে। তাই প্ৰতিদিনে ত্ৰিশ মিনিট অনুশীলন কৰিছিল। প্ৰথমতে কিছুমান বিষয় তাইৰ কঠিন লাগিছিল, কিন্তু তাই শিকি থাকিল। তিনি মাহৰ পিছত তাই অধিক আত্মবিশ্বাসী হৈ পৰিল।",
            hindi: "अनिता अपने कंप्यूटर कौशल को बेहतर बनाना चाहती थी। उसने शाम को पढ़ाई कराने वाला एक ऑनलाइन कोर्स शुरू किया। वह हर दिन तीस मिनट अभ्यास करती थी। शुरुआत में कुछ विषय कठिन लगे, लेकिन उसने सीखना जारी रखा। तीन महीने बाद उसका आत्मविश्वास बढ़ गया।",
            question: "How long did Anita practise every day?",
            options: [
                "Fifteen minutes",
                "Thirty minutes",
                "One hour",
                "Two hours"
            ],
            answer: 1,
            explanation: "Anita practised for thirty minutes every day."
        },
        {
            level: "B1",
            title: "The Value of Time",
            passage: "Time is one of the most valuable resources in life. Unlike money, lost time cannot be recovered. People who plan their day carefully often achieve more than those who work without a clear direction. Setting priorities and avoiding unnecessary distractions can make daily activities more productive.",
            assamese: "সময় জীৱনৰ অন্যতম মূল্যৱান সম্পদ। ধনৰ দৰে হেৰুওৱা সময় ঘূৰাই পোৱা নাযায়। যিসকলে নিজৰ দিনটো ভালদৰে পৰিকল্পনা কৰে, তেওঁলোকে প্ৰায়ে লক্ষ্যহীনভাৱে কাম কৰাসকলতকৈ অধিক সফলতা লাভ কৰে। অগ্ৰাধিকাৰ নিৰ্ধাৰণ আৰু অপ্ৰয়োজনীয় বাধা এৰাই চলিলে দৈনন্দিন কাম অধিক ফলপ্ৰসূ হয়।",
            hindi: "समय जीवन के सबसे मूल्यवान संसाधनों में से एक है। पैसे के विपरीत, खोया हुआ समय वापस नहीं पाया जा सकता। जो लोग अपने दिन की योजना बनाते हैं, वे अक्सर बिना दिशा के काम करने वालों से अधिक हासिल करते हैं। प्राथमिकताएँ तय करना और अनावश्यक बाधाओं से बचना दैनिक कार्यों को अधिक प्रभावी बना सकता है।",
            question: "According to the passage, what helps people become more productive?",
            options: [
                "Working without breaks",
                "Avoiding all responsibilities",
                "Setting priorities and avoiding distractions",
                "Doing many tasks at the same time"
            ],
            answer: 2,
            explanation: "The passage highlights setting priorities and avoiding unnecessary distractions."
        },
        {
            level: "B1",
            title: "A Community Garden",
            passage: "Residents of a small neighbourhood decided to transform an unused piece of land into a community garden. Volunteers cleaned the area, prepared the soil and planted vegetables and flowers. Children learned how plants grow, while older residents shared their gardening experience. The project strengthened relationships among neighbours and provided fresh produce.",
            assamese: "এখন সৰু অঞ্চলৰ বাসিন্দাসকলে ব্যৱহাৰ নোহোৱা এডোখৰ মাটিক সামূহিক বাগিচালৈ ৰূপান্তৰিত কৰাৰ সিদ্ধান্ত ল'লে। স্বেচ্ছাসেৱকসকলে ঠাইখন পৰিষ্কাৰ কৰিলে, মাটি প্ৰস্তুত কৰিলে আৰু শাক-পাচলি তথা ফুল ৰোপণ কৰিলে। শিশুসকলে গছ কেনেকৈ বাঢ়ে শিকিলে, আনহাতে বয়োজ্যেষ্ঠসকলে নিজৰ বাগিচাৰ অভিজ্ঞতা ভাগ-বতৰা কৰিলে। এই প্ৰকল্পই ওচৰ-চুবুৰীয়াৰ মাজৰ সম্পৰ্ক শক্তিশালী কৰিলে আৰু সতেজ খাদ্যৰ যোগান ধৰিলে।",
            hindi: "एक छोटे मोहल्ले के निवासियों ने खाली पड़ी जमीन को सामुदायिक बगीचे में बदलने का निर्णय लिया। स्वयंसेवकों ने जगह साफ की, मिट्टी तैयार की और सब्जियाँ तथा फूल लगाए। बच्चों ने पौधों के बढ़ने के बारे में सीखा, जबकि बुजुर्गों ने अपने बागवानी अनुभव साझा किए। इस परियोजना ने पड़ोसियों के संबंध मजबूत किए और ताज़ी उपज उपलब्ध कराई।",
            question: "What was one important benefit of the community garden?",
            options: [
                "It increased traffic",
                "It strengthened relationships among neighbours",
                "It replaced the local school",
                "It created a shopping centre"
            ],
            answer: 1,
            explanation: "The project brought neighbours together and strengthened their relationships."
        },
        {
            level: "B2",
            title: "Technology and Education",
            passage: "Digital technology has transformed the way people access education. Online platforms allow learners to study at their own pace and explore subjects beyond the limits of traditional classrooms. However, access to devices and reliable internet remains unequal. Effective digital education therefore requires not only useful learning resources but also inclusive infrastructure and guidance.",
            assamese: "ডিজিটেল প্ৰযুক্তিয়ে মানুহে শিক্ষা লাভ কৰাৰ পদ্ধতি সলনি কৰিছে। অনলাইন মঞ্চসমূহে শিক্ষাৰ্থীক নিজৰ সুবিধা অনুসৰি পঢ়িবলৈ আৰু পৰম্পৰাগত শ্ৰেণীকোঠাৰ সীমাৰ বাহিৰৰ বিষয় অন্বেষণ কৰিবলৈ সুবিধা দিয়ে। কিন্তু যন্ত্ৰ আৰু নিৰ্ভৰযোগ্য ইণ্টাৰনেটৰ সুবিধা সকলোৰে সমান নহয়। সেয়েহে ফলপ্ৰসূ ডিজিটেল শিক্ষাৰ বাবে উপযোগী শিক্ষণ সামগ্ৰীৰ লগতে অন্তৰ্ভুক্তিমূলক আন্তঃগাঁথনি আৰু নিৰ্দেশনাৰ প্ৰয়োজন।",
            hindi: "डिजिटल तकनीक ने शिक्षा प्राप्त करने के तरीके को बदल दिया है। ऑनलाइन प्लेटफॉर्म शिक्षार्थियों को अपनी गति से पढ़ने और पारंपरिक कक्षाओं से आगे के विषयों को जानने का अवसर देते हैं। हालांकि, उपकरणों और विश्वसनीय इंटरनेट तक पहुँच समान नहीं है। इसलिए प्रभावी डिजिटल शिक्षा के लिए उपयोगी शिक्षण सामग्री के साथ समावेशी बुनियादी ढाँचे और मार्गदर्शन की भी आवश्यकता है।",
            question: "What challenge does the passage identify in digital education?",
            options: [
                "A lack of subjects to study",
                "Unequal access to devices and reliable internet",
                "Too many traditional classrooms",
                "A shortage of printed books only"
            ],
            answer: 1,
            explanation: "The passage identifies unequal access to devices and reliable internet as a major challenge."
        },
        {
            level: "B2",
            title: "The Importance of Critical Thinking",
            passage: "In an age of constant information, critical thinking has become an essential skill. It encourages individuals to examine evidence, question assumptions and consider different perspectives before reaching conclusions. Rather than accepting every statement at face value, thoughtful readers evaluate the reliability of sources. This approach supports informed decisions and reduces the risk of being misled.",
            assamese: "অবিৰত তথ্যৰ এই যুগত সমালোচনামূলক চিন্তাধাৰা এক অত্যাৱশ্যকীয় দক্ষতা হৈ পৰিছে। ই মানুহক সিদ্ধান্তত উপনীত হোৱাৰ আগতে প্ৰমাণ পৰীক্ষা কৰিবলৈ, ধাৰণাক প্ৰশ্ন কৰিবলৈ আৰু বিভিন্ন দৃষ্টিভংগী বিবেচনা কৰিবলৈ উৎসাহিত কৰে। প্ৰতিটো বক্তব্য সহজে গ্ৰহণ কৰাৰ পৰিৱৰ্তে সচেতন পাঠকে উৎসৰ নিৰ্ভৰযোগ্যতা মূল্যায়ন কৰে। এই পদ্ধতিয়ে তথ্যভিত্তিক সিদ্ধান্ত লোৱাত সহায় কৰে আৰু ভুল তথ্যৰ দ্বাৰা প্ৰভাৱিত হোৱাৰ আশংকা কমায়।",
            hindi: "लगातार मिल रही जानकारी के इस युग में आलोचनात्मक सोच एक आवश्यक कौशल बन गई है। यह लोगों को निष्कर्ष पर पहुँचने से पहले प्रमाणों की जाँच करने, धारणाओं पर सवाल उठाने और अलग-अलग दृष्टिकोणों पर विचार करने के लिए प्रेरित करती है। हर बात को तुरंत स्वीकार करने के बजाय समझदार पाठक स्रोतों की विश्वसनीयता का मूल्यांकन करते हैं। इससे सही निर्णय लेने में मदद मिलती है और गुमराह होने का खतरा कम होता है।",
            question: "What do critical thinkers do before reaching conclusions?",
            options: [
                "Accept the first opinion they hear",
                "Ignore evidence",
                "Examine evidence and consider different perspectives",
                "Avoid reading different sources"
            ],
            answer: 2,
            explanation: "Critical thinkers examine evidence and consider different perspectives before deciding."
        },
        {
            level: "C1",
            title: "The Art of Adaptability",
            passage: "Adaptability is often mistaken for the willingness to accept every change without question. In reality, it involves discerning which circumstances require adjustment and which principles deserve consistency. Individuals who adapt effectively remain open to unfamiliar ideas while maintaining a clear sense of purpose. Such flexibility is not a sign of indecision; rather, it reflects the ability to respond thoughtfully to complexity.",
            assamese: "পৰিৱৰ্তনশীলতাৰ অৰ্থ প্ৰায়ে প্ৰতিটো পৰিৱৰ্তন প্ৰশ্ন নকৰাকৈ গ্ৰহণ কৰা বুলি ভুলকৈ ধৰা হয়। প্ৰকৃততে, ইয়াৰ অৰ্থ হৈছে কোনবোৰ পৰিস্থিতিত নিজকে সলনি কৰা উচিত আৰু কোনবোৰ নীতি অটল ৰখা উচিত, সেই পাৰ্থক্য বুজিব পৰা। যিসকলে ফলপ্ৰসূভাৱে পৰিৱৰ্তনৰ সৈতে খাপ খুৱাব পাৰে, তেওঁলোকে নিজৰ লক্ষ্য স্পষ্ট কৰি ৰাখিও নতুন ধাৰণাৰ প্ৰতি মুকলি মনোভাব বজাই ৰাখে। এনে নমনীয়তা সিদ্ধান্তহীনতাৰ লক্ষণ নহয়; ই জটিল পৰিস্থিতিৰ প্ৰতি চিন্তাশীলভাৱে সঁহাৰি জনোৱাৰ ক্ষমতা প্ৰকাশ কৰে।",
            hindi: "अनुकूलनशीलता को अक्सर हर बदलाव को बिना सवाल स्वीकार करने की इच्छा समझ लिया जाता है। वास्तव में, इसका अर्थ यह समझना है कि किन परिस्थितियों में बदलाव आवश्यक है और किन सिद्धांतों पर स्थिर रहना चाहिए। प्रभावी रूप से अनुकूल होने वाले लोग अपने उद्देश्य को स्पष्ट रखते हुए नए विचारों के प्रति खुले रहते हैं। ऐसी लचीलापन अनिर्णय का संकेत नहीं है, बल्कि जटिल परिस्थितियों में सोच-समझकर प्रतिक्रिया देने की क्षमता है।",
            question: "What does the passage suggest about effective adaptability?",
            options: [
                "It requires accepting every change",
                "It means abandoning personal principles",
                "It combines openness to new ideas with a clear sense of purpose",
                "It prevents people from making decisions"
            ],
            answer: 2,
            explanation: "Effective adaptability balances openness to change with consistency of purpose."
        },
        {
            level: "C1",
            title: "Preserving Cultural Heritage",
            passage: "Cultural heritage is not merely a collection of monuments, artefacts or traditional performances. It also encompasses languages, collective memories, craftsmanship and everyday practices through which communities interpret their past. Preserving this heritage requires more than documenting it; communities must also create opportunities for younger generations to engage with it meaningfully. When tradition is allowed to evolve without losing its foundations, it can remain relevant in a changing world.",
            assamese: "সাংস্কৃতিক ঐতিহ্য কেৱল কীৰ্তিচিহ্ন, সামগ্ৰী বা পৰম্পৰাগত প্ৰদৰ্শনৰ সমষ্টি নহয়। ইয়াৰ ভিতৰত ভাষা, সামূহিক স্মৃতি, কাৰুশিল্প আৰু দৈনন্দিন অভ্যাসো অন্তৰ্ভুক্ত, যাৰ জৰিয়তে সমাজে নিজৰ অতীতক বুজি পায়। এই ঐতিহ্য সংৰক্ষণৰ বাবে কেৱল নথিভুক্ত কৰাই যথেষ্ট নহয়; নতুন প্ৰজন্মক ইয়াৰ সৈতে অৰ্থপূৰ্ণভাৱে জড়িত হোৱাৰ সুযোগো দিব লাগিব। পৰম্পৰাই নিজৰ মূল ভেটি অটুট ৰাখি বিকশিত হ'ব পাৰিলে পৰিৱৰ্তিত পৃথিৱীতো প্ৰাসংগিক হৈ থাকিব পাৰে।",
            hindi: "सांस्कृतिक विरासत केवल स्मारकों, कलाकृतियों या पारंपरिक प्रस्तुतियों का संग्रह नहीं है। इसमें भाषाएँ, सामूहिक स्मृतियाँ, शिल्पकला और दैनिक परंपराएँ भी शामिल हैं, जिनके माध्यम से समुदाय अपने अतीत को समझते हैं। इस विरासत को बचाने के लिए केवल उसका दस्तावेज़ीकरण पर्याप्त नहीं है; युवा पीढ़ी को इससे सार्थक रूप से जुड़ने के अवसर भी देने चाहिए। जब परंपरा अपनी मूल नींव बनाए रखते हुए विकसित होती है, तो वह बदलती दुनिया में भी प्रासंगिक रह सकती है।",
            question: "According to the passage, what is necessary for preserving cultural heritage?",
            options: [
                "Keeping all traditions unchanged",
                "Documenting heritage without involving young people",
                "Helping younger generations engage meaningfully with heritage",
                "Replacing traditional practices with modern ones"
            ],
            answer: 2,
            explanation: "The passage emphasizes meaningful engagement by younger generations alongside documentation."
        }
    ];

    const elements = {
        level: document.getElementById("readingLevel"),
        title: document.getElementById("readingTitle"),
        passage: document.getElementById("readingPassage"),
        assamese: document.getElementById("readingAssamese"),
        hindi: document.getElementById("readingHindi"),
        question: document.getElementById("readingQuestion"),
        options: document.getElementById("readingOptions"),
        feedback: document.getElementById("readingFeedback"),
        current: document.getElementById("readingCurrent"),
        total: document.getElementById("readingTotal"),
        score: document.getElementById("readingScore"),
        check: document.getElementById("readingCheck"),
        next: document.getElementById("readingNext")
    };

    let currentPassages = [];
    let currentIndex = 0;
    let selectedAnswer = null;
    let answered = false;
    let score = 0;

    function loadResults() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
                attempts: 0,
                correct: 0,
                bestScore: 0
            };
        } catch {
            return { attempts: 0, correct: 0, bestScore: 0 };
        }
    }

    function saveResults() {
        const results = loadResults();
        results.attempts += 1;
        results.correct += score;
        results.bestScore = Math.max(results.bestScore, score);

        localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
    }

    function updateScore() {
        if (elements.score) {
            elements.score.textContent = score;
        }
    }

    function showPassage() {
        const item = currentPassages[currentIndex];

        if (!item) return;

        selectedAnswer = null;
        answered = false;

        elements.title.textContent = item.title;
        elements.passage.textContent = item.passage;
        elements.assamese.textContent = item.assamese;
        elements.hindi.textContent = item.hindi;
        elements.question.textContent = item.question;

        elements.options.innerHTML = "";
        elements.feedback.textContent = "";

        item.options.forEach((option, index) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "reading-option";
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

        elements.current.textContent = currentIndex + 1;
        elements.total.textContent = currentPassages.length;
        elements.next.disabled = true;
        elements.check.disabled = false;

        updateScore();
    }

    function checkAnswer() {
        if (selectedAnswer === null || answered) {
            if (selectedAnswer === null) {
                elements.feedback.textContent = "Please select an answer first.";
            }
            return;
        }

        answered = true;

        const item = currentPassages[currentIndex];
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
                "Not quite. Correct answer: " +
                item.options[item.answer] +
                ". " + item.explanation;
        }

        elements.check.disabled = true;
        elements.next.disabled = false;

        updateScore();
    }

    function nextPassage() {
        if (!answered) return;

        if (currentIndex < currentPassages.length - 1) {
            currentIndex++;
            showPassage();
        } else {
            finishReading();
        }
    }

    function finishReading() {
        saveResults();

        elements.title.textContent = "Reading Practice Completed!";
        elements.passage.textContent =
            "You have completed all reading passages for this level.";
        elements.assamese.textContent =
            "এই স্তৰৰ সকলো পঠন অনুশীলন সম্পূৰ্ণ হৈছে।";
        elements.hindi.textContent =
            "आपने इस स्तर के सभी पठन अभ्यास पूरे कर लिए हैं।";

        elements.question.textContent =
            "Your final score: " + score + " / " + currentPassages.length;

        elements.options.innerHTML = "";
        elements.feedback.textContent =
            "Excellent effort! Choose a level to practise again.";

        elements.check.disabled = true;
        elements.next.disabled = true;
    }

    function startLevel(level) {
        const selectedLevel = level || "A1";

        currentPassages = passages.filter(item =>
            item.level === selectedLevel
        );

        currentIndex = 0;
        score = 0;

        if (currentPassages.length > 0) {
            showPassage();
        }
    }

    if (elements.level) {
        elements.level.addEventListener("change", () => {
            startLevel(elements.level.value);
        });
    }

    if (elements.check) {
        elements.check.addEventListener("click", checkAnswer);
    }

    if (elements.next) {
        elements.next.addEventListener("click", nextPassage);
    }

    if (elements.level) {
        startLevel(elements.level.value);
    }

})();
