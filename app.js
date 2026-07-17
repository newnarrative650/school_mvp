const ROOMS = [
  {
    id: "obzh",
    room: "101",
    name: "ОБЖ",
    subtitle: "Основы безопасности от выгорания",
    accent: "#1c63c8",
    image: "./assets/image4.png",
    description: "Отличайте настоящий рабочий пожар от задачи, которую можно спокойно обсудить, перенести или запланировать.",
    lessons: [
      {
        id: "obzh-1",
        title: "Не всё, что горит, нужно тушить прямо сейчас",
        short: "Учимся отличать действительно срочные задачи от тех, которые только выглядят срочными.",
        duration: "10 мин",
        theory: [
          "Срочность и важность — разные характеристики задачи.",
          "Сначала оцени последствия, срок и зависимости.",
          "Если приоритет неясен, его нормально уточнить у автора задачи.",
          "Перегрузка не делает работу качественнее — она повышает риск ошибки."
        ],
        question: "Руководитель прислал новую задачу «на сейчас», а вы уже готовите отчёт к сегодняшнему дедлайну. Какое действие лучше?",
        answers: [
          "Молча бросить отчёт и срочно начать новую задачу",
          "Пообещать сделать обе задачи к обеду",
          "Уточнить, какая задача приоритетнее, и назвать риск для текущего дедлайна"
        ],
        correct: 2,
        feedback: "Вы даёте руководителю понятную картину загрузки и вместе принимаете решение о приоритете.",
        skill: "Умеет расставлять приоритеты"
      },
      {
        id: "obzh-2",
        title: "Как сказать, что задач много",
        short: "Тренируем формулу разговора о загрузке без отказа и невыполнимых обещаний.",
        duration: "10 мин",
        theory: [
          "Сначала перечислите, что уже находится в работе.",
          "Назовите конкретный риск: срок, качество или объём.",
          "Попросите определить приоритет, если он не очевиден.",
          "Предложите реалистичный вариант решения."
        ],
        question: "Какой ответ лучше отправить на сообщение «Сможешь ещё это сделать сегодня?»",
        answers: [
          "Да, конечно, всё успею",
          "Нет, у меня и так слишком много задач",
          "Сейчас заканчиваю отчёт и правки к презентации. Если взять новую задачу сегодня, отчёт сдвинется на завтра. Что приоритетнее?"
        ],
        correct: 2,
        feedback: "Формулировка не звучит как отказ и не обещает невозможного: она делает загрузку прозрачной.",
        skill: "Говорит о перегрузке конструктивно"
      },
      {
        id: "obzh-3",
        title: "Сначала — уточни",
        short: "Учимся выяснять результат, срок, объём и приоритет до начала работы.",
        duration: "8 мин",
        theory: [
          "Размытая просьба почти всегда требует уточнения результата.",
          "Узнайте аудиторию, формат и критерий готовности.",
          "Зафиксируйте точный срок, а не только дату.",
          "Сверьте приоритет новой задачи с текущими."
        ],
        question: "Какой вопрос меньше всего помогает уточнить задачу «Сделай презентацию по проекту к завтра»?",
        answers: [
          "Для кого и зачем готовим презентацию?",
          "Какой ваш любимый шрифт?",
          "К какому времени завтра нужен результат?"
        ],
        correct: 1,
        feedback: "Сначала нужны вопросы о результате, аудитории, материалах, объёме, сроке и приоритете.",
        skill: "Уточняет детали задачи до старта"
      }
    ]
  },
  {
    id: "geometry",
    room: "102",
    name: "Геометрия",
    subtitle: "Геометрия нетворкинга",
    accent: "#f95855",
    image: "./assets/image2.png",
    description: "Учитесь начинать разговор, обращаться за советом и поддерживать профессиональный контакт без неловкости.",
    lessons: [
      {
        id: "geometry-1",
        title: "К кому с этим идти?",
        short: "Определяем нужного адресата вместо сообщения всем подряд.",
        duration: "9 мин",
        theory: [
          "Автор задачи уточнит ожидаемый результат и требования.",
          "Руководитель поможет с приоритетом и сроком.",
          "Профильный эксперт ответит на технический вопрос.",
          "HR подскажет карьерные и организационные возможности."
        ],
        question: "Вам нужно изменить срок задачи из-за новой приоритетной работы. К кому обратиться первым?",
        answers: ["К любому коллеге", "К руководителю или автору задачи", "В общий чат компании"],
        correct: 1,
        feedback: "Срок и приоритет согласуют с тем, кто отвечает за задачу и распределение работы.",
        skill: "Находит правильного адресата"
      },
      {
        id: "geometry-2",
        title: "Представься",
        short: "Собираем короткую самопрезентацию из четырёх смысловых блоков.",
        duration: "12 мин",
        theory: [
          "Начните с текущей точки: учитесь, ищете работу или меняете направление.",
          "Назовите релевантный опыт — учебный, волонтёрский или личный.",
          "Скажите, какие задачи и направление вам интересны.",
          "Завершите понятной целью разговора."
        ],
        question: "Какой вариант лучше подходит для первого знакомства на карьерном мероприятии?",
        answers: [
          "Я Алексей, вообще много чем интересуюсь",
          "Я заканчиваю экономический факультет, работал с данными в учебном проекте и ищу стажировку в аналитике",
          "Вся информация есть в моём резюме"
        ],
        correct: 1,
        feedback: "Короткая формула показывает текущую точку, опыт, интерес и цель.",
        skill: "Понятно представляет себя"
      },
      {
        id: "geometry-3",
        title: "Где искать знакомства",
        short: "Собираем личный маршрут к людям из интересующей сферы.",
        duration: "8 мин",
        theory: [
          "Карьерные дни помогают узнать о профессиях и компаниях.",
          "Хакатоны дают опыт решения реальной задачи в команде.",
          "Профильные чаты удобны для регулярного общения.",
          "Программы стажировок связывают обучение с первым опытом."
        ],
        question: "Где лучше всего попробовать решить реальную задачу в команде за короткое время?",
        answers: ["На хакатоне", "В новостном канале", "В каталоге вакансий"],
        correct: 0,
        feedback: "Хакатон даёт ограниченную по времени реальную задачу, команду и контакт с экспертами.",
        skill: "Строит маршрут профессиональных знакомств"
      }
    ]
  },
  {
    id: "language",
    room: "103",
    name: "Иностранный язык",
    subtitle: "Язык рабочей среды",
    accent: "#2d75d6",
    image: "./assets/image7.png",
    description: "Переводите язык вакансий, чатов, задач и встреч на понятный человеческий.",
    lessons: [
      {
        id: "language-1",
        title: "Переводчик с рабочего на человеческий",
        short: "Разбираем дедлайн, фидбек, апрув, EOD и follow-up.",
        duration: "8 мин",
        theory: [
          "Дедлайн — срок завершения задачи.",
          "Фидбек — обратная связь по работе.",
          "Апрув — окончательное согласование.",
          "Follow-up — итог или напоминание после разговора."
        ],
        question: "Что означает EOD в рабочем сообщении?",
        answers: ["Начало рабочего дня", "До конца рабочего дня", "Окончательное согласование"],
        correct: 1,
        feedback: "EOD расшифровывается как end of day — до конца рабочего дня.",
        skill: "Понимает базовые рабочие термины"
      },
      {
        id: "language-2",
        title: "Что такое Agile",
        short: "Знакомимся с короткими этапами, обратной связью и Scrum-доской.",
        duration: "11 мин",
        theory: [
          "Большую работу делят на короткие понятные этапы.",
          "У каждой задачи должен быть проверяемый результат.",
          "Промежуточный результат показывают до идеального финала.",
          "Следующий план корректируют на основе обратной связи."
        ],
        question: "В какую колонку Scrum-доски попадёт задача, результат которой отправили на согласование?",
        answers: ["Бэклог", "На проверке", "Готово"],
        correct: 1,
        feedback: "Задача ещё не принята, поэтому она находится на проверке.",
        skill: "Понимает движение задачи по Scrum-доске"
      },
      {
        id: "language-3",
        title: "Кто есть кто",
        short: "Разделяем экспертную и управленческую карьерные лестницы.",
        duration: "9 мин",
        theory: [
          "Junior, middle и senior описывают уровень самостоятельности специалиста.",
          "Team lead отвечает за работу одной команды.",
          "Head руководит несколькими командами или направлением.",
          "CEO отвечает за компанию в целом."
        ],
        question: "Кто обычно отвечает за работу одной команды?",
        answers: ["Middle", "Team lead", "CEO"],
        correct: 1,
        feedback: "Team lead координирует работу команды, помогает людям и отвечает за общий результат.",
        skill: "Различает роли и уровни ответственности"
      }
    ]
  },
  {
    id: "literature",
    room: "104",
    name: "Литература",
    subtitle: "Чтение между строк",
    accent: "#0e448f",
    image: "./assets/image10.png",
    description: "Отделяйте факты в рабочих сообщениях от тревожных догадок и вовремя уточняйте контекст.",
    lessons: [
      {
        id: "literature-1",
        title: "Перевод с офисного на человеческий",
        short: "Превращаем «докрутить» и «сделать вау» в конкретный запрос.",
        duration: "9 мин",
        theory: [
          "Размытая фраза не является готовой правкой.",
          "Ищите желаемый эффект и ограничение.",
          "Не принимайте общую формулировку на свой счёт.",
          "После перевода всё равно задайте уточняющий вопрос."
        ],
        question: "Как точнее перевести фразу «Хочется вау, но без перегруза»?",
        answers: [
          "Добавить как можно больше анимации",
          "Найти один сильный визуальный приём и убрать конкурирующие элементы",
          "Полностью переделать проект"
        ],
        correct: 1,
        feedback: "Фраза сочетает запрос на сильный эффект и ограничение по количеству деталей.",
        skill: "Переводит размытый фидбек в действие"
      },
      {
        id: "literature-2",
        title: "Краткое содержание созвона",
        short: "Фиксируем решение, ответственных и открытые вопросы.",
        duration: "12 мин",
        theory: [
          "Отделите обсуждавшиеся идеи от принятого решения.",
          "Запишите, кто и что делает дальше.",
          "Отдельно перечислите открытые вопросы.",
          "Отправьте итог участникам в одном коротком сообщении."
        ],
        question: "Что обязательно должно быть в хорошем итоге созвона?",
        answers: ["Все реплики по порядку", "Решение, ответственные и открытые вопросы", "Только ссылка на запись"],
        correct: 1,
        feedback: "Так обсуждение превращается в понятные договорённости и следующие действия.",
        skill: "Фиксирует договорённости после встречи"
      },
      {
        id: "literature-3",
        title: "Пропущенная глава",
        short: "Восстанавливаем контекст до начала работы.",
        duration: "8 мин",
        theory: [
          "Одно сообщение редко содержит всю историю решения.",
          "Уточните, какие варианты обсуждались ранее.",
          "Выясните, что должно произойти до следующего шага.",
          "Зафиксируйте, кто даёт разрешение двигаться дальше."
        ],
        question: "Вы получили фразу «Оставляем первый вариант, но клиенту пока не отправляем». Что важнее всего уточнить?",
        answers: ["Почему сообщение без эмодзи", "Что нужно сделать до отправки и кто её разрешит", "Когда автор уйдёт в отпуск"],
        correct: 1,
        feedback: "Без этих деталей легко перепутать паузу с сигналом срочно готовить новые правки.",
        skill: "Восстанавливает недостающий контекст"
      }
    ]
  },
  {
    id: "society",
    room: "105",
    name: "Обществознание",
    subtitle: "Командная работа",
    accent: "#f95855",
    image: "./assets/image6.png",
    description: "Делайте свою часть работы понятной другим и помогайте общему процессу двигаться дальше.",
    lessons: [
      {
        id: "society-1",
        title: "Устав класса",
        short: "Разбираем пять базовых правил предсказуемой командной работы.",
        duration: "9 мин",
        theory: [
          "Важные решения фиксируем.",
          "Об изменениях предупреждаем заранее.",
          "Общее не меняем в одиночку, ошибки не скрываем.",
          "Спорим с идеей, а не с человеком."
        ],
        question: "После созвона непонятно, какой вариант утвердили. Что делать?",
        answers: [
          "Дождаться, пока кто-нибудь спросит",
          "Записать решение и отправить участникам на подтверждение",
          "Начать делать понравившийся вариант"
        ],
        correct: 1,
        feedback: "Фиксация решения синхронизирует команду и даёт возможность сразу исправить недопонимание.",
        skill: "Фиксирует командные договорённости"
      },
      {
        id: "society-2",
        title: "Передай листочек",
        short: "Передаём результат так, чтобы коллега мог сразу продолжить.",
        duration: "10 мин",
        theory: [
          "Дайте ссылку на актуальную версию.",
          "Коротко опишите сделанное и важные решения.",
          "Перечислите, что осталось закончить.",
          "Сформулируйте понятный следующий шаг."
        ],
        question: "С чего лучше начать сообщение при передаче работы?",
        answers: ["С описания того, что передаётся", "С извинений за объём", "С истории проекта от самого начала"],
        correct: 0,
        feedback: "Адресату сначала нужно понять, что именно он получает, а затем — где версия, что сделано и что делать дальше.",
        skill: "Передаёт работу без потери контекста"
      },
      {
        id: "society-3",
        title: "Спорим по делу",
        short: "Обсуждаем идею и риски без оценки человека.",
        duration: "8 мин",
        theory: [
          "Несогласие помогает, если обсуждается решение, а не человек.",
          "Называйте конкретный риск и его влияние на общую задачу.",
          "Сравнивайте варианты по одинаковым критериям.",
          "Предлагайте следующий шаг для проверки гипотезы."
        ],
        question: "Какая реплика помогает найти решение?",
        answers: ["Ты опять всё усложняешь", "Это вообще плохая идея", "Давайте сравним оба варианта по сроку, стоимости и эффекту"],
        correct: 2,
        feedback: "Общие критерии переводят спор с оценки людей на проверяемое сравнение вариантов.",
        skill: "Обсуждает разногласия конструктивно"
      }
    ]
  }
];

