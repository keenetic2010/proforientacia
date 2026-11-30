// =====================================================
// ДАННЫЕ ПРОФИЛЕЙ
// =====================================================

const profiles = {
    it: {
        id: "it",
        name: "IT",
        icon: "💻",
        short: "Информатика и математика",
        description: "Тебе нравится разбираться, как работают программы, решать логические задачи и придумывать алгоритмы. В IT-классе будет больше информатики, программирования и математики."
    },
    fizmat: {
        id: "fizmat",
        name: "Физико-математический",
        icon: "🔬",
        short: "Физика и математика",
        description: "Ты любишь понимать, как устроен мир: почему летают самолёты, как работает электричество, решать сложные задачи. Здесь много физики, математики и экспериментов."
    },
    biohim: {
        id: "biohim",
        name: "Химико-биологический",
        icon: "🧬",
        short: "Биология и химия",
        description: "Тебе интересно, как устроены живые организмы, растения, человек, и что происходит в химических реакциях. Много биологии, химии и лабораторных работ."
    },
    socecon: {
        id: "socecon",
        name: "Социально-экономический",
        icon: "📊",
        short: "Общество и экономика",
        description: "Ты любишь разбираться в людях, обществе, деньгах, правилах и том, как устроена страна. Здесь больше обществознания, экономики и истории."
    },
    lingvo: {
        id: "lingvo",
        name: "Лингвистический",
        icon: "🌍",
        short: "Языки и литература",
        description: "Тебе нравится читать, писать, изучать иностранные языки, разбираться в словах и текстах. Много русского, литературы и иностранных языков."
    },
    general: {
        id: "general",
        name: "Общеобразовательный",
        icon: "📚",
        short: "Все предметы равномерно",
        description: "Тебе интересно понемногу всё, и пока сложно выделить одно направление. Общий класс — хороший выбор, чтобы попробовать разные предметы и определиться позже."
    }
};

// =====================================================
// ТЕСТ НА ИНТЕРЕСЫ (вопросы без правильных ответов)
// =====================================================

