// Header shadow on scroll
const header = document.querySelector('.site-header');
if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
}

// Mobile menu
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

if (burger && mobileMenu) {
    const closeMenu = () => {
        burger.classList.remove('open');
        mobileMenu.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
    };

    burger.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        burger.classList.toggle('open', isOpen);
        burger.setAttribute('aria-expanded', String(isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });
}

// FAQ accordion
document.querySelectorAll('.faq-item').forEach((item) => {
    const button = item.querySelector('.faq-q');
    if (!button) return;

    button.addEventListener('click', () => {
        const isOpen = item.classList.toggle('open');
        button.setAttribute('aria-expanded', String(isOpen));
    });
});

// Reveal on scroll
const revealItems = document.querySelectorAll('.reveal');
if (revealItems.length) {
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealItems.forEach((el) => observer.observe(el));
    } else {
        revealItems.forEach((el) => el.classList.add('visible'));
    }
}

// Footer year
document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
});

/* ============================
   Theme (dark / light)
============================ */
const themeBtn = document.querySelector('[data-theme-toggle]');

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('scart-theme', theme); } catch (err) {}
    if (themeBtn) {
        const label = currentLang === 'en'
            ? (theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme')
            : (theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему');
        themeBtn.setAttribute('aria-label', label);
        themeBtn.setAttribute('title', label);
    }
}

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
        applyTheme(next);
    });
}

