/*
 * Translations for David Sebelev's personal website (kk, ru, en).
 * Source of facts: docs/02_content_privacy.md and AGENTS.md only.
 * TODO: Author should review all Kazakh (kk) strings and wording marked TODO.
 */

window.TRANSLATIONS = {
  en: {
    meta: {
      title: "David Sebelev — Information Systems Student | KBTU",
      description:
        "Personal website of David Sebelev, B.Sc. Information Systems student at KBTU interested in AI, machine learning, and computer vision."
    },
    nav: {
      skipToContent: "Skip to main content",
      brand: "David Sebelev",
      menuLabel: "Navigation menu",
      landmark: "Primary navigation",
      intro: "Intro",
      education: "Education",
      subjects: "Subjects",
      activities: "Activities",
      projects: "Projects",
      plans: "Plans",
      contact: "Contact",
      privacy: "Privacy"
    },
    lang: {
      switcherLabel: "Language selector",
      kk: "KK",
      ru: "RU",
      en: "EN"
    },
    intro: {
      eyebrow: "Information Systems · KBTU · Almaty",
      name: "David Sebelev",
      // TODO: Author to review introductory wording
      headline: "B.Sc. Information Systems student interested in AI, machine learning, and computer vision.",
      bio: "I am studying Information Systems at the School of Information Technology and Engineering (SITE) at KBTU and building practical projects in Python, data analysis, and machine learning.",
      ctaProjects: "View Projects",
      ctaContact: "Contact",
      // TODO: Replace avatar.svg with author's own photo if desired and update alt text
      photoAlt: "Geometric portrait illustration with initials DS for David Sebelev"
    },
    education: {
      heading: "Education",
      subtitle: "Academic background",
      universityName: "Kazakh-British Technical University (KBTU)",
      universityFaculty: "School of Information Technology and Engineering (SITE)",
      universityDegree: "B.Sc. in Information Systems",
      universityPeriod: "2024 – 2028 (expected)",
      schoolName: "Gymnasium No. 93",
      // TODO: Author to confirm official school name in kk/ru/en
      schoolLocation: "Karaganda",
      schoolPeriod: "Graduated 2024"
    },
    subjects: {
      heading: "Subjects",
      subtitle: "Completed coursework and core areas of study",
      items: {
        ml: {
          title: "Machine Learning",
          tag: "Core"
        },
        ads: {
          title: "Algorithms and Data Structures",
          tag: "C++"
        },
        oop: {
          title: "Object-Oriented Programming",
          tag: "Java"
        },
        linalg: {
          title: "Linear Algebra",
          tag: "Math"
        },
        calculus: {
          title: "Calculus",
          tag: "Math"
        },
        stats: {
          title: "Statistics",
          tag: "Math"
        }
      }
    },
    activities: {
      heading: "Activities & Languages",
      subtitle: "Languages spoken and personal interests",
      languagesTitle: "Languages",
      languagesList: {
        ru: "Russian",
        kk: "Kazakh",
        en: "English"
      },
      hobbiesTitle: "Hobbies & Interests",
      hobbies: {
        music: "Music & Guitar",
        gym: "Gym",
        wrestling: "Wrestling & MMA",
        marathon: "Marathon Running",
        gaming: "Gaming"
      }
    },
    projects: {
      heading: "Projects & Skills",
      subtitle: "Technical stack and selected work",
      skillsTitle: "Technical Skills",
      skillGroups: {
        languagesLabel: "Programming & Query Languages",
        languagesValue: "Python, C++, Java, SQL",
        librariesLabel: "Libraries & Frameworks",
        librariesValue: "NumPy, pandas, scikit-learn, Matplotlib, GeoPandas, Django, Django REST Framework, FastAPI",
        toolsLabel: "Tools",
        toolsValue: "Git, Jupyter Notebook, Postman, Docker"
      },
      statusCompleted: "Repository",
      statusTeam: "Team Project",
      statusInProgress: "In Progress",
      githubLinkText: "View on GitHub",
      linkUnavailable: "Link unavailable",
      items: {
        ufc: {
          title: "UFC Fight Predictor",
          description: "Machine learning project built with Python, scikit-learn, FastAPI, and Docker.",
          stack: "Python · scikit-learn · FastAPI · Docker"
        },
        diabetes: {
          title: "Diabetes Prediction",
          description: "Introduction to Machine Learning team project using the Pima Indians Diabetes dataset (third-party data). Role: EDA Lead.",
          stack: "Python · EDA Lead · Pima Indians Diabetes Dataset"
        },
        businessLocation: {
          title: "Business Location AI",
          description: "Geospatial analysis project currently in progress using Python and GeoPandas.",
          stack: "Python · GeoPandas"
        }
      }
    },
    plans: {
      heading: "Future Plans",
      subtitle: "Study and technical direction",
      text: "Continue studying machine learning and deep learning, with a focus on computer vision."
    },
    contact: {
      heading: "Contact",
      subtitle: "Public profile links without exposing private data",
      // TODO: Author may add mailto: email or LinkedIn URL if desired
      description: "You can reach me and view my code through my public GitHub profile.",
      githubButton: "GitHub Profile"
    },
    privacy: {
      heading: "Privacy & Attribution",
      subtitle: "Data minimization and transparency",
      statement: "This is a static personal website with no backend, no cookies, no analytics trackers, and no forms that store user data. Browser localStorage is used solely to remember your chosen language (kk, ru, or en), and the site works normally if storage is disabled. No phone number, home address, student ID, grades, or private documents are published here.",
      datasetNote: "Third-party data note: the Diabetes Prediction team project uses the public Pima Indians Diabetes dataset."
    },
    footer: {
      text: "David Sebelev · KBTU, B.Sc. Information Systems"
    }
  },

  ru: {
    meta: {
      title: "Давид Себелев — Студент «Информационные системы» | КБТУ",
      description:
        "Личный сайт Давида Себелева, студента бакалавриата «Информационные системы» в КБТУ, интересующегося ИИ, машинным обучением и компьютерным зрением."
    },
    nav: {
      skipToContent: "Перейти к основному содержимому",
      brand: "Давид Себелев",
      menuLabel: "Меню навигации",
      landmark: "Основная навигация",
      intro: "О себе",
      education: "Образование",
      subjects: "Предметы",
      activities: "Активности",
      projects: "Проекты",
      plans: "Планы",
      contact: "Контакты",
      privacy: "Приватность"
    },
    lang: {
      switcherLabel: "Выбор языка",
      kk: "KK",
      ru: "RU",
      en: "EN"
    },
    intro: {
      eyebrow: "Информационные системы · КБТУ · Алматы",
      name: "Давид Себелев",
      // TODO: Author to review introductory wording
      headline: "Студент бакалавриата «Информационные системы», интересуюсь ИИ, машинным обучением и компьютерным зрением.",
      bio: "Учусь по программе «Информационные системы» в Школе информационных технологий и инженерии (SITE) КБТУ и развиваю практические проекты на Python, в области анализа данных и машинного обучения.",
      ctaProjects: "Смотреть проекты",
      ctaContact: "Связаться",
      // TODO: Replace avatar.svg with author's own photo if desired and update alt text
      photoAlt: "Геометрическая иллюстрация-портрет с инициалами DS для Давида Себелева"
    },
    education: {
      heading: "Образование",
      subtitle: "Учебный путь",
      universityName: "Казахстанско-Британский технический университет (КБТУ)",
      universityFaculty: "Школа информационных технологий и инженерии (SITE)",
      universityDegree: "Бакалавриат, «Информационные системы»",
      universityPeriod: "2024 – 2028 (ожидается)",
      schoolName: "Гимназия № 93",
      // TODO: Author to confirm official school name in kk/ru/en
      schoolLocation: "Караганда",
      schoolPeriod: "Выпуск 2024"
    },
    subjects: {
      heading: "Изученные предметы",
      subtitle: "Пройденные дисциплины и базовые направления",
      items: {
        ml: {
          title: "Машинное обучение",
          tag: "Базовый"
        },
        ads: {
          title: "Алгоритмы и структуры данных",
          tag: "C++"
        },
        oop: {
          title: "Объектно-ориентированное программирование",
          tag: "Java"
        },
        linalg: {
          title: "Линейная алгебра",
          tag: "Математика"
        },
        calculus: {
          title: "Математический анализ",
          tag: "Математика"
        },
        stats: {
          title: "Статистика",
          tag: "Математика"
        }
      }
    },
    activities: {
      heading: "Активности и языки",
      subtitle: "Языки и личные увлечения",
      languagesTitle: "Языки",
      languagesList: {
        ru: "Русский",
        kk: "Казахский",
        en: "Английский"
      },
      hobbiesTitle: "Хобби и интересы",
      hobbies: {
        music: "Музыка и гитара",
        gym: "Тренажёрный зал",
        wrestling: "Борьба и ММА",
        marathon: "Марафонский бег",
        gaming: "Игры"
      }
    },
    projects: {
      heading: "Проекты и навыки",
      subtitle: "Технический стек и учебные/личные работы",
      skillsTitle: "Технические навыки",
      skillGroups: {
        languagesLabel: "Языки программирования и запросов",
        languagesValue: "Python, C++, Java, SQL",
        librariesLabel: "Библиотеки и фреймворки",
        librariesValue: "NumPy, pandas, scikit-learn, Matplotlib, GeoPandas, Django, Django REST Framework, FastAPI",
        toolsLabel: "Инструменты",
        toolsValue: "Git, Jupyter Notebook, Postman, Docker"
      },
      statusCompleted: "Репозиторий",
      statusTeam: "Командный проект",
      statusInProgress: "В разработке",
      githubLinkText: "Открыть на GitHub",
      linkUnavailable: "Ссылка недоступна",
      items: {
        ufc: {
          title: "UFC Fight Predictor",
          description: "Проект по машинному обучению на Python, scikit-learn, FastAPI и Docker.",
          stack: "Python · scikit-learn · FastAPI · Docker"
        },
        diabetes: {
          title: "Diabetes Prediction",
          description: "Командный проект по курсу «Введение в машинное обучение» на датасете Pima Indians Diabetes (сторонние данные). Роль: EDA Lead.",
          stack: "Python · EDA Lead · Pima Indians Diabetes Dataset"
        },
        businessLocation: {
          title: "Business Location AI",
          description: "Проект геопространственного анализа на Python и GeoPandas, сейчас находится в разработке.",
          stack: "Python · GeoPandas"
        }
      }
    },
    plans: {
      heading: "Планы на будущее",
      subtitle: "Направление обучения и развития",
      text: "Продолжать изучать машинное обучение и глубокое обучение с фокусом на компьютерное зрение."
    },
    contact: {
      heading: "Контакты",
      subtitle: "Публичный профиль без раскрытия личных данных",
      // TODO: Author may add mailto: email or LinkedIn URL if desired
      description: "Связаться со мной и посмотреть исходный код проектов можно через публичный профиль GitHub.",
      githubButton: "Профиль GitHub"
    },
    privacy: {
      heading: "Приватность и источники",
      subtitle: "Минимизация данных и прозрачность",
      statement: "Это статический персональный сайт без серверной части, без cookie, без систем аналитики и без форм, сохраняющих данные посетителей. Локальное хранилище браузера (localStorage) используется только для сохранения выбранного языка (kk, ru или en), при этом сайт корректно работает и при отключённом хранилище. На сайте не публикуются номер телефона, домашний адрес, студенческий ID, оценки или личные документы.",
      datasetNote: "Примечание о сторонних данных: в командном проекте Diabetes Prediction использован открытый датасет Pima Indians Diabetes."
    },
    footer: {
      text: "Давид Себелев · КБТУ, бакалавриат «Информационные системы»"
    }
  },

  // TODO: review Kazakh translation across all keys below
  kk: {
    meta: {
      // TODO: review Kazakh translation
      title: "Давид Себелев — «Ақпараттық жүйелер» студенті | ҚБТУ",
      // TODO: review Kazakh translation
      description:
        "ҚБТУ-дың «Ақпараттық жүйелер» бакалавриат бағдарламасының студенті, ЖИ, машиналық оқыту және компьютерлік көруге қызығатын Давид Себелевтің жеке сайты."
    },
    nav: {
      // TODO: review Kazakh translation
      skipToContent: "Негізгі мазмұнға өту",
      brand: "Давид Себелев",
      // TODO: review Kazakh translation
      menuLabel: "Навигация мәзірі",
      landmark: "Негізгі навигация",
      // TODO: review Kazakh translation
      intro: "Өзім туралы",
      // TODO: review Kazakh translation
      education: "Білім",
      // TODO: review Kazakh translation
      subjects: "Пәндер",
      // TODO: review Kazakh translation
      activities: "Қызығушылықтар",
      // TODO: review Kazakh translation
      projects: "Жобалар",
      // TODO: review Kazakh translation
      plans: "Жоспарлар",
      // TODO: review Kazakh translation
      contact: "Байланыс",
      // TODO: review Kazakh translation
      privacy: "Құпиялылық"
    },
    lang: {
      // TODO: review Kazakh translation
      switcherLabel: "Тілді таңдау",
      kk: "KK",
      ru: "RU",
      en: "EN"
    },
    intro: {
      // TODO: review Kazakh translation
      eyebrow: "Ақпараттық жүйелер · ҚБТУ · Алматы",
      name: "Давид Себелев",
      // TODO: review Kazakh translation
      headline: "«Ақпараттық жүйелер» бакалавриат студенті, ЖИ, машиналық оқыту және компьютерлік көру саласына қызығамын.",
      // TODO: review Kazakh translation
      bio: "ҚБТУ-дың Ақпараттық технологиялар және инженерия мектебінде (SITE) «Ақпараттық жүйелер» мамандығы бойынша оқимын және Python, деректерді талдау және машиналық оқыту бағытында жобалар жасаймын.",
      // TODO: review Kazakh translation
      ctaProjects: "Жобаларды көру",
      // TODO: review Kazakh translation
      ctaContact: "Байланысу",
      // TODO: review Kazakh translation
      photoAlt: "Давид Себелевтің DS бастапқы әріптері бар геометриялық иллюстрациясы"
    },
    education: {
      // TODO: review Kazakh translation
      heading: "Білім",
      // TODO: review Kazakh translation
      subtitle: "Оқу жолы",
      // TODO: review Kazakh translation
      universityName: "Қазақстан-Британ техникалық университеті (ҚБТУ)",
      // TODO: review Kazakh translation
      universityFaculty: "Ақпараттық технологиялар және инженерия мектебі (SITE)",
      // TODO: review Kazakh translation
      universityDegree: "Бакалавриат, «Ақпараттық жүйелер»",
      // TODO: review Kazakh translation
      universityPeriod: "2024 – 2028 (күтілуде)",
      // TODO: review Kazakh translation (confirm official school name in kk)
      schoolName: "№ 93 гимназия",
      // TODO: review Kazakh translation
      schoolLocation: "Қарағанды",
      // TODO: review Kazakh translation
      schoolPeriod: "2024 жылы бітірген"
    },
    subjects: {
      // TODO: review Kazakh translation
      heading: "Оқылған пәндер",
      // TODO: review Kazakh translation
      subtitle: "Өтілген пәндер мен негізгі бағыттар",
      items: {
        ml: {
          // TODO: review Kazakh translation
          title: "Машиналық оқыту",
          tag: "Негізгі"
        },
        ads: {
          // TODO: review Kazakh translation
          title: "Алгоритмдер және деректер құрылымы",
          tag: "C++"
        },
        oop: {
          // TODO: review Kazakh translation
          title: "Объектіге бағытталған бағдарламалау",
          tag: "Java"
        },
        linalg: {
          // TODO: review Kazakh translation
          title: "Сызықтық алгебра",
          // TODO: review Kazakh translation
          tag: "Математика"
        },
        calculus: {
          // TODO: review Kazakh translation
          title: "Математикалық талдау",
          // TODO: review Kazakh translation
          tag: "Математика"
        },
        stats: {
          // TODO: review Kazakh translation
          title: "Статистика",
          // TODO: review Kazakh translation
          tag: "Математика"
        }
      }
    },
    activities: {
      // TODO: review Kazakh translation
      heading: "Қызығушылықтар және тілдер",
      // TODO: review Kazakh translation
      subtitle: "Меңгерген тілдер және жеке қызығушылықтар",
      // TODO: review Kazakh translation
      languagesTitle: "Тілдер",
      languagesList: {
        // TODO: review Kazakh translation
        ru: "Орыс тілі",
        // TODO: review Kazakh translation
        kk: "Қазақ тілі",
        // TODO: review Kazakh translation
        en: "Ағылшын тілі"
      },
      // TODO: review Kazakh translation
      hobbiesTitle: "Хобби және қызығушылықтар",
      hobbies: {
        // TODO: review Kazakh translation
        music: "Музыка және гитара",
        // TODO: review Kazakh translation
        gym: "Жаттығу залы",
        // TODO: review Kazakh translation
        wrestling: "Күрес және ММА",
        // TODO: review Kazakh translation
        marathon: "Марафон жүгіру",
        // TODO: review Kazakh translation
        gaming: "Ойындар"
      }
    },
    projects: {
      // TODO: review Kazakh translation
      heading: "Жобалар және дағдылар",
      // TODO: review Kazakh translation
      subtitle: "Техникалық стек және жобалар",
      // TODO: review Kazakh translation
      skillsTitle: "Техникалық дағдылар",
      skillGroups: {
        // TODO: review Kazakh translation
        languagesLabel: "Бағдарламалау және сұраныс тілдері",
        languagesValue: "Python, C++, Java, SQL",
        // TODO: review Kazakh translation
        librariesLabel: "Кітапханалар мен фреймворктер",
        librariesValue: "NumPy, pandas, scikit-learn, Matplotlib, GeoPandas, Django, Django REST Framework, FastAPI",
        // TODO: review Kazakh translation
        toolsLabel: "Құралдар",
        toolsValue: "Git, Jupyter Notebook, Postman, Docker"
      },
      // TODO: review Kazakh translation
      statusCompleted: "Репозиторий",
      // TODO: review Kazakh translation
      statusTeam: "Командалық жоба",
      // TODO: review Kazakh translation
      statusInProgress: "Әзірленуде",
      // TODO: review Kazakh translation
      githubLinkText: "GitHub-та ашу",
      linkUnavailable: "Сілтеме қолжетімсіз",
      items: {
        ufc: {
          title: "UFC Fight Predictor",
          // TODO: review Kazakh translation
          description: "Python, scikit-learn, FastAPI және Docker негізіндегі машиналық оқыту жобасы.",
          stack: "Python · scikit-learn · FastAPI · Docker"
        },
        diabetes: {
          title: "Diabetes Prediction",
          // TODO: review Kazakh translation
          description: "Pima Indians Diabetes деректер жинағын (үшінші тарап деректері) қолданатын «Машиналық оқытуға кіріспе» командалық жобасы. Рөлі: EDA Lead.",
          stack: "Python · EDA Lead · Pima Indians Diabetes Dataset"
        },
        businessLocation: {
          title: "Business Location AI",
          // TODO: review Kazakh translation
          description: "Python және GeoPandas қолданылатын геокеңістіктік талдау жобасы, қазіргі уақытта әзірленуде.",
          stack: "Python · GeoPandas"
        }
      }
    },
    plans: {
      // TODO: review Kazakh translation
      heading: "Болашақ жоспарлар",
      // TODO: review Kazakh translation
      subtitle: "Оқу және техникалық бағыт",
      // TODO: review Kazakh translation
      text: "Компьютерлік көруге баса назар аудара отырып, машиналық оқыту мен терең оқытуды оқуды жалғастыру."
    },
    contact: {
      // TODO: review Kazakh translation
      heading: "Байланыс",
      // TODO: review Kazakh translation
      subtitle: "Жеке деректерді жарияламайтын ашық профиль сілтемесі",
      // TODO: review Kazakh translation
      description: "Менімен байланысу және жобаларымның кодын көру үшін ашық GitHub профиліме өте аласыз.",
      // TODO: review Kazakh translation
      githubButton: "GitHub профилі"
    },
    privacy: {
      // TODO: review Kazakh translation
      heading: "Құпиялылық және дереккөздер",
      // TODO: review Kazakh translation
      subtitle: "Деректерді барынша азайту және ашықтық",
      // TODO: review Kazakh translation
      statement: "Бұл — серверлік бөлігі жоқ, cookie файлдарын, аналитика трекерлерін және пайдаланушы деректерін сақтайтын формаларды қолданбайтын статикалық жеке сайт. Браузердің localStorage қоймасы тек таңдалған тілді (kk, ru немесе en) есте сақтау үшін қолданылады, ал қойма өшірілген жағдайда да сайт қалыпты жұмыс істейді. Мұнда телефон нөмірі, үй мекенжайы, студенттік ID, бағалар немесе жеке құжаттар жарияланбайды.",
      // TODO: review Kazakh translation
      datasetNote: "Үшінші тарап деректері туралы ескерту: Diabetes Prediction командалық жобасында ашық Pima Indians Diabetes деректер жинағы пайдаланылды."
    },
    footer: {
      // TODO: review Kazakh translation
      text: "Давид Себелев · ҚБТУ, «Ақпараттық жүйелер» бакалавриаты"
    }
  }
};