const interestQuestions = [
    {
        text: "Что тебе больше всего нравится делать на уроках?",
        answers: [
            { text: "Решать задачки и головоломки", scores: { it: 2, fizmat: 2 } },
            { text: "Ставить опыты и наблюдать", scores: { biohim: 2, fizmat: 1 } },
            { text: "Читать тексты и обсуждать их", scores: { lingvo: 2, socecon: 1 } },
            { text: "Разбираться, как устроено общество", scores: { socecon: 2 } }
        ]
    },
    {
        text: "Какой школьный предмет тебе обычно нравится больше остальных?",
        answers: [
            { text: "Математика или информатика", scores: { it: 2, fizmat: 1 } },
            { text: "Физика", scores: { fizmat: 3 } },
            { text: "Биология или химия", scores: { biohim: 3 } },
            { text: "Русский, литература или иностранный язык", scores: { lingvo: 3 } },
            { text: "Обществознание или история", scores: { socecon: 3 } }
        ]
    },
    {
        text: "Что бы ты выбрал(а) на перемене?",
        answers: [
            { text: "Поиграть в компьютерную игру или разобрать программу", scores: { it: 3 } },
            { text: "Посмотреть видео про космос или эксперименты", scores: { fizmat: 2, biohim: 1 } },
            { text: "Почитать книгу или послушать подкаст", scores: { lingvo: 2, socecon: 1 } },
            { text: "Поболтать с друзьями о новостях и жизни", scores: { socecon: 2, lingvo: 1 } }
        ]
    },
    {
        text: "Какой проект тебе было бы интереснее всего делать?",
        answers: [
            { text: "Свой сайт или простую игру", scores: { it: 3 } },
            { text: "Модель ракеты или исследование электричества", scores: { fizmat: 3 } },
            { text: "Исследование растений или животных", scores: { biohim: 3 } },
            { text: "Опрос одноклассников и анализ результатов", scores: { socecon: 2, general: 1 } },
            { text: "Рассказ, стихотворение или перевод текста", scores: { lingvo: 3 } }
        ]
    },
    {
        text: "Как ты обычно решаешь сложную задачу?",
        answers: [
            { text: "Разбиваю на шаги и ищу алгоритм", scores: { it: 2, fizmat: 2 } },
            { text: "Пробую разные варианты на практике", scores: { fizmat: 1, biohim: 2 } },
            { text: "Ищу информацию в книгах или интернете", scores: { lingvo: 1, socecon: 1, general: 1 } },
            { text: "Обсуждаю с кем-то и думаю вместе", scores: { socecon: 2, lingvo: 1 } }
        ]
    },
    {
        text: "Что тебе интереснее смотреть или читать?",
        answers: [
            { text: "Как создают игры и приложения", scores: { it: 3 } },
            { text: "Научные опыты и открытия", scores: { fizmat: 2, biohim: 2 } },
            { text: "Истории про людей и страны", scores: { socecon: 2, lingvo: 1 } },
            { text: "Книги, фильмы, стихи", scores: { lingvo: 3 } }
        ]
    },
    {
        text: "В какой кружок тебе больше хотелось бы ходить?",
        answers: [
            { text: "Программирование / робототехника", scores: { it: 3, fizmat: 1 } },
            { text: "Физика / конструирование", scores: { fizmat: 3 } },
            { text: "Биология / юный натуралист", scores: { biohim: 3 } },
            { text: "Дебаты / экономика для школьников", scores: { socecon: 3 } },
            { text: "Театр / журналистика / языки", scores: { lingvo: 3 } }
        ]
    },
    {
        text: "Что тебя больше всего увлекает в окружающем мире?",
        answers: [
            { text: "Технологии и гаджеты", scores: { it: 3 } },
            { text: "Законы природы и космос", scores: { fizmat: 3 } },
            { text: "Животные, растения, человек", scores: { biohim: 3 } },
            { text: "Люди, правила, деньги, законы", scores: { socecon: 3 } },
            { text: "Языки, культура, тексты", scores: { lingvo: 3 } }
        ]
    },
    {
        text: "Как ты относишься к математике?",
        answers: [
            { text: "Люблю, особенно когда нужно логически думать", scores: { it: 2, fizmat: 2 } },
            { text: "Нравится, когда она связана с физикой", scores: { fizmat: 3 } },
            { text: "Нормально, но не мой любимый предмет", scores: { general: 2, biohim: 1, socecon: 1, lingvo: 1 } },
            { text: "Скорее не очень люблю", scores: { lingvo: 1, socecon: 1, general: 1 } }
        ]
    },
    {
        text: "Представь, что нужно подготовить доклад. На какую тему тебе интереснее?",
        answers: [
            { text: "Искусственный интеллект или интернет", scores: { it: 3 } },
            { text: "Чёрные дыры или простые опыты по физике", scores: { fizmat: 3 } },
            { text: "Как работает иммунитет или ДНК", scores: { biohim: 3 } },
            { text: "Как устроена экономика страны", scores: { socecon: 3 } },
            { text: "История какого-то языка или писателя", scores: { lingvo: 3 } }
        ]
    },
    {
        text: "Что тебе важнее в учёбе?",
        answers: [
            { text: "Понять, как что работает «изнутри»", scores: { it: 2, fizmat: 2, biohim: 1 } },
            { text: "Уметь хорошо объяснять и рассказывать", scores: { lingvo: 2, socecon: 2 } },
            { text: "Проводить опыты и исследования", scores: { biohim: 2, fizmat: 2 } },
            { text: "Видеть практическую пользу для жизни", scores: { socecon: 2, general: 1 } }
        ]
    },
    {
        text: "Если бы можно было выбрать одно «сверхумение», что бы ты взял(а)?",
        answers: [
            { text: "Писать любые программы", scores: { it: 3 } },
            { text: "Понимать законы физики Вселенной", scores: { fizmat: 3 } },
            { text: "Разбираться в организме любого существа", scores: { biohim: 3 } },
            { text: "Понимать, как устроены люди и общество", scores: { socecon: 3 } },
            { text: "Свободно говорить на многих языках", scores: { lingvo: 3 } }
        ]
    }
];

