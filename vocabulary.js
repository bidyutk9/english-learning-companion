
/* ============================================================
   ENGLISH LEARNING COMPANION
   COMPLETE VOCABULARY DATABASE
   BIDYUTSCREATIONS
   Create • Inspire • Grow

   Languages: English | Assamese | Hindi
   Levels: A1 | A2 | B1 | B2 | C1
============================================================ */


/* ============================================================
   1. VOCABULARY DATABASE
============================================================ */

const vocabularyDatabase = [

    /* ========================================================
       A1 - BEGINNER
    ======================================================== */

    {
        id: 1,
        level: "A1",
        category: "Daily Life",
        word: "Beautiful",
        pronunciation: "BYOO-ti-ful",
        assamese: "ধুনীয়া",
        hindi: "सुंदर",
        meaning: "Having an attractive appearance.",
        example: "The garden is beautiful.",
        exampleAssamese: "বাগিচাখন ধুনীয়া।",
        exampleHindi: "बगीचा सुंदर है।"
    },

    {
        id: 2,
        level: "A1",
        category: "Personality",
        word: "Brave",
        pronunciation: "BRAYV",
        assamese: "সাহসী",
        hindi: "बहादुर",
        meaning: "Ready to face danger or difficulty.",
        example: "She is a brave girl.",
        exampleAssamese: "তাই এগৰাকী সাহসী ছোৱালী।",
        exampleHindi: "वह एक बहादुर लड़की है।"
    },

    {
        id: 3,
        level: "A1",
        category: "Feelings",
        word: "Happy",
        pronunciation: "HAP-ee",
        assamese: "সুখী",
        hindi: "खुश",
        meaning: "Feeling pleasure or joy.",
        example: "I am happy today.",
        exampleAssamese: "মই আজি সুখী।",
        exampleHindi: "मैं आज खुश हूँ।"
    },

    {
        id: 4,
        level: "A1",
        category: "Personality",
        word: "Honest",
        pronunciation: "ON-ist",
        assamese: "সৎ",
        hindi: "ईमानदार",
        meaning: "Always telling the truth.",
        example: "An honest person earns trust.",
        exampleAssamese: "এজন সৎ ব্যক্তিয়ে বিশ্বাস অৰ্জন কৰে।",
        exampleHindi: "एक ईमानदार व्यक्ति विश्वास जीतता है।"
    },

    {
        id: 5,
        level: "A1",
        category: "Education",
        word: "Learn",
        pronunciation: "LURN",
        assamese: "শিকা",
        hindi: "सीखना",
        meaning: "To gain knowledge or a new skill.",
        example: "I learn English every day.",
        exampleAssamese: "মই প্ৰতিদিনে ইংৰাজী শিকোঁ।",
        exampleHindi: "मैं हर दिन अंग्रेज़ी सीखता हूँ।"
    },

    {
        id: 6,
        level: "A1",
        category: "Daily Life",
        word: "Beautifully",
        pronunciation: "BYOO-ti-ful-ee",
        assamese: "ধুনীয়াকৈ",
        hindi: "खूबसूरती से",
        meaning: "In a beautiful or attractive way.",
        example: "She sings beautifully.",
        exampleAssamese: "তাই ধুনীয়াকৈ গান গায়।",
        exampleHindi: "वह खूबसूरती से गाती है।"
    },

    {
        id: 7,
        level: "A1",
        category: "Relationships",
        word: "Friend",
        pronunciation: "FREND",
        assamese: "বন্ধু",
        hindi: "दोस्त",
        meaning: "A person you know and like.",
        example: "He is my best friend.",
        exampleAssamese: "সি মোৰ আটাইতকৈ ভাল বন্ধু।",
        exampleHindi: "वह मेरा सबसे अच्छा दोस्त है।"
    },

    {
        id: 8,
        level: "A1",
        category: "Education",
        word: "Important",
        pronunciation: "im-POR-tant",
        assamese: "গুৰুত্বপূৰ্ণ",
        hindi: "महत्वपूर्ण",
        meaning: "Having great value or significance.",
        example: "Education is important.",
        exampleAssamese: "শিক্ষা গুৰুত্বপূৰ্ণ।",
        exampleHindi: "शिक्षा महत्वपूर्ण है।"
    },

    {
        id: 9,
        level: "A1",
        category: "Personality",
        word: "Kind",
        pronunciation: "KYND",
        assamese: "দয়ালু",
        hindi: "दयालु",
        meaning: "Friendly, caring and helpful.",
        example: "Be kind to everyone.",
        exampleAssamese: "সকলোৰে প্ৰতি দয়ালু হোৱা।",
        exampleHindi: "सबके प्रति दयालु बनो।"
    },

    {
        id: 10,
        level: "A1",
        category: "Personal Development",
        word: "Success",
        pronunciation: "suk-SES",
        assamese: "সফলতা",
        hindi: "सफलता",
        meaning: "The achievement of a goal.",
        example: "Hard work leads to success.",
        exampleAssamese: "কঠোৰ পৰিশ্ৰমে সফলতা আনে।",
        exampleHindi: "कड़ी मेहनत सफलता दिलाती है।"
    },


    /* ========================================================
       A2 - ELEMENTARY
    ======================================================== */

    {
        id: 11,
        level: "A2",
        category: "Daily Life",
        word: "Arrange",
        pronunciation: "uh-RAYNJ",
        assamese: "সজোৱা / ব্যৱস্থা কৰা",
        hindi: "व्यवस्थित करना",
        meaning: "To put things in a particular order or make preparations.",
        example: "Please arrange the books on the shelf.",
        exampleAssamese: "অনুগ্ৰহ কৰি কিতাপকেইখন আলমাৰীত সজাই থোৱা।",
        exampleHindi: "कृपया किताबों को अलमारी में व्यवस्थित करें।"
    },

    {
        id: 12,
        level: "A2",
        category: "Work",
        word: "Attend",
        pronunciation: "uh-TEND",
        assamese: "উপস্থিত থকা",
        hindi: "उपस्थित होना",
        meaning: "To be present at an event, meeting or place.",
        example: "I attend an English class every morning.",
        exampleAssamese: "মই প্ৰতিদিনে ৰাতিপুৱা ইংৰাজী শ্ৰেণীত উপস্থিত থাকোঁ।",
        exampleHindi: "मैं हर सुबह अंग्रेज़ी की कक्षा में उपस्थित होता हूँ।"
    },

    {
        id: 13,
        level: "A2",
        category: "Communication",
        word: "Borrow",
        pronunciation: "BOR-oh",
        assamese: "ধাৰলৈ লোৱা",
        hindi: "उधार लेना",
        meaning: "To take something from someone with the intention of returning it.",
        example: "Can I borrow your pen?",
        exampleAssamese: "মই তোমাৰ কলমটো ধাৰলৈ ল'ব পাৰোঁনে?",
        exampleHindi: "क्या मैं तुम्हारा पेन उधार ले सकता हूँ?"
    },

    {
        id: 14,
        level: "A2",
        category: "Travel",
        word: "Journey",
        pronunciation: "JUR-nee",
        assamese: "যাত্ৰা",
        hindi: "यात्रा",
        meaning: "The act of travelling from one place to another.",
        example: "Our journey begins tomorrow.",
        exampleAssamese: "আমাৰ যাত্ৰা কাইলৈ আৰম্ভ হ'ব।",
        exampleHindi: "हमारी यात्रा कल शुरू होगी।"
    },

    {
        id: 15,
        level: "A2",
        category: "Communication",
        word: "Explain",
        pronunciation: "ik-SPLAYN",
        assamese: "বুজাই দিয়া",
        hindi: "समझाना",
        meaning: "To make something clear or easy to understand.",
        example: "Please explain this lesson again.",
        exampleAssamese: "অনুগ্ৰহ কৰি এই পাঠটো আকৌ বুজাই দিয়া।",
        exampleHindi: "कृपया इस पाठ को फिर से समझाइए।"
    },

    {
        id: 16,
        level: "A2",
        category: "Daily Life",
        word: "Improve",
        pronunciation: "im-PROOV",
        assamese: "উন্নত কৰা",
        hindi: "सुधारना",
        meaning: "To make something better.",
        example: "I want to improve my English.",
        exampleAssamese: "মই মোৰ ইংৰাজী উন্নত কৰিব বিচাৰোঁ।",
        exampleHindi: "मैं अपनी अंग्रेज़ी सुधारना चाहता हूँ।"
    },

    {
        id: 17,
        level: "A2",
        category: "Personality",
        word: "Polite",
        pronunciation: "puh-LYTE",
        assamese: "ভদ্ৰ",
        hindi: "विनम्र",
        meaning: "Showing good manners and respect for others.",
        example: "Always be polite to others.",
        exampleAssamese: "সদায় আনৰ সৈতে ভদ্ৰ ব্যৱহাৰ কৰা।",
        exampleHindi: "हमेशा दूसरों के साथ विनम्र रहें।"
    },

    {
        id: 18,
        level: "A2",
        category: "Work",
        word: "Prepare",
        pronunciation: "pri-PAIR",
        assamese: "প্ৰস্তুত কৰা",
        hindi: "तैयार करना",
        meaning: "To make something ready for use or an activity.",
        example: "I prepare for my examination.",
        exampleAssamese: "মই মোৰ পৰীক্ষাৰ বাবে প্ৰস্তুতি চলাওঁ।",
        exampleHindi: "मैं अपनी परीक्षा की तैयारी करता हूँ।"
    },

    {
        id: 19,
        level: "A2",
        category: "Communication",
        word: "Suggest",
        pronunciation: "sug-JEST",
        assamese: "পৰামৰ্শ দিয়া",
        hindi: "सुझाव देना",
        meaning: "To offer an idea or recommendation.",
        example: "Can you suggest a good book?",
        exampleAssamese: "তুমি এখন ভাল কিতাপৰ পৰামৰ্শ দিব পাৰিবানে?",
        exampleHindi: "क्या आप किसी अच्छी किताब का सुझाव दे सकते हैं?"
    },

    {
        id: 20,
        level: "A2",
        category: "Daily Life",
        word: "Usually",
        pronunciation: "YOO-zhoo-uh-lee",
        assamese: "সাধাৰণতে",
        hindi: "आमतौर पर",
        meaning: "In the way that happens most of the time.",
        example: "I usually wake up early.",
        exampleAssamese: "মই সাধাৰণতে সোনকালে সাৰ পাওঁ।",
        exampleHindi: "मैं आमतौर पर जल्दी उठता हूँ।"
    },


    /* ========================================================
       B1 - INTERMEDIATE
    ======================================================== */

    {
        id: 21,
        level: "B1",
        category: "Communication",
        word: "Achieve",
        pronunciation: "uh-CHEEV",
        assamese: "অৰ্জন কৰা",
        hindi: "प्राप्त करना",
        meaning: "To succeed in reaching a goal.",
        example: "You can achieve anything with hard work.",
        exampleAssamese: "কঠোৰ পৰিশ্ৰমৰ দ্বাৰা তুমি যিকোনো লক্ষ্যত উপনীত হ'ব পাৰা।",
        exampleHindi: "कड़ी मेहनत से तुम कुछ भी हासिल कर सकते हो।"
    },

    {
        id: 22,
        level: "B1",
        category: "Personality",
        word: "Confident",
        pronunciation: "KON-fi-dent",
        assamese: "আত্মবিশ্বাসী",
        hindi: "आत्मविश्वासी",
        meaning: "Feeling sure about your abilities.",
        example: "She is confident about her future.",
        exampleAssamese: "তাই নিজৰ ভৱিষ্যতৰ বিষয়ে আত্মবিশ্বাসী।",
        exampleHindi: "वह अपने भविष्य को लेकर आत्मविश्वासी है।"
    },

    {
        id: 23,
        level: "B1",
        category: "Education",
        word: "Consider",
        pronunciation: "kun-SID-er",
        assamese: "বিবেচনা কৰা",
        hindi: "विचार करना",
        meaning: "To think carefully about something.",
        example: "Please consider my suggestion.",
        exampleAssamese: "অনুগ্ৰহ কৰি মোৰ পৰামৰ্শটো বিবেচনা কৰা।",
        exampleHindi: "कृपया मेरे सुझाव पर विचार करें।"
    },

    {
        id: 24,
        level: "B1",
        category: "Communication",
        word: "Decision",
        pronunciation: "di-SIZH-un",
        assamese: "সিদ্ধান্ত",
        hindi: "निर्णय",
        meaning: "A choice made after thinking.",
        example: "It was a difficult decision.",
        exampleAssamese: "সেয়া এটা কঠিন সিদ্ধান্ত আছিল।",
        exampleHindi: "वह एक कठिन निर्णय था।"
    },

    {
        id: 25,
        level: "B1",
        category: "Daily Life",
        word: "Environment",
        pronunciation: "en-VY-run-ment",
        assamese: "পৰিৱেশ",
        hindi: "पर्यावरण",
        meaning: "The surroundings in which people, animals and plants live.",
        example: "We should protect our environment.",
        exampleAssamese: "আমি আমাৰ পৰিৱেশ সুৰক্ষিত কৰা উচিত।",
        exampleHindi: "हमें अपने पर्यावरण की रक्षा करनी चाहिए।"
    },

    {
        id: 26,
        level: "B1",
        category: "Work",
        word: "Experience",
        pronunciation: "ik-SPEER-ee-ens",
        assamese: "অভিজ্ঞতা",
        hindi: "अनुभव",
        meaning: "Knowledge or skill gained by doing something.",
        example: "I have experience in teaching.",
        exampleAssamese: "মোৰ শিক্ষাদানৰ অভিজ্ঞতা আছে।",
        exampleHindi: "मुझे पढ़ाने का अनुभव है।"
    },

    {
        id: 27,
        level: "B1",
        category: "Personality",
        word: "Independent",
        pronunciation: "in-di-PEN-dent",
        assamese: "স্বাধীন",
        hindi: "स्वतंत्र",
        meaning: "Able to do things without depending on others.",
        example: "She wants to become independent.",
        exampleAssamese: "তাই স্বাৱলম্বী হ'ব বিচাৰে।",
        exampleHindi: "वह आत्मनिर्भर बनना चाहती है।"
    },

    {
        id: 28,
        level: "B1",
        category: "Communication",
        word: "Opportunity",
        pronunciation: "op-er-TOO-ni-tee",
        assamese: "সুযোগ",
        hindi: "अवसर",
        meaning: "A situation that makes it possible to do something.",
        example: "This is a great opportunity to learn.",
        exampleAssamese: "এয়া শিকাৰ এক সুন্দৰ সুযোগ।",
        exampleHindi: "यह सीखने का एक शानदार अवसर है।"
    },

    {
        id: 29,
        level: "B1",
        category: "Work",
        word: "Responsibility",
        pronunciation: "ri-spon-si-BIL-i-tee",
        assamese: "দায়িত্ব",
        hindi: "जिम्मेदारी",
        meaning: "A duty that you are expected to take care of.",
        example: "Taking care of your family is a responsibility.",
        exampleAssamese: "পৰিয়ালৰ যত্ন লোৱাটো এটা দায়িত্ব।",
        exampleHindi: "अपने परिवार की देखभाल करना एक जिम्मेदारी है।"
    },

    {
        id: 30,
        level: "B1",
        category: "Personal Development",
        word: "Valuable",
        pronunciation: "VAL-yoo-uh-bul",
        assamese: "মূল্যৱান",
        hindi: "मूल्यवान",
        meaning: "Very useful or important.",
        example: "Time is more valuable than money.",
        exampleAssamese: "সময় ধনতকৈও অধিক মূল্যৱান।",
        exampleHindi: "समय पैसे से भी अधिक मूल्यवान है।"
    },


    /* ========================================================
       B2 - UPPER-INTERMEDIATE
    ======================================================== */

    {
        id: 31,
        level: "B2",
        category: "Communication",
        word: "Accurate",
        pronunciation: "AK-yuh-rut",
        assamese: "শুদ্ধ / সঠিক",
        hindi: "सटीक",
        meaning: "Correct and free from mistakes.",
        example: "Please provide accurate information.",
        exampleAssamese: "অনুগ্ৰহ কৰি শুদ্ধ তথ্য প্ৰদান কৰা।",
        exampleHindi: "कृपया सटीक जानकारी प्रदान करें।"
    },

    {
        id: 32,
        level: "B2",
        category: "Education",
        word: "Analyze",
        pronunciation: "AN-uh-lyze",
        assamese: "বিশ্লেষণ কৰা",
        hindi: "विश्लेषण करना",
        meaning: "To examine something carefully in detail.",
        example: "We need to analyze the results.",
        exampleAssamese: "আমি ফলাফলসমূহ বিশ্লেষণ কৰিব লাগিব।",
        exampleHindi: "हमें परिणामों का विश्लेषण करना होगा।"
    },

    {
        id: 33,
        level: "B2",
        category: "Work",
        word: "Collaborate",
        pronunciation: "kuh-LAB-uh-rayt",
        assamese: "একেলগে কাম কৰা",
        hindi: "मिलकर काम करना",
        meaning: "To work together with other people.",
        example: "Our teams collaborate on different projects.",
        exampleAssamese: "আমাৰ দলসমূহে বিভিন্ন প্ৰকল্পত একেলগে কাম কৰে।",
        exampleHindi: "हमारी टीमें अलग-अलग परियोजनाओं पर मिलकर काम करती हैं।"
    },

    {
        id: 34,
        level: "B2",
        category: "Personality",
        word: "Determined",
        pronunciation: "di-TUR-mind",
        assamese: "দৃঢ়প্ৰতিজ্ঞ",
        hindi: "दृढ़ निश्चयी",
        meaning: "Having a strong intention to achieve something.",
        example: "She is determined to succeed.",
        exampleAssamese: "তাই সফল হ'বলৈ দৃঢ়প্ৰতিজ্ঞ।",
        exampleHindi: "वह सफल होने के लिए दृढ़ निश्चयी है।"
    },

    {
        id: 35,
        level: "B2",
        category: "Communication",
        word: "Emphasize",
        pronunciation: "EM-fuh-size",
        assamese: "গুৰুত্ব আৰোপ কৰা",
        hindi: "ज़ोर देना",
        meaning: "To give special importance to something.",
        example: "The teacher emphasized the importance of practice.",
        exampleAssamese: "শিক্ষকজনে অনুশীলনৰ গুৰুত্বৰ ওপৰত জোৰ দিছিল।",
        exampleHindi: "शिक्षक ने अभ्यास के महत्व पर ज़ोर दिया।"
    },

    {
        id: 36,
        level: "B2",
        category: "Education",
        word: "Evaluate",
        pronunciation: "ih-VAL-yoo-ayt",
        assamese: "মূল্যায়ন কৰা",
        hindi: "मूल्यांकन करना",
        meaning: "To judge the quality or importance of something.",
        example: "We should evaluate every possible option.",
        exampleAssamese: "আমি প্ৰতিটো সম্ভাৱ্য বিকল্পৰ মূল্যায়ন কৰা উচিত।",
        exampleHindi: "हमें हर संभावित विकल्प का मूल्यांकन करना चाहिए।"
    },

    {
        id: 37,
        level: "B2",
        category: "Personal Development",
        word: "Inevitable",
        pronunciation: "in-EV-i-tuh-bul",
        assamese: "অনিবাৰ্য",
        hindi: "अपरिहार्य",
        meaning: "Certain to happen and impossible to avoid.",
        example: "Change is an inevitable part of life.",
        exampleAssamese: "পৰিৱৰ্তন জীৱনৰ এক অনিবাৰ্য অংশ।",
        exampleHindi: "बदलाव जीवन का एक अपरिहार्य हिस्सा है।"
    },

    {
        id: 38,
        level: "B2",
        category: "Communication",
        word: "Persuade",
        pronunciation: "per-SWAYD",
        assamese: "বুজাই মান্তি কৰোৱা",
        hindi: "राज़ी करना",
        meaning: "To convince someone to do or believe something.",
        example: "He tried to persuade me to join the team.",
        exampleAssamese: "তেওঁ মোক দলটোত যোগদান কৰিবলৈ বুজাই মান্তি কৰাবলৈ চেষ্টা কৰিছিল।",
        exampleHindi: "उसने मुझे टीम में शामिल होने के लिए राज़ी करने की कोशिश की।"
    },

    {
        id: 39,
        level: "B2",
        category: "Work",
        word: "Significant",
        pronunciation: "sig-NIF-i-kunt",
        assamese: "উল্লেখযোগ্য",
        hindi: "महत्वपूर्ण",
        meaning: "Important or large enough to be noticed.",
        example: "The project has made significant progress.",
        exampleAssamese: "প্ৰকল্পটোৱে উল্লেখযোগ্য অগ্ৰগতি লাভ কৰিছে।",
        exampleHindi: "परियोजना में महत्वपूर्ण प्रगति हुई है।"
    },

    {
        id: 40,
        level: "B2",
        category: "Personal Development",
        word: "Versatile",
        pronunciation: "VUR-suh-tile",
        assamese: "বহুমুখী",
        hindi: "बहुमुखी",
        meaning: "Able to adapt to different tasks or situations.",
        example: "She is a versatile professional.",
        exampleAssamese: "তাই এগৰাকী বহুমুখী প্ৰতিভাসম্পন্ন পেছাদাৰী ব্যক্তি।",
        exampleHindi: "वह एक बहुमुखी पेशेवर हैं।"
    },


    /* ========================================================
       C1 - ADVANCED
    ======================================================== */

    {
        id: 41,
        level: "C1",
        category: "Communication",
        word: "Articulate",
        pronunciation: "ar-TIK-yuh-lut",
        assamese: "স্পষ্টভাৱে প্ৰকাশ কৰা",
        hindi: "स्पष्ट रूप से व्यक्त करना",
        meaning: "To express thoughts and ideas clearly and effectively.",
        example: "She can articulate her ideas very clearly.",
        exampleAssamese: "তাই নিজৰ ধাৰণাবোৰ অতি স্পষ্টভাৱে প্ৰকাশ কৰিব পাৰে।",
        exampleHindi: "वह अपने विचारों को बहुत स्पष्ट रूप से व्यक्त कर सकती है।"
    },

    {
        id: 42,
        level: "C1",
        category: "Education",
        word: "Comprehensive",
        pronunciation: "kom-pri-HEN-siv",
        assamese: "বিস্তৃত আৰু সম্পূৰ্ণ",
        hindi: "व्यापक और विस्तृत",
        meaning: "Including all or nearly all important details.",
        example: "The report provides a comprehensive overview.",
        exampleAssamese: "প্ৰতিবেদনখনে এক বিস্তৃত আৰু সম্পূৰ্ণ আভাস প্ৰদান কৰে।",
        exampleHindi: "रिपोर्ट एक व्यापक और विस्तृत जानकारी प्रदान करती है।"
    },

    {
        id: 43,
        level: "C1",
        category: "Personal Development",
        word: "Diligent",
        pronunciation: "DIL-i-jent",
        assamese: "পৰিশ্ৰমী আৰু কৰ্তব্যনিষ্ঠ",
        hindi: "मेहनती और कर्तव्यनिष्ठ",
        meaning: "Showing careful and persistent effort in your work.",
        example: "A diligent student always tries to improve.",
        exampleAssamese: "এজন পৰিশ্ৰমী শিক্ষাৰ্থীয়ে সদায় উন্নতি কৰিবলৈ চেষ্টা কৰে।",
        exampleHindi: "एक मेहनती विद्यार्थी हमेशा सुधार करने की कोशिश करता है।"
    },

    {
        id: 44,
        level: "C1",
        category: "Communication",
        word: "Elaborate",
        pronunciation: "ih-LAB-uh-rayt",
        assamese: "বিতংভাৱে ব্যাখ্যা কৰা",
        hindi: "विस्तार से समझाना",
        meaning: "To explain something in greater detail.",
        example: "Could you elaborate on your proposal?",
        exampleAssamese: "আপুনি আপোনাৰ প্ৰস্তাৱটোৰ বিষয়ে বিতংভাৱে ব্যাখ্যা কৰিব পাৰিবনে?",
        exampleHindi: "क्या आप अपने प्रस्ताव के बारे में विस्तार से समझा सकते हैं?"
    },

    {
        id: 45,
        level: "C1",
        category: "Education",
        word: "Fundamental",
        pronunciation: "fun-duh-MEN-tul",
        assamese: "মৌলিক",
        hindi: "मौलिक / बुनियादी",
        meaning: "Forming the essential basis of something.",
        example: "Communication is a fundamental skill.",
        exampleAssamese: "যোগাযোগ এটা মৌলিক দক্ষতা।",
        exampleHindi: "संचार एक मौलिक कौशल है।"
    },

    {
        id: 46,
        level: "C1",
        category: "Work",
        word: "Innovative",
        pronunciation: "IN-uh-vay-tiv",
        assamese: "উদ্ভাৱনীমূলক",
        hindi: "नवोन्मेषी",
        meaning: "Introducing new ideas, methods or solutions.",
        example: "The company developed an innovative solution.",
        exampleAssamese: "কোম্পানীটোৱে এটা উদ্ভাৱনীমূলক সমাধান বিকশিত কৰিলে।",
        exampleHindi: "कंपनी ने एक नवोन्मेषी समाधान विकसित किया।"
    },

    {
        id: 47,
        level: "C1",
        category: "Personality",
        word: "Meticulous",
        pronunciation: "muh-TIK-yuh-lus",
        assamese: "অতি সূক্ষ্মতাৰে কাম কৰা",
        hindi: "बहुत बारीकी से काम करने वाला",
        meaning: "Showing great attention to detail.",
        example: "She is meticulous about her work.",
        exampleAssamese: "তাই নিজৰ কামৰ ক্ষেত্ৰত অতি সূক্ষ্মতাৰে মনোযোগ দিয়ে।",
        exampleHindi: "वह अपने काम में हर छोटी बात का ध्यान रखती है।"
    },

    {
        id: 48,
        level: "C1",
        category: "Communication",
        word: "Substantial",
        pronunciation: "sub-STAN-shul",
        assamese: "উল্লেখযোগ্য পৰিমাণৰ",
        hindi: "पर्याप्त / पर्याप्त मात्रा में",
        meaning: "Large or important enough to have a noticeable effect.",
        example: "The project requires substantial investment.",
        exampleAssamese: "প্ৰকল্পটোৰ বাবে উল্লেখযোগ্য পৰিমাণৰ বিনিয়োগৰ প্ৰয়োজন।",
        exampleHindi: "इस परियोजना के लिए पर्याप्त निवेश की आवश्यकता है।"
    },

    {
        id: 49,
        level: "C1",
        category: "Personal Development",
        word: "Transform",
        pronunciation: "trans-FORM",
        assamese: "ৰূপান্তৰ কৰা",
        hindi: "बदल देना / रूपांतरित करना",
        meaning: "To change something completely.",
        example: "Education can transform people's lives.",
        exampleAssamese: "শিক্ষাই মানুহৰ জীৱন ৰূপান্তৰিত কৰিব পাৰে।",
        exampleHindi: "शिक्षा लोगों के जीवन को बदल सकती है।"
    },

    {
        id: 50,
        level: "C1",
        category: "Personality",
        word: "Resilient",
        pronunciation: "ri-ZIL-yunt",
        assamese: "প্ৰতিকূলতা অতিক্ৰম কৰিব পৰা",
        hindi: "मुश्किलों से उबरने वाला",
        meaning: "Able to recover quickly from difficulties.",
        example: "Resilient people learn from their challenges.",
        exampleAssamese: "প্ৰতিকূলতা অতিক্ৰম কৰিব পৰা মানুহে নিজৰ প্ৰত্যাহ্বানৰ পৰা শিকে।",
        exampleHindi: "मुश्किलों से उबरने वाले लोग अपनी चुनौतियों से सीखते हैं।"
    }

];


