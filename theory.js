const THEORY_DATA = {
    tenses: {
        summary: "Кожна з трьох часових груп (Present, Past, Future) має 4 аспекти: Simple (факт/регулярність), Continuous (процес у момент), Perfect (результат до моменту) та Perfect Continuous (тривалість до моменту).",
        headers: ["Час", "Формула (+ / - / ?)", "Коли використовується", "Приклад і маркери"],
        rows: [
            {
                name: "Present Simple",
                formula: "+ S + V1(s/es)\n- S + do/does not + V1\n? Do/Does + S + V1?",
                usage: "Факти, звички, регулярні дії, розклади.",
                example: "She works every day.",
                markers: "always, usually, often, every day, rarely"
            },
            {
                name: "Present Continuous",
                formula: "+ S + am/is/are + V-ing\n- S + am/is/are not + V-ing\n? Am/Is/Are + S + V-ing?",
                usage: "Дія прямо зараз, тимчасові ситуації, чіткі плани на найближче майбутнє.",
                example: "They are testing the app right now.",
                markers: "now, at the moment, currently, Look!"
            },
            {
                name: "Present Perfect",
                formula: "+ S + have/has + V3\n- S + have/has not + V3\n? Have/Has + S + V3?",
                usage: "Досвід без точного часу, результат у теперішньому, дія, що триває досі.",
                example: "I have already finished the task.",
                markers: "already, yet, just, ever, never, since, for"
            },
            {
                name: "Present Perfect Continuous",
                formula: "+ S + have/has been + V-ing\n- S + have/has not been + V-ing\n? Have/Has + S + been + V-ing?",
                usage: "Дія почалася в минулому і триває досі (акцент на тривалості).",
                example: "He has been coding for three hours.",
                markers: "for, since, all morning, how long"
            },
            {
                name: "Past Simple",
                formula: "+ S + V2 (Ved)\n- S + did not + V1\n? Did + S + V1?",
                usage: "Завершена дія у конкретний момент минулого, послідовність подій.",
                example: "We visited Kyiv last year.",
                markers: "yesterday, ago, last week, in 2022"
            },
            {
                name: "Past Continuous",
                formula: "+ S + was/were + V-ing\n- S + was/were not + V-ing\n? Was/Were + S + V-ing?",
                usage: "Процес у конкретний момент минулого або фонова дія, яку перервала інша.",
                example: "I was reading when the phone rang.",
                markers: "at 5 pm yesterday, while, when, all day"
            },
            {
                name: "Past Perfect",
                formula: "+ S + had + V3\n- S + had not + V3\n? Had + S + V3?",
                usage: "Дія, яка завершилася раніше за іншу подію в минулому.",
                example: "The train had left before we arrived.",
                markers: "by the time, before, after, already (у минулому)"
            },
            {
                name: "Past Perfect Continuous",
                formula: "+ S + had been + V-ing\n- S + had not been + V-ing\n? Had + S + been + V-ing?",
                usage: "Тривалий процес, що відбувався до певного моменту в минулому.",
                example: "They had been waiting for an hour before he came.",
                markers: "for, since, before, until (у минулому)"
            },
            {
                name: "Future Simple",
                formula: "+ S + will + V1\n- S + will not (won't) + V1\n? Will + S + V1?",
                usage: "Спонтанні рішення, обіцянки, прогнози на основі думки.",
                example: "I will help you tomorrow.",
                markers: "tomorrow, next week, probably, I think"
            },
            {
                name: "Future Continuous",
                formula: "+ S + will be + V-ing\n- S + will not be + V-ing\n? Will + S + be + V-ing?",
                usage: "Дія, що буде в процесі у конкретний момент майбутнього.",
                example: "At 8 pm, I will be watching the match.",
                markers: "at this time tomorrow, at 6 pm next Monday"
            },
            {
                name: "Future Perfect",
                formula: "+ S + will have + V3\n- S + will not have + V3\n? Will + S + have + V3?",
                usage: "Дія, яка вже завершиться до певного моменту в майбутньому.",
                example: "She will have written the report by Friday.",
                markers: "by tomorrow, by 2030, by the time"
            },
            {
                name: "Future Perfect Continuous",
                formula: "+ S + will have been + V-ing\n- S + will not have been + V-ing\n? Will + S + have been + V-ing?",
                usage: "Тривалість дії аж до певного моменту в майбутньому.",
                example: "By June, I will have been studying here for two years.",
                markers: "by ... for (тривалість до точки у майбутньому)"
            }
        ]
    },
    passive: {
        summary: "Загальна формула пасивного стану: be (у потрібному часі) + V3. Використовується, коли важливіша сама дія або її об'єкт, а не виконавець (виконавця додають через by). У реальній мові активно вживаються 8 форм нижче; Future Continuous та всі Perfect Continuous у пасиві майже не використовуються.",
        headers: ["Час (Passive)", "Формула (+ / - / ?)", "Коли використовується", "Приклад"],
        rows: [
            {
                name: "Present Simple Passive",
                formula: "+ am/is/are + V3\n- am/is/are not + V3\n? Am/Is/Are + S + V3?",
                usage: "Регулярні дії або факти над об'єктом.",
                example: "Coffee is grown in Brazil.",
                markers: "every day, usually, globally"
            },
            {
                name: "Present Continuous Passive",
                formula: "+ am/is/are being + V3\n- am/is/are not being + V3\n? Am/Is/Are + S + being + V3?",
                usage: "Дія виконується над об'єктом прямо зараз.",
                example: "The server is being updated now.",
                markers: "now, at the moment, currently"
            },
            {
                name: "Present Perfect Passive",
                formula: "+ have/has been + V3\n- have/has not been + V3\n? Have/Has + S + been + V3?",
                usage: "Результат над об'єктом, важливий зараз.",
                example: "The bug has already been fixed.",
                markers: "already, just, yet, recently"
            },
            {
                name: "Past Simple Passive",
                formula: "+ was/were + V3\n- was/were not + V3\n? Was/Were + S + V3?",
                usage: "Завершена дія над об'єктом у минулому.",
                example: "This bridge was built in 1998.",
                markers: "yesterday, last year, in 1998"
            },
            {
                name: "Past Continuous Passive",
                formula: "+ was/were being + V3\n- was/were not being + V3\n? Was/Were + S + being + V3?",
                usage: "Процес над об'єктом у конкретний момент минулого.",
                example: "The car was being repaired at 3 pm.",
                markers: "at 3 pm yesterday, when, while"
            },
            {
                name: "Past Perfect Passive",
                formula: "+ had been + V3\n- had not been + V3\n? Had + S + been + V3?",
                usage: "Дія над об'єктом завершилася раніше іншої події в минулому.",
                example: "All tickets had been sold before noon.",
                markers: "before, by the time (у минулому)"
            },
            {
                name: "Future Simple Passive",
                formula: "+ will be + V3\n- will not be + V3\n? Will + S + be + V3?",
                usage: "Дія над об'єктом відбудеться в майбутньому.",
                example: "The results will be announced tomorrow.",
                markers: "tomorrow, soon, next week"
            },
            {
                name: "Future Perfect Passive",
                formula: "+ will have been + V3\n- will not have been + V3\n? Will + S + have been + V3?",
                usage: "Дія над об'єктом завершиться до певного моменту в майбутньому.",
                example: "The project will have been completed by May.",
                markers: "by Monday, by next year"
            }
        ]
    },
    conditionals: {
        summary: "Умовне речення складається з частини умови (if-clause) та результату (main clause). Якщо if-clause стоїть першою, після неї ставиться кома; якщо другою — кома не потрібна. Після if у стандартних реченнях не ставлять will або would.",
        headers: ["Тип", "Формула (If + Результат)", "Коли використовується", "Приклад"],
        rows: [
            {
                name: "Zero Conditional",
                formula: "If + Present Simple,\nPresent Simple",
                usage: "Закони природи, наукові факти, правила, що завжди правдиві.",
                example: "If you heat ice, it melts.",
                markers: "завжди істинно (if = when)"
            },
            {
                name: "First Conditional",
                formula: "If + Present Simple,\nwill / can / may + V1",
                usage: "Реальна та ймовірна умова в майбутньому.",
                example: "If it rains, we will stay at home.",
                markers: "реальне майбутнє"
            },
            {
                name: "Second Conditional",
                formula: "If + Past Simple (were),\nwould / could + V1",
                usage: "Уявна, нереальна або малоймовірна ситуація в теперішньому чи майбутньому.",
                example: "If I had more time, I would learn Rust.",
                markers: "мрії, поради (If I were you...)"
            },
            {
                name: "Third Conditional",
                formula: "If + Past Perfect,\nwould / could have + V3",
                usage: "Нереальне минуле: жаль або уявлення, як могло бути інакше.",
                example: "If he had studied, he would have passed the exam.",
                markers: "події в минулому вже не змінити"
            },
            {
                name: "Mixed (3 + 2)",
                formula: "If + Past Perfect,\nwould + V1 (now)",
                usage: "Умова в минулому, а її результат відчувається в теперішньому.",
                example: "If I had taken that job, I would live in Lviv now.",
                markers: "минуле -> теперішній результат"
            },
            {
                name: "Mixed (2 + 3)",
                formula: "If + Past Simple,\nwould have + V3",
                usage: "Постійна риса чи стан у теперішньому вплинули на подію в минулому.",
                example: "If she were more careful, she wouldn't have lost the keys.",
                markers: "постійний факт -> минулий результат"
            }
        ],
        extraTables: [
            {
                title: "Інверсія (без if) та альтернативні сполучники",
                headers: ["Конструкція", "Формула", "Коли використовується", "Приклад"],
                rows: [
                    {
                        name: "First (Інверсія)",
                        formula: "Should + S + V1,\nwill / can / Imperative",
                        usage: "Формальна заміна if у реальній умові майбутнього.",
                        example: "Should you need help, let me know.",
                        markers: "офіційний стиль, листування"
                    },
                    {
                        name: "Second (Інверсія)",
                        formula: "Were + S + (to V1 / іменник),\nwould / could + V1",
                        usage: "Формальна заміна if в уявній ситуації теперішнього.",
                        example: "Were I you, I would accept the offer.",
                        markers: "Were he to call..."
                    },
                    {
                        name: "Third (Інверсія)",
                        formula: "Had + S + (not) + V3,\nwould / could have + V3",
                        usage: "Формальна заміна if у нереальному минулому.",
                        example: "Had they left earlier, they wouldn't have missed it.",
                        markers: "not не скорочується: Had I not..."
                    },
                    {
                        name: "unless",
                        formula: "unless + стверджувальне дієслово",
                        usage: "Значення «якщо не» (if ... not). Після unless заперечення не ставлять.",
                        example: "You won't pass unless you practice.",
                        markers: "unless = if not"
                    },
                    {
                        name: "provided (that) / as long as",
                        formula: "provided (that) / as long as + умова",
                        usage: "Значення «за умови, що / лише якщо» (посилена умова).",
                        example: "I will join you as long as we leave before six.",
                        markers: "providing (that), on condition that"
                    },
                    {
                        name: "in case",
                        formula: "дія + in case + Present / Past",
                        usage: "Значення «про всяк випадок / на випадок, якщо».",
                        example: "Take an umbrella in case it rains.",
                        markers: "дія заздалегь для підстраховки"
                    },
                    {
                        name: "supposing (that) / what if",
                        formula: "Supposing / What if + умова",
                        usage: "Значення «припустимо, що / а що як».",
                        example: "Supposing you lost your keys, what would you do?",
                        markers: "обговорення гіпотетичного сценарію"
                    },
                    {
                        name: "but for / without",
                        formula: "But for / Without + іменник,\nwould + V1 / would have + V3",
                        usage: "Скорочена заміна 2nd або 3rd Conditional («якби не...»).",
                        example: "But for your help, I would have failed the exam.",
                        markers: "після конструкції йде іменник або герундій"
                    }
                ]
            }
        ]
    },
    articles: {
        summary: "Вибір артикля залежить від того, чи є іменник злічуваним в однині та чи конкретний він для співрозмовника. Вибір між a та an визначається звуком на початку наступного слова, а не літерою (a university, an hour).",
        headers: ["Артикль", "Правило вибору", "Коли використовується", "Приклад і нюанси"],
        rows: [
            {
                name: "a",
                formula: "a + приголосний звук\n(тільки злічувані в однині)",
                usage: "Перша згадка предмета, один із багатьох, професія, загальна характеристика.",
                example: "He bought a laptop and a useful book.",
                markers: "a university [ju:], a European city, a one-way ticket"
            },
            {
                name: "an",
                formula: "an + голосний звук\n(тільки злічувані в однині)",
                usage: "Те саме значення, що й a, але перед словами на голосний звук.",
                example: "She waited for an hour at an airport.",
                markers: "an honest person, an MBA, an umbrella"
            },
            {
                name: "the",
                formula: "the + будь-який іменник\n(однина, множина, незлічувані)",
                usage: "Конкретний предмет (відомий із контексту), унікальні об'єкти, найвищий ступінь порівняння, порядкові числівники.",
                example: "Close the window. The sun is bright today.",
                markers: "the best, the first, the same, the internet"
            },
            {
                name: "Нульовий (-)",
                formula: "без артикля (-)\n(множина або незлічувані)",
                usage: "Узагальнення (усі речі взагалі), абстрактні поняття, мови, види спорту, прийоми їжі, імена.",
                example: "Music helps people relax. Coffee is popular.",
                markers: "speak English, play football, have breakfast"
            }
        ],
        extraTables: [
            {
                title: "Географія та сталі вирази",
                headers: ["Категорія", "З the", "Без артикля (-)", "Приклад"],
                rows: [
                    {
                        name: "Країни й міста",
                        formula: "множина або слова:\nStates, Republic, Kingdom",
                        usage: "Більшість країн, міст, континентів та вулиць пишуться без артикля.",
                        example: "Ukraine, Kyiv, Europe — але the USA, the UK, the Netherlands",
                        markers: "виняток: the Hague"
                    },
                    {
                        name: "Водойми й гори",
                        formula: "річки, моря, океани,\nгірські хребти, пустелі",
                        usage: "Окремі озера (зі словом Lake) та окремі вершини — без артикля.",
                        example: "the Dnipro, the Black Sea, the Alps — але Mount Everest, Lake Victoria",
                        markers: "the Sahara, the Pacific Ocean"
                    },
                    {
                        name: "Заклади (мета vs будівля)",
                        formula: "the — конкретна будівля\n(прийшов у гості/у справах)",
                        usage: "Без артикля, коли йдеться про пряме призначення (вчитися, лікуватися, спати).",
                        example: "go to school (вчитися) vs go to the school (на збори)",
                        markers: "at work, in hospital, in bed, at university"
                    },
                    {
                        name: "Час, музика, транспорт",
                        formula: "in the morning/evening,\nplay the piano/guitar",
                        usage: "Транспорт після by та час доби зі словом at night — без артикля.",
                        example: "by bus, on foot, at night — але in the afternoon, on the radio",
                        markers: "watch TV (без the), listen to the radio (з the)"
                    }
                ]
            }
        ]
    },
    modals: {
        summary: "Модальні дієслова виражають ставлення до дії: можливість, обов'язок, пораду, дозвіл або припущення. Після чистих модальних (can, must, should, may, might, would) ставиться інфінітив без to (V1), і до них не додається -s у 3-й особі.",
        headers: ["Дієслово", "Форма", "Значення", "Приклад і нюанси"],
        rows: [
            {
                name: "can / could / be able to",
                formula: "can / could + V1\nbe able to + V1",
                usage: "Фізична/розумова здатність, прохання, дозвіл. Для майбутнього й одноразового успіху в минулому вживають be able to.",
                example: "She could swim at five, and she was able to win the race.",
                markers: "will be able to (майбутнє)"
            },
            {
                name: "must / have to",
                formula: "must + V1\nhave/has/had to + V1",
                usage: "must — внутрішнє переконання або суворе правило; have to — зовнішня необхідність (працює в усіх часах).",
                example: "I must call my mom. We had to restart the server.",
                markers: "у минулому замість must завжди had to"
            },
            {
                name: "mustn't vs don't have to",
                formula: "mustn't + V1 (заборона)\ndon't have to + V1 (не обов'язково)",
                usage: "Критична різниця: mustn't = заборонено робити; don't have to = немає потреби, але можна.",
                example: "You mustn't park here. You don't have to wear a tie.",
                markers: "don't need to / needn't = не обов'язково"
            },
            {
                name: "should / ought to / had better",
                formula: "should + V1\nought to + V1\nhad better (not) + V1",
                usage: "Порада, рекомендація. had better — сильна порада з попередженням про наслідки.",
                example: "You should back up your files. You'd better hurry up.",
                markers: "had better стосується теперішнього/майбутнього"
            },
            {
                name: "may / might / could",
                formula: "may / might / could + V1",
                usage: "Ймовірність (30–50%) або ввічливий дозвіл (May I...?).",
                example: "It might rain later. May I ask a question?",
                markers: "might — трохи менша впевненість, ніж may"
            }
        ],
        extraTables: [
            {
                title: "Припущення та модальні дієслова в минулому (Perfect Modals)",
                headers: ["Конструкція", "Формула", "Коли використовується", "Приклад"],
                rows: [
                    {
                        name: "Впевненість (Зараз)",
                        formula: "must + V1 (точно так)\ncan't + V1 (точно ні)",
                        usage: "Логічний висновок на основі фактів у теперішньому.",
                        example: "He must be tired after that flight. That can't be true!",
                        markers: "для заперечення впевненості — can't, не mustn't"
                    },
                    {
                        name: "Впевненість (Минуле)",
                        formula: "must have + V3\ncan't / couldn't have + V3",
                        usage: "Логічний висновок про подію, що вже відбулася.",
                        example: "The streets are wet — it must have rained last night.",
                        markers: "She can't have forgotten (не могла забути)"
                    },
                    {
                        name: "Можливість (Минуле)",
                        formula: "might / may / could have + V3",
                        usage: "Припущення, що щось, можливо, трапилося в минулому.",
                        example: "He might have missed the train.",
                        markers: "could have + V3 також: міг зробити, але не зробив"
                    },
                    {
                        name: "Жаль або критика",
                        formula: "should (not) have + V3",
                        usage: "Варто було зробити (або не робити) в минулому.",
                        example: "I should have saved the document earlier.",
                        markers: "You shouldn't have said that"
                    },
                    {
                        name: "Зайва дія в минулому",
                        formula: "needn't have + V3",
                        usage: "Дію зробили, але виявилося, що в ній не було потреби.",
                        example: "You needn't have bought milk — we already had two liters.",
                        markers: "didn't need to = не було потреби (і зазвичай не робили)"
                    }
                ]
            }
        ]
    },
    phrasals: {
        summary: "Фразове дієслово складається з дієслова + частки (прийменника/прислівника), які разом утворюють нове значення. Важливо запам'ятовувати контекст і звертати увагу на те, чи можна вставити додаток усередину.",
        headers: ["Фразове дієслово", "Переклад", "Контекст", "Приклад"],
        rows: [
            {
                name: "figure out",
                formula: "розібратися, з'ясувати",
                usage: "Знайти рішення задачі або зрозуміти, як щось працює.",
                example: "We finally figured out why the code crashed.",
                markers: "роздільне: figure it out"
            },
            {
                name: "set up",
                formula: "налаштувати, заснувати",
                usage: "Налаштувати програму/систему або організувати зустріч/бізнес.",
                example: "She set up a new repository on GitHub.",
                markers: "роздільне: set it up"
            },
            {
                name: "carry out",
                formula: "виконати, провести",
                usage: "Провести дослідження, тест, план або завдання.",
                example: "The team carried out a security audit.",
                markers: "офіційніше за do"
            },
            {
                name: "look into",
                formula: "дослідити, розібратися в питанні",
                usage: "Уважно перевірити проблему або звернення.",
                example: "Support promised to look into the issue.",
                markers: "нероздільне: look into it"
            },
            {
                name: "put off",
                formula: "відкласти на потім",
                usage: "Перенести дедлайн, зустріч або справу.",
                example: "Never put off until tomorrow what you can do today.",
                markers: "роздільне: put it off"
            },
            {
                name: "call off",
                formula: "скасувати",
                usage: "Повністю відмінити подію або зустріч.",
                example: "They called off the match because of the storm.",
                markers: "синонім: cancel"
            },
            {
                name: "give up",
                formula: "здатися, кинути звичку",
                usage: "Припинити спроби або відмовитися від чогось (+ V-ing).",
                example: "He gave up drinking soda last month.",
                markers: "Don't give up!"
            },
            {
                name: "turn down",
                formula: "відхилити; зменшити гучність",
                usage: "Відмовитися від пропозиції або притишити звук.",
                example: "She turned down the job offer.",
                markers: "роздільне: turn it down"
            },
            {
                name: "run out of",
                formula: "вичерпатися, закінчитися",
                usage: "Коли не залишилося часу, грошей, заряду чи ресурсів.",
                example: "We ran out of coffee this morning.",
                markers: "нероздільне (3 слова)"
            },
            {
                name: "look forward to",
                formula: "з нетерпінням чекати",
                usage: "Після to завжди йде іменник або дієслово з -ing.",
                example: "I'm looking forward to seeing you.",
                markers: "нероздільне: to + V-ing"
            },
            {
                name: "come across",
                formula: "випадково натрапити",
                usage: "Знайти щось або зустріти когось ненавмисно.",
                example: "I came across a great tutorial yesterday.",
                markers: "нероздільне: come across it"
            },
            {
                name: "put up with",
                formula: "миритися, терпіти",
                usage: "Терпіти неприємну ситуацію або поведінку.",
                example: "I can't put up with this noise anymore.",
                markers: "нероздільне (3 слова)"
            }
        ],
        extraTables: [
            {
                title: "Роздільні та нероздільні (Separable vs Inseparable)",
                headers: ["Тип", "Правило порядку слів", "Займенник (it / him / them)", "Приклад"],
                rows: [
                    {
                        name: "Separable (Роздільні)",
                        formula: "verb + noun + particle\nабо verb + particle + noun",
                        usage: "Якщо додаток — займенник (it, them), він ОБОВ'ЯЗКОВО стоїть усередині.",
                        example: "Turn off the light / Turn the light off / Turn it off",
                        markers: "НЕПРАВИЛЬНО: Turn off it"
                    },
                    {
                        name: "Inseparable (Нероздільні)",
                        formula: "verb + particle + object",
                        usage: "Додаток і займенник завжди стоять ТІЛЬКИ після частки.",
                        example: "Look after the cat / Look after it",
                        markers: "усі 3-слівні (run out of, get along with) — нероздільні"
                    }
                ]
            }
        ]
    }
};

