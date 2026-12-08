const API_HOST = "generativelanguage" + ".googleapis.com";
const STORAGE_API_KEY = "englishTrainerGeminiKey";
const STORAGE_MODEL_KEY = "englishTrainerGeminiModel";
const STORAGE_MODELS_CACHE_KEY = "englishTrainerGeminiModelsCache";
const STORAGE_SEEN_KEY = "englishTrainerSeenSentences";
const DEFAULT_MODEL = "gemini-3.5-flash-lite";
const GRAMMAR_BATCH_SIZE = 10;
const MAX_SEEN_HISTORY = 250;

const DEPRECATED_MODELS = new Set([
    "gemini-2.5-flash",
    "gemini-2.5-flash-lite",
    "gemini-2.0-flash",
    "gemini-2.0-flash-lite",
    "gemini-1.5-flash",
    "gemini-1.5-pro"
]);

const FALLBACK_MODELS = [
    { id: "gemini-3.5-flash-lite", label: "gemini-3.5-flash-lite (рекомендовано)" },
    { id: "gemini-3.8-flash", label: "gemini-3.8-flash" },
    { id: "gemini-4-hydrogen", label: "gemini-4-hydrogen" }
];

const CONTEXT_THEMES = [
    "software engineering", "healthcare", "environmental protection", "aviation",
    "modern architecture", "culinary arts", "international sports", "cinema production",
    "space exploration", "world history", "personal finance", "global logistics",
    "university life", "investigative journalism", "everyday travel", "robotics",
    "marine biology", "music festivals", "sustainable farming", "archaeology",
    "urban transport", "renewable energy", "cybersecurity", "literature"
];

const GRAMMAR_SECTIONS = {
    tenses: {
        title: "12 Часів (Active Voice)",
        topics: [
            { value: "all12", label: "Усі 12 часів (Мікс)" },
            { value: "presentGroup", label: "Група Present (4 часи)" },
            { value: "pastGroup", label: "Група Past (4 часи)" },
            { value: "futureGroup", label: "Група Future (4 часи)" },
            { value: "Present Simple vs Present Continuous", label: "Present Simple vs Present Continuous" },
            { value: "Past Simple vs Present Perfect", label: "Past Simple vs Present Perfect" },
            { value: "Past Simple vs Past Continuous vs Past Perfect", label: "Past Simple / Continuous / Perfect" },
            { value: "Present Simple", label: "Тільки Present Simple" },
            { value: "Present Continuous", label: "Тільки Present Continuous" },
            { value: "Present Perfect", label: "Тільки Present Perfect" },
            { value: "Present Perfect Continuous", label: "Тільки Present Perfect Continuous" },
            { value: "Past Simple", label: "Тільки Past Simple" },
            { value: "Past Continuous", label: "Тільки Past Continuous" },
            { value: "Past Perfect", label: "Тільки Past Perfect" },
            { value: "Past Perfect Continuous", label: "Тільки Past Perfect Continuous" },
            { value: "Future Simple", label: "Тільки Future Simple" },
            { value: "Future Continuous", label: "Тільки Future Continuous" },
            { value: "Future Perfect", label: "Тільки Future Perfect" },
            { value: "Future Perfect Continuous", label: "Тільки Future Perfect Continuous" }
        ]
    },
    passive: {
        title: "Пасивний стан (Passive Voice)",
        topics: [
            { value: "main8Passive", label: "8 основних часів Passive (Мікс)" },
            { value: "activeToPassive", label: "Перетворення Active -> Passive" },
            { value: "Present Simple Passive", label: "Present Simple Passive" },
            { value: "Present Continuous Passive", label: "Present Continuous Passive" },
            { value: "Present Perfect Passive", label: "Present Perfect Passive" },
            { value: "Past Simple Passive", label: "Past Simple Passive" },
            { value: "Past Continuous Passive", label: "Past Continuous Passive" },
            { value: "Past Perfect Passive", label: "Past Perfect Passive" },
            { value: "Future Simple Passive", label: "Future Simple Passive" },
            { value: "Future Perfect Passive", label: "Future Perfect Passive" },
            { value: "all12Passive", label: "Усі 12 форм Passive (з рідкісними)" }
        ]
    },
    conditionals: {
        title: "Умовні речення (Conditionals)",
        topics: [
            { value: "allConditionals", label: "Усі типи Conditionals (Мікс)" },
            { value: "Zero Conditional", label: "Zero Conditional" },
            { value: "First Conditional", label: "First Conditional" },
            { value: "Second Conditional", label: "Second Conditional" },
            { value: "Third Conditional", label: "Third Conditional" },
            { value: "Mixed Conditionals (3+2 and 2+3)", label: "Mixed Conditionals" }
        ]
    },
    articles: {
        title: "Артиклі (a / an / the / -)",
        topics: [
            { value: "allArticles", label: "Усі випадки артиклів (Мікс)" },
            { value: "aVsAn", label: "a vs an (звуки та винятки)" },
            { value: "indefiniteVsDefinite", label: "a / an vs the (конкретне й загальне)" },
            { value: "zeroArticle", label: "Нульовий артикль (-) vs the" },
            { value: "geographyArticles", label: "Географічні назви" },
            { value: "fixedExpressionsArticles", label: "Сталі вирази та заклади" }
        ]
    },
    modals: {
        title: "Модальні дієслова (Modals)",
        topics: [
            { value: "allModals", label: "Усі модальні дієслова (Мікс)" },
            { value: "obligationModals", label: "Обов'язок і заборона (must / have to / mustn't)" },
            { value: "abilityPermissionModals", label: "Здатність і дозвіл (can / could / be able to / may)" },
            { value: "adviceModals", label: "Поради й очікування (should / ought to / had better)" },
            { value: "deductionPresentModals", label: "Припущення зараз (must / might / can't + V1)" },
            { value: "pastModals", label: "Модальні в минулому (must / might / should have + V3)" }
        ]
    },
    phrasals: {
        title: "Фразові дієслова (Phrasal Verbs)",
        topics: [
            { value: "allPhrasals", label: "Популярні фразові дієслова (Мікс B1–B2)" },
            { value: "workTechPhrasals", label: "Робота, навчання та IT" },
            { value: "dailyPhrasals", label: "Повсякденне життя та звички" },
            { value: "travelSocialPhrasals", label: "Подорожі та спілкування" },
            { value: "sameVerbPhrasals", label: "Схожі дієслова (get / take / look / put / break)" }
        ]
    }
};

