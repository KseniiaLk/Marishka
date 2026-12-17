export type Locale = "en" | "uk" | "ru";

export const locales: {
  code: Locale;
  label: string;
  flag: string;
}[] = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "uk", label: "Українська", flag: "🇺🇦" },
  { code: "ru", label: "Русский", flag: "🇷🇺" },
];

export const defaultLocale: Locale = "en";

export type Dictionary = typeof en;

const en = {
  nav: {
    home: "Home",
    services: "Services",
    training: "Training",
    contact: "Contact",
    studio: "Beauty Studio",
    menu: "Toggle menu",
  },
  footer: {
    blurb:
      "Professional permanent makeup artist and beauty specialist in Stockholm.",
    contact: "Contact",
    follow: "Follow Me",
    rights: "Marina Nozhka Beauty Studio. All rights reserved.",
  },
  home: {
    book: "Book an Appointment",
    servicesTitle: "My Services",
    servicesSubtitle:
      "Discover professional beauty treatments tailored to enhance your unique features",
    service1Title: "Permanent Makeup",
    service1Desc: "Professional lip and eyebrow permanent makeup services",
    service2Title: "Brow & Lash Services",
    service2Desc: "Lamination treatments for beautiful brows and lashes",
    service3Title: "Professional Training",
    service3Desc: "Learn from an expert and master beauty techniques",
    viewAll: "View All Services",
    aboutTitle: "Meet Marina Nozhka",
    about1:
      "With years of experience in the beauty industry, I specialize in creating natural-looking, long-lasting permanent makeup that enhances your unique features.",
    about2:
      "Based in Stockholm, I offer a range of premium beauty services including permanent makeup for lips and eyebrows, as well as brow and lash lamination treatments.",
    about3:
      "I'm also passionate about education and offer comprehensive training programs to help aspiring beauty professionals master these specialized techniques.",
    getInTouch: "Get in Touch",
    ctaTitle: "Ready to Transform Your Look?",
    ctaText:
      "Book your consultation today and discover how permanent makeup can simplify your beauty routine",
    schedule: "Schedule Consultation",
  },
  services: {
    title: "Beauty Services",
    subtitle:
      "Premium permanent makeup and beauty treatments designed to enhance your natural beauty",
    benefits: "Benefits:",
    duration: "Duration",
    price: "Price",
    book: "Book This Service",
    aftercareTitle: "Aftercare & Process",
    beforeTitle: "Before Your Appointment",
    beforeItems: [
      "Avoid alcohol 24 hours before",
      "No blood thinning medications",
      "Come with clean, makeup-free skin",
      "Avoid sun exposure or tanning",
      "Schedule consultation if first visit",
    ],
    afterTitle: "After Your Treatment",
    afterItems: [
      "Keep area clean and dry",
      "Apply provided aftercare ointment",
      "Avoid makeup for 7-10 days",
      "No swimming or saunas for 2 weeks",
      "Touch-up session after 6-8 weeks",
    ],
    unsureTitle: "Not Sure Which Service Is Right for You?",
    unsureText:
      "Book a free consultation and we'll discuss the best options for your needs",
    freeConsult: "Schedule Free Consultation",
    items: [
      {
        title: "Permanent Lip Makeup",
        description:
          "Enhance your lips with natural-looking color that lasts for years",
        benefits: [
          "Natural-looking color",
          "Long-lasting results (2-3 years)",
          "Customized shade selection",
          "Fuller lip appearance",
          "Symmetry correction",
          "Wake up with perfect lips daily",
        ],
        duration: "2-3 hours",
        price: "From 5,000 SEK",
      },
      {
        title: "Permanent Eyebrow Makeup",
        description:
          "Achieve perfectly shaped brows with microblading or powder technique",
        benefits: [
          "Microblading or ombre powder technique",
          "Natural hair-like strokes",
          "Perfect shape and symmetry",
          "Sparse brow filling",
          "Custom color matching",
          "Low maintenance beauty",
        ],
        duration: "2-3 hours",
        price: "From 4,500 SEK",
      },
      {
        title: "Laser Brow Removal",
        description:
          "Safe laser removal of unwanted or outdated permanent eyebrow makeup",
        benefits: [
          "Gentle laser technology",
          "Removes old permanent makeup",
          "Prepares skin for a new look",
          "Suitable for failed or faded brows",
          "Session plan tailored to your skin",
          "Minimal downtime",
        ],
        duration: "30-60 minutes",
        price: "From 1,500 SEK",
      },
      {
        title: "Eyebrow Lamination",
        description:
          "Get fuller, fluffier brows with our professional lamination treatment",
        benefits: [
          "Fuller, fluffier brows",
          "Tames unruly hairs",
          "Creates lifted appearance",
          "Lasts 6-8 weeks",
          "Includes tinting",
          "Perfect for all brow types",
        ],
        duration: "45-60 minutes",
        price: "From 800 SEK",
      },
      {
        title: "Lash Lamination",
        description:
          "Lift and enhance your natural lashes for a stunning, low-maintenance look",
        benefits: [
          "Lifted, curled lashes",
          "Enhances natural length",
          "No mascara needed",
          "Lasts 6-8 weeks",
          "Includes tinting option",
          "Safe for all lash types",
        ],
        duration: "60-75 minutes",
        price: "From 900 SEK",
      },
    ],
  },
  training: {
    title: "Professional Beauty Training",
    subtitle:
      "Master the art of permanent makeup and beauty treatments with expert guidance",
    whyTitle: "Why Train With Me?",
    coursesTitle: "Available Courses",
    coursesSubtitle:
      "Comprehensive training programs for aspiring beauty professionals",
    duration: "Duration",
    level: "Level",
    price: "Price",
    learn: "What You'll Learn:",
    enroll: "Enroll Now",
    includedTitle: "What's Included",
    included: [
      "Comprehensive training manual",
      "Professional starter kit",
      "Live model practice",
      "Digital course materials",
      "Certificate of completion",
      "Ongoing mentorship support",
      "Business setup guidance",
      "Marketing templates",
    ],
    ctaTitle: "Start Your Beauty Career Today",
    ctaText:
      "Join hundreds of successful graduates who have transformed their passion into a thriving career",
    apply: "Apply for Training",
    why: [
      {
        title: "Certified Training",
        description:
          "Receive internationally recognized certification upon completion",
      },
      {
        title: "Small Class Sizes",
        description: "Maximum 2 students per class for personalized attention",
      },
      {
        title: "Hands-On Practice",
        description: "Real model practice included in all courses",
      },
      {
        title: "Ongoing Support",
        description:
          "Lifetime access to course materials and continued mentorship",
      },
    ],
    courses: [
      {
        id: "lip-pmu",
        title: "Permanent Lip Makeup Training",
        duration: "3 days",
        level: "Beginner to Advanced",
        price: "15,000 SEK",
        topics: [
          "Color theory and pigment selection",
          "Lip anatomy and structure",
          "Various lip techniques (full, contour, ombre)",
          "Needle and machine selection",
          "Skin preparation and numbing",
          "Aftercare protocols",
          "Client consultation and consent",
          "Health and safety standards",
        ],
      },
      {
        id: "brow-pmu",
        title: "Permanent Eyebrow Makeup Training",
        duration: "3 days",
        level: "Beginner to Advanced",
        price: "15,000 SEK",
        topics: [
          "Eyebrow design and mapping",
          "Microblading technique",
          "Powder/ombre brow technique",
          "Combination brows",
          "Color matching and mixing",
          "Tool selection and maintenance",
          "Skin types and considerations",
          "Portfolio building",
        ],
      },
      {
        id: "lamination",
        title: "Brow & Lash Lamination Training",
        duration: "2 days",
        level: "Beginner Friendly",
        price: "8,000 SEK",
        topics: [
          "Lamination chemistry basics",
          "Brow lamination technique",
          "Lash lift and lamination",
          "Tinting procedures",
          "Client consultation",
          "Product selection",
          "Timing and processing",
          "Troubleshooting common issues",
        ],
      },
    ],
  },
  contact: {
    title: "Get In Touch",
    subtitle: "Book your appointment or training session today",
    sendTitle: "Send a Message",
    name: "Full Name *",
    namePh: "Your name",
    email: "Email Address *",
    emailPh: "your.email@example.com",
    phone: "Phone Number",
    phonePh: "+46 70 000 00 00",
    service: "Service of Interest",
    selectService: "Select a service",
    options: {
      lip: "Permanent Lip Makeup",
      brow: "Permanent Eyebrow Makeup",
      laserBrow: "Laser Brow Removal",
      browLam: "Eyebrow Lamination",
      lashLam: "Lash Lamination",
      training: "Training Course",
      consult: "Consultation",
    },
    message: "Message *",
    messagePh: "Tell me about what you're looking for...",
    send: "Send Message",
    book: "Book an Appointment",
    bookHint: "To book an appointment, please use the booking link below.",
    infoTitle: "Contact Information",
    location: "Location",
    locationNote: "Exact address provided upon booking",
    phoneLabel: "Phone",
    emailLabel: "Email",
    instagram: "Instagram",
    hours: "Working Hours",
    hoursLines: [
      "Monday: 09:30 - 19:00",
      "Tuesday: 10:30 - 15:00",
      "Wednesday: 09:30 - 19:00",
      "Thursday: Closed",
      "Friday: 09:30 - 19:00",
      "Saturday: 09:30 - 19:00",
      "Sunday: Closed",
    ],
    responseTitle: "Response Time",
    responseText:
      "I typically respond to all inquiries within 24 hours during business days. For urgent matters, please message me on Instagram.",
    faqTitle: "Frequently Asked Questions",
    faqs: [
      {
        q: "How do I book an appointment?",
        a: "You can book an appointment through the Boka tid button above or by sending a message on Instagram. I'll confirm availability and schedule your session.",
      },
      {
        q: "Do you offer consultations?",
        a: "Yes! I offer free consultations for all permanent makeup services. This is a great opportunity to discuss your desired look, ask questions, and ensure we're the right fit.",
      },
      {
        q: "What payment methods do you accept?",
        a: "I accept cash, Swish, and bank transfers. A deposit is required to secure your appointment, with the balance due on the day of service.",
      },
      {
        q: "What is your cancellation policy?",
        a: "Please provide at least 48 hours notice for cancellations or rescheduling. Late cancellations may result in deposit forfeiture.",
      },
    ],
    thanks: "Thank you for your message! I will get back to you soon.",
  },
};