$(document).ready(function () {
    function buildTableElement(headers, rows) {
        const $wrapper = $("<div>").addClass("table-wrapper");
        const $table = $("<table>").addClass("theory-table");
        const $thead = $("<thead>");
        const $headRow = $("<tr>");

        headers.forEach(headerText => {
            $headRow.append($("<th>").text(headerText));
        });
        $thead.append($headRow);
        $table.append($thead);

        const $tbody = $("<tbody>");
        rows.forEach(row => {
            const $tr = $("<tr>");
            $tr.append($("<td>").addClass("theory-name").text(row.name));
            $tr.append($("<td>").addClass("theory-formula").text(row.formula));
            $tr.append($("<td>").text(row.usage));

            const $exampleCell = $("<td>");
            $exampleCell.append($("<span>").addClass("theory-example").text(row.example));
            if (row.markers) {
                $exampleCell.append($("<span>").addClass("theory-markers").text(row.markers));
            }
            $tr.append($exampleCell);
            $tbody.append($tr);
        });

        $table.append($tbody);
        $wrapper.append($table);
        return $wrapper;
    }

    function renderTheoryTab(tabKey) {
        const data = THEORY_DATA[tabKey];
        if (!data) return;

        const $container = $("#theory-content");
        $container.empty();

        $container.append($("<div>").addClass("theory-summary").text(data.summary));
        $container.append(buildTableElement(data.headers, data.rows));

        if (Array.isArray(data.extraTables)) {
            data.extraTables.forEach(extraSection => {
                $container.append($("<h3>").addClass("theory-subheading").text(extraSection.title));
                $container.append(buildTableElement(extraSection.headers, extraSection.rows));
            });
        }
    }

    $(".theory-tab-btn").click(function () {
        const selectedTab = $(this).data("theory");
        $(".theory-tab-btn").removeClass("active");
        $(this).addClass("active");
        renderTheoryTab(selectedTab);
    });

    renderTheoryTab("tenses");
});