// =====================================================
// ЗАДАНИЯ ПО ПРОФИЛЯМ (по 5 штук, есть правильный ответ)
// =====================================================

const tasksByProfile = {
    it: [
        {
            text: "Что такое алгоритм?",
            answers: [
                { text: "Последовательность действий для решения задачи", correct: true },
                { text: "Название компьютерной игры", correct: false },
                { text: "Вид математической формулы", correct: false },
                { text: "Программа для рисования", correct: false }
            ]
        },
        {
            text: "Какой язык чаще всего первым изучают в школе на информатике?",
            answers: [
                { text: "Python или Scratch", correct: true },
                { text: "Китайский", correct: false },
                { text: "Латынь", correct: false },
                { text: "Морзе", correct: false }
            ]
        },
        {
            text: "Что делает команда «повторить 10 раз» в программе?",
            answers: [
                { text: "Выполняет действия внутри неё 10 раз", correct: true },
                { text: "Удаляет 10 файлов", correct: false },
                { text: "Выключает компьютер", correct: false },
                { text: "Рисует 10 кругов всегда", correct: false }
            ]
        },
        {
            text: "Что такое «баг» в программировании?",
            answers: [
                { text: "Ошибка в программе", correct: true },
                { text: "Насекомое в компьютере", correct: false },
                { text: "Новая функция", correct: false },
                { text: "Скорость интернета", correct: false }
            ]
        },
        {
            text: "Зачем нужен пароль от аккаунта?",
            answers: [
                { text: "Чтобы защитить данные от чужих", correct: true },
                { text: "Чтобы компьютер работал быстрее", correct: false },
                { text: "Чтобы красиво выглядел экран", correct: false },
                { text: "Чтобы можно было играть", correct: false }
            ]
        }
    ],
    fizmat: [
        {
            text: "Что такое скорость?",
            answers: [
                { text: "Расстояние, пройденное за единицу времени", correct: true },
                { text: "Вес предмета", correct: false },
                { text: "Цвет объекта", correct: false },
                { text: "Температура воздуха", correct: false }
            ]
        },
        {
            text: "В каких единицах обычно измеряют силу?",
            answers: [
                { text: "В ньютонах", correct: true },
                { text: "В килограммах", correct: false },
                { text: "В метрах", correct: false },
                { text: "В секундах", correct: false }
            ]
        },
        {
            text: "Почему предметы падают на землю?",
            answers: [
                { text: "Из-за силы тяжести (гравитации)", correct: true },
                { text: "Потому что их толкает воздух", correct: false },
                { text: "Потому что Земля круглая", correct: false },
                { text: "Из-за магнитного поля", correct: false }
            ]
        },
        {
            text: "Чему равно 7 × 8?",
            answers: [
                { text: "56", correct: true },
                { text: "54", correct: false },
                { text: "64", correct: false },
                { text: "48", correct: false }
            ]
        },
        {
            text: "Что такое угол 90 градусов?",
            answers: [
                { text: "Прямой угол", correct: true },
                { text: "Острый угол", correct: false },
                { text: "Тупой угол", correct: false },
                { text: "Развёрнутый угол", correct: false }
            ]
        }
    ],
    biohim: [
        {
            text: "Что такое клетка?",
            answers: [
                { text: "Наименьшая единица живого организма", correct: true },
                { text: "Вид растения", correct: false },
                { text: "Часть атома", correct: false },
                { text: "Название болезни", correct: false }
            ]
        },
        {
            text: "Какой газ растения выделяют на свету?",
            answers: [
                { text: "Кислород", correct: true },
                { text: "Углекислый газ", correct: false },
                { text: "Азот", correct: false },
                { text: "Водород", correct: false }
            ]
        },
        {
            text: "Что происходит при горении?",
            answers: [
                { text: "Вещество соединяется с кислородом и выделяет тепло и свет", correct: true },
                { text: "Вещество просто исчезает", correct: false },
                { text: "Образуется только вода", correct: false },
                { text: "Температура всегда понижается", correct: false }
            ]
        },
        {
            text: "Сколько основных групп крови у человека?",
            answers: [
                { text: "4", correct: true },
                { text: "2", correct: false },
                { text: "8", correct: false },
                { text: "1", correct: false }
            ]
        },
        {
            text: "Что такое фотосинтез?",
            answers: [
                { text: "Процесс, при котором растения создают питательные вещества с помощью света", correct: true },
                { text: "Дыхание животных", correct: false },
                { text: "Образование облаков", correct: false },
                { text: "Движение Земли вокруг Солнца", correct: false }
            ]
        }
    ],
    socecon: [
        {
            text: "Что такое бюджет семьи?",
            answers: [
                { text: "План доходов и расходов", correct: true },
                { text: "Название банка", correct: false },
                { text: "Список покупок в магазине", correct: false },
                { text: "Деньги только на развлечения", correct: false }
            ]
        },
        {
            text: "Кто принимает законы в России?",
            answers: [
                { text: "Государственная Дума и Совет Федерации", correct: true },
                { text: "Только президент", correct: false },
                { text: "Школьные учителя", correct: false },
                { text: "Мэры городов", correct: false }
            ]
        },
        {
            text: "Что означает слово «налог»?",
            answers: [
                { text: "Обязательный платёж в пользу государства", correct: true },
                { text: "Подарок от государства", correct: false },
                { text: "Зарплата учителя", correct: false },
                { text: "Цена товара в магазине", correct: false }
            ]
        },
        {
            text: "Что такое инфляция?",
            answers: [
                { text: "Рост цен на товары и услуги", correct: true },
                { text: "Падение температуры", correct: false },
                { text: "Увеличение количества школ", correct: false },
                { text: "Снижение зарплат всегда", correct: false }
            ]
        },
        {
            text: "Зачем нужны правила в обществе?",
            answers: [
                { text: "Чтобы люди могли жить вместе спокойно и справедливо", correct: true },
                { text: "Только чтобы наказывать", correct: false },
                { text: "Чтобы было сложнее жить", correct: false },
                { text: "Они совсем не нужны", correct: false }
            ]
        }
    ],
    lingvo: [
        {
            text: "Что такое синонимы?",
            answers: [
                { text: "Слова, близкие по значению", correct: true },
                { text: "Слова, противоположные по значению", correct: false },
                { text: "Слова, которые пишутся одинаково", correct: false },
                { text: "Иностранные слова", correct: false }
            ]
        },
        {
            text: "Сколько падежей в русском языке?",
            answers: [
                { text: "6", correct: true },
                { text: "4", correct: false },
                { text: "8", correct: false },
                { text: "3", correct: false }
            ]
        },
        {
            text: "Что такое глагол?",
            answers: [
                { text: "Часть речи, которая обозначает действие", correct: true },
                { text: "Название предмета", correct: false },
                { text: "Признак предмета", correct: false },
                { text: "Количество предметов", correct: false }
            ]
        },
        {
            text: "Какой язык является международным языком общения чаще всего?",
            answers: [
                { text: "Английский", correct: true },
                { text: "Только русский", correct: false },
                { text: "Латынь", correct: false },
                { text: "Древнегреческий", correct: false }
            ]
        },
        {
            text: "Что такое антонимы?",
            answers: [
                { text: "Слова с противоположным значением", correct: true },
                { text: "Слова с одинаковым значением", correct: false },
                { text: "Слова, которые рифмуются", correct: false },
                { text: "Сложные предложения", correct: false }
            ]
        }
    ],
    general: [
        {
            text: "Столица России — это...",
            answers: [
                { text: "Москва", correct: true },
                { text: "Санкт-Петербург", correct: false },
                { text: "Казань", correct: false },
                { text: "Новосибирск", correct: false }
            ]
        },
        {
            text: "Сколько дней в обычном году?",
            answers: [
                { text: "365", correct: true },
                { text: "360", correct: false },
                { text: "300", correct: false },
                { text: "400", correct: false }
            ]
        },
        {
            text: "Какая планета самая близкая к Солнцу?",
            answers: [
                { text: "Меркурий", correct: true },
                { text: "Земля", correct: false },
                { text: "Марс", correct: false },
                { text: "Венера", correct: false }
            ]
        },
        {
            text: "2 + 2 × 2 = ?",
            answers: [
                { text: "6", correct: true },
                { text: "8", correct: false },
                { text: "4", correct: false },
                { text: "10", correct: false }
            ]
        },
        {
            text: "Какой орган отвечает за перекачивание крови?",
            answers: [
                { text: "Сердце", correct: true },
                { text: "Лёгкие", correct: false },
                { text: "Печень", correct: false },
                { text: "Желудок", correct: false }
            ]
        }
    ]
};