const uk: Dictionary = {
  nav: {
    home: "Головна",
    services: "Послуги",
    training: "Навчання",
    contact: "Контакти",
    studio: "Beauty Studio",
    menu: "Меню",
  },
  footer: {
    blurb:
      "Професійний майстер перманентного макіяжу та б'юті-спеціаліст у Стокгольмі.",
    contact: "Контакти",
    follow: "Соцмережі",
    rights: "Marina Nozhka Beauty Studio. Усі права захищено.",
  },
  home: {
    book: "Записатися",
    servicesTitle: "Мої послуги",
    servicesSubtitle:
      "Професійні б'юті-процедури, що підкреслюють вашу індивідуальність",
    service1Title: "Перманентний макіяж",
    service1Desc: "Професійний перманент губ і брів",
    service2Title: "Брови та вії",
    service2Desc: "Ламінування брів і вій",
    service3Title: "Професійне навчання",
    service3Desc: "Навчання технікам краси від експерта",
    viewAll: "Усі послуги",
    aboutTitle: "Знайомтеся — Marina Nozhka",
    about1:
      "Маю багаторічний досвід у б'юті-індустрії та спеціалізуюся на природному, стійкому перманентному макіяжі, який підкреслює ваші риси.",
    about2:
      "Працюю в Стокгольмі й пропоную преміальні послуги: перманент губ і брів, а також ламінування брів і вій.",
    about3:
      "Також захоплююсь навчанням і проводжу комплексні програми для майбутніх майстрів краси.",
    getInTouch: "Зв'язатися",
    ctaTitle: "Готові змінити свій образ?",
    ctaText:
      "Запишіться на консультацію та дізнайтеся, як перманентний макіяж спрощує щоденний догляд",
    schedule: "Записатися на консультацію",
  },
  services: {
    title: "Послуги краси",
    subtitle:
      "Преміальний перманентний макіяж і б'юті-процедури для природної краси",
    benefits: "Переваги:",
    duration: "Тривалість",
    price: "Ціна",
    book: "Записатися на послугу",
    aftercareTitle: "Догляд і процес",
    beforeTitle: "Перед візитом",
    beforeItems: [
      "Уникайте алкоголю за 24 години",
      "Не приймайте кроворозріджувальні препарати",
      "Прийдіть з чистою шкірою без макіяжу",
      "Уникайте засмаги та сонця",
      "Запишіться на консультацію, якщо це перший візит",
    ],
    afterTitle: "Після процедури",
    afterItems: [
      "Тримайте зону чистою та сухою",
      "Наносьте наданий засіб для догляду",
      "Без макіяжу 7–10 днів",
      "Без басейну та сауни 2 тижні",
      "Корекція через 6–8 тижнів",
    ],
    unsureTitle: "Не знаєте, яка послуга вам підходить?",
    unsureText:
      "Запишіться на безкоштовну консультацію — підберемо найкращий варіант",
    freeConsult: "Безкоштовна консультація",
    items: [
      {
        title: "Перманент губ",
        description:
          "Підкресліть губи природним кольором, який тримається роками",
        benefits: [
          "Природний колір",
          "Стійкий результат (2–3 роки)",
          "Індивідуальний підбір відтінку",
          "Візуально повніші губи",
          "Корекція симетрії",
          "Ідеальні губи щодня без макіяжу",
        ],
        duration: "2–3 години",
        price: "Від 5 000 SEK",
      },
      {
        title: "Перманент брів",
        description:
          "Ідеальна форма брів технікою мікроблейдингу або пудрового напылення",
        benefits: [
          "Мікроблейдинг або омбре/пудра",
          "Природні волоскові штрихи",
          "Ідеальна форма та симетрія",
          "Заповнення рідких брів",
          "Підбір кольору під вас",
          "Мінімальний догляд",
        ],
        duration: "2–3 години",
        price: "Від 4 500 SEK",
      },
      {
        title: "Лазерне видалення брів",
        description:
          "Безпечне лазерне видалення небажаного або застарілого перманенту брів",
        benefits: [
          "Делікатна лазерна технологія",
          "Видаляє старий перманентний макіяж",
          "Готує шкіру до нового образу",
          "Підходить для невдалих або вицвілих брів",
          "Індивідуальний план сеансів",
          "Мінімальний період відновлення",
        ],
        duration: "30–60 хвилин",
        price: "Від 1 500 SEK",
      },
      {
        title: "Ламінування брів",
        description:
          "Об'ємні, доглянуті брови завдяки професійному ламінуванню",
        benefits: [
          "Об'ємніші брови",
          "Приборкання неслухняних волосків",
          "Ефект піднятих брів",
          "Тримається 6–8 тижнів",
          "Включено фарбування",
          "Підходить для будь-яких брів",
        ],
        duration: "45–60 хвилин",
        price: "Від 800 SEK",
      },
      {
        title: "Ламінування вій",
        description:
          "Підйом і підкреслення природних вій для ефектного вигляду без щоденного макіяжу",
        benefits: [
          "Підняті, завиті вії",
          "Підкреслення природної довжини",
          "Без туші",
          "Тримається 6–8 тижнів",
          "Можливе фарбування",
          "Безпечно для будь-яких вій",
        ],
        duration: "60–75 хвилин",
        price: "Від 900 SEK",
      },
    ],
  },
  training: {
    title: "Професійне навчання",
    subtitle:
      "Опануйте мистецтво перманентного макіяжу та б'юті-процедур з експертом",
    whyTitle: "Чому навчатися саме в мене?",
    coursesTitle: "Доступні курси",
    coursesSubtitle:
      "Комплексні програми для майбутніх майстрів краси",
    duration: "Тривалість",
    level: "Рівень",
    price: "Ціна",
    learn: "Чому ви навчитеся:",
    enroll: "Записатися",
    includedTitle: "Що входить",
    included: [
      "Повний навчальний посібник",
      "Професійний стартовий набір",
      "Практика на моделях",
      "Цифрові матеріали курсу",
      "Сертифікат про завершення",
      "Подальша підтримка ментора",
      "Поради щодо запуску бізнесу",
      "Шаблони для маркетингу",
    ],
    ctaTitle: "Почніть кар'єру в б'юті вже сьогодні",
    ctaText:
      "Приєднуйтесь до випускників, які перетворили своє захоплення на успішну справу",
    apply: "Подати заявку",
    why: [
      {
        title: "Сертифіковане навчання",
        description:
          "Міжнародно визнаний сертифікат після завершення курсу",
      },
      {
        title: "Невеликі групи",
        description: "Максимум 2 учні в групі для індивідуальної уваги",
      },
      {
        title: "Практика",
        description: "Робота з реальними моделями на всіх курсах",
      },
      {
        title: "Підтримка",
        description:
          "Довічний доступ до матеріалів і подальше менторство",
      },
    ],
    courses: [
      {
        id: "lip-pmu",
        title: "Курс перманенту губ",
        duration: "3 дні",
        level: "Від початкового до просунутого",
        price: "15 000 SEK",
        topics: [
          "Теорія кольору та вибір пігментів",
          "Анатомія та будова губ",
          "Техніки (повний, контур, омбре)",
          "Вибір голок і апарату",
          "Підготовка шкіри та анестезія",
          "Протоколи догляду",
          "Консультація клієнта та згода",
          "Стандарти гігієни та безпеки",
        ],
      },
      {
        id: "brow-pmu",
        title: "Курс перманенту брів",
        duration: "3 дні",
        level: "Від початкового до просунутого",
        price: "15 000 SEK",
        topics: [
          "Дизайн і розмітка брів",
          "Техніка мікроблейдингу",
          "Пудрове / омбре напылення",
          "Комбіновані брови",
          "Підбір і змішування кольорів",
          "Вибір і догляд за інструментами",
          "Типи шкіри та особливості",
          "Створення портфоліо",
        ],
      },
      {
        id: "lamination",
        title: "Курс ламінування брів і вій",
        duration: "2 дні",
        level: "Для початківців",
        price: "8 000 SEK",
        topics: [
          "Основи хімії ламінування",
          "Техніка ламінування брів",
          "Ламінування та ліфтинг вій",
          "Процедури фарбування",
          "Консультація клієнта",
          "Вибір продуктів",
          "Таймінг і обробка",
          "Вирішення типових проблем",
        ],
      },
    ],
  },
  contact: {
    title: "Зв'яжіться зі мною",
    subtitle: "Запишіться на процедуру або навчання",
    sendTitle: "Надіслати повідомлення",
    name: "Повне ім'я *",
    namePh: "Ваше ім'я",
    email: "Email *",
    emailPh: "your.email@example.com",
    phone: "Телефон",
    phonePh: "+46 70 000 00 00",
    service: "Послуга",
    selectService: "Оберіть послугу",
    options: {
      lip: "Перманент губ",
      brow: "Перманент брів",
      laserBrow: "Лазерне видалення брів",
      browLam: "Ламінування брів",
      lashLam: "Ламінування вій",
      training: "Навчальний курс",
      consult: "Консультація",
    },
    message: "Повідомлення *",
    messagePh: "Розкажіть, що вас цікавить...",
    send: "Надіслати",
    book: "Записатися",
    bookHint: "Щоб записатися, скористайтеся посиланням нижче.",
    infoTitle: "Контактна інформація",
    location: "Адреса",
    locationNote: "Точну адресу надішлемо після запису",
    phoneLabel: "Телефон",
    emailLabel: "Email",
    instagram: "Instagram",
    hours: "Години роботи",
    hoursLines: [
      "Понеділок: 09:30 — 19:00",
      "Вівторок: 10:30 — 15:00",
      "Середа: 09:30 — 19:00",
      "Четвер: вихідний",
      "П'ятниця: 09:30 — 19:00",
      "Субота: 09:30 — 19:00",
      "Неділя: вихідний",
    ],
    responseTitle: "Час відповіді",
    responseText:
      "Зазвичай відповідаю протягом 24 годин у робочі дні. У термінових випадках — напишіть в Instagram.",
    faqTitle: "Часті запитання",
    faqs: [
      {
        q: "Як записатися?",
        a: "Запишіться через кнопку Boka tid вище або напишіть в Instagram. Я підтверджу час і запишу вас.",
      },
      {
        q: "Чи є консультації?",
        a: "Так! Безкоштовні консультації для всіх послуг перманенту — обговоримо бажаний результат і відповімо на запитання.",
      },
      {
        q: "Які способи оплати?",
        a: "Готівка, Swish і банківський переказ. Для бронювання потрібен депозит, решту — у день процедури.",
      },
      {
        q: "Яка політика скасування?",
        a: "Повідомте щонайменше за 48 годин про скасування або перенесення. Пізнє скасування може означати втрату депозиту.",
      },
    ],
    thanks: "Дякую за повідомлення! Я скоро зв'яжуся з вами.",
  },
};