const STORAGE_KEY = "sovcombank-school-mvp-v1";

const defaultState = () => ({
  view: "entry",
  user: { name: "", contact: "", email: "" },
  subscribed: false,
  completed: [],
  points: 0,
  currentRoomId: null,
  currentLessonId: null,
  lessonStep: 0,
  selectedAnswer: null,
  answerChecked: false,
  modal: null,
  panel: null
});

let state = loadState();
const app = document.querySelector("#app");

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return stored ? { ...defaultState(), ...stored, modal: null, panel: null } : defaultState();
  } catch {
    return defaultState();
  }
}

function saveState() {
  const persistable = { ...state, modal: null, panel: null };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
}

function setState(patch, { persist = true } = {}) {
  state = { ...state, ...patch };
  if (persist) saveState();
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function getRoom(id = state.currentRoomId) {
  return ROOMS.find((room) => room.id === id);
}

function getLesson(id = state.currentLessonId) {
  for (const room of ROOMS) {
    const lesson = room.lessons.find((item) => item.id === id);
    if (lesson) return { room, lesson };
  }
  return null;
}

function completedInRoom(room) {
  return room.lessons.filter((lesson) => state.completed.includes(lesson.id)).length;
}

function levelInfo() {
  const count = state.completed.length;
  if (count >= 12) return { index: 5, label: "Тимлид" };
  if (count >= 9) return { index: 4, label: "Сеньор" };
  if (count >= 6) return { index: 3, label: "Мидл" };
  if (count >= 3) return { index: 2, label: "Джун" };
  return { index: 1, label: "Стажёр" };
}

function initials(name = state.user.name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "У";
  return parts.slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function showToast(message) {
  const root = document.querySelector("#toast-root");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  root.appendChild(toast);
  window.setTimeout(() => toast.remove(), 3200);
}

function render() {
  const view = state.view;
  if (view === "entry") app.innerHTML = renderEntry();
  else if (view === "guard") app.innerHTML = renderGuard();
  else if (view === "corridor") app.innerHTML = renderCorridor();
  else if (view === "room") app.innerHTML = renderRoom();
  else if (view === "lesson") app.innerHTML = renderLesson();
  else app.innerHTML = renderEntry();

  if (state.modal) app.insertAdjacentHTML("beforeend", renderModal());
  if (state.panel) app.insertAdjacentHTML("beforeend", renderPanel());
  bindEvents();
}

function renderEntry() {
  return `
    <main class="screen scene-screen entry-screen">
      <img class="scene-image" src="./assets/image5.png" alt="Иллюстрированный фасад Школы рабочей жизни" />
      <div class="scene-scrim"></div>
      <span class="entry-note">Интерактивный MVP</span>
      <h1 class="sr-only">Школа рабочей жизни</h1>
      <button class="primary-button entry-cta" data-action="enter-school">
        Войти в школу <span class="button-arrow" aria-hidden="true">→</span>
      </button>
    </main>`;
}

function renderGuard() {
  return `
    <main class="screen guard-screen scene-screen">
      <img class="scene-image" src="./assets/image9.png" alt="Школьный холл и пост регистрации" />
      <div class="scene-scrim"></div>
      <section class="registration-card" aria-labelledby="registration-title">
        <div class="registration-brand"><span class="brand-mark" aria-hidden="true"></span> Школа рабочей жизни</div>
        <h1 id="registration-title">Добро пожаловать</h1>
        <p>Отметьтесь на посту охраны, чтобы подняться к кабинетам.</p>
        <form class="form-stack" id="registration-form">
          <label class="field">
            <span>Имя</span>
            <input name="name" autocomplete="name" placeholder="Например, Алексей" value="${escapeHtml(state.user.name)}" required />
          </label>
          <label class="field">
            <span>Телефон или Telegram</span>
            <input name="contact" autocomplete="tel" placeholder="+7 999 000-00-00 или @username" value="${escapeHtml(state.user.contact)}" required />
          </label>
          <label class="field">
            <span>Электронная почта</span>
            <input name="email" type="email" autocomplete="email" placeholder="name@example.ru" value="${escapeHtml(state.user.email)}" required />
          </label>
          <button class="primary-button" type="submit">Подняться к кабинетам <span aria-hidden="true">→</span></button>
        </form>
        <p class="privacy-note">В MVP данные никуда не отправляются и сохраняются только в этом браузере.</p>
      </section>
    </main>`;
}

function renderCorridor() {
  const level = levelInfo();
  const doors = ROOMS.map((room) => {
    const done = completedInRoom(room);
    return `
      <div class="door-wrap" style="--door-accent:${room.accent}">
        <button class="door" data-action="open-room" data-room-id="${room.id}" data-room="${room.room}" aria-label="${room.name}. ${room.subtitle}. Пройдено ${done} из 3 уроков">
          <span class="door-title">${room.name}</span>
          <span class="door-skill">${room.subtitle}</span>
          <span class="door-progress">${done} из 3 уроков пройдено</span>
        </button>
        <div class="door-tooltip" aria-hidden="true">
          <strong>${room.name}: ${room.subtitle}</strong>
          <span>${room.description}</span>
        </div>
      </div>`;
  }).join("");

  return `
    <main class="corridor-screen">
      <header class="corridor-topbar">
        <button class="profile-chip" data-action="open-panel" data-panel="profile" aria-label="Открыть профиль">
          <span class="avatar">${initials()}</span>
          <span><span class="profile-name">${escapeHtml(state.user.name || "Ученик")}</span><span class="profile-level">Статус: ${level.label}</span></span>
          <span class="profile-points">★ ${state.points}</span>
        </button>
        <div class="school-heading">
          <div class="brand-line"><span class="brand-mark" aria-hidden="true"></span> Школа рабочей жизни</div>
          <h1>Выберите кабинет</h1>
          <p>Начать можно с любого предмета</p>
        </div>
        <button class="schedule-button" data-action="open-panel" data-panel="schedule"><span aria-hidden="true">▣</span><span>Расписание</span></button>
      </header>
      <section class="doors-stage" aria-label="Кабинеты школы">${doors}</section>
    </main>`;
}

function renderRoom() {
  const room = getRoom();
  if (!room) {
    state.view = "corridor";
    return renderCorridor();
  }
  const done = completedInRoom(room);
  const cards = room.lessons.map((lesson, index) => {
    const isComplete = state.completed.includes(lesson.id);
    return `
      <button class="lesson-card ${isComplete ? "is-complete" : ""}" data-action="start-lesson" data-lesson-id="${lesson.id}">
        <span class="lesson-number">${index + 1}</span>
        <h2>${lesson.title}</h2>
        <p>${lesson.short}</p>
        <span class="lesson-card-footer"><span>${lesson.duration}</span><span>${isComplete ? "✓ Зачтено" : "Начать →"}</span></span>
      </button>`;
  }).join("");

  return `
    <main class="room-screen">
      <img class="room-background" src="${room.image}" alt="" />
      <div class="room-content">
        <header class="room-topbar">
          <button class="ghost-button" data-action="go-corridor">← В коридор</button>
          <div class="room-status">
            <div class="progress-meta"><span>Прогресс по кабинету</span><span>${done} / 3 урока</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${(done / 3) * 100}%"></div></div>
          </div>
          <div class="points-pill">★ ${state.points} баллов</div>
        </header>
        <section class="room-hero">
          <div class="room-title-card">
            <h1>${room.name}</h1>
            <p>${room.subtitle}</p>
          </div>
          <div class="lesson-cards">${cards}</div>
        </section>
      </div>
    </main>`;
}

function renderLesson() {
  const found = getLesson();
  if (!found) {
    state.view = "corridor";
    return renderCorridor();
  }
  const { room, lesson } = found;
  const steps = [34, 67, 100];
  const labels = ["Урок", "Домашнее задание", "Зачёт"];
  let content = "";

  if (state.lessonStep === 0) content = renderTheory(room, lesson);
  else if (state.lessonStep === 1) content = renderPractice(room, lesson);
  else content = renderCredit(room, lesson);

  return `
    <main class="lesson-shell" style="--lesson-image:url('${room.image}')">
      <header class="lesson-topbar">
        <button class="ghost-button" data-action="back-to-room">← В кабинет</button>
        <div class="lesson-progress">
          <div class="progress-meta"><span>${labels[state.lessonStep]} · ${lesson.title}</span><span>${state.lessonStep + 1} / 3</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${steps[state.lessonStep]}%"></div></div>
        </div>
        <div class="points-pill">★ ${state.points}</div>
      </header>
      ${content}
    </main>`;
}

function renderTheory(room, lesson) {
  const bullets = lesson.theory.map((item) => `<li>${item}</li>`).join("");
  return `
    <section class="lesson-main">
      <div class="lesson-kicker">${room.name} · мини-лекция</div>
      <h1>${lesson.title}</h1>
      <p class="lesson-lead">${lesson.short}</p>
      <div class="theory-grid">
        <article class="video-card">
          <div class="play-orb" aria-hidden="true">▶</div>
          <h2>Экспертный разбор</h2>
          <p>В MVP вместо видео используется короткий конспект. Механика и место под видео уже заложены.</p>
        </article>
        <aside class="cheatsheet">
          <h2>Шпаргалка</h2>
          <ul>${bullets}</ul>
        </aside>
      </div>
      <div class="lesson-actions"><button class="primary-button" data-action="lesson-next">К заданию →</button></div>
    </section>`;
}

function renderPractice(room, lesson) {
  const answers = lesson.answers.map((answer, index) => {
    const selected = state.selectedAnswer === index;
    const checkedClass = state.answerChecked
      ? index === lesson.correct
        ? "is-correct"
        : selected
          ? "is-wrong"
          : ""
      : selected
        ? "is-selected"
        : "";
    return `
      <button class="answer-option ${checkedClass}" data-action="select-answer" data-answer-index="${index}" ${state.answerChecked ? "disabled" : ""}>
        <span class="answer-index">${String.fromCharCode(65 + index)}</span>
        <span>${answer}</span>
      </button>`;
  }).join("");

  const isCorrect = state.answerChecked && state.selectedAnswer === lesson.correct;
  const feedback = state.answerChecked
    ? `<div class="feedback-box ${isCorrect ? "success" : "error"}">${isCorrect ? `<strong>Верно.</strong> ${lesson.feedback}` : "Почти. Посмотрите на верный вариант и попробуйте закрепить логику ответа."}</div>`
    : "";

  return `
    <section class="lesson-main">
      <div class="lesson-kicker">${room.name} · практика</div>
      <h1>Домашнее задание</h1>
      <p class="lesson-lead">Примените идею урока в короткой рабочей ситуации.</p>
      <article class="practice-card">
        <h2>${lesson.question}</h2>
        <p>Выберите один наиболее точный вариант.</p>
        <div class="answers">${answers}</div>
        ${feedback}
        <div class="lesson-actions">
          ${state.answerChecked
            ? isCorrect
              ? `<button class="primary-button" data-action="lesson-next">Получить зачёт →</button>`
              : `<button class="secondary-button" data-action="retry-answer">Попробовать снова</button>`
            : `<button class="primary-button" data-action="check-answer" ${state.selectedAnswer === null ? "disabled" : ""}>Проверить</button>`}
        </div>
      </article>
    </section>`;
}

function renderCredit(room, lesson) {
  const alreadyCompleted = state.completed.includes(lesson.id);
  return `
    <section class="lesson-main">
      <div class="lesson-kicker">${room.name} · зачёт</div>
      <div class="credit-card">
        <div class="credit-visual">
          <div class="shield" aria-hidden="true">✓</div>
          <strong>Оценка 5 / 5</strong>
        </div>
        <div class="credit-copy">
          <h2>Отличная работа!</h2>
          <p>${alreadyCompleted ? "Этот урок уже есть в вашем дневнике." : "Урок пройден, задание выполнено. Навык добавлен в ваш профиль."}</p>
          <div class="skill-award"><span>Получен навык</span><strong>${lesson.skill}</strong></div>
          <div class="lesson-actions">
            <button class="secondary-button" data-action="open-panel" data-panel="profile">Смотреть навыки</button>
            <button class="primary-button" data-action="finish-lesson">${alreadyCompleted ? "Вернуться в кабинет" : "Забрать 20 баллов"} →</button>
          </div>
        </div>
      </div>
    </section>`;
}

function renderModal() {
  if (state.modal !== "vk") return "";
  return `
    <div class="modal-backdrop" role="presentation">
      <section class="modal" role="dialog" aria-modal="true" aria-labelledby="vk-title">
        <div class="modal-icon" aria-hidden="true">VK</div>
        <h2 id="vk-title">Один шаг до уроков</h2>
        <p>Подпишитесь на сообщество Совкомбанка во ВКонтакте, чтобы не пропускать новые уроки и карьерные материалы.</p>
        <div class="modal-actions">
          <button class="secondary-button" data-action="open-vk">Открыть ВКонтакте</button>
          <button class="primary-button" data-action="confirm-vk">Я подписался — продолжить</button>
        </div>
      </section>
    </div>`;
}

function renderPanel() {
  const level = levelInfo();
  const panelContent = state.panel === "profile" ? renderProfilePanel(level) : renderSchedulePanel();
  return `
    <div class="panel-backdrop" data-action="close-panel">
      <aside class="side-panel" role="dialog" aria-modal="true" aria-label="${state.panel === "profile" ? "Профиль" : "Расписание"}" data-panel-body>
        <div class="panel-header"><h2>${state.panel === "profile" ? "Дневник" : "Расписание"}</h2><button class="icon-button" data-action="close-panel" aria-label="Закрыть">×</button></div>
        ${panelContent}
      </aside>
    </div>`;
}

function renderProfilePanel(level) {
  const skills = ROOMS.flatMap((room) => room.lessons)
    .filter((lesson) => state.completed.includes(lesson.id))
    .map((lesson) => `<li><span class="skill-badge">✓</span><span>${lesson.skill}</span><span>+20</span></li>`)
    .join("");
  return `
    <div class="profile-hero"><span class="avatar">${initials()}</span><div><h3>${escapeHtml(state.user.name || "Ученик")}</h3><p>Уровень ${level.index} · ${level.label} · ${state.points} баллов</p></div></div>
    <section class="panel-section"><h3>Полученные навыки</h3>${skills ? `<ul class="skill-list">${skills}</ul>` : `<div class="empty-state">Пройдите первый урок — здесь появится ваш новый навык.</div>`}</section>
    <button class="danger-link" data-action="reset-progress">Сбросить демо-прогресс</button>`;
}

function renderSchedulePanel() {
  const items = ROOMS.map((room) => {
    const done = completedInRoom(room);
    return `<li class="schedule-item"><span class="skill-badge">${room.room}</span><span><strong>${room.name}</strong><br><small>${room.subtitle}</small></span><span>${done}/3</span></li>`;
  }).join("");
  return `<section class="panel-section"><h3>Сегодня в расписании</h3><p>Не выгореть. Понять тимлида. Договориться с командой. Начать можно с любого кабинета.</p><ul class="schedule-list">${items}</ul></section>`;
}

function bindEvents() {
  document.querySelectorAll("[data-action]").forEach((element) => {
    element.addEventListener("click", handleAction);
  });
  const form = document.querySelector("#registration-form");
  if (form) form.addEventListener("submit", handleRegistration);
  const panelBody = document.querySelector("[data-panel-body]");
  if (panelBody) panelBody.addEventListener("click", (event) => event.stopPropagation());
}

function handleAction(event) {
  const target = event.currentTarget;
  const action = target.dataset.action;
  if (action === "enter-school") setState({ view: "guard" });
  if (action === "open-room") setState({ view: "room", currentRoomId: target.dataset.roomId });
  if (action === "go-corridor") setState({ view: "corridor", currentRoomId: null });
  if (action === "start-lesson") setState({ view: "lesson", currentLessonId: target.dataset.lessonId, lessonStep: 0, selectedAnswer: null, answerChecked: false });
  if (action === "back-to-room") setState({ view: "room", lessonStep: 0, selectedAnswer: null, answerChecked: false });
  if (action === "lesson-next") setState({ lessonStep: Math.min(2, state.lessonStep + 1), selectedAnswer: null, answerChecked: false });
  if (action === "select-answer") setState({ selectedAnswer: Number(target.dataset.answerIndex) }, { persist: false });
  if (action === "check-answer") setState({ answerChecked: true }, { persist: false });
  if (action === "retry-answer") setState({ selectedAnswer: null, answerChecked: false }, { persist: false });
  if (action === "finish-lesson") finishLesson();
  if (action === "open-panel") setState({ panel: target.dataset.panel }, { persist: false });
  if (action === "close-panel") {
    setState({ panel: null }, { persist: false });
  }
  if (action === "open-vk") {
    window.open("https://vk.com/sovcombank", "_blank", "noopener,noreferrer");
    showToast("Группа открыта в новой вкладке");
  }
  if (action === "confirm-vk") setState({ subscribed: true, modal: null, view: "corridor" });
  if (action === "reset-progress") resetProgress();
}

function handleRegistration(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const user = {
    name: String(formData.get("name") || "").trim(),
    contact: String(formData.get("contact") || "").trim(),
    email: String(formData.get("email") || "").trim()
  };
  if (!user.name || !user.contact || !user.email) {
    showToast("Заполните все поля");
    return;
  }
  setState({ user, modal: state.subscribed ? null : "vk", view: state.subscribed ? "corridor" : "guard" });
}

function finishLesson() {
  const found = getLesson();
  if (!found) return;
  const isNew = !state.completed.includes(found.lesson.id);
  const completed = isNew ? [...state.completed, found.lesson.id] : state.completed;
  const points = isNew ? state.points + 20 : state.points;
  setState({ completed, points, view: "room", lessonStep: 0, selectedAnswer: null, answerChecked: false });
  showToast(isNew ? `Навык получен: ${found.lesson.skill}` : "Возвращаемся в кабинет");
}

function resetProgress() {
  const keepUser = state.user;
  localStorage.removeItem(STORAGE_KEY);
  state = { ...defaultState(), view: "corridor", user: keepUser, subscribed: true };
  saveState();
  render();
  showToast("Демо-прогресс сброшен");
}

render();