// =====================================================
// СОСТОЯНИЕ (всё хранится только в памяти браузера)
// =====================================================

let interestScores = { it: 0, fizmat: 0, biohim: 0, socecon: 0, lingvo: 0, general: 0 };
let interestCurrent = 0;
let interestFinished = false;
let interestResultSorted = [];

let currentTaskProfile = null;
let taskCurrent = 0;
let taskCorrect = 0;
let taskResults = {}; // { it: 4, fizmat: 2, ... } — сколько правильных из 5

// =====================================================
// НАВИГАЦИЯ ПО ВКЛАДКАМ
// =====================================================

function showTab(tabId) {
    // Переключаем вкладки
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.getElementById('tab-' + tabId).classList.add('active');

    // Подсветка кнопок навигации
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabId);
    });

    // Если открыли вкладку заданий — обновляем список
    if (tabId === 'tasks') {
        renderProfilesGrid();
        showSubScreen('tasks', 'tasks-list');
    }

    // Если открыли результаты — обновляем
    if (tabId === 'results') {
        renderResultsPage();
    }
}

function showSubScreen(tab, subId) {
    const parent = document.getElementById('tab-' + tab);
    parent.querySelectorAll('.sub-screen').forEach(s => s.classList.remove('active'));
    document.getElementById(subId).classList.add('active');
}