const CONTRACTION_REPLACEMENTS = [
    [/\bain't\b/g, "is not"],
    [/\bwon't\b/g, "will not"],
    [/\bcan't\b/g, "cannot"],
    [/\bdon't\b/g, "do not"],
    [/\bdoesn't\b/g, "does not"],
    [/\bdidn't\b/g, "did not"],
    [/\bisn't\b/g, "is not"],
    [/\baren't\b/g, "are not"],
    [/\bwasn't\b/g, "was not"],
    [/\bweren't\b/g, "were not"],
    [/\bhaven't\b/g, "have not"],
    [/\bhasn't\b/g, "has not"],
    [/\bhadn't\b/g, "had not"],
    [/\bwouldn't\b/g, "would not"],
    [/\bcouldn't\b/g, "could not"],
    [/\bshouldn't\b/g, "should not"],
    [/\bshan't\b/g, "shall not"],
    [/\bmustn't\b/g, "must not"],
    [/\bneedn't\b/g, "need not"],
    [/\bi'm\b/g, "i am"],
    [/([a-z])'re\b/g, "$1 are"],
    [/([a-z])'ve\b/g, "$1 have"],
    [/([a-z])'ll\b/g, "$1 will"],
    [/\b(i|you|he|she|we|they)'d better\b/g, "$1 had better"]
];

const ZERO_ARTICLE_ALIASES = new Set(["-", "–", "—", "no article", "zero", "zero article", "none", "nothing", "x"]);

$(document).ready(function () {
    let activeGrammarSection = "tenses";
    let grammarMode = "choice";
    let questions = [];
    let currentIndex = 0;
    let correctCount = 0;
    let wrongCount = 0;
    let questionStates = [];
    let userAnswers = [];
    let isLoading = false;

    function getApiKey() {
        return (localStorage.getItem(STORAGE_API_KEY) || "").trim();
    }

    function getSelectedModel() {
        const saved = localStorage.getItem(STORAGE_MODEL_KEY);
        if (!saved || DEPRECATED_MODELS.has(saved.toLowerCase())) {
            localStorage.setItem(STORAGE_MODEL_KEY, DEFAULT_MODEL);
            return DEFAULT_MODEL;
        }
        return saved;
    }

    function getThinkingLevelForModel(modelName) {
        const lowerName = String(modelName || "").toLowerCase();
        if (/(neon|argon|carbon|pro)/.test(lowerName)) {
            return "low";
        }
        return "minimal";
    }

    function buildGenerationConfig(thinkingLevel) {
        const config = {
            temperature: 0.95,
            responseMimeType: "application/json"
        };
        if (thinkingLevel) {
            config.thinkingConfig = {
                thinkingLevel: thinkingLevel
            };
        }
        return config;
    }

    function renderUsageStats(usageMetadata, modelName, appliedThinkingLevel) {
        if (!usageMetadata) {
            $("#grammar-usage-bar").addClass("hidden");
            return;
        }

        const inputTokens = Number(usageMetadata.promptTokenCount || 0);
        const outputTokens = Number(usageMetadata.candidatesTokenCount || 0);
        const thinkingTokens = Number(usageMetadata.thoughtsTokenCount || 0);
        const totalTokens = Number(usageMetadata.totalTokenCount || (inputTokens + outputTokens + thinkingTokens));
        const modeSuffix = appliedThinkingLevel ? " (" + appliedThinkingLevel + ")" : "";

        $("#usage-model-name").text(modelName + modeSuffix);
        $("#usage-total-tokens").text("Разом: " + totalTokens.toLocaleString("uk-UA") + " токенів");
        $("#usage-input-tokens").text(inputTokens.toLocaleString("uk-UA"));
        $("#usage-output-tokens").text(outputTokens.toLocaleString("uk-UA"));
        $("#usage-thinking-tokens").text(thinkingTokens.toLocaleString("uk-UA"));
        $("#grammar-usage-bar").removeClass("hidden");
    }

    function getCachedModels() {
        try {
            const raw = localStorage.getItem(STORAGE_MODELS_CACHE_KEY);
            const parsed = raw ? JSON.parse(raw) : null;
            if (Array.isArray(parsed) && parsed.length > 0) {
                return parsed;
            }
        } catch (error) {
            return FALLBACK_MODELS;
        }
        return FALLBACK_MODELS;
    }

    function isSupportedTextModel(model) {
        if (!model || !model.name || !Array.isArray(model.supportedGenerationMethods)) {
            return false;
        }
        if (!model.supportedGenerationMethods.includes("generateContent")) {
            return false;
        }

        const modelId = model.name.replace(/^models\//, "");
        const lowerId = modelId.toLowerCase();

        if (!lowerId.startsWith("gemini-")) {
            return false;
        }
        if (DEPRECATED_MODELS.has(lowerId)) {
            return false;
        }
        if (/gemini-(1\.|2\.0|2\.5)/.test(lowerId)) {
            return false;
        }
        if (/(embedding|imagen|veo|tts|audio|image|vision|robotics|computer-use|deep-research|live|aqa|carbon|ultra)/.test(lowerId)) {
            return false;
        }

        return true;
    }

    function getModelPriority(modelId) {
        const lowerId = modelId.toLowerCase();
        if (lowerId === DEFAULT_MODEL) return 0;
        if (lowerId.includes("hydrogen")) return 1;
        if (lowerId.includes("flash-lite")) return 2;
        if (lowerId.includes("flash")) return 3;
        return 4;
    }

    function populateModelSelect(modelList, preferredId) {
        const $select = $("#model-select");
        const targetId = preferredId || getSelectedModel();
        $select.empty();

        modelList.forEach(item => {
            $select.append($("<option>").val(item.id).text(item.label));
        });

        const hasTarget = modelList.some(item => item.id === targetId);
        if (hasTarget) {
            $select.val(targetId);
        } else if (modelList.length > 0) {
            $select.val(modelList[0].id);
        }
    }

    async function loadAvailableModels(isSilent) {
        const enteredKey = ($("#api-key-input").val() || "").trim() || getApiKey();
        if (!enteredKey) {
            if (!isSilent) {
                $("#settings-status").text("Спочатку введіть API-ключ");
            }
            return;
        }

        const $refreshBtn = $("#refresh-models-btn");
        $refreshBtn.prop("disabled", true).text("Оновлення...");

        try {
            const modelsEndpoint = ["https:", "", API_HOST, "v1beta", "models"].join("/") + "?pageSize=100";
            const response = await fetch(modelsEndpoint, {
                method: "GET",
                headers: {
                    "x-goog-api-key": enteredKey
                }
            });

            const rawText = await response.text();
            const payload = JSON.parse(rawText);

            if (!response.ok) {
                const message = payload && payload.error && payload.error.message
                    ? payload.error.message
                    : "Помилка завантаження моделей (" + response.status + ")";
                throw new Error(message);
            }

            const rawModels = Array.isArray(payload.models) ? payload.models : [];
            const filtered = rawModels
                .filter(isSupportedTextModel)
                .map(model => {
                    const id = model.name.replace(/^models\//, "");
                    const displayLabel = id === DEFAULT_MODEL ? id + " (рекомендовано)" : id;
                    return { id: id, label: displayLabel };
                })
                .sort((a, b) => {
                    const diff = getModelPriority(a.id) - getModelPriority(b.id);
                    return diff !== 0 ? diff : a.id.localeCompare(b.id);
                });

            if (filtered.length === 0) {
                populateModelSelect(FALLBACK_MODELS, getSelectedModel());
                if (!isSilent) {
                    $("#settings-status").text("Актуальні моделі не знайдені, показано базовий список");
                }
                return;
            }

            localStorage.setItem(STORAGE_MODELS_CACHE_KEY, JSON.stringify(filtered));
            const currentSelection = $("#model-select").val() || getSelectedModel();
            populateModelSelect(filtered, currentSelection);

            if (!isSilent) {
                $("#settings-status").text("Знайдено доступних моделей: " + filtered.length);
            }
        } catch (error) {
            if (!isSilent) {
                $("#settings-status").text("Не вдалося оновити список: " + error.message);
            }
        } finally {
            $refreshBtn.prop("disabled", false).text("Оновити з API");
        }
    }

    function getSeenSentences() {
        try {
            const raw = localStorage.getItem(STORAGE_SEEN_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            return [];
        }
    }

    function saveSeenSentences(list) {
        const trimmed = list.slice(-MAX_SEEN_HISTORY);
        localStorage.setItem(STORAGE_SEEN_KEY, JSON.stringify(trimmed));
        $("#seen-sentences-count").text(trimmed.length);
    }

    function normalizeSignature(text) {
        return String(text || "")
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, "")
            .replace(/\s+/g, " ")
            .trim();
    }

    function normalizeGrammarAnswer(text) {
        let normalized = String(text || "")
            .replace(/[’`]/g, "'")
            .trim()
            .toLowerCase()
            .replace(/\s+/g, " ");

        if (activeGrammarSection === "articles" && ZERO_ARTICLE_ALIASES.has(normalized)) {
            return "-";
        }

        for (const [pattern, replacement] of CONTRACTION_REPLACEMENTS) {
            normalized = normalized.replace(pattern, replacement);
        }

        return normalized.replace(/\s+/g, " ").trim();
    }

    function shuffleList(items) {
        const arr = [...items];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function pickRandomThemes(count) {
        return shuffleList(CONTEXT_THEMES).slice(0, count).join(", ");
    }

    function updateApiVisibility() {
        const hasKey = Boolean(getApiKey());
        $("#grammar-api-notice").toggleClass("hidden", hasKey);
        $("#grammar-workspace").toggleClass("hidden", !hasKey);
    }

    function populateTopics(sectionKey) {
        const config = GRAMMAR_SECTIONS[sectionKey];
        if (!config) return;

        $("#grammar-section-title").text(config.title);
        const $select =$("#grammar-topic-select");
        $select.empty();

        config.topics.forEach(topic => {
            $select.append($("<option>").val(topic.value).text(topic.label));
        });
    }

    function buildTopicInstruction(sectionKey, topicValue) {
        if (sectionKey === "tenses") {
            if (topicValue === "all12") {
                return "Cover a balanced mix across all 12 English Active Voice tenses (Present, Past, Future in Simple, Continuous, Perfect, Perfect Continuous). Include affirmative, negative, and question forms.";
            }
            if (topicValue === "presentGroup") {
                return "Mix the 4 Present Active tenses: Present Simple, Present Continuous, Present Perfect, Present Perfect Continuous.";
            }
            if (topicValue === "pastGroup") {
                return "Mix the 4 Past Active tenses: Past Simple, Past Continuous, Past Perfect, Past Perfect Continuous.";
            }
            if (topicValue === "futureGroup") {
                return "Mix the 4 Future Active tenses: Future Simple, Future Continuous, Future Perfect, Future Perfect Continuous.";
            }
            return "Focus strictly on " + topicValue + " in Active Voice. Include affirmative, negative, and question sentences.";
        }

        if (sectionKey === "passive") {
            if (topicValue === "main8Passive") {
                return "Cover a balanced mix across the 8 standard English Passive Voice tenses (Present/Past/Future Simple, Present/Past Continuous, Present/Past/Future Perfect).";
            }
            if (topicValue === "all12Passive") {
                return "Cover all 12 English Passive Voice forms including rare ones like Future Continuous Passive and Perfect Continuous Passive.";
            }
            if (topicValue === "activeToPassive") {
                return "Create Active-to-Passive transformation tasks. Format each sentence as: 'Active: [active sentence] -> Passive: [passive sentence with ___ where the passive verb phrase belongs]'.";
            }
            return "Focus strictly on " + topicValue + ".";
        }

        if (sectionKey === "conditionals") {
            if (topicValue === "allConditionals") {
                return "Cover a balanced mix of Zero, First, Second, Third, and Mixed Conditionals.";
            }
            return "Focus strictly on " + topicValue + ".";
        }

        if (sectionKey === "articles") {
            if (topicValue === "allArticles") {
                return "Cover a balanced mix of English articles: 'a', 'an', 'the', and zero article ('-'), including general vs specific nouns, professions, superlatives, geography, and fixed expressions.";
            }
            if (topicValue === "aVsAn") {
                return "Focus on phonetic distinctions between 'a' and 'an' (including tricky cases like 'a university', 'an hour', 'an honest', 'a European', 'an MBA') mixed with clear 'the' or '-' cases.";
            }
            if (topicValue === "indefiniteVsDefinite") {
                return "Focus on the contrast between indefinite articles ('a' / 'an') and the definite article ('the') depending on context.";
            }
            if (topicValue === "zeroArticle") {
                return "Focus on when to use zero article ('-') versus 'the' (generalizations, abstract nouns, uncountable nouns, meals, sports, languages vs specific references).";
            }
            if (topicValue === "geographyArticles") {
                return "Focus on English articles with geographical names: countries, plural country names, rivers, seas, oceans, lakes, mountains, mountain ranges, deserts, and cities.";
            }
            return "Focus on fixed expressions and institutions with or without 'the' (at work, in hospital, go to school vs the school, play the piano, by bus, in the morning, at night).";
        }

        if (sectionKey === "modals") {
            if (topicValue === "allModals") {
                return "Cover a balanced mix of English modal verbs: obligation (must, have to, mustn't, don't have to), ability/permission (can, could, be able to, may), advice (should, ought to, had better), and deduction/past modals (must/might/can't/should have + V3).";
            }
            if (topicValue === "obligationModals") {
                return "Focus on obligation, necessity, and prohibition: must, have to, had to, mustn't, don't have to, needn't.";
            }
            if (topicValue === "abilityPermissionModals") {
                return "Focus on ability, possibility, and polite permission: can, could, was able to, will be able to, may, might.";
            }
            if (topicValue === "adviceModals") {
                return "Focus on advice, warnings, and expectations: should, shouldn't, ought to, had better, had better not.";
            }
            if (topicValue === "deductionPresentModals") {
                return "Focus on logical deduction in the present: must + V1, can't + V1, might/may/could + V1 (and continuous forms like must be working).";
            }
            return "Focus on past modals (Perfect Modals): must have + V3, can't have + V3, might/could have + V3, should/shouldn't have + V3, needn't have + V3.";
        }

        if (topicValue === "allPhrasals") {
            return "Cover a diverse B1-B2 mix of high-frequency English phrasal verbs in natural sentences (e.g. figure out, put off, call off, give up, run out of, look forward to, turn down, set up, look into, come across, put up with, carry out, break down, get along with).";
        }
        if (topicValue === "workTechPhrasals") {
            return "Focus on phrasal verbs commonly used in work, study, and IT/tech contexts (e.g. set up, figure out, back up, carry out, look into, roll out, log in, shut down, catch up on, hand in).";
        }
        if (topicValue === "dailyPhrasals") {
            return "Focus on everyday life and habits phrasal verbs (e.g. give up, run out of, put off, turn down, clean up, work out, wake up, throw away, take up, cut down on).";
        }
        if (topicValue === "travelSocialPhrasals") {
            return "Focus on travel and social communication phrasal verbs (e.g. check in, take off, see off, get along with, catch up with, show up, hang out, drop by, break up, make up).";
        }
        return "Focus on easily confused phrasal verbs sharing the same base verb (get, take, look, put, break, turn) with different particles.";
    }

    function buildPrompt(sectionKey, topicValue, seenList) {
        const topicInstruction = buildTopicInstruction(sectionKey, topicValue);
        const themes = pickRandomThemes(6);
        const avoidList = seenList.slice(-40);
        const avoidText = avoidList.length > 0
            ? "Do NOT repeat or paraphrase any of these previously used sentences:\n- " + avoidList.join("\n- ")
            : "Make every sentence completely original and varied.";

        let itemRules = [];

        if (sectionKey === "articles") {
            itemRules = [
                "1. 'sentence': a clear English sentence with exactly ONE blank written as ___ where an article (or zero article) belongs. Do NOT put the answer or any article hint in parentheses. Ensure the sentence has only ONE unambiguous best answer.",
                "2. 'answer': strictly one of: 'a', 'an', 'the', or '-' (use '-' for zero article / no article).",
                "3. 'options': always the array ['a', 'an', 'the', '-'].",
                "4. 'tag': short English label of the article rule (e.g. 'Definite Article (the)', 'Zero Article (-)', 'Indefinite Article (an)').",
                "5. 'translation': natural Ukrainian translation of the completed sentence.",
                "6. 'explanation': concise 1-2 sentence explanation in Ukrainian of why this article (or no article) is required."
            ];
        } else if (sectionKey === "modals") {
            itemRules = [
                "1. 'sentence': an English sentence with exactly ONE blank written as ___ where the modal verb phrase belongs. Right after ___, add a brief Ukrainian meaning cue and the base verb in parentheses WITHOUT revealing the modal itself, e.g. 'You ___ (заборонено / park) near the emergency exit.' or 'She ___ (напевно / forget) her keys at home.'",
                "2. 'answer': the exact single best English modal verb phrase (including the main verb in the right form, e.g. 'mustn't park', 'must have forgotten', 'don't have to pay').",
                "3. 'options': an array of exactly 4 distinct English modal verb phrases including the exact 'answer' and 3 plausible distractors with different modals or verb forms.",
                "4. 'tag': short English grammar tag (e.g. 'Prohibition (mustn\\'t)', 'Past Deduction', 'Advice (had better)').",
                "5. 'translation': natural Ukrainian translation of the completed sentence.",
                "6. 'explanation': concise 1-2 sentence explanation in Ukrainian of why this modal verb and form are required."
            ];
        } else if (sectionKey === "phrasals") {
            itemRules = [
                "1. 'sentence': an English sentence with exactly ONE blank written as ___ where the phrasal verb belongs, followed immediately by a short Ukrainian meaning hint in parentheses (e.g. 'They decided to ___ (скасувати) the conference due to the storm.').",
                "2. 'answer': the exact English phrasal verb conjugated in the tense/form required by the sentence (e.g. 'call off', 'gave up', 'ran out of').",
                "3. 'options': an array of exactly 4 distinct English phrasal verbs in the same grammatical form, including the exact 'answer' and 3 plausible distractors.",
                "4. 'tag': the base infinitive form of the phrasal verb (e.g. 'call off', 'give up', 'run out of').",
                "5. 'translation': natural Ukrainian translation of the completed sentence.",
                "6. 'explanation': concise 1-2 sentence explanation in Ukrainian explaining the meaning of this phrasal verb and why the distractors do not fit."
            ];
        } else {
            itemRules = [
                "1. 'sentence': an English sentence with exactly ONE blank written as ___ and the base verb (plus 'not' or adverb if needed) in parentheses right after the blank, e.g. 'By tomorrow, they ___ (finish) the audit.' For questions, include the subject inside parentheses if needed, e.g. '___ (you / ever / visit) Lisbon?'.",
                "2. 'answer': the exact single best English verb phrase that fills the blank.",
                "3. 'options': an array of exactly 4 distinct English verb forms including the exact 'answer' and 3 plausible grammar distractors from other tenses or structures.",
                "4. 'tag': the short name of the grammar tense or conditional type in English (e.g. 'Past Perfect', 'Present Continuous Passive', 'Second Conditional').",
                "5. 'translation': natural Ukrainian translation of the completed sentence.",
                "6. 'explanation': concise 1-2 sentence explanation in Ukrainian of why this exact form is required."
            ];
        }

        return [
            "You are an expert English grammar teacher for Ukrainian-speaking students.",
            "Generate exactly 12 unique fill-in-the-blank grammar exercises. " + topicInstruction,
            "Use diverse, natural, modern contexts drawn from these domains: " + themes + ".",
            "Requirements for every item:",
            ...itemRules,
            avoidText,
            "Return ONLY a valid JSON array of 12 objects with keys: sentence, answer, options, tag, translation, explanation."
        ].join("\n");
    }

    function parseGeminiJson(rawText) {
        const cleaned = rawText
            .replace(/^```json\s*/i, "")
            .replace(/^```\s*/i, "")
            .replace(/\s*```$/i, "")
            .trim();

        let parsed = null;
        try {
            parsed = JSON.parse(cleaned);
        } catch (error) {
            const startIndex = cleaned.indexOf("[");
            const endIndex = cleaned.lastIndexOf("]");
            if (startIndex !== -1 && endIndex > startIndex) {
                parsed = JSON.parse(cleaned.slice(startIndex, endIndex + 1));
            } else {
                throw error;
            }
        }

        if (!Array.isArray(parsed)) {
            throw new Error("Некоректний формат відповіді від Gemini");
        }
        return parsed;
    }

    async function sendGenerateRequest(endpoint, apiKey, promptText, thinkingLevel) {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": apiKey
            },
            body: JSON.stringify({
                contents: [{
                    role: "user",
                    parts: [{ text: promptText }]
                }],
                generationConfig: buildGenerationConfig(thinkingLevel)
            })
        });

        const rawResponseText = await response.text();
        let payload = null;

        try {
            payload = JSON.parse(rawResponseText);
        } catch (parseError) {
            const titleMatch = rawResponseText.match(/<title[^>]*>([^<]+)<\/title>/i);
            const plainSnippet = rawResponseText
                .replace(/<[^>]+>/g, " ")
                .replace(/\s+/g, " ")
                .trim()
                .slice(0, 120);
            const reason = titleMatch ? titleMatch[1].trim() : plainSnippet;
            throw new Error("HTTP " + response.status + " [" + (response.url || endpoint) + "]: " + (reason || "Отримано HTML замість JSON"));
        }

        return { response: response, payload: payload };
    }

    async function fetchGrammarBatch() {
        const apiKey = getApiKey();
        if (!apiKey) {
            updateApiVisibility();
            return;
        }

        if (isLoading) return;
        isLoading = true;

        const modelName = getSelectedModel();
        const topicValue = $("#grammar-topic-select").val();
        const seenList = getSeenSentences();
        const seenSet = new Set(seenList.map(normalizeSignature));

        $("#generate-grammar-btn").prop("disabled", true).text("Генерація...");
        $("#grammar-error").text("");
        $("#grammar-feedback").addClass("hidden");
        $("#grammar-tag").addClass("hidden");
        $("#grammar-sentence").text("Gemini генерує нові унікальні речення...");
        $("#grammar-hint").text("Зачекайте кілька секунд");
        $("#grammar-choice-wrapper").empty();
        $("#grammar-input").val("").prop("disabled", true);
        $("#grammar-check-btn").prop("disabled", true);

        try {
            const endpoint = ["https:", "", API_HOST, "v1beta", "models", encodeURIComponent(modelName) + ":generateContent"].join("/");
            const promptText = buildPrompt(activeGrammarSection, topicValue, seenList);
            let appliedThinkingLevel = getThinkingLevelForModel(modelName);
            let result = await sendGenerateRequest(endpoint, apiKey, promptText, appliedThinkingLevel);

            if (!result.response.ok && result.response.status === 400) {
                const errMsg = result.payload && result.payload.error && result.payload.error.message
                    ? result.payload.error.message.toLowerCase()
                    : "";

                if (errMsg.includes("thinking")) {
                    if (appliedThinkingLevel === "minimal") {
                        appliedThinkingLevel = "low";
                        result = await sendGenerateRequest(endpoint, apiKey, promptText, appliedThinkingLevel);
                    }
                    if (!result.response.ok && result.response.status === 400) {
                        appliedThinkingLevel = null;
                        result = await sendGenerateRequest(endpoint, apiKey, promptText, null);
                    }
                }
            }

            const response = result.response;
            const payload = result.payload;

            if (!response.ok) {
                const apiMessage = payload && payload.error && payload.error.message
                    ? payload.error.message
                    : "Помилка запиту до Gemini API (" + response.status + ")";
                throw new Error(apiMessage);
            }

            renderUsageStats(payload.usageMetadata, modelName, appliedThinkingLevel);

            const textPart = payload &&
                payload.candidates &&
                payload.candidates[0] &&
                payload.candidates[0].content &&
                payload.candidates[0].content.parts &&
                payload.candidates[0].content.parts[0] &&
                payload.candidates[0].content.parts[0].text;

            if (!textPart) {
                throw new Error("Порожня відповідь від Gemini API");
            }

            const rawItems = parseGeminiJson(textPart);
            const freshQuestions = [];
            const newSeenEntries = [...seenList];

            for (const item of rawItems) {
                if (!item || !item.sentence || !item.answer || !Array.isArray(item.options)) {
                    continue;
                }

                const signature = normalizeSignature(item.sentence);
                if (!signature || seenSet.has(signature)) {
                    continue;
                }

                const rawAnswer = String(item.answer).trim();
                const cleanAnswer = activeGrammarSection === "articles" && ZERO_ARTICLE_ALIASES.has(rawAnswer.toLowerCase())
                    ? "-"
                    : rawAnswer;

                let finalOptions;
                if (activeGrammarSection === "articles") {
                    finalOptions = ["a", "an", "the", "-"];
                } else {
                    const optionSet = new Set(item.options.map(opt => String(opt).trim()).filter(Boolean));
                    optionSet.add(cleanAnswer);
                    finalOptions = shuffleList(Array.from(optionSet)).slice(0, 4);
                    if (!finalOptions.includes(cleanAnswer)) {
                        finalOptions[0] = cleanAnswer;
                    }
                    finalOptions = shuffleList(finalOptions);
                }

                seenSet.add(signature);
                newSeenEntries.push(String(item.sentence).trim());

                freshQuestions.push({
                    sentence: String(item.sentence).trim(),
                    answer: cleanAnswer,
                    options: finalOptions,
                    tag: String(item.tag || "").trim(),
                    translation: String(item.translation || "").trim(),
                    explanation: String(item.explanation || "").trim()
                });

                if (freshQuestions.length === GRAMMAR_BATCH_SIZE) {
                    break;
                }
            }

            if (freshQuestions.length === 0) {
                throw new Error("Не вдалося отримати нові унікальні речення. Спробуйте ще раз.");
            }

            saveSeenSentences(newSeenEntries);

            questions = freshQuestions;
            currentIndex = 0;
            correctCount = 0;
            wrongCount = 0;
            questionStates = new Array(questions.length).fill(null);
            userAnswers = new Array(questions.length).fill("");

            $("#grammar-correct-count").text(0);
            $("#grammar-wrong-count").text(0);
            $("#grammar-result-modal").fadeOut(200);
            renderCurrentQuestion();
        } catch (error) {
            $("#grammar-sentence").text("Не вдалося завантажити завдання");
            $("#grammar-hint").text("Перевірте API-ключ або спробуйте ще раз");
            $("#grammar-error").text(error.message);
        } finally {
            isLoading = false;
            $("#generate-grammar-btn").prop("disabled", false).text("Нові речення");
        }
    }

    function updateGrammarModeUI() {
        $("#grammar-choice-wrapper").toggleClass("hidden", grammarMode !== "choice");
        $("#grammar-typing-wrapper").toggleClass("hidden", grammarMode !== "typing");

        const placeholder = activeGrammarSection === "articles"
            ? "Впишіть a, an, the або - (без артикля)..."
            : "Впишіть пропущену форму...";
        $("#grammar-input").attr("placeholder", placeholder);
    }

    function renderCurrentQuestion() {
        updateGrammarModeUI();
        $("#grammar-error").text("");
        $("#grammar-card").removeClass("card-correct card-wrong");

        if (questions.length === 0) {
            $("#grammar-tag").addClass("hidden");
            $("#grammar-sentence").text("Натисніть «Нові речення», щоб почати тренування");
            $("#grammar-hint").text("Завдання генеруються індивідуально без повторів");
            $("#grammar-step-counter").text("0/0");
            $("#grammar-choice-wrapper").empty();
            $("#grammar-feedback").addClass("hidden");
            $("#grammar-input").val("").prop("disabled", true);
            $("#grammar-check-btn").prop("disabled", true);
            return;
        }

        const item = questions[currentIndex];
        const state = questionStates[currentIndex];
        const answered = state !== null;

        $("#grammar-sentence").text(item.sentence);
        $("#grammar-step-counter").text((currentIndex + 1) + "/" + questions.length);

        if (answered && item.tag) {
            $("#grammar-tag").text(item.tag).removeClass("hidden");
        } else {
            $("#grammar-tag").addClass("hidden");
        }

        if (grammarMode === "choice") {
            $("#grammar-hint").text(activeGrammarSection === "articles"
                ? "Оберіть артикль (або «-», якщо артикль не потрібен)"
                : "Оберіть правильний варіант для пропуску");
            renderGrammarChoices(item, answered);
        } else {
            $("#grammar-hint").text(activeGrammarSection === "articles"
                ? "Впишіть a, an, the або - і натисніть Enter"
                : "Впишіть пропущену форму і натисніть Enter");
            if (answered) {
                $("#grammar-input").val(userAnswers[currentIndex]).prop("disabled", true);
                $("#grammar-check-btn").prop("disabled", true);
            } else {
                $("#grammar-input").val("").prop("disabled", false).focus();
                $("#grammar-check-btn").prop("disabled", false);
            }
        }

        if (answered) {
            $("#grammar-card").addClass(state ? "card-correct" : "card-wrong");
            showFeedback(item, state);
        } else {
            $("#grammar-feedback").addClass("hidden");
        }
    }

    function renderGrammarChoices(item, answered) {
        const $wrapper = $("#grammar-choice-wrapper");
        $wrapper.empty();

        const selected = userAnswers[currentIndex];
        const normalizedCorrect = normalizeGrammarAnswer(item.answer);

        item.options.forEach(option => {
            const labelText = activeGrammarSection === "articles" && option === "-"
                ? "- (без артикля)"
                : option;
            const $btn = $("<button>").addClass("choice-btn").text(labelText);

            if (answered) {
                $btn.prop("disabled", true);
                if (normalizeGrammarAnswer(option) === normalizedCorrect) {
                    $btn.addClass("choice-correct");
                } else if (option === selected) {
                    $btn.addClass("choice-wrong");
                }
            } else {
                $btn.on("click", function () {
                    submitGrammarAnswer(option);
                });
            }

            $wrapper.append($btn);
        });
    }

    function showFeedback(item, isCorrect) {
        const $box = $("#grammar-feedback");
        $box.removeClass("hidden feedback-correct feedback-wrong");
        $box.addClass(isCorrect ? "feedback-correct" : "feedback-wrong");

        const displayAnswer = activeGrammarSection === "articles" && item.answer === "-"
            ? "- (без артикля)"
            : item.answer;

        const statusText = isCorrect
            ? "Вірно! (" + displayAnswer + ")"
            : "Правильна відповідь: " + displayAnswer;

        $("#grammar-feedback-status").text(statusText);
        $("#grammar-feedback-translation").text(item.translation ? "Переклад: " + item.translation : "");
        $("#grammar-feedback-explanation").text(item.explanation);
    }

    function submitGrammarAnswer(rawAnswer) {
        if (questions.length === 0 || questionStates[currentIndex] !== null) return;

        const cleanedInput = String(rawAnswer || "").trim();
        if (!cleanedInput) {
            $("#grammar-error").text("Введіть вашу відповідь!");
            return;
        }

        const item = questions[currentIndex];
        const isCorrect = normalizeGrammarAnswer(cleanedInput) === normalizeGrammarAnswer(item.answer);

        userAnswers[currentIndex] = cleanedInput;
        questionStates[currentIndex] = isCorrect;
if (window.TrainerAnalytics) {
    window.TrainerAnalytics.recordAnswer({ category: "grammar", isCorrect: isCorrect });
}

        if (isCorrect) {
            correctCount++;
            $("#grammar-correct-count").text(correctCount);
        } else {
            wrongCount++;
            $("#grammar-wrong-count").text(wrongCount);
        }

        renderCurrentQuestion();

        if (!questionStates.includes(null)) {
            setTimeout(showGrammarResults, 1200);
        }
    }

    function showGrammarResults() {
        const total = questions.length;
        const percentage = Math.round((correctCount / total) * 100);
        $("#grammar-modal-score").text("Вірно: " + correctCount + " з " + total + " (" + percentage + "%)");

        if (percentage >= 85) {
            $("#grammar-modal-level").text("Відмінне володіння темою!").css("color", "#10b981");
        } else if (percentage >= 65) {
            $("#grammar-modal-level").text("Добрий результат!").css("color", "#3b82f6");
        } else if (percentage >= 45) {
            $("#grammar-modal-level").text("Непогано, але варто переглянути теорію").css("color", "#f59e0b");
        } else {
            $("#grammar-modal-level").text("Рекомендуємо повторити правила у вкладці «Теорія»").css("color", "#ef4444");
        }

        const $list = $("#grammar-mistakes-list");
        const $wrapper = $("#grammar-mistakes-wrapper");
        $list.empty();
        $("#grammar-result-modal .no-mistakes").remove();

        let hasMistakes = false;
        for (let i = 0; i < total; i++) {
            if (questionStates[i] === false) {
                hasMistakes = true;
                const q = questions[i];
                const $row = $("<div>").addClass("mistake-item");
                $row.append($("<span>").addClass("mistake-ua").text(q.sentence));
                $row.append($("<span>").addClass("mistake-user").text(userAnswers[i]));
                $row.append($("<span>").addClass("mistake-correct").text("-> " + q.answer));
                if (q.explanation) {
                    $row.append($("<span>").addClass("mistake-note").text(q.explanation));
                }
                $list.append($row);
            }
        }

        if (hasMistakes) {
            $wrapper.show();
        } else {
            $wrapper.hide();
            $("<div class='no-mistakes'>Жодної помилки в цьому раунді!</div>").insertBefore("#grammar-restart-btn");
        }

        $("#grammar-result-modal").css("display", "flex").hide().fadeIn(300);
    }

    function openSettingsModal() {
        $("#api-key-input").val(getApiKey());
        populateModelSelect(getCachedModels(), getSelectedModel());
        $("#seen-sentences-count").text(getSeenSentences().length);
        $("#settings-status").text("");
        $("#settings-modal").css("display", "flex").hide().fadeIn(200);

        if (getApiKey()) {
            loadAvailableModels(true);
        }
    }

    $(document).on("mainSectionChanged", function (event, sectionName) {
        if (!GRAMMAR_SECTIONS[sectionName]) return;

        const sectionChanged = activeGrammarSection !== sectionName;
        activeGrammarSection = sectionName;

        if (sectionChanged || $("#grammar-topic-select").children().length === 0) {
            populateTopics(sectionName);
            questions = [];
            currentIndex = 0;
            correctCount = 0;
            wrongCount = 0;
            questionStates = [];
            userAnswers = [];
            $("#grammar-correct-count").text(0);
            $("#grammar-wrong-count").text(0);
        }

        updateApiVisibility();
        if (getApiKey() && questions.length === 0) {
            fetchGrammarBatch();
        } else {
            renderCurrentQuestion();
        }
    });

    $("#grammar-topic-select").on("change", function () {
        if (getApiKey()) {
            fetchGrammarBatch();
        }
    });

    $(".grammar-mode-btn").click(function () {
        const selectedMode = $(this).data("grammar-mode");
        if (selectedMode === grammarMode) return;

        grammarMode = selectedMode;
        $(".grammar-mode-btn").removeClass("active");
        $(this).addClass("active");
        renderCurrentQuestion();
    });

    $("#generate-grammar-btn").click(function () {
        fetchGrammarBatch();
    });

    $("#grammar-check-btn").click(function () {
        submitGrammarAnswer($("#grammar-input").val());
    });

    $("#grammar-input").on("keydown", function (e) {
        if (e.key === "Enter") {
            submitGrammarAnswer($("#grammar-input").val());
        }
    });

    $("#grammar-next-btn").click(function () {
        if (currentIndex < questions.length - 1) {
            currentIndex++;
            renderCurrentQuestion();
        }
    });

    $("#grammar-prev-btn").click(function () {
        if (currentIndex > 0) {
            currentIndex--;
            renderCurrentQuestion();
        }
    });

    $("#grammar-restart-btn").click(function () {
        fetchGrammarBatch();
    });

    $("#grammar-close-result-btn").click(function () {
        $("#grammar-result-modal").fadeOut(200);
    });

    $("#open-settings-btn, #open-settings-inline-btn").click(openSettingsModal);

    $("#refresh-models-btn").click(function () {
        loadAvailableModels(false);
    });

    $("#close-settings-btn").click(function () {
        $("#settings-modal").fadeOut(200);
    });

    $("#save-settings-btn").click(function () {
        const enteredKey = $("#api-key-input").val().trim();
        const selectedModel = $("#model-select").val() || DEFAULT_MODEL;

        if (enteredKey) {
            localStorage.setItem(STORAGE_API_KEY, enteredKey);
        } else {
            localStorage.removeItem(STORAGE_API_KEY);
        }
        localStorage.setItem(STORAGE_MODEL_KEY, selectedModel);

        $("#settings-status").text("Збережено!");
        updateApiVisibility();

        setTimeout(function () {
            $("#settings-modal").fadeOut(200);
            if (enteredKey && !$("#section-grammar").hasClass("hidden") && questions.length === 0) {
                fetchGrammarBatch();
            }
        }, 500);
    });

    $("#clear-history-btn").click(function () {
        localStorage.removeItem(STORAGE_SEEN_KEY);
        $("#seen-sentences-count").text(0);
        $("#settings-status").text("Історію пройдених речень очищено");
    });

    populateModelSelect(getCachedModels(), getSelectedModel());
    populateTopics(activeGrammarSection);
    updateApiVisibility();
});