/* ============================
   Language (RU / EN)
============================ */
const RU_EN = {
    // Navigation / footer
    "Главная": "Home",
    "Услуги": "Services",
    "Команда": "Team",
    "Вопросы": "FAQ",
    "Связь": "Contacts",
    "О нас": "About",
    "Поддержать нас": "Support us",
    "Поддержать": "Support",
    "Контакты": "Contacts",
    "Навигация": "Navigation",
    "Ресурсы": "Resources",
    "Документы": "Legal",
    "Связаться с нами": "Contact us",
    "Основная навигация": "Main navigation",
    "Открыть меню": "Open menu",
    "· Дизайн: Clarise007 · ©": "· Design: Clarise007 · ©",

    // Page titles and descriptions
    "Scart Adapt — студия озвучки": "Scart Adapt — voice-over studio",
    "Scart Adapt — студия озвучки: дубляж и локализация под ключ.": "Scart Adapt is a voice-over studio: dubbing and localization, turnkey.",
    "Услуги — Scart Adapt": "Services — Scart Adapt",
    "Услуги студии Scart Adapt: дубляж и локализация под ключ.": "Scart Adapt studio services: dubbing and localization, turnkey.",
    "Команда — Scart Adapt": "Team — Scart Adapt",
    "Команда студии Scart Adapt: актёры озвучки, звукорежиссёры и дизайнеры звука.": "The Scart Adapt team: voice actors, sound engineers and sound designers.",
    "Вопросы — Scart Adapt": "FAQ — Scart Adapt",
    "Частые вопросы о студии озвучки Scart Adapt: услуги, сроки, стоимость, исходники.": "Common questions about the Scart Adapt voice-over studio: services, timing, price, source files.",
    "Связь — Scart Adapt": "Contacts — Scart Adapt",
    "Связаться со студией озвучки Scart Adapt: Telegram, Discord, почта.": "Contact the Scart Adapt voice-over studio: Telegram, Discord, email.",
    "Поддержать нас — Scart Adapt": "Support us — Scart Adapt",
    "Как поддержать студию озвучки Scart Adapt: рассказать о нас, оставить отзыв или помочь проекту.": "How to support the Scart Adapt voice-over studio: tell others about us, leave a review or help the project.",

    // Main page
    "Студия озвучки для тех, кто ценит живые голоса, точный тайминг и уважение к исходнику. Дубляж и локализация под ключ": "A voice-over studio for those who value live voices, precise timing and respect for the source. Dubbing and localization, turnkey",

    // Services page
    "Что мы делаем": "What we do",
    "Берём дорожку от идеи до готового звука: голос, чистка, тайминг и финальный микс. Работаем с видео, сериалами, играми, рекламой и подкастами.": "We take a track from idea to finished sound: voice, cleanup, timing and final mix. We work with video, series, games, ads and podcasts.",
    "Дубляж": "Dubbing",
    "Полный дубляж: перевод, распределение ролей, запись голосов, сведение и мастеринг. Смысл и интонации сохраняем, а не пересказываем.": "Full dubbing: translation, role casting, voice recording, mixing and mastering. We keep the meaning and intonation, we do not retell.",
    "Перевод и адаптация текста": "Translation and text adaptation",
    "Подбор голосов под персонажей": "Casting voices for characters",
    "Запись, сведение и мастеринг": "Recording, mixing and mastering",
    "Локализация": "Localization",
    "Адаптируем озвучку под другую страну и язык: перевод, имена, шутки и культурные детали. Зритель слышит естественную речь, а не подстрочник.": "We adapt voice-over for another country and language: translation, names, jokes and cultural details. The viewer hears natural speech, not a word-for-word translation.",
    "Перевод и адаптация текста": "Translation and text adaptation",
    "Подбор голосов под язык": "Casting voices for the language",
    "Укладка в тайминг и губы": "Timing and lip-sync fit",
    "Имена и реалии без потерь": "Names and local details kept intact",
    "Как проходит работа": "How the work goes",
    "Четыре шага от первого сообщения до готовой дорожки.": "Four steps from the first message to the finished track.",
    "Заявка": "Request",
    "Пишете нам в Telegram, Discord или на почту. Рассказываете, что нужно озвучить.": "Write to us on Telegram, Discord or email. Tell us what needs voicing.",
    "Бриф": "Brief",
    "Смотрим исходник, обсуждаем голоса, тайминг и формат. Называем сроки и стоимость.": "We review the source, discuss voices, timing and format. We give the timeline and price.",
    "Запись и монтаж": "Recording and editing",
    "Записываем голоса, чистим звук, укладываем реплики и собираем микс.": "We record voices, clean the sound, place the lines and build the mix.",
    "Проверка и сдача": "Review and delivery",
    "Присылаем результат на проверку. Правки обсуждаем до сдачи готового файла.": "We send the result for review. We discuss edits before the final file is delivered.",
    "Форматы и задачи": "Formats and tasks",
    "Делаем озвучку для разного контента.": "We voice content of many kinds.",
    "Видео и ролики": "Video and clips",
    "Сериалы": "Series",
    "Игры": "Games",
    "Трейлеры": "Trailers",
    "Реклама": "Ads",
    "Подкасты": "Podcasts",
    "Документалки": "Documentaries",
    "Соцсети": "Social media",
    "Партнерство": "Partnership",
    "Нужна озвучка?": "Need voice-over?",
    "Пришлите исходник и короткое описание задачи. Ответим, предложим голоса и назовём сроки.": "Send the source and a short task description. We will reply, suggest voices and give the timeline.",
    "Связаться с нами": "Contact us",
    "Частые вопросы": "FAQ",
    "ЧаВо": "FAQ",

    // Team page
    "Кто делает звук": "Who makes the sound",
    "Небольшая студия, где каждый отвечает за свой участок работы: от текста и голоса до финального микса.": "A small studio where each person owns their part of the work: from text and voice to the final mix.",
    "— студия озвучки для тех, кто ценит живые голоса, точный тайминг и уважение к исходнику. Мы делаем дубляж и локализацию под ключ.": "— a voice-over studio for those who value live voices, precise timing and respect for the source. We do dubbing and localization, turnkey.",
    "Нам важно, чтобы зритель не думал о технике и слышал только историю. Поэтому мы следим за интонацией, попадаем в губы и кадр, а звук оставляем чистым, но живым.": "We want the viewer to think about the story, not the tech. So we watch the intonation, match the lips and the frame, and keep the sound clean but alive.",
    "Что для нас важно": "What matters to us",
    "Живые голоса": "Live voices",
    "Записываем людей, а не синтез. Сохраняем эмоцию и характер персонажа.": "We record people, not synthesis. We keep the emotion and the character.",
    "Точный тайминг": "Precise timing",
    "Реплики ложатся в оригинал по времени. Синхрон держим до кадра.": "Lines fit the original timing. Lip sync holds to the frame.",
    "Уважение к исходнику": "Respect for the source",
    "Не пересказываем текст, а переносим смысл, шутки и атмосферу оригинала.": "We do not retell the text; we carry over the meaning, jokes and mood of the original.",
    "Роль в команде: CEO, Актер озвучки": "Role in the team: CEO, Voice actor",
    "Роль в команде: Дизайн, Актер озвучки": "Role in the team: Design, Voice actor",
    "Роль в команде: Актер озвучки": "Role in the team: Voice actor",
    "Роль в команде: Переводчик, Актер озвучки": "Role in the team: Translator, Voice actor",
    "Роль в команде: Режиссер озвучки, Актер озвучки": "Role in the team: Voice director, Voice actor",
    "Актёры озвучки": "Voice actors",
    "Голоса студии": "Studio voices",
    "Озвучивают роли в дубляже и закаде, держат характер персонажа и попадают в тайминг.": "They voice roles in dubbing and voice-over, keep the character and hit the timing.",
    "Звукорежиссёр": "Sound engineer",
    "Запись и сведение": "Recording and mixing",
    "Записывает и чистит голоса, убирает шум и эхо, сводит дорожки в единый микс.": "Records and cleans voices, removes noise and echo, mixes tracks into one.",
    "Редактор адаптации": "Adaptation editor",
    "Текст и сценарий": "Text and script",
    "Переводит и адаптирует текст так, чтобы он звучал естественно и совпадал по длине с оригиналом.": "Translates and adapts the text so it sounds natural and matches the original length.",
    "Дизайнер звука": "Sound designer",
    "Атмосфера и эффекты": "Ambience and effects",
    "Создаёт атмосферу, подбирает эффекты и музыку, чтобы сцена звучала цельно.": "Creates the ambience, selects effects and music so the scene sounds whole.",
    "Хочешь в команду?": "Want to join?",
    "Если у тебя есть голос, слух или опыт в звуке — напиши нам. Расскажем, как всё устроено.": "If you have a voice, an ear or sound experience, write to us. We will tell you how it works.",
    "Написать нам": "Write to us",
    "Услуги студии": "Studio services",

    // FAQ page
    "Коротко о том, как мы работаем. Если ответа здесь нет — напишите нам, ответим лично.": "Briefly about how we work. If your question is not here, write to us and we will answer in person.",
    "Что такое Scart Adapt?": "What is Scart Adapt?",
    "Scart Adapt — студия озвучки. Мы делаем дубляж и локализацию под ключ: от текста и записи голосов до финального микса.": "Scart Adapt is a voice-over studio. We do dubbing and localization, turnkey: from text and voice recording to the final mix.",
    "Какие услуги вы делаете?": "What services do you offer?",
    "Дубляж и локализацию. Подробное описание каждой услуги есть на странице «Услуги».": "Dubbing and localization. Each service is described on the Services page.",
    "Сколько стоит озвучка?": "How much does voice-over cost?",
    "Цена зависит от длительности, числа голосов, сложности текста и нужной обработки звука. Пришлите исходник — после брифа назовём точную стоимость и сроки.": "The price depends on length, number of voices, text complexity and the sound processing you need. Send the source and after the brief we will give the exact price and timeline.",
    "Сколько времени занимает работа?": "How long does the work take?",
    "Сроки зависят от объёма и сложности проекта. Небольшие ролики обычно делаем быстро, крупные проекты планируем по этапам. Точный срок вы узнаете после брифа.": "Timing depends on the size and complexity of the project. Small clips are usually quick; large projects are planned in stages. You get the exact timeline after the brief.",
    "Можно ли сделать несколько голосов?": "Can you do several voices?",
    "Да. Делаем одноголосую и многоголосую озвучку: подбираем голоса под персонажей и сводим их в один микс.": "Yes. We do single-voice and multi-voice voice-over: we cast voices for characters and mix them into one.",
    "В каком виде присылать исходник?": "In what form should I send the source?",
    "Подойдёт видео или аудио в любом распространённом формате. Если есть оригинальная дорожка отдельно или текст с таймингом — пришлите, это ускорит работу.": "Video or audio in any common format works. If you have the original track separately or a timed script, send it, it speeds up the work.",
    "Что с правами на материалы и конфиденциальностью?": "What about rights and confidentiality?",
    "Исходники и готовые файлы не публикуем без вашего согласия. Права на озвучку передаём заказчику после сдачи проекта.": "We do not publish source files or finished files without your consent. We transfer the voice-over rights to the client after delivery.",
    "Как поддержать студию?": "How can I support the studio?",
    "Расскажите о нас друзьям, оставьте отзыв или напишите нам — варианты поддержки собраны на странице «Поддержать нас».": "Tell your friends about us, leave a review or write to us; the support options are on the Support us page.",
    "Не нашли ответ?": "No answer found?",
    "Напишите нам в Telegram, Discord или на почту. Ответим на любой вопрос о проекте.": "Write to us on Telegram, Discord or email. We will answer any question about the project.",
    "Задать вопрос": "Ask a question",

    // Contacts page
    "Выберите удобный способ связи. Чтобы начать быстрее, приложите исходник и коротко опишите задачу: что озвучить, сколько голосов и к какому сроку.": "Choose the way that suits you. To start faster, attach the source and describe the task briefly: what to voice, how many voices and by when.",
    "Самый быстрый способ. Напишите пару слов о задаче — ответим и обсудим детали.": "The fastest way. Write a few words about the task; we will reply and discuss the details.",
    "Открыть Telegram": "Open Telegram",
    "Удобно для больших проектов и переписки по файлам. Можно писать в личные сообщения.": "Good for big projects and sharing files. You can also send a direct message.",
    "Открыть Discord": "Open Discord",
    "Почта": "Email",
    "Для официальных запросов, коммерческих предложений и больших файлов.": "For official requests, proposals and large files.",
    "Написать на почту": "Send an email",
    "Электронная почта": "Email",
    "Вопросы по заказам": "Order questions",
    "Вопросы по сотрудничеству": "Partnership questions",
    "Скопировать": "Copy",
    "Что написать в первом сообщении": "What to write in the first message",
    "Эти детали помогут быстрее назвать стоимость и сроки.": "These details help us give the price and timeline faster.",
    "Исходник": "Source",
    "Ссылка на видео, аудио или файл. Можно прислать фрагмент для оценки.": "A link to the video, audio or file. A short fragment is enough for an estimate.",
    "Задача": "Task",
    "Дубляж или локализация. И сколько нужно голосов.": "Dubbing or localization. And how many voices you need.",
    "Сроки": "Deadline",
    "Когда нужен результат. Если сроки горят — скажите сразу, посмотрим, что можно сделать.": "When you need the result. If the deadline is tight, tell us right away and we will see what we can do.",
    "Пожелания": "Preferences",
    "Референсы голосов, настроение, примеры, которые нравятся. Всё, что поможет попасть в тон.": "Voice references, mood, examples you like. Anything that helps us hit the tone.",

    // Support page
    "Помочь студии": "Help the studio",
    "Scart Adapt растёт вместе с вашими проектами. Есть несколько простых способов поддержать студию — даже без денег.": "Scart Adapt grows with your projects. There are several simple ways to support the studio, even without money.",
    "Рассказать о нас": "Tell others about us",
    "Поделитесь сайтом или готовой работой с друзьями, в сообществе или на своей странице. Лучшая реклама — ваши рекомендации.": "Share the site or a finished work with friends, in your community or on your page. Your recommendations are the best ad.",
    "Оставить отзыв": "Leave a review",
    "Напишите, как прошла работа: что понравилось, что можно улучшить. Отзывы помогают нам расти и делать звук лучше.": "Tell us how the work went: what you liked, what we can improve. Reviews help us grow and improve the sound.",
    "Поддержать проект": "Support the project",
    "Хотите помочь студии финансово? Напишите нам в Telegram, Discord или на почту — расскажем о способах поддержки.": "Want to help the studio financially? Write to us on Telegram, Discord or email and we will tell you the options.",
    "Зачем это нужно.": "Why it matters.",
    "Поддержка помогает оплачивать оборудование, обновлять программы и брать проекты, которые интересны нам самим, а не только по заказу.": "Support helps us pay for equipment, update software and take projects we find interesting, not only paid orders.",
    "Спасибо, что вы с нами.": "Thank you for being with us.",
    "Каждое сообщение, отзыв и рекомендация делает студию лучше. Даже просто доброе слово — уже большая помощь.": "Every message, review and recommendation makes the studio better. Even a kind word is a big help.",
    "Хотите поддержать?": "Want to support us?",
    "Напишите нам — подскажем, как это сделать удобнее всего.": "Write to us and we will tell you the easiest way.",

    // YouTube page
    "Партнёрам с YouTube — Scart Adapt": "For YouTube partners — Scart Adapt",
    "Партнёрство Scart Adapt с YouTube-блогерами: профессиональный дубляж с английского на русский под ключ.": "Scart Adapt partnership with YouTube bloggers: professional English-to-Russian dubbing, turnkey.",
    "Партнёрам с YouTube": "For YouTube partners",
    "Предложение для блогеров: живой актёрский дубляж вашего контента на русский язык без вложений и рисков.": "An offer for bloggers: live actor dubbing of your content into Russian with no investment and no risk.",
    "Здравствуйте, Блогерки!": "Hello, Bloggers!",
    "Мы обращаемся к вам от лица Scart Adapt — команды по локализации и дубляжу с английского на русский.": "We are writing to you on behalf of Scart Adapt, a team for localization and English-to-Russian dubbing.",
    "Мы следим за вашими каналами и видим огромный потенциал роста для вашего контента среди глобальной русскоязычной аудитории (более 100 млн активных зрителей в Европе, Северной Америке и странах СНГ).": "We follow your channels and see huge growth potential for your content among the global Russian-speaking audience (over 100 million active viewers in Europe, North America and the CIS countries).",
    "Несмотря на то что автоматический нейродубляж (AI-озвучка) на YouTube становится привычным явлением, русскоязычные зрители быстро закрывают ролики с роботизированными голосами — это убивает удержание и портит статистику канала. Настоящий актерский дубляж с живыми эмоциями, интонациями и культурной адаптацией шуток дает кратно более высокую глубину просмотра и превращает случайных зрителей в преданных подписчиков.": "Although automatic neural dubbing (AI voice-over) on YouTube is becoming common, Russian-speaking viewers quickly close videos with robotic voices. This kills retention and hurts the channel stats. Real actor dubbing with live emotions, intonation and cultural adaptation of jokes gives much higher watch depth and turns casual viewers into loyal subscribers.",
    "Мы хотим предложить вам партнерство «под ключ» с нулевым риском, при котором вы ничего не теряете, а только получаете новый источник дохода и аудитории.": "We want to offer you a turnkey partnership with zero risk, where you lose nothing and only gain a new source of income and audience.",
    "Как устроена наша модель (Win-Win):": "How our model works (Win-Win):",
    "Вы забираете 100% дохода с монетизации (AdSense).": "You keep 100% of monetization revenue (AdSense).",
    "Мы запускаем и полностью ведем официальный русскоязычный канал (или передаем дорожки для вашего основного канала). Весь 100% доход от монетизации YouTube AdSense, который приносит русскоязычная аудитория, остается у вас. Для полной прозрачности мы выдаем вам доступ с правами наблюдателя (Viewer) в YouTube Studio.": "We launch and fully run an official Russian-language channel (or hand over the tracks for your main channel). All 100% of YouTube AdSense revenue from the Russian-speaking audience stays with you. For full transparency, we give you Viewer access in YouTube Studio.",
    "На чем зарабатываем мы.": "How we earn.",
    "Мы не претендуем на вашу долю AdSense. Наша команда берет на себя все расходы на продакшн (перевод, работу актеров, саунд-дизайн, обложки) и окупает работу исключительно за счет прямых рекламных интеграций внутри локализованных роликов (строго по согласованию с вашими правилами и стоп-листом).": "We do not claim any share of your AdSense. Our team covers all production costs (translation, actors, sound design, thumbnails) and recoups the work only through direct sponsored integrations inside the localized videos (strictly in line with your rules and stop list).",
    "Ноль усилий и ноль рисков.": "Zero effort and zero risk.",
    "Вы не вкладываете ни доллара и не тратите время своей команды. Если формат вам не подойдет, вы в любой момент можете остановить работу без каких-либо обязательств, сохранив все права на свой контент.": "You invest nothing and spend no time of your team. If the format does not suit you, you can stop the work at any moment with no obligations, keeping all rights to your content.",
    "Чтобы вы могли наглядно сравнить сухой машинный перевод с живой актерской игрой, наша команда готова бесплатно сделать тестовый 60-секундный дубляж любого вашего ролика.": "So you can clearly compare dry machine translation with live acting, our team is ready to make a free 60-second test dub of any of your videos.",
    "Будете ли вы или ваши менеджеры готовы послушать бесплатное демо?": "Would you or your managers be ready to listen to a free demo?",
    "С уважением,": "Best regards,",
    "Команда Scart Adapt": "The Scart Adapt team",

    // YouTube comparison
    "Живой дубляж против ИИ-озвучки": "Live dubbing vs AI voice-over",
    "Три канала одного блогера: оригинал, актёрский дубляж и ИИ-озвучка.": "Three channels of one blogger: the original, actor dubbing and AI voice-over.",
    "Оригинал": "Original",
    "Оригинал на английском": "Original in English",
    "Канал JudeLow — 2,59 млн подписчиков": "JudeLow channel — 2.59M subscribers",
    "3–9,8 млн просмотров": "3–9.8M views",
    "Живой актёрский дубляж": "Live actor dubbing",
    "Актёрский дубляж": "Actor dubbing",
    "Канал JudeLowRussia — 485 тыс. подписчиков": "JudeLowRussia channel — 485K subscribers",
    "1,4–3,2 млн просмотров": "1.4–3.2M views",
    "ИИ-озвучка": "AI voice-over",
    "Канал JudeLow На Русском! — 18,5 тыс. подписчиков": "JudeLow in Russian! channel — 18.5K subscribers",
    "8,9–46 тыс. просмотров": "8.9–46K views",
    "Живой дубляж смотрят в десятки раз больше": "People watch live dubbing tens of times more",
    "На канале с актёрским дубляжом — от 1,4 до 3,2 млн просмотров на ролик. У ИИ-озвучки — от 8,9 до 46 тыс. Зрители дослушивают живые голоса и закрывают роботов.": "On the actor-dubbed channel, a video gets 1.4 to 3.2 million views. AI voice-over gets 8.9 to 46 thousand. Viewers listen to live voices to the end and close the robots."
};

