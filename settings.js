
/* ============================================================
   ENGLISH LEARNING COMPANION
   SETTINGS MODULE
   BIDYUTSCREATIONS
   Create • Inspire • Grow

   Shared preferences:
   Language | Learning Level | Theme | Speech Rate
============================================================ */

(function () {
    "use strict";

    /* ===================== 1. STORAGE KEYS ===================== */

    const STORAGE = {
        language: "elc_language",
        level: "elc_level",
        theme: "elc_theme",
        speechRate: "elc_speech_rate"
    };

    const DEFAULT_SETTINGS = {
        language: "as",
        level: "A1",
        theme: "light",
        speechRate: 1
    };

    const VALID_LANGUAGES = ["as", "en", "hi"];
    const VALID_LEVELS = ["A1", "A2", "B1", "B2", "C1"];
    const VALID_THEMES = ["light", "dark"];


    /* ===================== 2. ELEMENT REFERENCES ===================== */

    const settingsLanguage = document.getElementById("settingsLanguage");
    const settingsLevel = document.getElementById("settingsLevel");
    const settingsTheme = document.getElementById("settingsTheme");

    const settingsSpeechRate = document.getElementById("settingsSpeechRate");
    const settingsSpeechRateValue = document.getElementById("settingsSpeechRateValue");

    const settingsSave = document.getElementById("settingsSave");
    const settingsReset = document.getElementById("settingsReset");
    const settingsMessage = document.getElementById("settingsMessage");

    const supportLanguage = document.getElementById("supportLanguage");
    const themeToggle = document.getElementById("themeToggle");


    /* ===================== 3. STORAGE FUNCTIONS ===================== */

    function readStorage(key, fallback) {
        try {
            const value = localStorage.getItem(key);
            return value === null ? fallback : value;
        } catch (error) {
            console.warn("Could not read settings:", error);
            return fallback;
        }
    }


    function writeStorage(key, value) {
        try {
            localStorage.setItem(key, String(value));
            return true;
        } catch (error) {
            console.warn("Could not save settings:", error);
            return false;
        }
    }


    function getSettings() {
        const language = readStorage(
            STORAGE.language,
            DEFAULT_SETTINGS.language
        );

        const level = readStorage(
            STORAGE.level,
            DEFAULT_SETTINGS.level
        );

        const theme = readStorage(
            STORAGE.theme,
            DEFAULT_SETTINGS.theme
        );

        const storedRate = Number(
            readStorage(
                STORAGE.speechRate,
                DEFAULT_SETTINGS.speechRate
            )
        );

        return {
            language: VALID_LANGUAGES.includes(language)
                ? language
                : DEFAULT_SETTINGS.language,

            level: VALID_LEVELS.includes(level)
                ? level
                : DEFAULT_SETTINGS.level,

            theme: VALID_THEMES.includes(theme)
                ? theme
                : DEFAULT_SETTINGS.theme,

            speechRate: Number.isFinite(storedRate)
                ? Math.min(1.5, Math.max(0.5, storedRate))
                : DEFAULT_SETTINGS.speechRate
        };
    }


    /* ===================== 4. MESSAGE DISPLAY ===================== */

    function showMessage(message, type) {
        if (!settingsMessage) return;

        settingsMessage.textContent = message;
        settingsMessage.className = type || "";
        settingsMessage.hidden = false;
    }


    /* ===================== 5. APPLY LANGUAGE ===================== */

    function applyLanguage(language) {
        if (!VALID_LANGUAGES.includes(language)) return;

        document.documentElement.lang =
            language === "as" ? "as" :
            language === "hi" ? "hi" : "en";

        if (supportLanguage) {
            supportLanguage.value = language;
        }

        if (settingsLanguage) {
            settingsLanguage.value = language;
        }

        writeStorage(STORAGE.language, language);

        document.dispatchEvent(
            new CustomEvent("learningLanguageChanged", {
                detail: { language: language }
            })
        );
    }


    /* ===================== 6. APPLY LEARNING LEVEL ===================== */

    function applyLevel(level) {
        if (!VALID_LEVELS.includes(level)) return;

        if (settingsLevel) {
            settingsLevel.value = level;
        }

        writeStorage(STORAGE.level, level);

        /* Synchronise module level selectors. */

        const moduleSelectors = document.querySelectorAll(
            "select[id$='Level']"
        );

        moduleSelectors.forEach(function (selector) {
            selector.value = level;

            selector.dispatchEvent(
                new Event("change", { bubbles: true })
            );
        });

        /* Update main learning level cards. */

        document.querySelectorAll(
            ".level-card[data-level]"
        ).forEach(function (card) {
            const active = card.dataset.level === level;

            card.classList.toggle("active", active);
            card.setAttribute("aria-pressed", String(active));
        });

        document.dispatchEvent(
            new CustomEvent("learningLevelChanged", {
                detail: { level: level }
            })
        );
    }


    /* ===================== 7. APPLY THEME ===================== */

    function applyTheme(theme) {
        if (!VALID_THEMES.includes(theme)) return;

        const isDark = theme === "dark";

        document.body.classList.toggle("dark-theme", isDark);

        /* Remove the older theme class if present. */
        document.body.classList.remove("dark-mode");

        document.documentElement.dataset.theme = theme;

        if (settingsTheme) {
            settingsTheme.value = theme;
        }

        if (themeToggle) {
            themeToggle.textContent = isDark ? "☀️" : "🌙";

            themeToggle.setAttribute(
                "aria-label",
                isDark ? "Switch to light mode" : "Switch to dark mode"
            );

            themeToggle.setAttribute(
                "title",
                isDark ? "Light Mode" : "Dark Mode"
            );
        }

        writeStorage(STORAGE.theme, theme);

        document.dispatchEvent(
            new CustomEvent("learningThemeChanged", {
                detail: { theme: theme }
            })
        );
    }


    /* ===================== 8. APPLY SPEECH RATE ===================== */

    function applySpeechRate(rate) {
        const numericRate = Number(rate);

        if (!Number.isFinite(numericRate)) return;

        const safeRate = Math.min(
            1.5,
            Math.max(0.5, numericRate)
        );

        if (settingsSpeechRate) {
            settingsSpeechRate.value = String(safeRate);
        }

        if (settingsSpeechRateValue) {
            settingsSpeechRateValue.textContent =
                safeRate.toFixed(1) + "x";
        }

        writeStorage(STORAGE.speechRate, safeRate);

        document.dispatchEvent(
            new CustomEvent("learningSpeechRateChanged", {
                detail: { speechRate: safeRate }
            })
        );
    }


    /* ===================== 9. LOAD SETTINGS ===================== */

    function loadSettings() {
        const settings = getSettings();

        applyLanguage(settings.language);
        applyLevel(settings.level);
        applyTheme(settings.theme);
        applySpeechRate(settings.speechRate);
    }


    /* ===================== 10. SAVE SETTINGS ===================== */

    function saveSettings() {
        const language = settingsLanguage
            ? settingsLanguage.value
            : getSettings().language;

        const level = settingsLevel
            ? settingsLevel.value
            : getSettings().level;

        const theme = settingsTheme
            ? settingsTheme.value
            : getSettings().theme;

        const speechRate = settingsSpeechRate
            ? settingsSpeechRate.value
            : getSettings().speechRate;

        if (!VALID_LANGUAGES.includes(language)) {
            showMessage("Please select a valid language.", "error");
            return;
        }

        if (!VALID_LEVELS.includes(level)) {
            showMessage("Please select a valid learning level.", "error");
            return;
        }

        if (!VALID_THEMES.includes(theme)) {
            showMessage("Please select a valid theme.", "error");
            return;
        }

        applyLanguage(language);
        applyLevel(level);
        applyTheme(theme);
        applySpeechRate(speechRate);

        showMessage("Your settings have been saved successfully.", "success");
    }


    /* ===================== 11. RESET SETTINGS ===================== */

    function resetSettings() {
        applyLanguage(DEFAULT_SETTINGS.language);
        applyLevel(DEFAULT_SETTINGS.level);
        applyTheme(DEFAULT_SETTINGS.theme);
        applySpeechRate(DEFAULT_SETTINGS.speechRate);

        showMessage("Settings have been restored to their defaults.", "success");
    }


    /* ===================== 12. LIVE SPEECH RATE PREVIEW ===================== */

    function initializeSpeechRate() {
        if (!settingsSpeechRate) return;

        settingsSpeechRate.addEventListener("input", function () {
            if (settingsSpeechRateValue) {
                settingsSpeechRateValue.textContent =
                    Number(settingsSpeechRate.value).toFixed(1) + "x";
            }
        });
    }


    /* ===================== 13. LANGUAGE SYNCHRONISATION ===================== */

    function initializeLanguageSync() {
        if (!supportLanguage) return;

        supportLanguage.addEventListener("change", function () {
            const language = supportLanguage.value;

            if (!VALID_LANGUAGES.includes(language)) return;

            applyLanguage(language);
        });
    }


    /* ===================== 14. THEME SYNCHRONISATION ===================== */

    function initializeThemeSync() {
        if (!themeToggle) return;

        /*
           app.js already handles the theme button.
           This listener keeps the Settings dropdown synchronised.
        */

        themeToggle.addEventListener("click", function () {
            const newTheme = document.body.classList.contains("dark-theme")
                ? "dark"
                : "light";

            applyTheme(newTheme);
        });
    }


    /* ===================== 15. INITIALIZE SETTINGS ===================== */

    function initializeSettings() {
        loadSettings();

        initializeSpeechRate();
        initializeLanguageSync();
        initializeThemeSync();

        if (settingsSave) {
            settingsSave.addEventListener("click", saveSettings);
        }

        if (settingsReset) {
            settingsReset.addEventListener("click", resetSettings);
        }
    }


    /* ===================== 16. PUBLIC SETTINGS API ===================== */

    window.EnglishLearningSettings = {
        getSettings: getSettings,
        applyLanguage: applyLanguage,
        applyLevel: applyLevel,
        applyTheme: applyTheme,
        applySpeechRate: applySpeechRate,
        resetSettings: resetSettings
    };


    /* ===================== 17. START SETTINGS MODULE ===================== */

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeSettings
        );
    } else {
        initializeSettings();
    }

})();
