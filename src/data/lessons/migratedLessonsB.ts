import { Lesson } from '../../types/course';
import {
  migratedRelativeTasks,
  migratedGerundTasks,
  migratedReportedTasks,
} from './migratedData';

export const migratedLessonsB: Lesson[] = [
  // 5. Defining & Non-Defining Relative Clauses
  {
    id: 'relative-clauses',
    number: 5,
    category: 'migrated',
    categoryLabel: 'Перенесено з курсу',
    contextBadge: 'Підрядні речення · 60 завдань',
    title: 'Defining & Non-Defining Relative Clauses',
    subtitle: 'Відносні займенники who, which, that, whose, where, when, правила ком та коли займенник можна опустити.',
    durationMinutes: 50,
    explanation: {
      summary:
        'Перенесено з вашої сторінки Relative Clauses: відносні займенники (who, which, that, whose, where, when) допомагають уточнювати або додавати деталі про людину, місце, річ чи подію. Ключова різниця між Defining і Non-Defining — чи потрібна ця інформація для розуміння суті, і чи ставимо ми коми.',
      formulaRows: [
        {
          form: 'Defining (без ком)',
          structure: 'who / which / that (можна опустити, якщо це не підмет)',
          example: 'The man who lives next door is a landlord.',
          translation: 'Чоловік, який живе по сусідству, — орендодавець.',
        },
        {
          form: 'Non-Defining (завжди з комами!)',
          structure: ', who / which / whose / where , (НІКОЛИ that!)',
          example: 'Dublin, which is the capital of Ireland, is very busy.',
          translation: 'Дублін, який є столицею Ірландії, дуже жвавий.',
        },
        {
          form: 'Whose · Чий / Володіння',
          structure: 'іменник + whose + іменник',
          example: 'The colleague whose car broke down took the Luas.',
          translation: 'Колега, чия машина зламалася, поїхав трамваєм.',
        },
        {
          form: 'Where / When · Місце й час',
          structure: 'the office where... / the day when...',
          example: 'I remember the day when I first arrived in Ireland.',
          translation: 'Пам’ятаю день, коли вперше приїхав до Ірландії.',
        },
      ],
      rules: [
        {
          title: '1. Defining Relative Clauses (Важливе уточнення, БЕЗ ком)',
          description:
            'Дають ключову інформацію: якщо її прибрати, речення втрачає сенс («Який саме чоловік? Яка саме картка?»). Тут можна вільно заміняти who / which на that, а якщо після займенника стоїть новий підмет (The flat [that] I rented), займенник можна взагалі пропустити!',
          examples: [
            {
              en: 'This is the Leap Card (that) I use for public transport.',
              uk: 'Це та сама картка Leap Card, якою я користуюся в транспорті.',
            },
            {
              en: 'The applicant who passed the interview got the job.',
              uk: 'Кандидат, який пройшов співбесіду, отримав роботу (тут who — підмет, опускати не можна!).',
            },
          ],
        },
        {
          title: '2. Non-Defining Relative Clauses (Додатковий факт, КОМИ з обох боків)',
          description:
            'Коли об’єкт уже унікальний або зрозумілий (Dublin, my boss Mark, the Spire), додатковий опис виділяється комами з обох боків. У таких реченнях КАТЕГОРИЧНО заборонено вживати THAT і не можна опускати займенник.',
          examples: [
            {
              en: 'My brother, who lives in Galway, is an engineer.',
              uk: 'Мій брат, який живе в Ґолвеї, — інженер.',
            },
            {
              en: 'Belfast, which is in Northern Ireland, has a rich history.',
              uk: 'Белфаст, що розташований у Північній Ірландії, має багату історію.',
            },
          ],
        },
      ],
      commonMistakes: [
        {
          wrong: 'Dublin, that is the capital of Ireland, is expensive.',
          right: 'Dublin, which is the capital of Ireland, is expensive.',
          note: 'Після коми в Non-Defining реченнях слово that використовувати не можна — тільки which або who.',
        },
        {
          wrong: 'The colleague which sits next to me is from Cork.',
          right: 'The colleague who / that sits next to me is from Cork.',
          note: 'Для людей вживаємо who або that, а не which.',
        },
        {
          wrong: 'The office where I work in is bright.',
          right: 'The office where I work is bright (або which I work in).',
          note: 'Слово where уже містить значення «де / в якому», тому зайвий прийменник in у кінці не потрібен.',
        },
      ],
      keyVocabulary: [
        { word: 'applicant', translation: 'кандидат, претендент', example: 'The applicant who spoke clearly got hired.' },
        { word: 'flatmate', translation: 'сусід по квартирі', example: 'My flatmate, who works in tech, is from Spain.' },
        { word: 'neighborhood', translation: 'район', example: 'The neighborhood where I live is quiet.' },
        { word: 'contract', translation: 'контракт, договір', example: 'The contract that I signed yesterday is for one year.' },
        { word: 'reliable', translation: 'надійний', example: 'He is a colleague whose advice is always reliable.' },
        { word: 'landmark', translation: 'визначне місце', example: 'The Cliffs of Moher, which attract millions, are stunning.' },
      ],
    },
    tasks: migratedRelativeTasks,
    listening: {
      intro:
        'Доповнено до уроку Relative Clauses: прослухайте знайомство з новим районом у Дубліні та опис команди в офісі, звертаючи увагу на who, which, whose та where.',
      tracks: [
        {
          id: 'l5-track-1',
          title: 'Track 1: Showing a Friend Around Your Dublin Neighborhood',
          durationLabel: '0:38',
          context: 'Сашко показує гостю свій район у Дубліні, використовуючи Defining і Non-Defining підрядні речення.',
          lines: [
            {
              speaker: 'Sasha',
              voiceRole: 'B',
              en: 'Welcome to Ranelagh, which is one of the liveliest neighborhoods in Dublin!',
              uk: 'Ласкаво просимо до Ранели — одного з найжвавіших районів Дубліна!',
            },
            {
              speaker: 'Guest',
              voiceRole: 'A',
              en: 'It looks great! Is that the Luas station where you catch the tram every morning?',
              uk: 'Виглядає чудово! Це та сама станція Luas, де ти щоранку сідаєш на трамвай?',
            },
            {
              speaker: 'Sasha',
              voiceRole: 'B',
              en: "Yes, exactly. And the bakery that sits right across the street has the best sourdough bread in the area. The owner, whose family is from Cork, opens at 7 AM sharp.",
              uk: 'Так, саме так. А пекарня, що навпроти вулиці, має найкращий хліб на заквасці в районі. Власник, чия родина з Корка, відкривається рівно о 7 ранку.',
            },
          ],
        },
        {
          id: 'l5-track-2',
          title: 'Track 2: Meeting the New Project Team',
          durationLabel: '0:32',
          context: 'HR знайомить нового працівника з колегами та правилами офісу.',
          lines: [
            {
              speaker: 'HR',
              voiceRole: 'A',
              en: 'Let me introduce you to the people who will be on your project team.',
              uk: 'Дозволь познайомити тебе з людьми, які будуть у твоїй проєктній команді.',
            },
            {
              speaker: 'HR',
              voiceRole: 'A',
              en: 'That is Aoife, who leads our customer support department. And the desk which has two monitors is yours.',
              uk: 'Ось Іфа, яка очолює наш відділ підтримки клієнтів. А стіл із двома моніторами — твій.',
            },
            {
              speaker: 'Sasha',
              voiceRole: 'B',
              en: 'Thanks! Do you remember the email that HR sent about the access card?',
              uk: 'Дякую! Ти пам’ятаєш лист, який HR надіслав щодо картки доступу?',
            },
            {
              speaker: 'HR',
              voiceRole: 'A',
              en: 'Yes, the badge which opens the main door will be ready after lunch.',
              uk: 'Так, бейдж, який відчиняє головні двері, буде готовий після обіду.',
            },
          ],
        },
      ],
      questions: [
        {
          id: 1,
          trackId: 'l5-track-1',
          question: 'Що відомо про власника пекарні (whose)?',
          options: ['Він відкриває пекарню о 9:00', 'Його родина з Корка', 'Він працює в HR', 'Він живе в Белфасті'],
          answer: 'Його родина з Корка',
          explanation: '"The owner, whose family is from Cork, opens at 7 AM sharp."',
        },
        {
          id: 2,
          trackId: 'l5-track-1',
          question: 'Що знаходиться прямо навпроти станції Luas?',
          options: ['Офіс Сашка', 'Пекарня з найкращим хлібом', 'Спортзал', 'Пошта'],
          answer: 'Пекарня з найкращим хлібом',
          explanation: '"the bakery that sits right across the street has the best sourdough bread..."',
        },
        {
          id: 3,
          trackId: 'l5-track-2',
          question: 'Який відділ очолює Іфа (Aoife)?',
          options: ['Маркетинг', 'Відділ підтримки клієнтів', 'Фінанси', 'IT-розробку'],
          answer: 'Відділ підтримки клієнтів',
          explanation: '"Aoife, who leads our customer support department."',
        },
        {
          id: 4,
          trackId: 'l5-track-2',
          question: 'Який стіл належить Сашку?',
          options: ['Біля вікна без монітора', 'Той, на якому два монітори', 'У переговорній залі', 'Біля кухні'],
          answer: 'Той, на якому два монітори',
          explanation: '"the desk which has two monitors is yours."',
        },
        {
          id: 5,
          trackId: 'l5-track-2',
          question: 'Коли буде готовий бейдж доступу до дверей?',
          options: ['Наступного понеділка', 'Завтра вранці', 'Після обіду', 'Він уже на столі'],
          answer: 'Після обіду',
          explanation: '"the badge which opens the main door will be ready after lunch."',
        },
      ],
    },
    speaking: {
      intro:
        'Доповнено до уроку: потренуйтеся описувати людей, місця, речі та моменти з життя в Ірландії, поєднуючи два коротких речення в одне за допомогою who, which, whose, where, when.',
      prompts: [
        {
          id: 1,
          title: 'Опис колеги або друга (who / whose)',
          contextLabel: 'Вправа 1 · Люди',
          instruction: 'Опишіть одного зі своїх колег або друзів, додавши факт через who та факт через whose.',
          targetPhrase: 'My colleague Liam, who is originally from Cork, is a person whose advice always helps me.',
          ukMeaning: 'Мій колега Ліам, який родом із Корка, — це людина, чиї поради завжди мені допомагають.',
          usefulPhrases: ['...who works with me...', '...whose advice / car / flat...'],
          sampleAnswer: 'My friend Mark, who lives in Galway, is the person who helped me practice English when I first arrived.',
        },
        {
          id: 2,
          title: 'Улюблене місце в Ірландії (where / which)',
          contextLabel: 'Вправа 2 · Місця',
          instruction: 'Розкажіть про парк, кафе, місто або пляж в Ірландії, використавши where і which.',
          targetPhrase: 'Phoenix Park, which is huge and green, is the place where I like to walk on Sundays.',
          ukMeaning: 'Фенікс-Парк, який є величезним і зеленим, — це місце, де я люблю гуляти по неділях.',
          usefulPhrases: [', which is...', 'the place where I...', 'that has...'],
          sampleAnswer: 'Howth, which is a coastal village near Dublin, is the place where we always go for fish and chips.',
        },
        {
          id: 3,
          title: 'Річ без якої не обійтися (that / без займенника)',
          contextLabel: 'Вправа 3 · Речі',
          instruction: 'Назвіть предмет, яким користуєтеся щодня, і поясніть навіщо (спробуйте опустити that, де це можливо).',
          targetPhrase: 'My Leap Card is the card I use every single morning when I take the bus to work.',
          ukMeaning: 'Моя Leap Card — це картка, якою я користуюся щоранку, коли їду автобусом на роботу.',
          usefulPhrases: ['the thing (that) I use...', 'the app which helps me...'],
          sampleAnswer: 'My noise-canceling headphones are the item I carry in my backpack every day because the bus can be noisy.',
        },
        {
          id: 4,
          title: 'Пам’ятний день (when)',
          contextLabel: 'Вправа 4 · Час',
          instruction: 'Згадайте важливий день у вашому житті чи роботі, почавши з «I clearly remember the day when...».',
          targetPhrase: 'I clearly remember the day when I got my first job offer in Dublin and felt really proud.',
          ukMeaning: 'Я чітко пам’ятаю день, коли отримав свою першу пропозицію роботи в Дубліні й дуже пишався собою.',
          usefulPhrases: ['I remember the day when...', 'The moment when...'],
          sampleAnswer: 'I will never forget the day when I first landed in Dublin and heard the Irish accent at the airport!',
        },
      ],
    },
  },

  // 6. Infinitive or Gerund (+ Chameleon Verbs)
  {
    id: 'infinitive-gerund',
    number: 6,
    category: 'migrated',
    categoryLabel: 'Перенесено з курсу',
    contextBadge: 'Дієслівні форми · 60 завдань',
    title: 'Infinitive or Gerund (+ Дієслова-хамелеони)',
    subtitle: 'Коли ставити TO + дієслово, коли -ING, коли голий інфінітив, і як змінюється сенс у дієслів-хамелеонів.',
    durationMinutes: 60,
    explanation: {
      summary:
        'Перенесено з ваших сторінок Infinitive or Gerund, Theory B1–B2 та Chameleon Verbs: одна з найпрактичніших тем англійської граматики. Окрему увагу приділено 7 дієсловам-хамелеонам (remember, forget, stop, try, need, regret, mean), значення яких кардинально змінюється залежно від TO чи -ING.',
      formulaRows: [
        {
          form: 'TO + Infinitive',
          structure: 'мета (щоб...), прикметники, decide / hope / promise / afford / agree',
          example: "I called the landlord to ask about the heating.",
          translation: 'Я подзвонив лендлорду (навіщо?), щоб запитати про опалення.',
        },
        {
          form: 'Gerund (V-ing)',
          structure: 'після прийменників (at, in, about, of), як підмет, enjoy / avoid / mind / suggest',
          example: "I'm looking forward to seeing you in Dublin.",
          translation: 'З нетерпінням чекаю на зустріч із тобою в Дубліні.',
        },
        {
          form: 'Bare Infinitive (без TO)',
          structure: 'модальні дієслова (must, can, should) + make / let + had better / would rather',
          example: 'The boss made us wait an hour, then let us go early.',
          translation: 'Бос змусив нас чекати годину, а потім відпустив раніше.',
        },
        {
          form: 'Дієслова-хамелеони',
          structure: 'remember / forget / stop / try / need / regret / mean',
          example: 'Stop to buy coffee (мета) vs Stop drinking coffee (звичка).',
          translation: 'Зупинитися, щоб купити каву vs Кинути пити каву.',
        },
      ],
      rules: [
        {
          title: '1. Три базові правила: TO, -ING або без частки',
          description:
            'Ставимо TO для вираження мети («щоб») і після прикметників (hard to find, glad to hear). Ставимо -ING після ВСІХ прийменників (good at, interested in, without, before), а також у виразах it’s no use / worth / look forward to. Ставимо голий інфінітив без TO після must/can/should, make/let та would rather / had better.',
          examples: [
            {
              en: 'It is very hard to find a cheap room to rent in Dublin.',
              uk: 'Дуже важко знайти дешеву кімнату в оренду в Дубліні.',
            },
            {
              en: "I'm bad at remembering names, sorry!",
              uk: 'Я погано запам’ятовую імена, перепрошую!',
            },
            {
              en: 'You must tap your Leap Card when you get on the bus.',
              uk: 'Ви мусите прикласти Leap Card при вході в автобус.',
            },
          ],
        },
        {
          title: '2. Дієслова-хамелеони: TO vs -ING (Зміна значення!)',
          description:
            '• Remember / Forget TO DO — обов’язок (не забудь зробити!) vs DOING — спогад про минуле (пам’ятаю, як ми це робили).\n• Stop TO DO — зупинитися, ЩОБ зробити щось інше vs DOING — припинити звичку.\n• Try TO DO — докладати зусиль (важко) vs DOING — спробувати метод як експеримент.\n• Need TO DO — сам маю зробити vs Need DOING — річ потребує ремонту/миття (пасив!).\n• Regret TO DO — з жалем повідомляємо (офіційно) vs DOING — шкодую про помилку в минулому.',
          examples: [
            {
              en: 'Did you remember to pay the rent? / I remember meeting you at that pub.',
              uk: 'Ти не забув заплатити за оренду? / Пам’ятаю, як зустрів тебе в тому пабі.',
            },
            {
              en: 'I stopped to buy coffee on my way to work.',
              uk: 'Я зупинився по дорозі на роботу, щоб купити кави.',
            },
            {
              en: 'My car needs washing (= needs to be washed).',
              uk: 'Моя машина потребує миття.',
            },
          ],
        },
        {
          title: '3. See / Hear / Watch: завершена дія чи процес',
          description:
            'Якщо ви бачили чи чули ВСЮ дію від початку до кінця — вживайте інфінітив без TO (I saw him park the car and walk away). Якщо застали частину процесу посередині — форму на -ING (I saw him talking to the manager).',
          examples: [
            {
              en: 'I saw him park his car, lock the door, and walk away.',
              uk: 'Я бачив, як він припаркував авто, замкнув двері й пішов (вся дія).',
            },
          ],
        },
      ],
      commonMistakes: [
        {
          wrong: 'I decided going to Cork on Saturday.',
          right: 'I decided to go to Cork on Saturday.',
          note: 'Після decide, promise, hope, agree, refuse завжди вживаємо TO + інфінітив.',
        },
        {
          wrong: 'He made me to wait for 30 minutes.',
          right: 'He made me wait for 30 minutes.',
          note: 'В активному стані після make і let частка to не ставиться.',
        },
        {
          wrong: "I'm tired of to work overtime.",
          right: "I'm tired of working overtime.",
          note: 'Після будь-якого прийменника (of, at, in, for, without) — тільки -ing.',
        },
      ],
      keyVocabulary: [
        { word: 'afford to do', translation: 'дозволити собі фінансово', example: "I can't afford to rent a whole house." },
        { word: 'avoid doing', translation: 'уникати чогось', example: 'Try to avoid commuting during rush hour.' },
        { word: "it's no use doing", translation: 'марно робити щось', example: "It's no use complaining without facts." },
        { word: 'be worth doing', translation: 'варто зробити', example: 'The Cliffs of Moher are worth visiting.' },
        { word: 'regret to inform', translation: 'з жалем повідомляти', example: 'We regret to inform you of the delay.' },
        { word: 'had better + V1', translation: 'краще б (порада/попередження)', example: "You'd better take an umbrella today." },
      ],
    },
    tasks: migratedGerundTasks,
    listening: {
      intro:
        'Доповнено до уроку Infinitive or Gerund: прослухайте два діалоги з прикладами дієслів-хамелеонів (remember to / remember doing, stop to / stop doing, try doing) та робочих дієслів.',
      tracks: [
        {
          id: 'l6-track-1',
          title: 'Track 1: Moving Out & Chameleon Verbs in Action',
          durationLabel: '0:42',
          context: 'Сашко та друг обговорюють виїзд зі старої квартири й передачу ключів лендлорду.',
          lines: [
            {
              speaker: 'Friend',
              voiceRole: 'A',
              en: 'Hey! Did you remember to return the spare keys to the landlord?',
              uk: 'Привіт! Ти не забув повернути запасні ключі лендлорду?',
            },
            {
              speaker: 'Sasha',
              voiceRole: 'B',
              en: "Yes! On my way to work, I stopped to drop them at his office. I'll never forget living in that tiny flat though—it was noisy, and the heating always needed fixing!",
              uk: 'Так! По дорозі на роботу я зупинився, щоб занести їх до нього в офіс. Хоча ніколи не забуду життя в тій крихітній квартирі — там було шумно, а опалення постійно потребувало ремонту!',
            },
            {
              speaker: 'Friend',
              voiceRole: 'A',
              en: "Haha, true. If you still can't sleep in the new quiet room, try drinking chamomile tea before bed.",
              uk: 'Ха-ха, правда. Якщо досі не можеш заснути в новій тихій кімнаті, спробуй випити ромашкового чаю перед сном.',
            },
            {
              speaker: 'Sasha',
              voiceRole: 'B',
              en: 'Good idea! And I definitely need to stop checking work emails after 9 PM.',
              uk: 'Гарна ідея! І мені точно треба припинити перевіряти робочу пошту після 21:00.',
            },
          ],
        },
        {
          id: 'l6-track-2',
          title: 'Track 2: Weekend Advice for Cork',
          durationLabel: '0:30',
          context: 'Колега радить Сашку, що варто побачити в Корку.',
          lines: [
            {
              speaker: 'Colleague',
              voiceRole: 'A',
              en: "So you decided to spend the Bank Holiday in Cork? You'll enjoy walking around the English Market!",
              uk: 'То ти вирішив провести святкові вихідні в Корку? Тобі сподобається гуляти ринком English Market!',
            },
            {
              speaker: 'Sasha',
              voiceRole: 'B',
              en: 'Yes, everyone says it is worth visiting. By the way, I would rather take the train than drive for three hours.',
              uk: 'Так, усі кажуть, що його варто відвідати. До речі, я б краще поїхав потягом, ніж три години за кермом.',
            },
            {
              speaker: 'Colleague',
              voiceRole: 'A',
              en: "Smart choice. Just don't forget to book your return ticket early!",
              uk: 'Розумний вибір. Тільки не забудь завчасно забронювати зворотний квиток!',
            },
          ],
        },
      ],
      questions: [
        {
          id: 1,
          trackId: 'l6-track-1',
          question: 'Навіщо Сашко зупинився по дорозі на роботу (stopped to...)?',
          options: [
            'Щоб купити каву',
            'Щоб занести запасні ключі в офіс лендлорда',
            'Щоб заплатити за газ',
          ],
          answer: 'Щоб занести запасні ключі в офіс лендлорда',
          explanation: '"I stopped to drop them at his office." (Stop + to — зупинитися з метою).',
        },
        {
          id: 2,
          trackId: 'l6-track-1',
          question: 'Що постійно потребувало ремонту в старій квартирі (needed fixing)?',
          options: ['Дах', 'Опалення', 'Вікна', 'Ліфт'],
          answer: 'Опалення',
          explanation: '"the heating always needed fixing!" (пасивне значення потреби).',
        },
        {
          id: 3,
          trackId: 'l6-track-1',
          question: 'Що порадив друг як експеримент для кращого сну (try + -ing)?',
          options: [
            'Спробувати пити ромашковий чай перед сном',
            'Купити новий матрац',
            'Гуляти в парку ввечері',
          ],
          answer: 'Спробувати пити ромашковий чай перед сном',
          explanation: '"try drinking chamomile tea before bed."',
        },
        {
          id: 4,
          trackId: 'l6-track-1',
          question: 'Яку звичку Сашко хоче припинити (stop + -ing)?',
          options: [
            'Пити багато кави',
            'Перевіряти робочі листи після 21:00',
            'Їздити на таксі',
          ],
          answer: 'Перевіряти робочі листи після 21:00',
          explanation: '"I definitely need to stop checking work emails after 9 PM."',
        },
        {
          id: 5,
          trackId: 'l6-track-2',
          question: 'Як Сашко хоче дістатися до Корка (would rather)?',
          options: ['Автомобілем', 'Потягом', 'Автобусом', 'Літаком'],
          answer: 'Потягом',
          explanation: '"I would rather take the train than drive for three hours."',
        },
      ],
    },
    speaking: {
      intro:
        'Доповнено до уроку: потренуйте вживання TO, -ING, безчасткового інфінітива та дієслів-хамелеонів у відповідях про власне життя.',
      prompts: [
        {
          id: 1,
          title: 'Плани й цілі (TO-Infinitive)',
          contextLabel: 'Вправа 1 · Рішення та мета',
          instruction: 'Назвіть дві речі, які ви вирішили зробити цього місяця, і поясніть навіщо (to...).',
          targetPhrase: 'I decided to save money to travel around Ireland, and I hope to improve my spoken English.',
          ukMeaning: 'Я вирішив відкласти гроші, щоб подорожувати Ірландією, і сподіваюся покращити розмовну англійську.',
          usefulPhrases: ['I decided to...', 'I hope to...', 'in order to / to...'],
          sampleAnswer: 'This month I decided to wake up earlier to have time for breakfast, and I agreed to help my teammate with a presentation.',
        },
        {
          id: 2,
          title: 'Спогади та звички (Remember / Stop + -ING)',
          contextLabel: 'Вправа 2 · Дієслова-хамелеони',
          instruction: 'Згадайте яскравий момент із минулого (I remember / I will never forget + -ing) і звичку, яку ви припинили (stop + -ing).',
          targetPhrase: 'I will never forget seeing the Atlantic Ocean in Galway, and I stopped drinking coffee late at night.',
          ukMeaning: 'Я ніколи не забуду, як побачив Атлантичний океан у Ґолвеї, і я перестав пити каву пізно ввечері.',
          usefulPhrases: ['I remember + V-ing', "I'll never forget + V-ing", 'I stopped + V-ing'],
          sampleAnswer: 'I remember arriving in Dublin for the first time with two heavy suitcases. Also, I stopped skipping breakfast before work.',
        },
        {
          id: 3,
          title: 'Проблеми й поради (Need -ing / Try -ing)',
          contextLabel: 'Вправа 3 · Побут',
          instruction: 'Скажіть, що у вашому домі чи авто потребує ремонту/миття (needs + -ing), і дайте комусь пораду через try + -ing.',
          targetPhrase: 'My bike needs fixing, and if you feel stressed after work, try walking in the park without your phone.',
          ukMeaning: 'Мій велосипед потребує ремонту, а якщо відчуваєш стрес після роботи, спробуй прогулятися в парку без телефону.',
          usefulPhrases: ['needs fixing / washing / cleaning', 'try + V-ing'],
          sampleAnswer: 'My kitchen window needs cleaning this Saturday. And if you want to learn words faster, try listening to podcasts during your commute.',
        },
        {
          id: 4,
          title: 'Уподобання без TO (Would rather / Make / Let)',
          contextLabel: 'Вправа 4 · Bare Infinitive',
          instruction: 'Скажіть, чому ви віддаєте перевагу на вихідних (I would rather...) і що допомагає або змушує вас почуватися краще.',
          targetPhrase: "On rainy Sundays, I would rather stay home and watch a series than go to a crowded shopping centre.",
          ukMeaning: 'У дощову неділю я б краще залишився вдома подивитися серіал, ніж іти до переповненого торгового центру.',
          usefulPhrases: ['I would rather...', 'My manager lets me...', 'Good music makes me feel...'],
          sampleAnswer: 'I would rather take the DART along the coast than sit in traffic. Also, my manager lets us work from home on Fridays.',
        },
      ],
    },
  },

  // 7. Reported Speech
  {
    id: 'reported-speech',
    number: 7,
    category: 'migrated',
    categoryLabel: 'Перенесено з курсу',
    contextBadge: 'Непряма мова · 60 завдань',
    title: 'Reported Speech (Непряма мова)',
    subtitle: 'Як переказувати слова менеджера, лендлорда та друзів: say vs tell, зсув часів, непрямі запитання й прохання.',
    durationMinutes: 55,
    explanation: {
      summary:
        'Перенесено з вашої сторінки Reported Speech: коли ми переказуємо чиїсь слова в минулому (He said / She told me), дієслово робить «крок назад» у минулий час, змінюються вказівні слова (tomorrow → the following day), а в запитаннях порядок слів стає прямим без do/does/did.',
      formulaRows: [
        {
          form: 'Say vs Tell',
          structure: 'said (that)...  |  told + ОСОБА (that)...',
          example: 'My manager told me that he was busy. (НЕ said me!)',
          translation: 'Мій менеджер сказав мені, що він зайнятий.',
        },
        {
          form: 'Зсув часів (Backshift)',
          structure: 'Present → Past  |  Past / Pres. Perf. → Past Perfect  |  will → would',
          example: '"I will send the contract" → She said she would send it.',
          translation: 'Вона сказала, що надішле контракт.',
        },
        {
          form: 'Непрямі питання',
          structure: 'asked me + if/whether (або Wh-word) + Підмет + Дієслово',
          example: '"Where do you live?" → He asked me where I lived.',
          translation: 'Він запитав мене, де я живу (прямий порядок, без do!).',
        },
        {
          form: 'Накази, прохання, поради',
          structure: 'asked / told / advised + особа + (not) to + V1',
          example: 'The doctor told me to drink more water and not to overwork.',
          translation: 'Лікар сказав мені пити більше води і не перепрацьовувати.',
        },
      ],
      rules: [
        {
          title: '1. Say чи Tell? Найчастіша помилка',
          description:
            'Після SAY ми НЕ вказуємо співрозмовника одразу (або ставимо to: said to me). Після TELL обов’язково вказуємо КОМУ сказали (told me / told us / told the landlord).',
          examples: [
            {
              en: 'The announcer said that the train was delayed.',
              uk: 'Диктор сказав, що потяг затримується.',
            },
            {
              en: 'The landlord told me that he would fix the heating.',
              uk: 'Лендлорд сказав мені, що полагодить опалення.',
            },
          ],
        },
        {
          title: '2. Зміна слів часу та місця',
          description:
            'now → then / at that moment; today → that day; tomorrow → the next day / the following day; yesterday → the day before / the previous day; next week → the following week; here → there; this → that.',
          examples: [
            {
              en: '"I will call you tomorrow." → He said he would call me the following day.',
              uk: 'Він сказав, що зателефонує мені наступного дня.',
            },
          ],
        },
        {
          title: '3. Непрямі запитання без do / does / did',
          description:
            'Коли переказуємо питання, знак питання зникає, допоміжні do/does/did прибираються, і підмет стає ПЕРЕД дієсловом. Для питань «Так/Ні» додаємо if або whether.',
          examples: [
            {
              en: '"Do you live in Cork?" → He asked me if I lived in Cork.',
              uk: 'Він запитав мене, чи я живу в Корку.',
            },
            {
              en: '"Where did you buy your Leap Card?" → She asked where I had bought my Leap Card.',
              uk: 'Вона запитала, де я купив свою Leap Card.',
            },
          ],
        },
      ],
      commonMistakes: [
        {
          wrong: 'He said me that he was busy.',
          right: 'He told me that he was busy.',
          note: 'Після say не можна ставити особу напряму — використовуйте told me.',
        },
        {
          wrong: 'She asked me where did I live.',
          right: 'She asked me where I lived.',
          note: 'У непрямому питанні порядок слів прямий, did прибираємо.',
        },
        {
          wrong: 'The boss told me that send the file.',
          right: 'The boss told me to send the file.',
          note: 'Для наказів і прохань використовуємо інфінітив з to (told me to...).',
        },
      ],
      keyVocabulary: [
        { word: 'recruiter', translation: 'рекрутер', example: 'The recruiter asked me to send my CV.' },
        { word: 'proof of address', translation: 'підтвердження адреси (в Ірландії)', example: 'The clerk told me to bring proof of address.' },
        { word: 'announce', translation: 'оголошувати', example: 'They announced that the Luas was delayed.' },
        { word: 'following day', translation: 'наступний день', example: 'He promised to pay the following day.' },
        { word: 'advise', translation: 'радити', example: 'The GP advised me to rest for two days.' },
        { word: 'flatmate', translation: 'сусід по квартирі', example: 'My flatmate told me she had paid the electricity bill.' },
      ],
    },
    tasks: migratedReportedTasks,
    listening: {
      intro:
        'Доповнено до уроку Reported Speech: прослухайте, як Сашко переказує другу розмову з банком у Дубліні та дзвінок від менеджера на роботі.',
      tracks: [
        {
          id: 'l7-track-1',
          title: 'Track 1: Retelling a Visit to the Bank in Dublin',
          durationLabel: '0:40',
          context: 'Сашко розповідає сусіду, що саме йому сказали у відділенні банку.',
          lines: [
            {
              speaker: 'Flatmate',
              voiceRole: 'A',
              en: 'Hey! Did you manage to open your Irish bank account today?',
              uk: 'Привіт! Вдалося відкрити сьогодні ірландський банківський рахунок?',
            },
            {
              speaker: 'Sasha',
              voiceRole: 'B',
              en: "Almost! I spoke to the clerk, and she told me that my passport was fine, but she asked me if I had a recent utility bill as proof of address.",
              uk: 'Майже! Я поговорив із працівницею, і вона сказала мені, що з паспортом усе гаразд, але запитала, чи маю я свіжий рахунок за комунальні як підтвердження адреси.',
            },
            {
              speaker: 'Flatmate',
              voiceRole: 'A',
              en: 'Oh no! And what did she say you should do next?',
              uk: 'О ні! І що вона сказала робити далі?',
            },
            {
              speaker: 'Sasha',
              voiceRole: 'B',
              en: "She told me to bring an official employer letter the following day. She also said they would send my debit card by post within five working days.",
              uk: 'Вона сказала мені принести офіційний лист від роботодавця наступного дня. Також вона сказала, що вони надішлють мою дебетову картку поштою протягом п’яти робочих днів.',
            },
          ],
        },
        {
          id: 'l7-track-2',
          title: 'Track 2: Manager’s Message About Friday’s Shift',
          durationLabel: '0:30',
          context: 'Колега переказує зміст розмови з керівником.',
          lines: [
            {
              speaker: 'Colleague',
              voiceRole: 'A',
              en: 'Did the manager call you earlier about the client meeting?',
              uk: 'Менеджер телефонував тобі раніше щодо зустрічі з клієнтом?',
            },
            {
              speaker: 'Sasha',
              voiceRole: 'B',
              en: "Yes! He said he was stuck in traffic on the M50, so he asked me to start the video call without him. He also asked if we had already sent the updated presentation.",
              uk: 'Так! Він сказав, що застряг у заторі на M50, тому попросив мене почати відеодзвінок без нього. Він також запитав, чи ми вже надіслали оновлену презентацію.',
            },
          ],
        },
      ],
      questions: [
        {
          id: 1,
          trackId: 'l7-track-1',
          question: 'Що запитала працівниця банку в Сашка?',
          options: [
            'Де він працює',
            'Чи має він свіжий рахунок за комунальні як підтвердження адреси',
            'Скільки грошей він хоче покласти на рахунок',
          ],
          answer: 'Чи має він свіжий рахунок за комунальні як підтвердження адреси',
          explanation: '"she asked me if I had a recent utility bill as proof of address."',
        },
        {
          id: 2,
          trackId: 'l7-track-1',
          question: 'Що працівниця сказала принести наступного дня (the following day)?',
          options: [
            'Фотографію на документи',
            'Офіційний лист від роботодавця',
            'Договір оренди за минулий рік',
          ],
          answer: 'Офіційний лист від роботодавця',
          explanation: '"She told me to bring an official employer letter the following day."',
        },
        {
          id: 3,
          trackId: 'l7-track-1',
          question: 'За скільки часу банк надішле картку поштою?',
          options: ['За 2 дні', 'Протягом 5 робочих днів', 'За 2 тижні'],
          answer: 'Протягом 5 робочих днів',
          explanation: '"she also said they would send my debit card by post within five working days."',
        },
        {
          id: 4,
          trackId: 'l7-track-2',
          question: 'Де застряг менеджер за його словами?',
          options: ['У потязі DART', 'У заторі на трасі M50', 'В аеропорту Дубліна'],
          answer: 'У заторі на трасі M50',
          explanation: '"He said he was stuck in traffic on the M50."',
        },
        {
          id: 5,
          trackId: 'l7-track-2',
          question: 'Про що менеджер попросив Сашка?',
          options: [
            'Скасувати зустріч',
            'Почати відеодзвінок без нього',
            'Поїхати до клієнта в офіс',
          ],
          answer: 'Почати відеодзвінок без нього',
          explanation: '"he asked me to start the video call without him."',
        },
      ],
    },
    speaking: {
      intro:
        'Перенесено зі Speaking Practice курсу: перекажіть кожну ситуацію вголос у непрямій мові (зсув часів + прямий порядок слів у питаннях) і порівняйте зі зразком.',
      prompts: [
        {
          id: 1,
          title: 'Talking to the Landlord',
          contextLabel: 'Житло та оренда · Вправа 1',
          instruction: 'Your landlord called and said: "I will increase the rent next month, and you have to sign a new contract." How will you tell your flatmate?',
          targetPhrase: 'The landlord called me and told me that he would increase the rent the following month, and that we had to sign a new contract.',
          ukMeaning: 'Лендлорд подзвонив і сказав мені, що підніме оренду наступного місяця і що ми маємо підписати новий контракт.',
          usefulPhrases: ['told me that...', 'will → would', 'next month → the following month', 'have to → had to'],
          sampleAnswer: 'The landlord called me and told me that he would increase the rent the following month, and that we had to sign a new contract.',
        },
        {
          id: 2,
          title: 'At Work with Your Manager',
          contextLabel: 'Робота · Вправа 2',
          instruction: 'Yesterday your manager asked you: "Can you work an extra shift on Saturday?" Retell this to your friend.',
          targetPhrase: 'Yesterday my manager asked me if I could work an extra shift on Saturday, and I said that I could!',
          ukMeaning: 'Учора менеджер запитав мене, чи зможу я вийти в додаткову зміну в суботу, і я відповів, що зможу!',
          usefulPhrases: ['asked me if...', 'can → could', 'прямий порядок слів'],
          sampleAnswer: 'Yesterday my manager asked me if I could work an extra shift on Saturday, and I said that I could!',
        },
        {
          id: 3,
          title: 'Job Interview in Dublin',
          contextLabel: 'Співбесіда · Вправа 3',
          instruction: 'The recruiter asked: "Where do you live, and how long have you lived in Ireland?" Tell your partner what they asked.',
          targetPhrase: 'The recruiter asked me where I lived and how long I had lived in Ireland.',
          ukMeaning: 'Рекрутер запитав мене, де я живу і як довго вже проживаю в Ірландії.',
          usefulPhrases: ['asked me where I lived', 'how long I had lived', 'без do / have перед підметом'],
          sampleAnswer: 'The interview went well! The recruiter asked me where I lived and how long I had lived in Ireland.',
        },
        {
          id: 4,
          title: "Doctor's Advice (GP)",
          contextLabel: 'Лікар і здоров’я · Вправа 4',
          instruction: 'The GP told you: "Drink more water, take these vitamins, and don’t work too much." What did the doctor tell you?',
          targetPhrase: 'The doctor told me to drink more water, to take those vitamins, and not to work too much.',
          ukMeaning: 'Лікар сказав мені пити більше води, приймати ті вітаміни і не працювати надто багато.',
          usefulPhrases: ['told me to...', 'these → those', 'told me not to...'],
          sampleAnswer: 'The doctor told me to drink more water, to take those vitamins, and not to work too much.',
        },
        {
          id: 5,
          title: 'Transport & Delays',
          contextLabel: 'Транспорт · Вправа 5',
          instruction: 'The driver said: "The Luas isn’t working today because of technical problems." Explain why you were late.',
          targetPhrase: "Sorry I was late! The driver said that the Luas wasn't working that day because of technical problems.",
          ukMeaning: 'Перепрошую за запізнення! Водій сказав, що трамвай Luas того дня не працює через технічні проблеми.',
          usefulPhrases: ["isn't working → wasn't working", 'today → that day'],
          sampleAnswer: "Sorry I was late! The driver said that the Luas wasn't working that day because of technical problems, so I had to take a bus.",
        },
        {
          id: 6,
          title: 'Customer Service / Bank',
          contextLabel: 'Банк або сервіс · Вправа 6',
          instruction: 'The clerk said: "You didn’t bring your proof of address, so we can’t open the account today." What happened?',
          targetPhrase: "The clerk told me that I hadn't brought my proof of address, so they couldn't open the account that day.",
          ukMeaning: 'Працівниця сказала мені, що я не приніс підтвердження адреси, тому вони не змогли відкрити рахунок того дня.',
          usefulPhrases: ["didn't bring → hadn't brought", "can't → couldn't", 'today → that day'],
          sampleAnswer: "I went to the bank, and the clerk told me that I hadn't brought my proof of address, so they couldn't open the account that day.",
        },
      ],
    },
  },
];