const langBtn = document.querySelector('[data-lang-toggle]');
let currentLang = 'en';
try {
    if (localStorage.getItem('scart-lang-user') === 'ru') currentLang = 'ru';
} catch (err) {}

function normalize(str) {
    return str.replace(/\s+/g, ' ').trim();
}

const i18nNodes = [];
const i18nAttrs = [];

(function collectI18n() {
    if (!document.body) return;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            const parent = node.parentElement;
            if (!parent) return NodeFilter.FILTER_REJECT;
            if (parent.closest('script, style, [data-no-i18n]')) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
        }
    });

    while (walker.nextNode()) {
        const node = walker.currentNode;
        const original = node.nodeValue;
        const key = normalize(original);
        if (Object.prototype.hasOwnProperty.call(RU_EN, key)) {
            i18nNodes.push({ node, ru: original, en: RU_EN[key] });
        }
    }

    document.querySelectorAll('[aria-label], [title], [placeholder]').forEach((el) => {
        ['aria-label', 'title', 'placeholder'].forEach((attr) => {
            if (!el.hasAttribute(attr)) return;
            const original = el.getAttribute(attr);
            const key = normalize(original);
            if (Object.prototype.hasOwnProperty.call(RU_EN, key)) {
                i18nAttrs.push({ el, attr, ru: original, en: RU_EN[key] });
            }
        });
    });
})();

