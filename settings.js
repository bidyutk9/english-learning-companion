
/* ============================================================
   ENGLISH LEARNING COMPANION
   SETTINGS MODULE
   BIDYUTSCREATIONS
   Create • Inspire • Grow
============================================================ */

(() => {
    "use strict";

    const STORAGE_KEY = "elc_user_settings";

    const DEFAULT_SETTINGS = {
        language: "en",
        level: "A1",
        theme: "light",
        speechRate: 1
    };

    const elements = {
        language: document.getElementById("settingsLanguage"),
        level: document.getElementById("settingsLevel"),
        theme: document.getElementById("settingsTheme"),
        speechRate: document.getElementById("settingsSpeechRate"),
        speechRateValue: document.getElementById("settingsSpeechRateValue"),
        save: document.getElementById("settingsSave"),
        reset: document.getElementById("settingsReset"),
        message: document.getElementById("settingsMessage")
    };

    function loadSettings() {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

            return {
                ...DEFAULT_SETTINGS,
                ...(saved && typeof saved === "object" ? saved : {})
            };
        } catch {
            return { ...DEFAULT_SETTINGS };
        }
    }

    let settings = loadSettings();

    function saveSettings() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    }

    function applyTheme() {
        document.documentElement.setAttribute(
            "data-theme",
            settings.theme
        );

        document.body.classList.toggle(
            "dark-mode",
            settings.theme === "dark"
        );

        const themeButton = document.getElementById("themeToggle");

        if (themeButton) {
            themeButton.textContent =
                settings.theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
        }
    }

    function applyLanguage() {
        document.documentElement.lang = settings.language;

        const languageSelect = document.getElementById("languageSelect");

        if (languageSelect) {
            languageSelect.value = settings.language;
        }

        document.dispatchEvent(
            new CustomEvent("learningLanguageChanged", {
                detail: { language: settings.language }
            })
        );
    }

    function applyLevel() {
        const levelSelect = document.getElementById("levelSelect");

        if (levelSelect) {
            levelSelect.value = settings.level;
        }

        document.dispatchEvent(
            new CustomEvent("learningLevelChanged", {
                detail: { level: settings.level }
            })
        );
    }

    function applySpeechRate() {
        document.dispatchEvent(
            new CustomEvent("learningSpeechRateChanged", {
                detail: { rate: settings.speechRate }
            })
        );
    }

    function applyAllSettings() {
        applyTheme();
        applyLanguage();
        applyLevel();
        applySpeechRate();
    }

    function updateForm() {
        if (elements.language) {
            elements.language.value = settings.language;
        }

        if (elements.level) {
            elements.level.value = settings.level;
        }

        if (elements.theme) {
            elements.theme.value = settings.theme;
        }

        if (elements.speechRate) {
            elements.speechRate.value = settings.speechRate;
        }

        updateSpeechRateLabel();
    }

    function updateSpeechRateLabel() {
        if (elements.speechRateValue && elements.speechRate) {
            elements.speechRateValue.textContent =
                Number(elements.speechRate.value).toFixed(1) + "x";
        }
    }

    function readForm() {
        if (elements.language) {
            settings.language = elements.language.value;
        }

        if (elements.level) {
            settings.level = elements.level.value;
        }

        if (elements.theme) {
            settings.theme = elements.theme.value;
        }

        if (elements.speechRate) {
            settings.speechRate = Number(elements.speechRate.value);
        }
    }

    function saveAndApply() {
        readForm();
        saveSettings();
        applyAllSettings();

        if (elements.message) {
            elements.message.textContent =
                "Your settings have been saved successfully.";
        }
    }

    function resetSettings() {
        const confirmed = window.confirm(
            "Reset all learning preferences to their default settings?"
        );

        if (!confirmed) return;

        settings = { ...DEFAULT_SETTINGS };

        saveSettings();
        updateForm();
        applyAllSettings();

        if (elements.message) {
            elements.message.textContent =
                "Settings have been restored to default.";
        }
    }

    function initialise() {
        updateForm();
        applyAllSettings();

        if (elements.save) {
            elements.save.addEventListener("click", saveAndApply);
        }

        if (elements.reset) {
            elements.reset.addEventListener("click", resetSettings);
        }

        if (elements.speechRate) {
            elements.speechRate.addEventListener(
                "input",
                updateSpeechRateLabel
            );
        }
    }

    initialise();

    window.EnglishLearningSettings = {
        getSettings: () => ({ ...settings }),
        save: saveAndApply,
        apply: applyAllSettings
    };

})();