const ru: Dictionary = {
  nav: {
    home: "Главная",
    services: "Услуги",
    training: "Обучение",
    contact: "Контакты",
    studio: "Beauty Studio",
    menu: "Меню",
  },
  footer: {
    blurb:
      "Профессиональный мастер перманентного макияжа и бьюти-специалист в Стокгольме.",
    contact: "Контакты",
    follow: "Соцсети",
    rights: "Marina Nozhka Beauty Studio. Все права защищены.",
  },
  home: {
    book: "Записаться",
    servicesTitle: "Мои услуги",
    servicesSubtitle:
      "Профессиональные бьюти-процедуры, которые подчёркивают вашу индивидуальность",
    service1Title: "Перманентный макияж",
    service1Desc: "Профессиональный перманент губ и бровей",
    service2Title: "Брови и ресницы",
    service2Desc: "Ламинирование бровей и ресниц",
    service3Title: "Профессиональное обучение",
    service3Desc: "Обучение техникам красоты от эксперта",
    viewAll: "Все услуги",
    aboutTitle: "Знакомьтесь — Marina Nozhka",
    about1:
      "Имею многолетний опыт в бьюти-индустрии и специализируюсь на естественном, стойком перманентном макияже, который подчёркивает ваши черты.",
    about2:
      "Работаю в Стокгольме и предлагаю премиальные услуги: перманент губ и бровей, а также ламинирование бровей и ресниц.",
    about3:
      "Также увлекаюсь обучением и провожу комплексные программы для будущих мастеров красоты.",
    getInTouch: "Связаться",
    ctaTitle: "Готовы изменить свой образ?",
    ctaText:
      "Запишитесь на консультацию и узнайте, как перманентный макияж упрощает ежедневный уход",
    schedule: "Записаться на консультацию",
  },
  services: {
    title: "Услуги красоты",
    subtitle:
      "Премиальный перманентный макияж и бьюти-процедуры для естественной красоты",
    benefits: "Преимущества:",
    duration: "Длительность",
    price: "Цена",
    book: "Записаться на услугу",
    aftercareTitle: "Уход и процесс",
    beforeTitle: "Перед визитом",
    beforeItems: [
      "Избегайте алкоголя за 24 часа",
      "Не принимайте кроворазжижающие препараты",
      "Приходите с чистой кожей без макияжа",
      "Избегайте загара и солнца",
      "Запишитесь на консультацию, если это первый визит",
    ],
    afterTitle: "После процедуры",
    afterItems: [
      "Держите зону чистой и сухой",
      "Наносите предоставленное средство по уходу",
      "Без макияжа 7–10 дней",
      "Без бассейна и сауны 2 недели",
      "Коррекция через 6–8 недель",
    ],
    unsureTitle: "Не знаете, какая услуга вам подходит?",
    unsureText:
      "Запишитесь на бесплатную консультацию — подберём лучший вариант",
    freeConsult: "Бесплатная консультация",
    items: [
      {
        title: "Перманент губ",
        description:
          "Подчеркните губы естественным цветом, который держится годами",
        benefits: [
          "Естественный цвет",
          "Стойкий результат (2–3 года)",
          "Индивидуальный подбор оттенка",
          "Визуально более полные губы",
          "Коррекция симметрии",
          "Идеальные губы каждый день без макияжа",
        ],
        duration: "2–3 часа",
        price: "От 5 000 SEK",
      },
      {
        title: "Перманент бровей",
        description:
          "Идеальная форма бровей техникой микроблейдинга или пудрового напыления",
        benefits: [
          "Микроблейдинг или омбре/пудра",
          "Естественные волосковые штрихи",
          "Идеальная форма и симметрия",
          "Заполнение редких бровей",
          "Подбор цвета под вас",
          "Минимальный уход",
        ],
        duration: "2–3 часа",
        price: "От 4 500 SEK",
      },
      {
        title: "Лазерное удаление бровей",
        description:
          "Безопасное лазерное удаление нежелательного или устаревшего перманента бровей",
        benefits: [
          "Деликатная лазерная технология",
          "Удаляет старый перманентный макияж",
          "Готовит кожу к новому образу",
          "Подходит для неудачных или выцветших бровей",
          "Индивидуальный план сеансов",
          "Минимальный период восстановления",
        ],
        duration: "30–60 минут",
        price: "От 1 500 SEK",
      },
      {
        title: "Ламинирование бровей",
        description:
          "Объёмные, ухоженные брови благодаря профессиональному ламинированию",
        benefits: [
          "Более объёмные брови",
          "Укрощение непослушных волосков",
          "Эффект приподнятых бровей",
          "Держится 6–8 недель",
          "Включено окрашивание",
          "Подходит для любых бровей",
        ],
        duration: "45–60 минут",
        price: "От 800 SEK",
      },
      {
        title: "Ламинирование ресниц",
        description:
          "Подъём и подчёркивание натуральных ресниц для эффектного вида без ежедневного макияжа",
        benefits: [
          "Приподнятые, завитые ресницы",
          "Подчёркивание природной длины",
          "Без туши",
          "Держится 6–8 недель",
          "Возможно окрашивание",
          "Безопасно для любых ресниц",
        ],
        duration: "60–75 минут",
        price: "От 900 SEK",
      },
    ],
  },
  training: {
    title: "Профессиональное обучение",
    subtitle:
      "Освойте искусство перманентного макияжа и бьюти-процедур с экспертом",
    whyTitle: "Почему учиться именно у меня?",
    coursesTitle: "Доступные курсы",
    coursesSubtitle:
      "Комплексные программы для будущих мастеров красоты",
    duration: "Длительность",
    level: "Уровень",
    price: "Цена",
    learn: "Чему вы научитесь:",
    enroll: "Записаться",
    includedTitle: "Что входит",
    included: [
      "Полное учебное пособие",
      "Профессиональный стартовый набор",
      "Практика на моделях",
      "Цифровые материалы курса",
      "Сертификат об окончании",
      "Дальнейшая поддержка ментора",
      "Советы по запуску бизнеса",
      "Шаблоны для маркетинга",
    ],
    ctaTitle: "Начните карьеру в бьюти уже сегодня",
    ctaText:
      "Присоединяйтесь к выпускникам, которые превратили своё увлечение в успешное дело",
    apply: "Подать заявку",
    why: [
      {
        title: "Сертифицированное обучение",
        description:
          "Международно признанный сертификат после завершения курса",
      },
      {
        title: "Небольшие группы",
        description: "Максимум 2 ученика в группе для индивидуального внимания",
      },
      {
        title: "Практика",
        description: "Работа с реальными моделями на всех курсах",
      },
      {
        title: "Поддержка",
        description:
          "Пожизненный доступ к материалам и дальнейшее менторство",
      },
    ],
    courses: [
      {
        id: "lip-pmu",
        title: "Курс перманента губ",
        duration: "3 дня",
        level: "От начального до продвинутого",
        price: "15 000 SEK",
        topics: [
          "Теория цвета и выбор пигментов",
          "Анатомия и строение губ",
          "Техники (полный, контур, омбре)",
          "Выбор игл и аппарата",
          "Подготовка кожи и анестезия",
          "Протоколы ухода",
          "Консультация клиента и согласие",
          "Стандарты гигиены и безопасности",
        ],
      },
      {
        id: "brow-pmu",
        title: "Курс перманента бровей",
        duration: "3 дня",
        level: "От начального до продвинутого",
        price: "15 000 SEK",
        topics: [
          "Дизайн и разметка бровей",
          "Техника микроблейдинга",
          "Пудровое / омбре напыление",
          "Комбинированные брови",
          "Подбор и смешивание цветов",
          "Выбор и уход за инструментами",
          "Типы кожи и особенности",
          "Создание портфолио",
        ],
      },
      {
        id: "lamination",
        title: "Курс ламинирования бровей и ресниц",
        duration: "2 дня",
        level: "Для начинающих",
        price: "8 000 SEK",
        topics: [
          "Основы химии ламинирования",
          "Техника ламинирования бровей",
          "Ламинирование и лифтинг ресниц",
          "Процедуры окрашивания",
          "Консультация клиента",
          "Выбор продуктов",
          "Тайминг и обработка",
          "Решение типичных проблем",
        ],
      },
    ],
  },
  contact: {
    title: "Свяжитесь со мной",
    subtitle: "Запишитесь на процедуру или обучение",
    sendTitle: "Отправить сообщение",
    name: "Полное имя *",
    namePh: "Ваше имя",
    email: "Email *",
    emailPh: "your.email@example.com",
    phone: "Телефон",
    phonePh: "+46 70 000 00 00",
    service: "Услуга",
    selectService: "Выберите услугу",
    options: {
      lip: "Перманент губ",
      brow: "Перманент бровей",
      laserBrow: "Лазерное удаление бровей",
      browLam: "Ламинирование бровей",
      lashLam: "Ламинирование ресниц",
      training: "Обучающий курс",
      consult: "Консультация",
    },
    message: "Сообщение *",
    messagePh: "Расскажите, что вас интересует...",
    send: "Отправить",
    book: "Записаться",
    bookHint: "Чтобы записаться, воспользуйтесь ссылкой ниже.",
    infoTitle: "Контактная информация",
    location: "Адрес",
    locationNote: "Точный адрес отправим после записи",
    phoneLabel: "Телефон",
    emailLabel: "Email",
    instagram: "Instagram",
    hours: "Часы работы",
    hoursLines: [
      "Понедельник: 09:30 — 19:00",
      "Вторник: 10:30 — 15:00",
      "Среда: 09:30 — 19:00",
      "Четверг: выходной",
      "Пятница: 09:30 — 19:00",
      "Суббота: 09:30 — 19:00",
      "Воскресенье: выходной",
    ],
    responseTitle: "Время ответа",
    responseText:
      "Обычно отвечаю в течение 24 часов в рабочие дни. В срочных случаях — напишите в Instagram.",
    faqTitle: "Частые вопросы",
    faqs: [
      {
        q: "Как записаться?",
        a: "Запишитесь через кнопку Boka tid выше или напишите в Instagram. Я подтвержу время и запишу вас.",
      },
      {
        q: "Есть ли консультации?",
        a: "Да! Бесплатные консультации для всех услуг перманента — обсудим желаемый результат и ответим на вопросы.",
      },
      {
        q: "Какие способы оплаты?",
        a: "Наличные, Swish и банковский перевод. Для бронирования нужен депозит, остальное — в день процедуры.",
      },
      {
        q: "Какая политика отмены?",
        a: "Сообщите минимум за 48 часов об отмене или переносе. Поздняя отмена может означать потерю депозита.",
      },
    ],
    thanks: "Спасибо за сообщение! Я скоро свяжусь с вами.",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, uk, ru };