const titleEl = document.querySelector('title');
const metaDesc = document.querySelector('meta[name="description"]');
const metaOriginals = {
    title: titleEl ? titleEl.textContent : null,
    desc: metaDesc ? metaDesc.getAttribute('content') : null
};

function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'ru';
    const en = currentLang === 'en';

    i18nNodes.forEach((item) => {
        item.node.nodeValue = en ? item.en : item.ru;
    });

    i18nAttrs.forEach((item) => {
        item.el.setAttribute(item.attr, en ? item.en : item.ru);
    });

    if (titleEl && metaOriginals.title) {
        const key = normalize(metaOriginals.title);
        titleEl.textContent = en && RU_EN[key] ? RU_EN[key] : metaOriginals.title;
    }
    if (metaDesc && metaOriginals.desc) {
        const key = normalize(metaOriginals.desc);
        metaDesc.setAttribute('content', en && RU_EN[key] ? RU_EN[key] : metaOriginals.desc);
    }

    document.documentElement.lang = currentLang;
    if (langBtn) langBtn.textContent = currentLang === 'en' ? 'EN' : 'RU';

    if (themeBtn) {
        const theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
        applyTheme(theme);
    }
}

if (langBtn) {
    langBtn.addEventListener('click', () => {
        const next = currentLang === 'en' ? 'ru' : 'en';
        applyLanguage(next);
        try { localStorage.setItem('scart-lang-user', next); } catch (err) {}
    });
}

// Init language and theme labels
if (themeBtn) applyTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
if (langBtn) applyLanguage(currentLang);

// Copy email
document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
        const text = button.getAttribute('data-copy');
        const original = button.textContent;

        try {
            await navigator.clipboard.writeText(text);
            button.textContent = currentLang === 'en' ? 'Copied' : 'Скопировано';
        } catch (err) {
            button.textContent = text;
        }

        setTimeout(() => { button.textContent = original; }, 1800);
    });
});
