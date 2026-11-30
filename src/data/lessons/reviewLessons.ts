import { Lesson } from '../../types/course';

export const reviewLessons: Lesson[] = [
  // Повторення 1: Modal Verbs
  {
    id: 'review-modals',
    number: 10,
    category: 'review',
    categoryLabel: 'Коротке повторення',
    contextBadge: 'Повторення · 20 швидких завдань',
    title: 'Повторення: Modal Verbs (must, have to, should, might)',
    subtitle: 'Швидке закріплення правил обов’язку, відсутності потреби (don’t have to vs mustn’t), порад та припущень на роботі.',
    durationMinutes: 20,
    isShortReview: true,
    explanation: {
      summary:
        'Коротке нагадування ключової різниці модальних дієслів у робочому й побутовому житті в Ірландії. Найчастіша пастка: різниця між mustn’t (суворо заборонено!) та don’t have to (не обов’язково, але можна).',
      formulaRows: [
        {
          form: 'Обов’язок (правила)',
          structure: 'have to / has to / must + V1',
          example: 'You must tap your Leap Card / I have to wear safety boots.',
          translation: 'Ти мусиш прикласти картку / Я маю носити захисне взуття.',
        },
        {
          form: 'Заборона vs Немає потреби',
          structure: "mustn't (заборонено)  |  don't have to (необов’язково)",
          example: "You mustn't smoke inside. You don't have to print the ticket.",
          translation: 'Палити всередині заборонено. Друкувати квиток не обов’язково.',
        },
        {
          form: 'Порада і Припущення',
          structure: 'should / shouldn’t + V1  |  might / may + V1',
          example: 'You should check your payslip. It might rain this afternoon.',
          translation: 'Тобі варто перевірити квитанцію. Вдень може піти дощ.',
        },
      ],
      rules: [
        {
          title: 'Головна відмінність: don’t have to vs mustn’t',
          description:
            '«I don’t have to work tomorrow» означає вільний день (не треба працювати). «You mustn’t share passwords» означає сувору заборону (цього робити не можна!).',
          examples: [
            {
              en: "Tomorrow is a Bank Holiday, so we don't have to go to the office.",
              uk: 'Завтра державний вихідний, тому нам не треба йти в офіс.',
            },
            {
              en: "You mustn't park here—it's a bus lane.",
              uk: 'Тут заборонено паркуватися — це смуга для автобусів.',
            },
          ],
        },
      ],
      commonMistakes: [
        {
          wrong: 'I must to finish this report today.',
          right: 'I must finish this report today.',
          note: 'Після must, should, might, can частка to не ставиться (але have TO!).',
        },
        {
          wrong: "You don't must pay right now.",
          right: "You don't have to pay right now.",
          note: 'Для «не обов’язково» завжди використовуйте don’t have to.',
        },
      ],
      keyVocabulary: [
        { word: 'mandatory', translation: 'обов’язковий', example: 'Safety training is mandatory for all staff.' },
        { word: 'be allowed to', translation: 'мати дозвіл', example: 'Are we allowed to work remotely on Fridays?' },
      ],
    },
    tasks: [
      { id: 1, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'choice', prompt: 'Оберіть правильний варіант (немає потреби):', context: 'Saturday is my day off, so I ___ wake up early.', options: ["don't have to", "mustn't", "shouldn't"], answer: "don't have to", explanation: 'Немає необхідності — don’t have to.' },
      { id: 2, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'choice', prompt: 'Оберіть правильний варіант (сувора заборона):', context: 'You ___ enter the warehouse without a safety vest.', options: ["mustn't", "don't have to", 'might not'], answer: "mustn't", explanation: 'Заборона за правилами безпеки — mustn’t.' },
      { id: 3, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'choice', prompt: 'Оберіть модальне дієслово для поради:', context: 'You look exhausted. You ___ take a short break.', options: ['should', 'have', 'mustn’t'], answer: 'should', explanation: 'Порада — should.' },
      { id: 4, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'choice', prompt: 'Оберіть слово для припущення (50/50):', context: 'Take a jacket—it ___ rain later in Dublin.', options: ['might', 'mustn’t', 'has to'], answer: 'might', explanation: 'Можливо, але не на 100% — might.' },
      { id: 5, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'choice', prompt: 'Оберіть правильне питання про обов’язок:', context: '___ we bring our passports to the bank?', options: ['Do ... have to', 'Must ... to', 'Should ... to'], answer: 'Do ... have to', explanation: 'Питання з have to: Do we have to...?' },
      { id: 6, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'choice', prompt: 'Оберіть правильну форму в минулому часі:', context: 'Yesterday I ___ stay late to finish the audit.', options: ['had to', 'musted', 'have to'], answer: 'had to', explanation: 'У минулому часі must і have to мають єдину форму had to.' },
      { id: 7, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'choice', prompt: 'Оберіть правильний варіант без to:', context: 'He can ___ fluent English when he is relaxed.', options: ['speak', 'to speak', 'speaking'], answer: 'speak', explanation: 'Після can ставимо базову форму без to.' },
      { id: 8, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'choice', prompt: 'Оберіть правильний вираз для дозволу:', context: 'Are staff ___ take breaks whenever they need?', options: ['allowed to', 'must to', 'can to'], answer: 'allowed to', explanation: 'Be allowed to — мати дозвіл.' },
      { id: 9, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'choice', prompt: 'Оберіть логічну пораду:', context: 'You ___ ignore emails from Revenue.', options: ["shouldn't", 'must', "don't have to"], answer: "shouldn't", explanation: 'Не варто ігнорувати листи від податкової — shouldn’t.' },
      { id: 10, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'choice', prompt: 'Оберіть форму для 3-ї особи:', context: 'My colleague ___ commute for an hour every day.', options: ['has to', 'have to', 'musts'], answer: 'has to', explanation: 'Для he/she/it вживаємо has to.' },
      { id: 11, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'fill', prompt: 'Впишіть пропущене слово (не обов’язково):', context: 'You ___ have to pay in cash—card is fine too.', answer: "don't", acceptedAnswers: ['do not'], hint: 'do not / don’t.', explanation: "You don't have to pay in cash." },
      { id: 12, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'fill', prompt: 'Впишіть модальне слово для поради:', context: 'You ___ definitely visit Glendalough when your family comes.', answer: 'should', hint: 'Тепла порада — should.', explanation: 'You should definitely visit...' },
      { id: 13, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'fill', prompt: 'Впишіть форму минулого часу від must/have to:', context: 'Last month I ___ pay a security deposit for the flat.', answer: 'had to', hint: 'Минула форма — had to.', explanation: 'Last month I had to pay...' },
      { id: 14, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'fill', prompt: 'Впишіть пропущене слово (можливо):', context: 'The train ___ be delayed because of the wind.', answer: 'might', acceptedAnswers: ['may', 'could'], hint: 'might / may / could.', explanation: 'The train might be delayed.' },
      { id: 15, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'fill', prompt: 'Впишіть слово для заборони:', context: 'Employees ___ share client data outside the company.', answer: "mustn't", acceptedAnswers: ['must not'], hint: "must not / mustn't.", explanation: "Employees mustn't share client data." },
      { id: 16, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'order', prompt: 'Складіть речення: «Тобі не обов’язково приходити раніше».', options: ['early.', "don't", 'come', 'have', 'You', 'to'], answer: "You don't have to come early.", explanation: "You don't have to come early." },
      { id: 17, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'order', prompt: 'Складіть речення: «Мені довелося працювати в суботу».', options: ['on', 'had', 'work', 'Saturday.', 'to', 'I'], answer: 'I had to work on Saturday.', explanation: 'I had to work on Saturday.' },
      { id: 18, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'order', prompt: 'Складіть пораду: «Нам варто перевірити розклад потягів».', options: ['train', 'should', 'check', 'We', 'the', 'schedule.'], answer: 'We should check the train schedule.', explanation: 'We should check the train schedule.' },
      { id: 19, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'choice', prompt: 'Оберіть речення БЕЗ помилки:', context: 'Перевірте інфінітив після модальних:', options: ['She must register her tax credits online.', 'She must to register her tax credits online.', 'She musts register her tax credits online.'], answer: 'She must register her tax credits online.', explanation: 'Must не має закінчення -s і не вживається з часткою to.' },
      { id: 20, block: 1, blockTitle: 'Швидке повторення: Modal Verbs (1–20)', type: 'fill', prompt: 'Завершіть питання: «Чи мушу я заповнювати цю форму сьогодні?»', context: 'Do I ___ to fill in this form today?', answer: 'have', hint: 'Do I have to...?', explanation: 'Do I have to fill in this form today?' },
    ],
    listening: {
      intro: 'Короткий інструктаж для нового працівника в Дубліні: правила безпеки, дрес-код і гнучкий графік.',
      tracks: [
        {
          id: 'rev1-track-1',
          title: 'Quick Briefing: Office & Warehouse Rules',
          durationLabel: '0:28',
          context: 'Керівник пояснює, що обов’язково, що заборонено, а що необов’язково.',
          lines: [
            { speaker: 'Supervisor', voiceRole: 'A', en: "Welcome! Just a few quick rules: everyone has to scan their ID card at the main gate. Also, you mustn't leave your laptop unlocked when you step away.", uk: 'Вітаю! Кілька швидких правил: усі мають сканувати ID-картку на головному вході. Також не можна залишати ноутбук розблокованим, коли відходите.' },
            { speaker: 'Supervisor', voiceRole: 'A', en: "On Fridays, you don't have to wear formal clothes—jeans are totally fine. And you should save HR's phone number just in case!", uk: 'По п’ятницях не обов’язково вдягати діловий одяг — джинси цілком підійдуть. І вам варто зберегти номер HR про всяк випадок!' },
          ],
        },
      ],
      questions: [
        { id: 1, trackId: 'rev1-track-1', question: 'Що заборонено робити на робочому місці?', options: ['Носити джинси', 'Залишати ноутбук розблокованим', 'Пити каву за столом'], answer: 'Залишати ноутбук розблокованим', explanation: '"you mustn’t leave your laptop unlocked..."' },
        { id: 2, trackId: 'rev1-track-1', question: 'Що необов’язково робити по п’ятницях?', options: ['Сканувати картку', 'Одягати діловий одяг', 'Працювати до вечора'], answer: 'Одягати діловий одяг', explanation: '"you don’t have to wear formal clothes—jeans are totally fine."' },
      ],
    },
    speaking: {
      intro: 'Коротка розмовна практика правил і порад.',
      prompts: [
        { id: 1, title: 'Правила на вашій роботі', contextLabel: 'Повторення · Вправа 1', instruction: 'Назвіть по 1 реченню з have to, don’t have to та mustn’t про вашу роботу або будинок.', targetPhrase: "At work, I have to arrive by 9 AM, I don't have to wear a suit, and we mustn't miss client deadlines.", ukMeaning: 'На роботі я маю приходити до 9:00, мені не треба носити костюм, і ми не сміємо зривати дедлайни.', usefulPhrases: ['have to', "don't have to", "mustn't"], sampleAnswer: "On weekdays I have to wake up at 7, on Sundays I don't have to set an alarm, and in Dublin buses you mustn't forget to tap your card." },
        { id: 2, title: 'Порада новоприбулому другу', contextLabel: 'Повторення · Вправа 2', instruction: 'Дайте 2 поради другу, який щойно приїхав до Ірландії (через should і shouldn’t).', targetPhrase: "You should get a Leap Card immediately, and you shouldn't forget an umbrella!", ukMeaning: 'Тобі варто одразу взяти Leap Card і не забувати парасольку!', usefulPhrases: ['You should...', "You shouldn't...", 'It might...'], sampleAnswer: 'You should register your tax credits on Revenue right away, and you should open a bank account as soon as you have proof of address.' },
      ],
    },
  },

  // Повторення 2: Passive Voice
  {
    id: 'review-passive',
    number: 11,
    category: 'review',
    categoryLabel: 'Коротке повторення',
    contextBadge: 'Повторення · 20 швидких завдань',
    title: 'Повторення: Passive Voice (Пасивний стан)',
    subtitle: 'Як розуміти й будувати фрази в листах, новинах і сервісах: is delivered, was rescheduled, will be sent.',
    durationMinutes: 20,
    isShortReview: true,
    explanation: {
      summary:
        'Коли важлива сама ДІЯ або РЕЗУЛЬТАТ, а не хто саме це зробив («Посилку доставили», «Зустріч перенесли», «Рахунок оплачено»), в англійській вживаємо пасивний стан: форма дієслова TO BE + третя форма (V3 / -ed).',
      formulaRows: [
        { form: 'Present Simple Passive', structure: 'am / is / are + V3', example: 'Payslips are sent every Thursday.', translation: 'Розрахункові листи надсилаються щочетверга.' },
        { form: 'Past Simple Passive', structure: 'was / were + V3', example: 'The meeting was rescheduled to Monday.', translation: 'Зустріч перенесли на понеділок.' },
        { form: 'Future / Modal Passive', structure: 'will be / can be / must be + V3', example: 'Your card will be delivered within 5 days.', translation: 'Вашу картку доставлять протягом 5 днів.' },
      ],
      rules: [
        {
          title: 'Як швидко перевірити: Актив чи Пасив?',
          description:
            'Запитайте себе: підмет САМ виконує дію чи дію виконують НАД НИМ? Якщо підмет — предмет (parcel, email, room, road), майже завжди потрібен пасив + прийменник by (якщо називаємо виконавця).',
          examples: [
            { en: 'The road is being repaired by the city council.', uk: 'Дорогу зараз ремонтує міська рада.' },
            { en: 'Breakfast is included in the price.', uk: 'Сніданок включено у вартість.' },
          ],
        },
      ],
      commonMistakes: [
        { wrong: 'My package delivered yesterday.', right: 'My package was delivered yesterday.', note: 'Посилка сама себе не доставляє — потрібна зв’язка was.' },
        { wrong: 'The contract will sign tomorrow.', right: 'The contract will be signed tomorrow.', note: 'У майбутньому пасиві обов’язково ставимо be + V3.' },
      ],
      keyVocabulary: [
        { word: 'be included', translation: 'бути включеним', example: 'Are utility bills included in the rent?' },
        { word: 'be postponed / rescheduled', translation: 'бути перенесеним', example: 'Our flight was delayed by fog.' },
      ],
    },
    tasks: [
      { id: 1, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'choice', prompt: 'Оберіть правильну форму пасиву в теперішньому часі:', context: 'English ___ in Ireland and many other countries.', options: ['is spoken', 'speaks', 'is speaking'], answer: 'is spoken', explanation: 'Англійською розмовляють — Present Simple Passive: is spoken.' },
      { id: 2, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'choice', prompt: 'Оберіть правильну форму в минулому часі:', context: 'My Leap Card ___ yesterday by post.', options: ['was delivered', 'delivered', 'is delivered'], answer: 'was delivered', explanation: 'Yesterday + пасив: was delivered.' },
      { id: 3, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'choice', prompt: 'Оберіть правильну форму для множини:', context: 'All invoices ___ checked every Friday.', options: ['are', 'is', 'was'], answer: 'are', explanation: 'Invoices (множина) + are checked.' },
      { id: 4, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'choice', prompt: 'Оберіть правильний варіант у майбутньому часі:', context: 'The new schedule ___ tomorrow morning.', options: ['will be sent', 'will send', 'is send'], answer: 'will be sent', explanation: 'Future Passive: will be + V3 (sent).' },
      { id: 5, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'choice', prompt: 'Оберіть правильний прийменник перед виконавцем дії:', context: 'This bridge was designed ___ an Irish engineer.', options: ['by', 'with', 'from'], answer: 'by', explanation: 'Виконавець дії у пасиві вводиться прийменником by.' },
      { id: 6, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'choice', prompt: 'Оберіть пасив із модальним дієсловом:', context: 'This form must ___ before Friday.', options: ['be signed', 'signed', 'to sign'], answer: 'be signed', explanation: 'Modal + be + V3: must be signed.' },
      { id: 7, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'choice', prompt: 'Оберіть правильне питання про комунальні платежі:', context: '___ heating included in the monthly rent?', options: ['Is', 'Does', 'Has'], answer: 'Is', explanation: 'Пасивне питання з to be: Is heating included...?' },
      { id: 8, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'choice', prompt: 'Оберіть правильну 3-тю форму дієслова write:', context: 'The email was ___ very politely.', options: ['written', 'wrote', 'writing'], answer: 'written', explanation: 'write — wrote — written.' },
      { id: 9, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'choice', prompt: 'Оберіть форму Present Perfect Passive:', context: 'The boiler has already ___ fixed!', options: ['been', 'be', 'was'], answer: 'been', explanation: 'Present Perfect Passive: has been + V3.' },
      { id: 10, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'choice', prompt: 'Оберіть правильний варіант (актив чи пасив):', context: 'The train ___ because of heavy rain.', options: ['was delayed', 'delayed', 'was delay'], answer: 'was delayed', explanation: 'Потяг затримали — was delayed.' },
      { id: 11, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'fill', prompt: 'Впишіть третю форму дієслова build:', context: 'This office building was ___ in 2018.', answer: 'built', hint: 'build — built — built.', explanation: 'Was built in 2018.' },
      { id: 12, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'fill', prompt: 'Впишіть пропущене допоміжне слово:', context: 'The rooms ___ cleaned every morning before 8 AM.', answer: 'are', hint: 'The rooms — множина, теперішній час.', explanation: 'The rooms are cleaned every morning.' },
      { id: 13, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'fill', prompt: 'Впишіть форму для майбутнього пасиву:', context: 'Your refund will ___ processed within three working days.', answer: 'be', hint: 'will + be + V3.', explanation: 'Will be processed.' },
      { id: 14, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'fill', prompt: 'Впишіть пропущене слово (V3 від pay):', context: 'Rent is usually ___ on the first day of the month.', answer: 'paid', hint: 'pay — paid — paid.', explanation: 'Rent is paid on the first day.' },
      { id: 15, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'fill', prompt: 'Впишіть was або were:', context: 'Two flights to London ___ canceled due to fog.', answer: 'were', hint: 'Two flights — множина.', explanation: 'Two flights were canceled.' },
      { id: 16, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'order', prompt: 'Складіть речення: «Зустріч було перенесено на вівторок».', options: ['Tuesday.', 'rescheduled', 'was', 'meeting', 'to', 'The'], answer: 'The meeting was rescheduled to Tuesday.', explanation: 'The meeting was rescheduled to Tuesday.' },
      { id: 17, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'order', prompt: 'Складіть питання: «Чи рахунки включені в ціну?»', options: ['included', 'Are', 'the', 'bills', 'in', 'price?'], answer: 'Are bills included in the price?', explanation: 'Are bills included in the price?' },
      { id: 18, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'order', prompt: 'Складіть речення: «Пакет буде доставлено завтра».', options: ['delivered', 'will', 'The', 'tomorrow.', 'be', 'parcel'], answer: 'The parcel will be delivered tomorrow.', explanation: 'The parcel will be delivered tomorrow.' },
      { id: 19, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'choice', prompt: 'Оберіть речення БЕЗ помилки:', context: 'Перевірте структуру пасиву:', options: ['My passport was checked at the airport.', 'My passport checked at the airport.', 'My passport was check at the airport.'], answer: 'My passport was checked at the airport.', explanation: 'Was + V3 (checked).' },
      { id: 20, block: 1, blockTitle: 'Швидке повторення: Passive Voice (1–20)', type: 'fill', prompt: 'Завершіть фразу: «Проблема вже вирішена».', context: 'The issue has been ___ by IT support.', answer: 'solved', acceptedAnswers: ['fixed', 'resolved'], hint: 'solved / fixed / resolved.', explanation: 'The issue has been solved.' },
    ],
    listening: {
      intro: 'Коротке оголошення служби доставки та інформація від адміністратора будівлі.',
      tracks: [
        {
          id: 'rev2-track-1',
          title: 'Automated Update: Parcel & Building Maintenance',
          durationLabel: '0:25',
          context: 'Голосове повідомлення про доставку й планове обслуговування ліфта.',
          lines: [
            { speaker: 'Voice Message', voiceRole: 'A', en: 'Hello! Your An Post parcel was dispatched this morning and will be delivered tomorrow between 10 AM and 1 PM.', uk: 'Вітаємо! Вашу посилку An Post було відправлено сьогодні вранці, і її доставлять завтра між 10:00 та 13:00.' },
            { speaker: 'Voice Message', voiceRole: 'A', en: 'Also, please note that the main elevator is being serviced today, so only the stairs can be used until 4 PM.', uk: 'Також зверніть увагу, що головний ліфт сьогодні обслуговується, тому до 16:00 можна користуватися лише сходами.' },
          ],
        },
      ],
      questions: [
        { id: 1, trackId: 'rev2-track-1', question: 'Коли буде доставлено посилку An Post?', options: ['Сьогодні ввечері', 'Завтра між 10:00 і 13:00', 'У понеділок'], answer: 'Завтра між 10:00 і 13:00', explanation: '"will be delivered tomorrow between 10 AM and 1 PM."' },
        { id: 2, trackId: 'rev2-track-1', question: 'Чим можна користуватися в будівлі до 16:00?', options: ['Головним ліфтом', 'Лише сходами', 'Заднім входом'], answer: 'Лише сходами', explanation: '"only the stairs can be used until 4 PM."' },
      ],
    },
    speaking: {
      intro: 'Потренуйтеся використовувати пасивні конструкції в новинах і робочих звітах.',
      prompts: [
        { id: 1, title: 'Опис замовлення чи доставки', contextLabel: 'Повторення · Вправа 1', instruction: 'Скажіть, коли ваше замовлення було оформлене, оплачене та коли його доставлять.', targetPhrase: 'My order was placed yesterday, it was paid by card, and it will be delivered on Friday.', ukMeaning: 'Моє замовлення оформили вчора, його оплачено карткою, і його доставлять у п’ятницю.', usefulPhrases: ['was placed', 'was paid', 'will be delivered'], sampleAnswer: 'My new phone was ordered online on Monday, and the parcel was delivered by An Post two days later.' },
        { id: 2, title: 'Правила та зміни в офісі', contextLabel: 'Повторення · Вправа 2', instruction: 'Опишіть одну зміну на роботі або в місті через пасив (was moved / is included / has been repaired).', targetPhrase: 'Our weekly call was moved to Thursday, and coffee is included in the coworking membership.', ukMeaning: 'Наш щотижневий дзвінок перенесли на четвер, а кава включена в абонемент коворкінгу.', usefulPhrases: ['was moved / rescheduled', 'is included', 'has been fixed'], sampleAnswer: 'The heating in our apartment was repaired yesterday, and all bills are included in the monthly rent.' },
      ],
    },
  },

  // Повторення 3: Used to & Past Habits
  {
    id: 'review-used-to',
    number: 12,
    category: 'review',
    categoryLabel: 'Коротке повторення',
    contextBadge: 'Повторення · 20 швидких завдань',
    title: 'Повторення: Used to & Get used to (Звички й адаптація)',
    subtitle: 'Різниця між «раніше так робив» (used to + V1) та «звикаю до життя в Ірландії» (be / get used to + V-ing).',
    durationMinutes: 20,
    isShortReview: true,
    explanation: {
      summary:
        'Дуже корисна тема для розповіді про переїзд до Ірландії: порівняння того, як було раніше в Україні (used to + дієслово), і того, до чого ви вже звикли або звикаєте зараз (be used to / get used to + іменник або V-ing).',
      formulaRows: [
        { form: 'Минула звичка (вже ні)', structure: "used to + V1  |  didn't use to + V1", example: 'I used to drive everywhere, now I take the Luas.', translation: 'Раніше я всюди їздив машиною, а тепер їжджу трамваєм.' },
        { form: 'Вже звик (стан)', structure: 'am / is / are used to + V-ing / noun', example: "I'm used to the Irish rain now.", translation: 'Я вже звик до ірландського дощу.' },
        { form: 'Процес звикання', structure: 'get used to + V-ing / noun', example: 'It took time to get used to driving on the left.', translation: 'Знадобився час, щоб звикнути до лівостороннього руху.' },
      ],
      rules: [
        {
          title: 'Не плутайте: used to + V1 vs be/get used to + V-ing',
          description:
            'У конструкції минулої звички (I used to live in Kyiv) після to стоїть початкова форма дієслова. У конструкції звикання (I am used to living in Dublin) слово to є прийменником, тому після нього — тільки іменник або -ING!',
          examples: [
            { en: "I didn't use to drink tea with milk.", uk: 'Раніше я не пив чай із молоком.' },
            { en: "I'm getting used to waking up early.", uk: 'Я поступово звикаю прокидатися рано.' },
          ],
        },
      ],
      commonMistakes: [
        { wrong: "I didn't used to like Guinness.", right: "I didn't use to like Guinness.", note: 'Після didn’t або did літера -d у кінці use зникає!' },
        { wrong: "I'm used to drive on the left.", right: "I'm used to driving on the left.", note: 'Після be used to вживаємо герундій (-ing).' },
      ],
      keyVocabulary: [
        { word: 'driving on the left', translation: 'лівосторонній рух', example: 'Did you get used to driving on the left?' },
        { word: 'subtle accent', translation: 'особливий акцент', example: 'I am used to the Dublin accent now.' },
      ],
    },
    tasks: [
      { id: 1, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'choice', prompt: 'Оберіть правильну форму для минулої звички:', context: 'Before moving to Ireland, I ___ live in a big apartment.', options: ['used to', 'am used to', 'use to'], answer: 'used to', explanation: 'Минула звичка, якої вже немає: used to live.' },
      { id: 2, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'choice', prompt: 'Оберіть правильне заперечення:', context: 'I ___ use to drink so much tea.', options: ["didn't", "wasn't", "don't"], answer: "didn't", explanation: "Заперечення минулої звички: didn't use to." },
      { id: 3, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'choice', prompt: 'Оберіть форму після «I am used to...»:', context: 'I am used to ___ early for my shift.', options: ['waking up', 'wake up', 'woke up'], answer: 'waking up', explanation: 'Після be used to ставимо -ing (waking up).' },
      { id: 4, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'choice', prompt: 'Оберіть правильне слово для процесу звикання:', context: 'Don’t worry, you will soon ___ used to the weather here.', options: ['get', 'use', 'have'], answer: 'get', explanation: 'Get used to — звикати поступово.' },
      { id: 5, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'choice', prompt: 'Оберіть правильне питання про минуле:', context: 'Did you ___ to work in retail?', options: ['use', 'used', 'using'], answer: 'use', explanation: 'Після Did ставимо use (без -d).' },
      { id: 6, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'choice', prompt: 'Оберіть правильний варіант:', context: 'Driving on the left felt strange at first, but now I’m used ___ it.', options: ['to', 'for', 'with'], answer: 'to', explanation: 'Be used to something.' },
      { id: 7, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'choice', prompt: 'Яке речення описує теперішню адаптацію?', context: 'Оберіть правильний сенс:', options: ['She is used to working in an English-speaking team.', 'She used to work in an English-speaking team.', 'She didn’t use to work there.'], answer: 'She is used to working in an English-speaking team.', explanation: 'Is used to + -ing означає «вона вже звикла до цього зараз».' },
      { id: 8, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'choice', prompt: 'Оберіть правильний варіант:', context: 'My colleague is used to ___ long emails in English.', options: ['writing', 'write', 'wrote'], answer: 'writing', explanation: 'Be used to + writing.' },
      { id: 9, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'choice', prompt: 'Оберіть правильний варіант:', context: 'There ___ be a small bookshop on this corner.', options: ['used to', 'was used to', 'got used to'], answer: 'used to', explanation: 'Колись тут була книгарня (а зараз нема) — used to be.' },
      { id: 10, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'choice', prompt: 'Оберіть правильну форму:', context: 'It took me a few weeks to get used to ___ the bus.', options: ['taking', 'take', 'took'], answer: 'taking', explanation: 'Get used to + taking.' },
      { id: 11, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'fill', prompt: 'Впишіть пропущене слово для минулої звички:', context: 'We ___ to go to the sea every summer when I was a kid.', answer: 'used', hint: 'used to.', explanation: 'We used to go...' },
      { id: 12, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'fill', prompt: 'Впишіть правильну форму дієслова work:', context: 'He is used to ___ night shifts.', answer: 'working', hint: 'Після is used to — -ing.', explanation: 'He is used to working...' },
      { id: 13, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'fill', prompt: 'Впишіть use або used:', context: "I didn't ___ to like rainy days, now I don't mind them.", answer: 'use', hint: "Після didn't — без літери d.", explanation: "I didn't use to like..." },
      { id: 14, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'fill', prompt: 'Впишіть пропущене дієслово (get / be):', context: 'She is slowly ___ used to the Cork accent.', answer: 'getting', hint: 'slowly + процес звикання (-ing).', explanation: 'She is slowly getting used to...' },
      { id: 15, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'fill', prompt: 'Впишіть правильну форму дієслова live:', context: "Are you used to ___ in a shared flat?", answer: 'living', hint: 'be used to + -ing.', explanation: 'Are you used to living...' },
      { id: 16, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'order', prompt: 'Складіть речення: «Раніше я не пив чорний чай».', options: ['tea.', 'to', "didn't", 'black', 'I', 'drink', 'use'], answer: "I didn't use to drink black tea.", explanation: "I didn't use to drink black tea." },
      { id: 17, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'order', prompt: 'Складіть речення: «Я вже звик до погоди в Дубліні».', options: ['weather.', 'to', 'used', 'am', 'Dublin', 'I', 'the'], answer: 'I am used to the Dublin weather.', explanation: 'I am used to the Dublin weather.' },
      { id: 18, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'order', prompt: 'Складіть речення: «Раніше ми зустрічалися щоп’ятниці».', options: ['every', 'meet', 'to', 'We', 'Friday.', 'used'], answer: 'We used to meet every Friday.', explanation: 'We used to meet every Friday.' },
      { id: 19, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'choice', prompt: 'Оберіть речення БЕЗ помилки:', context: 'Перевірте різницю used to vs be used to:', options: ["I'm used to speaking English all day.", "I'm used to speak English all day.", 'I used to speaking English all day.'], answer: "I'm used to speaking English all day.", explanation: "I'm used to + speaking." },
      { id: 20, block: 1, blockTitle: 'Швидке повторення: Used to (1–20)', type: 'fill', prompt: 'Завершіть фразу: «Важко було звикнути до лівостороннього руху».', context: 'It was hard to ___ used to driving on the left.', answer: 'get', hint: 'get used to.', explanation: 'To get used to driving on the left.' },
    ],
    listening: {
      intro: 'Коротке інтерв’ю про те, як змінилося життя після переїзду до Ірландії.',
      tracks: [
        {
          id: 'rev3-track-1',
          title: 'Adapting to Life in Ireland',
          durationLabel: '0:28',
          context: 'Сашко розповідає, що робив раніше і до чого звик тепер.',
          lines: [
            { speaker: 'Sasha', voiceRole: 'B', en: "Back home, I used to drive everywhere, and I didn't use to check the weather forecast every morning!", uk: 'Вдома я раніше всюди їздив машиною й не мав звички перевіряти прогноз погоди щоранку!' },
            { speaker: 'Sasha', voiceRole: 'B', en: "Now, I'm completely used to taking the Luas and carrying a waterproof jacket in my backpack.", uk: 'Тепер я повністю звик їздити трамваєм Luas і носити в рюкзаку водонепроникну куртку.' },
          ],
        },
      ],
      questions: [
        { id: 1, trackId: 'rev3-track-1', question: 'Що Сашко робив раніше перед переїздом?', options: ['Їздив трамваєм Luas', 'Всюди їздив машиною', 'Щодня носив куртку'], answer: 'Всюди їздив машиною', explanation: '"Back home, I used to drive everywhere..."' },
        { id: 2, trackId: 'rev3-track-1', question: 'До чого Сашко вже повністю звик зараз?', options: ['До нічних змін', 'Їздити на Luas і носити водонепроникну куртку', 'До снігу'], answer: 'Їздити на Luas і носити водонепроникну куртку', explanation: '"Now, I’m completely used to taking the Luas and carrying a waterproof jacket..."' },
      ],
    },
    speaking: {
      intro: 'Порівняйте своє «до» та «тепер» в Ірландії.',
      prompts: [
        { id: 1, title: 'Звичка з минулого (used to)', contextLabel: 'Повторення · Вправа 1', instruction: 'Назвіть одну річ, яку ви робили раніше, а тепер ні (used to / didn’t use to).', targetPhrase: "I used to spend two hours in traffic, and I didn't use to speak English every day.", ukMeaning: 'Раніше я проводив дві години в заторах і не говорив англійською щодня.', usefulPhrases: ['I used to...', "I didn't use to..."], sampleAnswer: "Two years ago, I used to work late every evening, and I didn't use to drink tea with milk." },
        { id: 2, title: 'До чого ви звикли в Ірландії (be/get used to)', contextLabel: 'Повторення · Вправа 2', instruction: 'Скажіть, до чого ви вже звикли, а до чого ще звикаєте (be used to / get used to + -ing).', targetPhrase: "I'm used to paying by contactless everywhere, and I'm still getting used to the Irish accent.", ukMeaning: 'Я вже звик усюди платити безконтактно, але досі звикаю до ірландського акценту.', usefulPhrases: ["I'm used to + V-ing", "I'm getting used to..."], sampleAnswer: "I'm used to commuting by bus now, and I'm getting used to the changeable weather." },
      ],
    },
  },

  // Повторення 4: Future Forms
  {
    id: 'review-future',
    number: 13,
    category: 'review',
    categoryLabel: 'Коротке повторення',
    contextBadge: 'Повторення · 20 швидких завдань',
    title: 'Повторення: Future Forms (will, going to, Present Continuous)',
    subtitle: 'Чітка різниця між спонтанним рішенням (will), наміром (going to), домовленою зустріччю (Continuous) та розкладом (Simple).',
    durationMinutes: 20,
    isShortReview: true,
    explanation: {
      summary:
        'В англійській не все майбутнє передається через will! Для планів ми зазвичай вживаємо be going to або Present Continuous, а will — для рішень, прийнятих прямо в момент розмови, обіцянок і прогнозів.',
      formulaRows: [
        { form: 'Спонтанне рішення / Обіцянка', structure: "will ('ll) / won't + V1", example: "Phone is ringing—I'll answer it!", translation: 'Телефон дзвонить — я відповім! (вирішив зараз).' },
        { form: 'Намір / План', structure: 'am / is / are + going to + V1', example: "I'm going to look for a new flat next month.", translation: 'Я збираюся шукати нову квартиру наступного місяця.' },
        { form: 'Домовлена зустріч (із часом)', structure: 'am / is / are + V-ing', example: "We're meeting the landlord at 5 PM tomorrow.", translation: 'Ми зустрічаємося з лендлордом завтра о 17:00.' },
        { form: 'Офіційний розклад', structure: 'Present Simple (V1 / V-s)', example: 'The train to Cork leaves at 7:15 AM.', translation: 'Потяг до Корка відправляється о 7:15.' },
      ],
      rules: [
        {
          title: 'Швидка шпаргалка вибору майбутньої форми',
          description:
            '1) Вирішив щойно під час розмови або обіцяю → WILL. 2) Вирішив заздалегідь (маю намір) або бачу очевидну ознаку (хмари → going to rain) → GOING TO. 3) Усе заброньовано / вписано в календар з конкретним часом і місцем → PRESENT CONTINUOUS.',
          examples: [
            { en: "Look at those dark clouds—it's going to rain!", uk: 'Поглянь на ті темні хмари — зараз піде дощ!' },
            { en: "I'm flying home on Friday; here is my boarding pass.", uk: 'Я лечу додому в п’ятницю; ось мій посадковий талон.' },
          ],
        },
      ],
      commonMistakes: [
        { wrong: "I will visit my dentist tomorrow at 3 PM (вже записаний).", right: "I'm seeing my dentist tomorrow at 3 PM.", note: 'Для заброньованих зустрічей носії вживають Present Continuous або going to.' },
        { wrong: 'I going to buy a new jacket.', right: "I'm going to buy a new jacket.", note: 'Не забувайте am / is / are перед going to.' },
      ],
      keyVocabulary: [
        { word: 'arrangement', translation: 'домовленість', example: 'We made an arrangement to meet at 6.' },
        { word: 'spontaneous', translation: 'спонтанний', example: 'It was a spontaneous decision.' },
      ],
    },
    tasks: [
      { id: 1, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'choice', prompt: 'Спонтанна пропозиція допомоги прямо зараз:', context: 'Your bag looks heavy! Wait, I ___ carry it for you.', options: ["'ll", 'am going to', 'am carrying'], answer: "'ll", explanation: 'Рішення прийняте миттєво в момент мовлення — will.' },
      { id: 2, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'choice', prompt: 'Намір на наступний місяць (заплановано заздалегідь):', context: 'Next month I ___ apply for a driving licence.', options: ['am going to', 'will', 'apply'], answer: 'am going to', explanation: 'Особистий намір — be going to.' },
      { id: 3, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'choice', prompt: 'Домовлена зустріч з точним часом:', context: 'I ___ our accountant tomorrow at 11 AM.', options: ['am meeting', 'will meet', 'meet'], answer: 'am meeting', explanation: 'Запланована домовленість у календарі — Present Continuous.' },
      { id: 4, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'choice', prompt: 'Прогноз за очевидними ознаками:', context: 'Look at the traffic jam on the M50! We ___ be late.', options: ['are going to', 'are', 'will going to'], answer: 'are going to', explanation: 'Очевидна ознака прямо перед очима — going to.' },
      { id: 5, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'choice', prompt: 'Офіційний розклад транспорту:', context: 'The last DART ___ Connolly Station at 11:30 PM.', options: ['leaves', 'is going to leave', 'will leaving'], answer: 'leaves', explanation: 'Розклад руху транспорту — Present Simple (leaves).' },
      { id: 6, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'choice', prompt: 'Обіцянка колезі:', context: "Don't worry, I ___ tell anyone your secret.", options: ["won't", 'am not going', "don't"], answer: "won't", explanation: 'Обіцянка — will / won’t.' },
      { id: 7, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'choice', prompt: 'Питання про плани на вихідні:', context: 'What ___ you going to do on the Bank Holiday?', options: ['are', 'will', 'do'], answer: 'are', explanation: 'Are you going to...?' },
      { id: 8, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'choice', prompt: 'Прогноз-думка зі словами I think:', context: 'I think Ireland ___ win the rugby match!', options: ['will', 'is meeting', 'wins'], answer: 'will', explanation: 'Після I think / I hope / probably зазвичай вживаємо will.' },
      { id: 9, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'choice', prompt: 'Квитки вже куплені:', context: 'We ___ to Spain next Saturday—here are our tickets!', options: ['are flying', 'will fly', 'fly'], answer: 'are flying', explanation: 'Куплені квитки = зафіксована подія (Present Continuous).' },
      { id: 10, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'choice', prompt: 'Реакція у кав’ярні:', context: "We're out of oat milk. — No problem, I ___ have almond milk instead.", options: ["'ll", 'am going to', 'am having'], answer: "'ll", explanation: 'Вибір прямо на касі в момент розмови — I’ll have.' },
      { id: 11, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'fill', prompt: 'Впишіть пропущене слово для наміру:', context: 'She is ___ to study English for 20 minutes every day.', answer: 'going', hint: 'be going to.', explanation: 'She is going to study...' },
      { id: 12, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'fill', prompt: 'Впишіть обіцянку (will / won’t):', context: 'I promise I ___ send you the updated file by noon.', answer: 'will', acceptedAnswers: ["'ll"], hint: 'will.', explanation: 'I promise I will send...' },
      { id: 13, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'fill', prompt: 'Впишіть форму розкладу (open):', context: 'The exhibition ___ at 10 AM tomorrow.', answer: 'opens', hint: 'Розклад закладу — Present Simple.', explanation: 'The exhibition opens at 10 AM.' },
      { id: 14, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'fill', prompt: 'Впишіть допоміжне дієслово:', context: 'What time ___ you meeting Mark tonight?', answer: 'are', hint: 'Present Continuous: are you meeting.', explanation: 'What time are you meeting Mark tonight?' },
      { id: 15, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'fill', prompt: 'Впишіть прогноз за хмарами (rain):', context: "It is going to ___ soon—let's hurry indoors.", answer: 'rain', hint: 'Після going to — базова форма.', explanation: 'It is going to rain soon.' },
      { id: 16, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'order', prompt: 'Складіть речення: «Я зателефоную тобі через хвилину».', options: ['in', 'a', 'call', "I'll", 'minute.', 'you'], answer: "I'll call you in a minute.", explanation: "I'll call you in a minute." },
      { id: 17, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'order', prompt: 'Складіть речення: «Ми збираємося переїхати до більшої квартири».', options: ['move', 'bigger', 'going', 'a', 'to', 'We', 'are', 'to', 'flat.'], answer: 'We are going to move to a bigger flat.', explanation: 'We are going to move to a bigger flat.' },
      { id: 18, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'order', prompt: 'Складіть речення: «Завтра о 10:00 я зустрічаюся з менеджером».', options: ['manager', 'at', 'meeting', 'my', 'am', '10 AM', 'tomorrow.', 'I'], answer: 'I am meeting my manager at 10 AM tomorrow.', explanation: 'I am meeting my manager at 10 AM tomorrow.' },
      { id: 19, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'choice', prompt: 'Оберіть речення БЕЗ помилки:', context: 'Перевірте майбутні конструкції:', options: ["I'm going to save money for a car.", 'I going to save money for a car.', "I'm going save money for a car."], answer: "I'm going to save money for a car.", explanation: 'Потрібно і am, і частка to.' },
      { id: 20, block: 1, blockTitle: 'Швидке повторення: Future Forms (1–20)', type: 'fill', prompt: 'Завершіть діалог: «Холодно тут! — Я зачиню вікно».', context: "It's cold in here! — I ___ close the window.", answer: 'will', acceptedAnswers: ["'ll"], hint: 'Спонтанне рішення зараз — will.', explanation: "I will ('ll) close the window." },
    ],
    listening: {
      intro: 'Коротка розмова про плани на вечір і завтрашній робочий день.',
      tracks: [
        {
          id: 'rev4-track-1',
          title: 'Evening Plans & Tomorrow’s Train',
          durationLabel: '0:26',
          context: 'Обговорення розкладу потяга й планів на вечір.',
          lines: [
            { speaker: 'Colleague', voiceRole: 'A', en: "Are you free tonight? I'm meeting Sarah for dinner at 7 PM.", uk: 'Ти вільний сьогодні ввечері? Я зустрічаюся з Сарою на вечерю о 19:00.' },
            { speaker: 'Sasha', voiceRole: 'B', en: "I'm going to pack my suitcase tonight because my train to Galway leaves at 7:30 AM tomorrow. Wait—let me check my calendar... Actually, I'll join you for a quick coffee at 6!", uk: 'Я збираюся зібрати валізу ввечері, бо мій потяг до Ґолвея відправляється завтра о 7:30 ранку. Стривай, гляну в календар... Насправді я приєднаюся до вас на швидку каву о 18:00!' },
          ],
        },
      ],
      questions: [
        { id: 1, trackId: 'rev4-track-1', question: 'Котрої години відправляється потяг Сашка до Ґолвея (розклад)?', options: ['О 7:00', 'О 7:30 ранку', 'О 8:30'], answer: 'О 7:30 ранку', explanation: '"my train to Galway leaves at 7:30 AM tomorrow."' },
        { id: 2, trackId: 'rev4-track-1', question: 'Яке спонтанне рішення прийняв Сашко під час розмови?', options: ['Скасувати поїздку', 'Приєднатися на швидку каву о 18:00', 'Залишитися вдома'], answer: 'Приєднатися на швидку каву о 18:00', explanation: '"Actually, I’ll join you for a quick coffee at 6!"' },
      ],
    },
    speaking: {
      intro: 'Коротка практика розрізнення will, going to та Present Continuous.',
      prompts: [
        { id: 1, title: 'Три плани на цей тиждень', contextLabel: 'Повторення · Вправа 1', instruction: 'Назвіть 1 намір (going to), 1 домовлену зустріч (Present Continuous) і 1 обіцянку (will).', targetPhrase: "This week I'm going to clean my room, I'm meeting my friend on Friday at 6 PM, and I'll practice English every evening.", ukMeaning: 'Цього тижня я збираюся прибрати кімнату, зустрічаюся з другом у п’ятницю о 18:00 і практикуватиму англійську щовечора.', usefulPhrases: ["I'm going to...", "I'm meeting...", "I'll..."], sampleAnswer: "This weekend I'm going to cook borscht, I'm seeing my dentist on Monday morning, and I promise I'll send you the photos." },
        { id: 2, title: 'Реакція в офісі (спонтанне will)', contextLabel: 'Повторення · Вправа 2', instruction: 'Уявіть, що колезі потрібна допомога з принтером або кавою — дайте спонтанну відповідь через I’ll.', targetPhrase: "Don't worry, I'll check the printer and bring you a cup of tea!", ukMeaning: 'Не хвилюйся, я перевірю принтер і принесу тобі чашку чаю!', usefulPhrases: ["I'll...", "Let me, I'll..."], sampleAnswer: "No problem at all—I'll forward that email to Mark right now and ask him to reply today." },
      ],
    },
  },
];