// =====================================================
// ТЕСТ НА ИНТЕРЕСЫ
// =====================================================

function startInterestQuiz() {
    interestScores = { it: 0, fizmat: 0, biohim: 0, socecon: 0, lingvo: 0, general: 0 };
    interestCurrent = 0;
    interestFinished = false;

    document.getElementById('interest-total').textContent = interestQuestions.length;
    showSubScreen('interest', 'interest-quiz');
    showInterestQuestion();
}

function showInterestQuestion() {
    const q = interestQuestions[interestCurrent];
    document.getElementById('interest-current').textContent = interestCurrent + 1;
    document.getElementById('interest-progress').style.width = (interestCurrent / interestQuestions.length * 100) + '%';
    document.getElementById('interest-question').textContent = q.text;

    const container = document.getElementById('interest-answers');
    container.innerHTML = '';

    q.answers.forEach(answer => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer.text;
        btn.onclick = () => selectInterestAnswer(answer.scores);
        container.appendChild(btn);
    });
}

function selectInterestAnswer(scores) {
    for (let key in scores) {
        interestScores[key] += scores[key];
    }

    interestCurrent++;

    if (interestCurrent < interestQuestions.length) {
        showInterestQuestion();
    } else {
        document.getElementById('interest-progress').style.width = '100%';
        setTimeout(finishInterestQuiz, 250);
    }
}

