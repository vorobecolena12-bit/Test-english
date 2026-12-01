const SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vR1sejaorscaaf2PnpWtqyxICuFmvOnxd7Kf1nS2NE5ATPIdKwVXIs4qdw3BOoFwv2_dXzP-06qtUoJ/pub?gid=0&single=true&output=tsv";
const TEST_SIZE = 15;

$(document).ready(async function () {
    let fullDictionary = [];
    let testWords = [];
    let currentTestSize = TEST_SIZE;
    let currentIndex = 0;
    let correctCount = 0;
    let wrongCount = 0;
    let cardStates = [];
    let userAnswers = [];

    async function loadWordsFromSheet() {
        if (!SHEET_URL || SHEET_URL === "https://docs.google.com/spreadsheets/d/e/2PACX-1vR1sejaorscaaf2PnpWtqyxICuFmvOnxd7Kf1nS2NE5ATPIdKwVXIs4qdw3BOoFwv2_dXzP-06qtUoJ/pub?gid=0&single=true&output=tsv") {
            return [];
        }

        try {
            const requestUrl = new URL(SHEET_URL);
            requestUrl.searchParams.set("t", Date.now());

            const response = await fetch(requestUrl);
            if (!response.ok) {
                throw new Error("Failed to fetch sheet");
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
        } catch (error) {
            return [];
        }
    }

    function shuffleArray(array) {
        const arr = [...array];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    async function startGame() {
        $("#current-word").text("Завантаження...");
        $("#translation-input").prop("disabled", true);

        fullDictionary = await loadWordsFromSheet();
        $("#total-dict-count").text(fullDictionary.length);

        if (fullDictionary.length === 0) {
            $("#current-word").text("Слів не знайдено");
            $("#validation-error").text("Перевірте посилання на Google Таблицю");
            return;
        }

        currentTestSize = Math.min(TEST_SIZE, fullDictionary.length);
        currentIndex = 0;
        correctCount = 0;
        wrongCount = 0;
        cardStates = new Array(currentTestSize).fill(null);
        userAnswers = new Array(currentTestSize).fill("");
        testWords = shuffleArray(fullDictionary).slice(0, currentTestSize);

        $("#correct-count").text(correctCount);
        $("#wrong-count").text(wrongCount);
        $("#result-modal").fadeOut(200);
        showWord();
    }

    function showWord() {
        const currentWord = testWords[currentIndex];
        $("#current-word").text(currentWord.ua);
        $("#step-counter").text((currentIndex + 1) + "/" + currentTestSize);
        $("#validation-error").text("");
        $("#word-card").removeClass("card-correct card-wrong");

        if (cardStates[currentIndex] === null) {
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
    }

    $("#word-card").click(function () {
        if (testWords.length === 0 || cardStates[currentIndex] !== null) return;

        const answer = $("#translation-input").val().trim().toLowerCase().replace(/\s+/g, " ");
        if (answer === "") {
            $("#validation-error").text("Введіть переклад англійською!");
            return;
        }

        const englishRegex = /^[a-zA-Z\s-]+$/;
        if (!englishRegex.test(answer)) {
            $("#validation-error").text("Тільки англійські літери!");
            return;
        }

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

        setTimeout(function () {
            if (!cardStates.includes(null)) {
                showResults();
            } else if (currentIndex < currentTestSize - 1) {
                currentIndex++;
                showWord();
            }
        }, 900);
    });

    $("#translation-input").on("keydown", function (e) {
        if (e.key === "Enter") {
            $("#word-card").click();
        }
    });

    $("#next-btn").click(function () {
        if (currentIndex < currentTestSize - 1) {
            currentIndex++;
            showWord();
        }
    });

    $("#prev-btn").click(function () {
        if (currentIndex > 0) {
            currentIndex--;
            showWord();
        }
    });

    function showResults() {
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

        const $mistakesList = $("#mistakes-list");
        const $mistakesWrapper = $("#mistakes-wrapper");
        $mistakesList.empty();

        let hasMistakes = false;
        for (let i = 0; i < currentTestSize; i++) {
            if (cardStates[i] === false) {
                hasMistakes = true;
                $mistakesList.append(`
                    <div class="mistake-item">
                        <span class="mistake-ua">${testWords[i].ua}</span>
                        <span class="mistake-user">${userAnswers[i]}</span>
                        <span class="mistake-correct">&rarr; ${testWords[i].en}</span>
                    </div>
                `);
            }
        }

        if (hasMistakes) {
            $mistakesWrapper.show();
            $(".no-mistakes").remove();
        } else {
            $mistakesWrapper.hide();
            if ($(".no-mistakes").length === 0) {
                $("<div class='no-mistakes'>Жодної помилки! Ідеальний результат!</div>").insertBefore("#restart-btn");
            }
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
                $list.append(`
                    <div class="dict-row">
                        <span class="dict-en">${item.en}</span>
                        <span class="dict-ua">${item.ua}</span>
                    </div>
                `);
            }
        });
    }

    $("#open-dict-btn").click(function () {
        $("#dict-search").val("");
        renderDictionary();
        $("#dictionary-modal").css("display", "flex").hide().fadeIn(250);
    });

    $("#close-dict-btn").click(function () {
        $("#dictionary-modal").fadeOut(200);
    });

    $("#dict-search").on("input", function () {
        renderDictionary($(this).val());
    });

    $("#restart-btn").click(startGame);
    await startGame();
});

    $("#restart-btn").click(startGame);
    startGame();
});
