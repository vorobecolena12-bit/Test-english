const SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vR1sejaorscaaf2PnpWtqyxICuFmvOnxd7Kf1nS2NE5ATPIdKwVXIs4qdw3BOoFwv2_dXzP-06qtUoJ/pub?gid=0&single=true&output=tsv";
const TEST_SIZE = 15;
const CHOICE_COUNT = 4;
const THEME_STORAGE_KEY = "englishTrainerTheme";
const SPEAKER_ICON_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5zm4.54 3.46a5 5 0 0 1 0 7.08l-1.42-1.42a3 3 0 0 0 0-4.24l1.42-1.42zm2.83-2.83a9 9 0 0 1 0 12.74l-1.41-1.41a7 7 0 0 0 0-9.92l1.41-1.41z"/></svg>';
const MOON_ICON_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>';
const SUN_ICON_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5h-1v3h2V2h-1zm0 17h-1v3h2v-3h-1zM4.22 5.64l1.42-1.42 2.12 2.12-1.42 1.42-2.12-2.12zm12.02 12.02 1.42-1.42 2.12 2.12-1.42 1.42-2.12-2.12zM2 11v2h3v-2H2zm17 0v2h3v-2h-3zM4.22 18.36l2.12-2.12 1.42 1.42-2.12 2.12-1.42-1.42zm12.02-12.02 2.12-2.12 1.42 1.42-2.12 2.12-1.42-1.42z"/></svg>';
window.TrainerAnalytics = (function () {
    const STORAGE_KEY = "englishTrainerAnalyticsV1";
    const DAILY_GOAL = 20;
    const DAY_NAMES_UK = ["Нд", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];

    function getLocalDateKey(dateObj) {
        const d = dateObj || new Date();
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    }

    function shiftDateKey(baseDate, offsetDays) {
        const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + offsetDays);
        return getLocalDateKey(d);
    }

    function getDefaultState() {
        return {
            bestStreak: 0,
            totals: {
                total: 0,
                correct: 0,
                vocabTotal: 0,
                vocabCorrect: 0,
                grammarTotal: 0,
                grammarCorrect: 0
            },
            dailyLog: {}
        };
    }

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return getDefaultState();
            const parsed = JSON.parse(raw);
            return {
                bestStreak: Number(parsed.bestStreak || 0),
                totals: Object.assign(getDefaultState().totals, parsed.totals || {}),
                dailyLog: parsed.dailyLog && typeof parsed.dailyLog === "object" ? parsed.dailyLog : {}
            };
        } catch (error) {
            return getDefaultState();
        }
    }

    function saveState(state) {
        const now = new Date();
        const cutoffKey = shiftDateKey(now, -90);
        const prunedLog = {};

        Object.keys(state.dailyLog).forEach(key => {
            if (key >= cutoffKey) {
                prunedLog[key] = state.dailyLog[key];
            }
        });

        state.dailyLog = prunedLog;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }

    function calculateStreaks(dailyLog, storedBest) {
        const now = new Date();
        const todayKey = getLocalDateKey(now);
        const yesterdayKey = shiftDateKey(now, -1);

        let current = 0;
        let offset = (dailyLog[todayKey] && dailyLog[todayKey].total > 0) ? 0 : -1;

        if (offset === 0 || (dailyLog[yesterdayKey] && dailyLog[yesterdayKey].total > 0)) {
            while (true) {
                const key = shiftDateKey(now, offset);
                if (dailyLog[key] && dailyLog[key].total > 0) {
                    current++;
                    offset--;
                } else {
                    break;
                }
            }
        }

        const best = Math.max(Number(storedBest || 0), current);
        return { current, best };
    }

    function formatPct(correct, total) {
        if (!total) return "0%";
        return Math.round((correct / total) * 100) + "%";
    }

    function renderStrip() {
        const state = loadState();
        const todayKey = getLocalDateKey(new Date());
        const todayTotal = (state.dailyLog[todayKey] && state.dailyLog[todayKey].total) || 0;
        const streaks = calculateStreaks(state.dailyLog, state.bestStreak);
        const progressPct = Math.min(100, Math.round((todayTotal / DAILY_GOAL) * 100));

        const $badge = $("#streak-badge");
        $badge.text(`🔥 ${streaks.current} дн.`);
        $badge.toggleClass("inactive", streaks.current === 0);

        $("#daily-goal-text").text(`Сьогодні: ${todayTotal} / ${DAILY_GOAL}`);
        $("#daily-progress-fill").css("width", progressPct + "%");
    }

    function renderModal() {
        const state = loadState();
        const now = new Date();
        const todayKey = getLocalDateKey(now);
        const todayTotal = (state.dailyLog[todayKey] && state.dailyLog[todayKey].total) || 0;
        const streaks = calculateStreaks(state.dailyLog, state.bestStreak);

        $("#kpi-current-streak").text(`${streaks.current} дн.`);
        $("#kpi-best-streak").text(`Рекорд: ${streaks.best} дн.`);
        $("#kpi-today-count").text(`${todayTotal} / ${DAILY_GOAL}`);
        $("#kpi-today-status").text(todayTotal >= DAILY_GOAL ? "Ціль виконано!" : "Денна ціль");
        $("#kpi-accuracy").text(formatPct(state.totals.correct, state.totals.total));
        $("#kpi-total-answered").text(`Усього: ${state.totals.total}`);

        $("#breakdown-vocab").text(`${state.totals.vocabTotal} відповідей • ${formatPct(state.totals.vocabCorrect, state.totals.vocabTotal)}`);
        $("#breakdown-grammar").text(`${state.totals.grammarTotal} відповідей • ${formatPct(state.totals.grammarCorrect, state.totals.grammarTotal)}`);

        const days = [];
        let maxCount = DAILY_GOAL;
        for (let i = -6; i <= 0; i++) {
            const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
            const key = getLocalDateKey(d);
            const count = (state.dailyLog[key] && state.dailyLog[key].total) || 0;
            if (count > maxCount) maxCount = count;
            days.push({
                dayLabel: DAY_NAMES_UK[d.getDay()],
                count: count,
                isToday: i === 0
            });
        }

        const $chart = $("#analytics-week-chart");
        $chart.empty();

        days.forEach(item => {
            const heightPct = item.count > 0 ? Math.max(8, Math.round((item.count / maxCount) * 100)) : 0;
            const $col = $("<div>").addClass("week-col" + (item.isToday ? " today" : ""));
            $col.append($("<span>").addClass("week-count").text(item.count));

            const $barWrap = $("<div>").addClass("week-bar-wrap");
            $barWrap.append($("<div>").addClass("week-bar").css("height", heightPct + "%"));
            $col.append($barWrap);

            $col.append($("<span>").addClass("week-day").text(item.dayLabel));
            $chart.append($col);
        });
    }

    function recordAnswer(options) {
        if (!options) return;
        const category = options.category === "grammar" ? "grammar" : "vocab";
        const isCorrect = Boolean(options.isCorrect);

        const state = loadState();
        const todayKey = getLocalDateKey(new Date());

        if (!state.dailyLog[todayKey]) {
            state.dailyLog[todayKey] = { total: 0, correct: 0 };
        }

        state.dailyLog[todayKey].total += 1;
        state.totals.total += 1;

        if (isCorrect) {
            state.dailyLog[todayKey].correct += 1;
            state.totals.correct += 1;
        }

        if (category === "grammar") {
            state.totals.grammarTotal += 1;
            if (isCorrect) state.totals.grammarCorrect += 1;
        } else {
            state.totals.vocabTotal += 1;
            if (isCorrect) state.totals.vocabCorrect += 1;
        }

        const streaks = calculateStreaks(state.dailyLog, state.bestStreak);
        state.bestStreak = streaks.best;

        saveState(state);
        renderStrip();
    }

    function initUI() {
        renderStrip();

        $("#open-analytics-btn").on("click", function () {
            renderModal();
            $("#analytics-modal").css("display", "flex").hide().fadeIn(200);
        });

        $("#close-analytics-btn").on("click", function () {
            $("#analytics-modal").fadeOut(200);
        });

        $("#reset-analytics-btn").on("click", function () {
            if (!confirm("Скинути всю статистику та серію днів?")) return;
            localStorage.removeItem(STORAGE_KEY);
            renderStrip();
            renderModal();
        });
    }

    return {
        recordAnswer: recordAnswer,
        initUI: initUI
    };
})();