function finishInterestQuiz() {
    interestFinished = true;

    const maxScore = Math.max(...Object.values(interestScores), 1);
    interestResultSorted = Object.keys(interestScores)
        .map(id => ({
            id,
            score: interestScores[id],
            percent: Math.round((interestScores[id] / maxScore) * 100)
        }))
        .sort((a, b) => b.score - a.score);

    const winner = interestResultSorted[0];
    const p = profiles[winner.id];

    document.getElementById('interest-result-main').innerHTML = `
        <div class="big-icon">${p.icon}</div>
        <h2>${p.name}</h2>
        <div class="percent">${winner.percent}% совпадения</div>
        <p>${p.description}</p>
    `;

    const list = document.getElementById('interest-result-list');
    list.innerHTML = '';
    interestResultSorted.slice(1).forEach(item => {
        if (item.score === 0) return;
        const pr = profiles[item.id];
        const div = document.createElement('div');
        div.className = 'result-item';
        div.innerHTML = `
            <div class="icon">${pr.icon}</div>
            <div class="info">
                <div class="name">${pr.name}</div>
                <div class="bar-bg"><div class="bar-fill" style="width:${item.percent}%"></div></div>
            </div>
            <div class="score">${item.percent}%</div>
        `;
        list.appendChild(div);
    });

    showSubScreen('interest', 'interest-result');
}

// =====================================================
// ЗАДАНИЯ ПО ПРОФИЛЯМ
// =====================================================

function renderProfilesGrid() {
    const grid = document.getElementById('profiles-grid');
    grid.innerHTML = '';

    Object.values(profiles).forEach(p => {
        const card = document.createElement('div');
        card.className = 'profile-card';
        card.onclick = () => startTasks(p.id);

        let status = '';
        if (taskResults[p.id] !== undefined) {
            status = `<div class="status">Решено: ${taskResults[p.id]}/5</div>`;
        }

        card.innerHTML = `
            <div class="icon">${p.icon}</div>
            <h3>${p.name}</h3>
            <p>${p.short}</p>
            ${status}
        `;
        grid.appendChild(card);
    });
}

function startTasks(profileId) {
    currentTaskProfile = profileId;
    taskCurrent = 0;
    taskCorrect = 0;

    document.getElementById('tasks-profile-name').textContent = profiles[profileId].name;
    showSubScreen('tasks', 'tasks-quiz');
    showTaskQuestion();
}

function showTaskQuestion() {
    const questions = tasksByProfile[currentTaskProfile];
    const q = questions[taskCurrent];

    document.getElementById('tasks-current').textContent = taskCurrent + 1;
    document.getElementById('tasks-progress').style.width = (taskCurrent / 5 * 100) + '%';
    document.getElementById('tasks-question').textContent = q.text;

    const container = document.getElementById('tasks-answers');
    container.innerHTML = '';

    q.answers.forEach(answer => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer.text;
        btn.onclick = () => selectTaskAnswer(btn, answer.correct, q.answers);
        container.appendChild(btn);
    });
}

function selectTaskAnswer(clickedBtn, isCorrect, allAnswers) {
    // Блокируем все кнопки
    const buttons = document.querySelectorAll('#tasks-answers .answer-btn');
    buttons.forEach(btn => {
        btn.onclick = null;
        btn.style.pointerEvents = 'none';
    });

    // Подсвечиваем правильный и неправильный
    buttons.forEach((btn, i) => {
        if (allAnswers[i].correct) {
            btn.classList.add('correct');
        }
    });

    if (isCorrect) {
        clickedBtn.classList.add('correct');
        taskCorrect++;
    } else {
        clickedBtn.classList.add('wrong');
    }

    // Через секунду — следующий вопрос
    setTimeout(() => {
        taskCurrent++;
        if (taskCurrent < 5) {
            showTaskQuestion();
        } else {
            document.getElementById('tasks-progress').style.width = '100%';
            finishTasks();
        }
    }, 900);
}