/* ============================================================
   2. GET VOCABULARY BY LEVEL
============================================================ */

function getVocabularyByLevel(level) {

    if (level === "ALL") {
        return [...vocabularyDatabase];
    }

    return vocabularyDatabase.filter(
        item => item.level === level
    );

}


/* ============================================================
   3. SEARCH VOCABULARY
============================================================ */

function searchVocabulary(searchText) {

    const query = String(searchText || "").trim().toLowerCase();

    if (!query) {
        return [...vocabularyDatabase];
    }

    return vocabularyDatabase.filter(item => {

        const searchableContent = [

            item.word,
            item.level,
            item.category,
            item.pronunciation,
            item.assamese,
            item.hindi,
            item.meaning,
            item.example,
            item.exampleAssamese,
            item.exampleHindi

        ].join(" ").toLowerCase();

        return searchableContent.includes(query);

    });

}


/* ============================================================
   4. GET WORD BY ID
============================================================ */

function getVocabularyById(id) {

    return vocabularyDatabase.find(
        item => item.id === Number(id)
    );

}


/* ============================================================
   5. GET ALL VOCABULARY CATEGORIES
============================================================ */

function getVocabularyCategories() {

    return [
        ...new Set(
            vocabularyDatabase.map(item => item.category)
        )
    ].sort();

}


/* ============================================================
   6. GET VOCABULARY STATISTICS
============================================================ */

function getVocabularyStatistics() {

    const levels = ["A1", "A2", "B1", "B2", "C1"];

    const statistics = {
        total: vocabularyDatabase.length,
        levels: {}
    };

    levels.forEach(level => {

        statistics.levels[level] =
            vocabularyDatabase.filter(
                item => item.level === level
            ).length;

    });

    return statistics;

}


/* ============================================================
   7. GET RANDOM VOCABULARY WORD
============================================================ */

function getRandomVocabulary(level = "ALL") {

    const words = getVocabularyByLevel(level);

    if (words.length === 0) {
        return null;
    }

    const randomIndex = Math.floor(
        Math.random() * words.length
    );

    return words[randomIndex];

}


/* ============================================================
   END OF VOCABULARY DATABASE
   BIDYUTSCREATIONS
============================================================ */