$(document).ready(async function () {
    let fullDictionary = [];
    let testWords = [];
    let choiceOptions = [];
    let flashcardQueue = [];
    let flashcardRepeats = new Map();
    let currentMode = "typing";
    let currentTestSize = TEST_SIZE;
    let currentIndex = 0;
    let correctCount = 0;
    let wrongCount = 0;
    let cardStates = [];
    let userAnswers = [];
    let isShowingTranslation = false;
    let hasRevealedCard = false;
    let autoNextTimer = null;
    let preferredEnglishVoice = null;

    function syncThemeButton() {
        const isDark = document.documentElement.classList.contains("dark-theme");
        const $btn = $("#theme-toggle-btn");
        $btn.html(isDark ? SUN_ICON_SVG : MOON_ICON_SVG);
        $btn.attr("title", isDark ? "Світла тема" : "Темна тема");
        $btn.attr("aria-label", isDark ? "Увімкнути світлу тему" : "Увімкнути темну тему");
    }

    $("#theme-toggle-btn").click(function () {
        const isDark = document.documentElement.classList.toggle("dark-theme");
        localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
        syncThemeButton();
    });

    syncThemeButton();

    function selectEnglishVoice() {
        if (!("speechSynthesis" in window)) return;
        const voices = window.speechSynthesis.getVoices();
        if (!voices.length) return;

        preferredEnglishVoice =
            voices.find(v => v.lang === "en-US" && v.name.toLowerCase().includes("google")) ||
            voices.find(v => v.lang === "en-US") ||
            voices.find(v => v.lang.startsWith("en-GB")) ||
            voices.find(v => v.lang.startsWith("en")) ||
            null;
    }

    if ("speechSynthesis" in window) {
        selectEnglishVoice();
        window.speechSynthesis.onvoiceschanged = selectEnglishVoice;
    }

    function speakEnglishWord(text, $button) {
        if (!text || !("speechSynthesis" in window)) return;

        window.speechSynthesis.cancel();
        $(".speak-btn, .speak-card-btn").removeClass("speaking");

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = preferredEnglishVoice ? preferredEnglishVoice.lang : "en-US";
        utterance.rate = 0.92;

        if (preferredEnglishVoice) {
            utterance.voice = preferredEnglishVoice;
        }

        if ($button) {
            utterance.onstart = function () {
                $button.addClass("speaking");
            };
            utterance.onend = function () {
                $button.removeClass("speaking");
            };
            utterance.onerror = function () {
                $button.removeClass("speaking");
            };
        }

        window.speechSynthesis.speak(utterance);
    }

    function updateCardSpeakButton(englishWord) {
        const $btn = $("#speak-word-btn");
        if (englishWord && "speechSynthesis" in window) {
            $btn.data("word", englishWord).removeClass("hidden");
        } else {
            $btn.removeData("word").addClass("hidden").removeClass("speaking");
        }
    }

    function switchMainSection(sectionName) {
        $(".main-nav-btn").removeClass("active");
        $(`.main-nav-btn[data-section="${sectionName}"]`).addClass("active");

        $("#section-vocab, #section-grammar, #section-theory").addClass("hidden");
        $("#app-container").toggleClass("wide-container", sectionName === "theory");

        if (sectionName === "vocab") {
            $("#section-vocab").removeClass("hidden");
        } else if (sectionName === "theory") {
            $("#section-theory").removeClass("hidden");
        } else {
            $("#section-grammar").removeClass("hidden");
        }

        $(document).trigger("mainSectionChanged", [sectionName]);
    }

    $(".main-nav-btn").click(function () {
        switchMainSection($(this).data("section"));
    });

    async function loadWordsFromSheet() {
        if (!SHEET_URL) {
            throw new Error("Не вказано посилання на таблицю");
        }

        const requestUrl = new URL(SHEET_URL);
        requestUrl.searchParams.set("t", Date.now());

        const response = await fetch(requestUrl.toString());
        if (!response.ok) {
            throw new Error("HTTP помилка: " + response.status);
        }

        const text = await response.text();
        const rows = text.split(/\r?\n/);
        const loadedWords = [];

        for (let i = 0; i < rows.length; i++) {
            const columns = rows[i].split("\t");
            const en = columns[0] ? columns[0].trim() : "";
            const ua = columns[1] ? columns[1].trim() : "";

            if (i === 0 && (en.toLowerCase() === "en" || en.toLowerCase() === "word")) {
                continue;
            }

            if (en && ua) {
                loadedWords.push({ ua, en });
            }
        }

        return loadedWords;
    }

    function shuffleArray(array) {
        const arr = [...array];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function buildChoiceOptions(correctWord) {
        const distractors = [];
        const usedAnswers = new Set([correctWord.en.toLowerCase()]);
        const candidates = shuffleArray(fullDictionary);

        for (const item of candidates) {
            const normalizedEn = item.en.toLowerCase();
            if (!usedAnswers.has(normalizedEn)) {
                usedAnswers.add(normalizedEn);
                distractors.push(item.en);
            }
            if (distractors.length === CHOICE_COUNT - 1) {
                break;
            }
        }

        return shuffleArray([correctWord.en, ...distractors]);
    }

    function updateModeInterface() {
        $("#typing-wrapper").toggleClass("hidden", currentMode !== "typing");
        $("#choice-wrapper").toggleClass("hidden", currentMode !== "choice");
        $("#flashcard-actions").addClass("hidden");

        const isFlashcards = currentMode === "flashcards";
        $("#prev-btn, #next-btn").toggleClass("hidden", isFlashcards);
        $("#correct-label").text(isFlashcards ? "Вивчено" : "Вірно");
        $("#wrong-label").text(isFlashcards ? "Повторень" : "Невірно");
    }

    async function startGame(shouldReloadSheet = true) {
        clearTimeout(autoNextTimer);
        updateModeInterface();
        updateCardSpeakButton("");

        if (shouldReloadSheet || fullDictionary.length === 0) {
            $("#current-word").text("Завантаження...");
            $("#card-subword").text("").addClass("hidden");
            $("#validation-error").text("");
            $("#translation-input").prop("disabled", true);
            $("#choice-wrapper").empty();

            try {
                fullDictionary = await loadWordsFromSheet();
            } catch (error) {
                $("#current-word").text("Помилка завантаження");
                $("#validation-error").text(error.message);
                return;
            }
        }

        $("#total-dict-count").text(fullDictionary.length);

        if (fullDictionary.length === 0) {
            $("#current-word").text("Таблиця порожня");
            $("#validation-error").text("Перевірте, чи заповнені стовпці A і B");
            return;
        }

        currentTestSize = Math.min(TEST_SIZE, fullDictionary.length);
        currentIndex = 0;
        correctCount = 0;
        wrongCount = 0;
        cardStates = new Array(currentTestSize).fill(null);
        userAnswers = new Array(currentTestSize).fill("");
        testWords = shuffleArray(fullDictionary).slice(0, currentTestSize);
        choiceOptions = testWords.map(word => buildChoiceOptions(word));
        flashcardQueue = [...testWords];
        flashcardRepeats = new Map();

        $("#correct-count").text(correctCount);
        $("#wrong-count").text(wrongCount);
        $("#result-modal").fadeOut(200);
        showWord();
    }

    function renderChoiceButtons() {
        const $choiceWrapper = $("#choice-wrapper");
        $choiceWrapper.empty();

        const currentWord = testWords[currentIndex];
        const options = choiceOptions[currentIndex];
        const isAnswered = cardStates[currentIndex] !== null;
        const selectedAnswer = userAnswers[currentIndex];

        options.forEach(option => {
            const $button = $("<button>").addClass("choice-btn").text(option);

            if (isAnswered) {
                $button.prop("disabled", true);
                if (option.toLowerCase() === currentWord.en.toLowerCase()) {
                    $button.addClass("choice-correct");
                } else if (option === selectedAnswer) {
                    $button.addClass("choice-wrong");
                }
            } else {
                $button.on("click", function () {
                    handleChoiceSelection(option);
                });
            }

            $choiceWrapper.append($button);
        });
    }

    function handleChoiceSelection(selectedOption) {
        if (cardStates[currentIndex] !== null) return;

        clearTimeout(autoNextTimer);
        userAnswers[currentIndex] = selectedOption;

        const currentWord = testWords[currentIndex];
        const isCorrect = selectedOption.toLowerCase() === currentWord.en.toLowerCase();

        if (isCorrect) {
            correctCount++;
            $("#correct-count").text(correctCount);
            $("#word-card").addClass("card-correct");
            cardStates[currentIndex] = true;
        } else {
            wrongCount++;
            $("#wrong-count").text(wrongCount);
            $("#word-card").addClass("card-wrong");
            $("#validation-error").text("Правильно: " + currentWord.en);
            cardStates[currentIndex] = false;
        }
window.TrainerAnalytics.recordAnswer({ category: "vocab", isCorrect: isCorrect });

        updateCardSpeakButton(currentWord.en);
        renderChoiceButtons();

        autoNextTimer = setTimeout(function () {
            if (!cardStates.includes(null)) {
                showResults();
            } else if (currentIndex < currentTestSize - 1) {
                currentIndex++;
                showWord();
            }
        }, 900);
    }

    function showWord() {
        $("#validation-error").text("");
        $("#word-card").removeClass("card-correct card-wrong card-flipped");
        $("#card-subword").text("").addClass("hidden");

        if (currentMode === "flashcards") {
            const currentWord = flashcardQueue[0];
            isShowingTranslation = false;
            hasRevealedCard = false;

            $("#current-word").text(currentWord.ua);
            $("#card-hint").text("Натисніть на картку, щоб побачити переклад");
            $("#step-counter").text(`Вивчено: ${correctCount}/${currentTestSize} (залишилось: ${flashcardQueue.length})`);
            $("#flashcard-actions").addClass("hidden");
            updateCardSpeakButton("");
            return;
        }

        const currentWord = testWords[currentIndex];
        const isAnswered = cardStates[currentIndex] !== null;

        $("#current-word").text(currentWord.ua);
        $("#step-counter").text((currentIndex + 1) + "/" + currentTestSize);
        updateCardSpeakButton(isAnswered ? currentWord.en : "");

        if (currentMode === "typing") {
            $("#card-hint").text("Натисніть на картку або Enter для перевірки");
            if (!isAnswered) {
                $("#translation-input").val("").prop("disabled", false).focus();
            } else {
                $("#translation-input").val(userAnswers[currentIndex]).prop("disabled", true);
                if (cardStates[currentIndex] === true) {
                    $("#word-card").addClass("card-correct");
                } else {
                    $("#word-card").addClass("card-wrong");
                    $("#validation-error").text("Правильно: " + currentWord.en);
                }
            }
            return;
        }

        if (currentMode === "choice") {
            $("#card-hint").text("Оберіть правильний переклад нижче");
            if (cardStates[currentIndex] === true) {
                $("#word-card").addClass("card-correct");
            } else if (cardStates[currentIndex] === false) {
                $("#word-card").addClass("card-wrong");
                $("#validation-error").text("Правильно: " + currentWord.en);
            }
            renderChoiceButtons();
        }
    }

    function toggleFlashcard() {
        if (flashcardQueue.length === 0) return;

        const currentWord = flashcardQueue[0];
        isShowingTranslation = !isShowingTranslation;

        if (isShowingTranslation) {
            hasRevealedCard = true;
            $("#word-card").addClass("card-flipped");
            $("#card-subword").text(currentWord.ua).removeClass("hidden");
            $("#current-word").text(currentWord.en);
            $("#card-hint").text("Натисніть ще раз, щоб повернути українське слово");
            $("#flashcard-actions").removeClass("hidden");
            updateCardSpeakButton(currentWord.en);
        } else {
            $("#word-card").removeClass("card-flipped");
            $("#card-subword").text("").addClass("hidden");
            $("#current-word").text(currentWord.ua);
            $("#card-hint").text("Натисніть на картку, щоб побачити переклад");
            updateCardSpeakButton("");
        }
    }

    $("#speak-word-btn").click(function (e) {
        e.stopPropagation();
        const wordToSpeak = $(this).data("word");
        speakEnglishWord(wordToSpeak, $(this));
    });

    $("#word-card").click(function () {
        if (currentMode === "flashcards") {
            toggleFlashcard();
            return;
        }

        if (currentMode !== "typing") return;
        if (testWords.length === 0 || cardStates[currentIndex] !== null) return;

        const answer = $("#translation-input").val().trim().toLowerCase().replace(/\s+/g, " ");
        if (answer === "") {
            $("#validation-error").text("Введіть переклад англійською!");
            return;
        }

        const englishRegex = /^[a-zA-Z\s'-]+$/;
        if (!englishRegex.test(answer)) {
            $("#validation-error").text("Тільки англійські літери!");
            return;
        }

        clearTimeout(autoNextTimer);
        $("#translation-input").prop("disabled", true);
        $("#validation-error").text("");
        userAnswers[currentIndex] = answer;

        const correctEn = testWords[currentIndex].en.toLowerCase();

        if (answer === correctEn) {
            correctCount++;
            $("#correct-count").text(correctCount);
            $("#word-card").addClass("card-correct");
            cardStates[currentIndex] = true;
        } else {
            wrongCount++;
            $("#wrong-count").text(wrongCount);
            $("#word-card").addClass("card-wrong");
            $("#validation-error").text("Правильно: " + testWords[currentIndex].en);
            cardStates[currentIndex] = false;
        }
window.TrainerAnalytics.recordAnswer({ category: "vocab", isCorrect: answer === correctEn });

        updateCardSpeakButton(testWords[currentIndex].en);

        autoNextTimer = setTimeout(function () {
            if (!cardStates.includes(null)) {
                showResults();
            } else if (currentIndex < currentTestSize - 1) {
                currentIndex++;
                showWord();
            }
        }, 900);
    });

    $("#know-card-btn").click(function () {
        if (currentMode !== "flashcards" || !hasRevealedCard || flashcardQueue.length === 0) return;

        flashcardQueue.shift();
        correctCount++;
        $("#correct-count").text(correctCount);
window.TrainerAnalytics.recordAnswer({ category: "vocab", isCorrect: true });

        if (flashcardQueue.length === 0) {
            showResults();
        } else {
            showWord();
        }
    });

    $("#repeat-card-btn").click(function () {
        if (currentMode !== "flashcards" || !hasRevealedCard || flashcardQueue.length === 0) return;

        const repeatedWord = flashcardQueue.shift();
        flashcardQueue.push(repeatedWord);
        wrongCount++;
        $("#wrong-count").text(wrongCount);
window.TrainerAnalytics.recordAnswer({ category: "vocab", isCorrect: false });

        const existingRepeat = flashcardRepeats.get(repeatedWord.en);
        if (existingRepeat) {
            existingRepeat.count++;
        } else {
            flashcardRepeats.set(repeatedWord.en, {
                ua: repeatedWord.ua,
                en: repeatedWord.en,
                count: 1
            });
        }

        showWord();
        if (flashcardQueue.length === 1) {
            $("#validation-error").text("Це останнє слово в черзі — спробуйте згадати його ще раз");
        }
    });

    $(".mode-btn").click(function () {
        const selectedMode = $(this).data("mode");
        if (selectedMode === currentMode) return;

        currentMode = selectedMode;
        $(".mode-btn").removeClass("active");
        $(this).addClass("active");
        startGame(false);
    });

    $("#translation-input").on("keydown", function (e) {
        if (e.key === "Enter" && currentMode === "typing") {
            $("#word-card").click();
        }
    });

    $("#next-btn").click(function () {
        if (currentMode !== "flashcards" && currentIndex < currentTestSize - 1) {
            clearTimeout(autoNextTimer);
            currentIndex++;
            showWord();
        }
    });

    $("#prev-btn").click(function () {
        if (currentMode !== "flashcards" && currentIndex > 0) {
            clearTimeout(autoNextTimer);
            currentIndex--;
            showWord();
        }
    });

    function showResults() {
        const $mistakesList = $("#mistakes-list");
        const $mistakesWrapper = $("#mistakes-wrapper");
        $mistakesList.empty();
        $(".no-mistakes").remove();

        if (currentMode === "flashcards") {
            $("#modal-score").text(`Вивчено всі ${currentTestSize} слів (повторень: ${wrongCount})`);

            if (wrongCount === 0) {
                $("#modal-level").text("Ідеально! Усі слова з першого разу").css("color", "#10b981");
            } else if (wrongCount <= 5) {
                $("#modal-level").text("Чудовий результат!").css("color", "#3b82f6");
            } else {
                $("#modal-level").text("Сесію завершено! Варто закріпити слова").css("color", "#f59e0b");
            }

            if (flashcardRepeats.size > 0) {
                $("#mistakes-title").text("Слова, які поверталися на повтор:");
                flashcardRepeats.forEach(item => {
                    const $row = $("<div>").addClass("mistake-item");
                    $row.append($("<span>").addClass("mistake-ua").text(item.ua));
                    $row.append($("<span>").addClass("mistake-repeat").text(`Повторень: ${item.count}`));
                    $row.append($("<span>").addClass("mistake-correct").text("-> " + item.en));
                    $mistakesList.append($row);
                });
                $mistakesWrapper.show();
            } else {
                $mistakesWrapper.hide();
                $("<div class='no-mistakes'>Жодного повторення! Відмінна пам'ять!</div>").insertBefore("#restart-btn");
            }

            $("#result-modal").css("display", "flex").hide().fadeIn(300);
            return;
        }

        const percentage = Math.round((correctCount / currentTestSize) * 100);
        $("#modal-score").text(`Вірно: ${correctCount} з ${currentTestSize} (${percentage}%)`);

        if (percentage >= 85) {
            $("#modal-level").text("Рівень: Advanced (Відмінно!)").css("color", "#10b981");
        } else if (percentage >= 65) {
            $("#modal-level").text("Рівень: Intermediate (Добре)").css("color", "#3b82f6");
        } else if (percentage >= 45) {
            $("#modal-level").text("Рівень: Elementary (Задовільно)").css("color", "#f59e0b");
        } else {
            $("#modal-level").text("Рівень: Beginner (Варто повторити слова)").css("color", "#ef4444");
        }

        $("#mistakes-title").text("Робота над помилками:");
        let hasMistakes = false;
        for (let i = 0; i < currentTestSize; i++) {
            if (cardStates[i] === false) {
                hasMistakes = true;
                const $row = $("<div>").addClass("mistake-item");
                $row.append($("<span>").addClass("mistake-ua").text(testWords[i].ua));
                $row.append($("<span>").addClass("mistake-user").text(userAnswers[i]));
                $row.append($("<span>").addClass("mistake-correct").text("-> " + testWords[i].en));
                $mistakesList.append($row);
            }
        }

        if (hasMistakes) {
            $mistakesWrapper.show();
        } else {
            $mistakesWrapper.hide();
            $("<div class='no-mistakes'>Жодної помилки! Ідеальний результат!</div>").insertBefore("#restart-btn");
        }

        $("#result-modal").css("display", "flex").hide().fadeIn(300);
    }

    function renderDictionary(filterText = "") {
        const $list = $("#dictionary-list");
        $list.empty();
        const query = filterText.trim().toLowerCase();

        const sortedDict = [...fullDictionary].sort((a, b) => a.en.localeCompare(b.en));

        sortedDict.forEach(item => {
            if (item.en.toLowerCase().includes(query) || item.ua.toLowerCase().includes(query)) {
                const $row = $("<div>").addClass("dict-row");
                const $left = $("<div>").addClass("dict-left");

                if ("speechSynthesis" in window) {
                    const $speakBtn = $("<button>")
                        .attr({
                            type: "button",
                            "aria-label": "Прослухати " + item.en,
                            title: "Прослухати вимову"
                        })
                        .addClass("speak-btn")
                        .html(SPEAKER_ICON_SVG)
                        .on("click", function () {
                            speakEnglishWord(item.en, $(this));
                        });
                    $left.append($speakBtn);
                }

                $left.append($("<span>").addClass("dict-en").text(item.en));
                $row.append($left);
                $row.append($("<span>").addClass("dict-ua").text(item.ua));
                $list.append($row);
            }
        });
    }

    $("#open-dict-btn").click(function () {
        $("#dict-search").val("");
        renderDictionary();
        $("#dictionary-modal").css("display", "flex").hide().fadeIn(250);
    });

    $("#close-dict-btn").click(function () {
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
        $("#dictionary-modal").fadeOut(200);
    });

    $("#dict-search").on("input", function () {
        renderDictionary($(this).val());
    });

    $("#restart-btn").click(function () {
        startGame(true);
    });
window.TrainerAnalytics.initUI();

    await startGame(true);
});