function finishTasks() {
    taskResults[currentTaskProfile] = taskCorrect;

    const p = profiles[currentTaskProfile];
    const percent = Math.round((taskCorrect / 5) * 100);

    let comment = '';
    if (taskCorrect >= 4) comment = 'Отличный результат! Этот профиль тебе явно подходит по знаниям.';
    else if (taskCorrect >= 3) comment = 'Хороший результат. Есть потенциал в этом направлении.';
    else if (taskCorrect >= 2) comment = 'Неплохо, но можно подтянуть знания.';
    else comment = 'Пока получается слабовато. Возможно, это направление пока не твоё.';

    document.getElementById('tasks-result-main').innerHTML = `
        <div class="big-icon">${p.icon}</div>
        <h2>${p.name}</h2>
        <div class="percent">${taskCorrect} из 5 правильных (${percent}%)</div>
        <p>${comment}</p>
    `;

    showSubScreen('tasks', 'tasks-result');
}

function backToProfilesList() {
    renderProfilesGrid();
    showSubScreen('tasks', 'tasks-list');
}

// =====================================================
// СТРАНИЦА РЕЗУЛЬТАТОВ
// =====================================================

function renderResultsPage() {
    // Тест на интересы
    const interestBox = document.getElementById('results-interest');
    if (interestFinished) {
        const winner = interestResultSorted[0];
        const p = profiles[winner.id];
        interestBox.innerHTML = `
            <div class="task-result-item">
                <div class="icon">${p.icon}</div>
                <div class="name">Больше всего подходит: <strong>${p.name}</strong></div>
                <div class="score">${winner.percent}%</div>
            </div>
        `;
    } else {
        interestBox.innerHTML = `<p class="empty">Ты ещё не проходил(а) тест на интересы.</p>`;
    }

    // Задания
    const tasksBox = document.getElementById('results-tasks');
    const keys = Object.keys(taskResults);
    if (keys.length === 0) {
        tasksBox.innerHTML = `<p class="empty">Ты ещё не решал(а) задания.</p>`;
    } else {
        tasksBox.innerHTML = '';
        keys.forEach(id => {
            const p = profiles[id];
            const score = taskResults[id];
            const div = document.createElement('div');
            div.className = 'task-result-item';
            div.innerHTML = `
                <div class="icon">${p.icon}</div>
                <div class="name">${p.name}</div>
                <div class="score">${score}/5</div>
            `;
            tasksBox.appendChild(div);
        });
    }

    // Общая картина
    const combinedBlock = document.getElementById('combined-block');
    const combinedText = document.getElementById('combined-text');

    if (interestFinished && keys.length > 0) {
        // Ищем профиль, который хорошо и по интересам, и по знаниям
        let best = null;
        let bestScore = -1;

        interestResultSorted.forEach(item => {
            if (taskResults[item.id] !== undefined) {
                // Комбинируем: интерес (0-100) + знания (0-100)
                const knowledgePercent = (taskResults[item.id] / 5) * 100;
                const combined = item.percent * 0.5 + knowledgePercent * 0.5;
                if (combined > bestScore) {
                    bestScore = combined;
                    best = item.id;
                }
            }
        });

        if (best) {
            const p = profiles[best];
            combinedText.innerHTML = `По интересам и по знаниям тебе особенно хорошо подходит направление <strong>${p.name}</strong> ${p.icon}. Имеет смысл присмотреться к нему внимательнее.`;
        } else {
            combinedText.textContent = 'Ты прошёл(а) и тест, и задания, но по разным профилям. Посмотри результаты выше и реши, что тебе ближе.';
        }
        combinedBlock.style.display = 'block';
    } else {
        combinedBlock.style.display = 'none';
    }
}

// =====================================================
// ПРИ ЗАГРУЗКЕ
// =====================================================

console.log('Сайт профориентации загружен');
renderProfilesGrid();
