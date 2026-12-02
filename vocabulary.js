
/* ============================================================
   ENGLISH LEARNING COMPANION
   VOCABULARY BUILDER
   BIDYUTSCREATIONS
   English | Assamese | Hindi
============================================================ */

const vocabularyDatabase = [

    // A1 - BEGINNER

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
        category: "Daily Life",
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
        category: "Daily Life",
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
        category: "Daily Life",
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
        category: "Daily Life",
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
        category: "Daily Life",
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
        category: "Daily Life",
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
        category: "Daily Life",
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
        category: "Daily Life",
        word: "Success",
        pronunciation: "suk-SES",
        assamese: "সফলতা",
        hindi: "सफलता",
        meaning: "The achievement of a goal.",
        example: "Hard work leads to success.",
        exampleAssamese: "কঠোৰ পৰিশ্ৰমে সফলতা আনে।",
        exampleHindi: "कड़ी मेहनत सफलता दिलाती है।"
    }

];


/* ===================== VOCABULARY FUNCTIONS ===================== */

function getVocabularyByLevel(level) {
    return vocabularyDatabase.filter(
        item => item.level === level
    );
}


function searchVocabulary(searchText) {

    const query = searchText.trim().toLowerCase();

    if (!query) {
        return vocabularyDatabase;
    }

    return vocabularyDatabase.filter(item => {

        return (
            item.word.toLowerCase().includes(query) ||
            item.assamese.includes(query) ||
            item.hindi.includes(query) ||
            item.category.toLowerCase().includes(query)
        );

    });

}


function getVocabularyById(id) {

    return vocabularyDatabase.find(
        item => item.id === Number(id)
    );

}
