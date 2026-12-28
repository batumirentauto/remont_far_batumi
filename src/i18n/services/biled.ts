import type { Locale } from "@/config/site";
import type { ServicePageData } from "./types";

export const biledPage: Record<Locale, ServicePageData> = {
  ru: {
    slug: "bi-led",
    meta: {
      title:
        "Установка Bi-LED линз в Батуми — яркий свет и прохождение техосмотра (PTI) | ProLight Batumi",
      description:
        "Профессиональная установка светодиодных Bi-LED линз в Батуми на ул. Джавахишвили, 39. Чёткая светотеневая граница (СТГ) без ослепления встречки, решение ошибок на приборной панели, прохождение техосмотра (PTI), срок 1 день. Гарантия 1 год на герметичность.",
      keywords: [
        "установка Bi-LED линз Батуми",
        "билед линзы Батуми",
        "улучшить свет фар Батуми",
        "замена линз в фарах Батуми",
        "ретрофит фар Батуми",
        "Bi-LED техосмотр Грузия",
        "автосвет Батуми",
      ],
      ogTitle: "Установка Bi-LED линз в Батуми — безопасный ночной свет за 1 день",
      ogDescription:
        "Замена выгоревших штатных модулей и рефлекторного света на современные Bi-LED линзы с ровной СТГ. Прохождение техосмотра (PTI), тест герметичности воздухом.",
    },
    breadcrumbs: {
      home: "Главная",
      services: "Услуги",
      current: "Установка светодиодных Bi-LED линз",
    },
    hero: {
      badge: "Батуми · ул. Михаила Джавахишвили, 39",
      title: "Установка светодиодных Bi-LED линз в Батуми —",
      titleAccent: "уверенный ночной свет и чёткая СТГ за 1 день",
      subtitle:
        "Заменяем выгоревшие штатные ксеноновые/галогеновые модули или слабый рефлекторный свет на современные Bi-LED линзы. Ровная светотеневая граница без ослепления встречных водителей, решение вопроса с ошибками на приборной панели и прохождение техосмотра (PTI) в Грузии.",
      priceValue: "По авто",
      priceLabel: "подбор линз под вашу оптику",
      durationValue: "1 день*",
      durationLabel: "при наличии линз · тест во дворе",
      warrantyValue: "1 год",
      warrantyLabel: "гарантия на герметичность шва",
      whatsappPrefill:
        "Здравствуйте, Владимир! Интересует установка Bi-LED линз. Присылаю фото фар и модель авто:",
      sliderTitle: "Эффект установки Bi-LED линз на ночной дороге",
      sliderHint: "Потяните ползунок ↔",
      beforeImage: "/images/cases/biled-road-before.webp",
      afterImage: "/images/cases/biled-road-after.webp",
    },
    causes: {
      eyebrow: "Зачем ставить Bi-LED",
      title: "Почему штатный свет «не светит» — и чем Bi-LED лучше простых LED-ламп",
      subtitle:
        "На мокром асфальте Батуми и ночных серпантинах Аджарии слабый свет утомляет глаза и скрывает пешеходов и ямы.",
      items: [
        {
          tag: "Выгорание отражателей",
          title: "Замена ламп не помогает, если выгорел отражатель линзы",
          body: "За 4–6 лет работы ксенона или галогена зеркальное покрытие внутри штатного модуля выгорает и мутнеет. Даже самые дорогие новые лампы светят в 2–3 раза слабее нормы.",
        },
        {
          tag: "Проблема LED-ламп в рефлекторе",
          title: "Почему мощные LED-лампы в старой фаре слепят встречку",
          body: "Обычный рефлектор не рассчитан на светодиод: свет рассеивается хаотично, слепит встречных водителей, теряется на мокром асфальте и часто не проходит техосмотр (PTI).",
        },
        {
          tag: "Решение Bi-LED",
          title: "Ровная светотеневая граница и мощный ближний + дальний",
          body: "Bi-LED модуль — это готовая оптическая система (светодиод + отражатель + шторка + линза). Свет ложится широким плотным ковром ровно по дороге, не слепит встречку и спокойно проходит техосмотр.",
        },
      ],
    },
    steps: {
      eyebrow: "Технология установки",
      title: "Как проходит установка Bi-LED линз в нашей мастерской",
      subtitle:
        "Работаем в том числе со сложной и «неразборной» оптикой на полиуретановом герметике, сохраняя заводской внешний вид фары.",
      items: [
        {
          step: "01",
          title: "Подбор линз и снятие фар на месте",
          body: "Подбираем оптимальные Bi-LED модули под ваш автомобиль (поможем с заказом или установим ваши). Аккуратно снимаем бампер и фары с сохранением всех клипс и зазоров.",
        },
        {
          step: "02",
          title: "Бережная разборка в термопечке",
          body: "Разогреваем фару в профессиональной термопечке и отделяем стекло без трещин и деформации канта. Полностью вычищаем старый герметик.",
        },
        {
          step: "03",
          title: "Монтаж Bi-LED, юстировка и электрика",
          body: "Устанавливаем линзы через переходные рамки или крепёж, выставляем горизонт, подключаем проводку и решаем вопрос с ошибками на приборной панели.",
        },
        {
          step: "04",
          title: "Сборка на термоплавкий герметик и тест воздухом",
          body: "Закладываем свежий термоплавкий герметик, собираем фару в печке и проверяем герметичность избыточным давлением воздуха и мыльным раствором.",
        },
        {
          step: "05",
          title: "Регулировка света и показ во дворе до оплаты",
          body: "Ставим фары на автомобиль, точно настраиваем светотеневую границу под техосмотр (PTI) и показываем реальный свет во дворе мастерской.",
        },
      ],
    },
    cases: {
      eyebrow: "Реальные работы в Батуми",
      title: "Примеры установки Bi-LED линз «До / После»",
      subtitle:
        "Потяните ползунок, чтобы сравнить внешний вид оптики и качество света до и после модернизации.",
      items: [
        {
          id: "lexus-gx-biled",
          car: "Lexus GX 470 — установка 4 Bi-LED линз (квадро-свет)",
          beforeImage: "/images/cases/lexus-gx-before.webp",
          afterImage: "/images/cases/lexus-gx-after.webp",
          problem:
            "Сильно пожелтевшие, мутные стёкла и слабый штатный галогеновый свет на ночной трассе.",
          solution:
            "Полная разборка, установка 4 Bi-LED линз (квадро-свет), замена стёкол и точная настройка СТГ.",
          result:
            "Кристальная оптика и мощнейший ближний и дальний свет с ровной границей.",
        },
        {
          id: "cayenne-biled",
          car: "Porsche Cayenne — установка Bi-LED и реставрация стёкол",
          beforeImage: "/images/cases/cayenne-before.webp",
          afterImage: "/images/cases/cayenne-after.webp",
          problem:
            "Помутневшие стёкла и возрастной износ штатных линз заметно снижали видимость ночью.",
          solution:
            "Восстановление прозрачности стёкол, чистка оптики, установка и регулировка Bi-LED модулей.",
          result:
            "Свежий заводской вид фар и уверенный яркий белый свет в городе и на трассе.",
        },
      ],
    },
    pricing: {
      eyebrow: "Прозрачные условия",
      title: "От чего зависит стоимость установки Bi-LED линз",
      subtitle:
        "Цена зависит от модели автомобиля, типа герметика (разборная или «неразборная» фара), выбранных линз и необходимости замены стёкол. Предоплата за работу не берётся — только за заказ запчастей.",
      basePrice: "Расчёт по авто",
      priceHint:
        "Базовая работа по разборке и сборке — от 350 ₾. Итоговая сумма зависит от выбранных линз и модели авто.",
      includedTitle: "Что входит в установку под ключ:",
      included: [
        "Помощь с подбором и заказом Bi-LED линз (или установка ваших)",
        "Снятие и установка бампера и фар на месте",
        "Разборка в термопечке и полная чистка паза",
        "Установка, юстировка линз и устранение ошибок на приборке",
        "Сборка на термоплавкий герметик и тест герметичности воздухом",
        "Регулировка света под техосмотр (PTI) и показ результата до оплаты",
      ],
      honestNote:
        "Оплата картой через POS-терминал, переводом или наличными после того, как вы сами увидите готовый свет. Гарантия 1 год на герметичность шва (для живого корпуса).",
    },
    showBiLedVideos: true,
    faq: {
      eyebrow: "Частые вопросы",
      title: "Вопросы по установке Bi-LED линз в Батуми",
      items: [
        {
          question: "Пройдёт ли машина техосмотр (PTI) в Грузии после установки Bi-LED?",
          answer:
            "Да. Мы устанавливаем Bi-LED модули с правильной европейской светотеневой границей (СТГ) и обязательно регулируем пучок света — машины спокойно проходят обязательный техосмотр.",
        },
        {
          question: "Загорятся ли ошибки по свету на приборной панели?",
          answer:
            "Нет, мы заранее учитываем электронику конкретной модели авто (BMW, Mercedes, Porsche, Audi, Lexus, VW и др.) и корректно решаем вопрос с ошибками на приборной панели.",
        },
        {
          question: "Можно ли привезти свои Bi-LED линзы или вы заказываете сами?",
          answer:
            "Оба варианта подходят. Мы можем подобрать и заказать проверенные линзы под ваш бюджет и автомобиль, либо без проблем установить те, которые вы привезёте сами.",
        },
        {
          question: "Сколько времени занимает установка Bi-LED?",
          answer:
            "При наличии линз и переходных рамок установка обычно занимает 1 рабочий день. Записываться лучше за несколько дней, чтобы мы подготовили все комплектующие.",
        },
      ],
    },
    cta: {
      title: "Хотите мощный и безопасный свет? Пришлите фото фар",
      subtitle:
        "Напишите марку, год авто и пришлите фото фары в WhatsApp или Telegram — подберём оптимальные Bi-LED линзы и назовём точную стоимость под ключ.",
      backToAll: "← Вернуться ко всем услугам",
    },
  },

  ka: {
    slug: "bi-led",
    meta: {
      title:
        "Bi-LED ლინზების დაყენება ბათუმში — ძლიერი განათება და ტექინსპექტირება (PTI) | ProLight Batumi",
      description:
        "პროფესიონალური Bi-LED ლინზების დაყენება ბათუმში, მიხეილ ჯავახიშვილის ქ. 39. ზუსტი სინათლის საზღვარი შემხვედრი მანქანების დაბრმავების გარეშე, პანელზე შეცდომების მოგვარება, ტექინსპექტირების (PTI) გავლა. ვადა 1 დღე, გარანტია 1 წელი.",
      keywords: [
        "Bi-LED ლინზების დაყენება ბათუმში",
        "ბილედ ლინზები ბათუმი",
        "ფარების განათების გაძლიერება ბათუმი",
        "ლინზების შეცვლა ფარებში ბათუმი",
        "Bi-LED ტექინსპექტირება საქართველო",
        "ავტოგანათება ბათუმი",
      ],
      ogTitle: "Bi-LED ლინზების დაყენება ბათუმში — უსაფრთხო ღამის განათება 1 დღეში",
      ogDescription:
        "გადამწვარი ქარხნული მოდულების შეცვლა თანამედროვე Bi-LED ლინზებით. ზუსტი საზღვარი, ტექინსპექტირების გავლა, ჰერმეტულობის ტესტი ჰაერით.",
    },
    breadcrumbs: {
      home: "მთავარი",
      services: "სერვისები",
      current: "Bi-LED ლინზების დაყენება",
    },
    hero: {
      badge: "ბათუმი · მიხეილ ჯავახიშვილის ქ. 39",
      title: "Bi-LED ლინზების დაყენება ბათუმში —",
      titleAccent: "უსაფრთხო ღამის განათება და ზუსტი საზღვარი 1 დღეში",
      subtitle:
        "ვცვლით გადამწვარ ქარხნულ ქსენონის/ჰალოგენის მოდულებს ან სუსტ რეფლექტორულ განათებას თანამედროვე Bi-LED ლინზებით. სწორი სინათლის საზღვარი დაბრმავების გარეშე, პანელზე შეცდომების მოგვარება და ტექინსპექტირების (PTI) გავლა.",
      priceValue: "ავტოს მიხედვით",
      priceLabel: "ლინზების შერჩევა თქვენს ფარზე",
      durationValue: "1 დღე*",
      durationLabel: "ნაწილების არსებობისას · ტესტი ეზოში",
      warrantyValue: "1 წელი",
      warrantyLabel: "გარანტია ნაკერის ჰერმეტულობაზე",
      whatsappPrefill:
        "გამარჯობა ვლადიმირ! მაინტერესებს Bi-LED ლინზების დაყენება. გიგზავნით ფარის ფოტოს და მანქანის მოდელს:",
      sliderTitle: "Bi-LED ლინზების ეფექტი ღამის გზაზე",
      sliderHint: "გაასრიალეთ ↔",
      beforeImage: "/images/cases/biled-road-before.webp",
      afterImage: "/images/cases/biled-road-after.webp",
    },
    causes: {
      eyebrow: "რატომ Bi-LED",
      title: "რატომ აღარ ანათებს ქარხნული ფარი — და რით სჯობს Bi-LED ჩვეულებრივ LED ნათურას",
      subtitle:
        "ბათუმის სველ ასფალტზე და ღამის ტრასაზე სუსტი განათება ღლის თვალებს და სახიფათოა.",
      items: [
        {
          tag: "რეფლექტორის გადაწვა",
          title: "ნათურის შეცვლა არ შველის, როცა შიდა ამრეკლი გადამწვარია",
          body: "4–6 წლის შემდეგ ქარხნული ლინზის შიდა სარკისებური საფარი იწვება და მუქდება. ახალი ძვირიანი ნათურაც კი 2–3-ჯერ სუსტად ანათებს.",
        },
        {
          tag: "LED ნათურის პრობლემა",
          title: "რატომ აბრმავებს ჩვეულებრივი LED ნათურა შემხვედრ მძღოლებს",
          body: "ძველი რეფლექტორი არ არის გათვლილი დიოდზე: სინათლე იფანტება, აბრმავებს შემხვედრს და ხშირად ვერ გადის ტექინსპექტირებას (PTI).",
        },
        {
          tag: "Bi-LED გადაწყვეტა",
          title: "სწორი საზღვარი და ძლიერი ახლო + შორი განათება",
          body: "Bi-LED მოდული არის სრული ოპტიკური სისტემა. სინათლე თანაბრად ეფინება გზას, არ აბრმავებს შემხვედრს და თავისუფლად გადის ტექინსპექტირებას.",
        },
      ],
    },
    steps: {
      eyebrow: "დაყენების ტექნოლოგია",
      title: "როგორ ხდება Bi-LED ლინზების დაყენება ჩვენთან",
      subtitle:
        "ვმუშაობთ რთულ და პოლიურეთანის ჰერმეტიკზე აწყობილ ფარებზეც, ქარხნული ვიზუალის შენარჩუნებით.",
      items: [
        {
          step: "01",
          title: "ლინზების შერჩევა და მოხსნა ადგილზე",
          body: "ვარჩევთ ოპტიმალურ Bi-LED მოდულებს (შეგვიძლია შეკვეთაც ან თქვენი ლინზების დაყენება). ბამპერსა და ფარებს ვხსნით ადგილზე.",
        },
        {
          step: "02",
          title: "ფრთხილი დაშლა თერმოღუმელში",
          body: "ფარი თბება სპეციალურ თერმოღუმელში და მინა იხსნება კორპუსის დაზიანების გარეშე. სრულად იწმინდება ძველი ჰერმეტიკი.",
        },
        {
          step: "03",
          title: "მონტაჟი, იუსტირება და ელექტრიკა",
          body: "ვაყენებთ ლინზებს, ვასწორებთ ჰორიზონტს, ვაერთებთ გაყვანილობას და ვაგვარებთ პანელზე შეცდომებს.",
        },
        {
          step: "04",
          title: "თერმოპლასტიკური ჰერმეტიკი და ჰაერის ტესტი",
          body: "ვაწყობთ ახალ ჰერმეტიკზე და ვამოწმებთ ჰერმეტულობას ჰაერის წნევით და საპნიანი ხსნარით.",
        },
        {
          step: "05",
          title: "რეგულირება და ჩვენება გადახდამდე",
          body: "ვაყენებთ ფარებს, ვარეგულირებთ ტექინსპექტირებისთვის (PTI) და შედეგს გაჩვენებთ სახელოსნოს ეზოში.",
        },
      ],
    },
    cases: {
      eyebrow: "რეალური ნამუშევრები ბათუმში",
      title: "Bi-LED დაყენების მაგალითები «მდე / შემდეგ»",
      subtitle:
        "გაასრიალეთ სლაიდერი, რომ ნახოთ ფარების მდგომარეობა მოდერნიზაციამდე და შემდეგ.",
      items: [
        {
          id: "lexus-gx-biled",
          car: "Lexus GX 470 — 4 Bi-LED ლინზის დაყენება (კვადრო-განათება)",
          beforeImage: "/images/cases/lexus-gx-before.webp",
          afterImage: "/images/cases/lexus-gx-after.webp",
          problem: "გაყვითლებული, დამღვრეული მინები და სუსტი ქარხნული განათება.",
          solution:
            "სრული დაშლა, 4 Bi-LED ლინზის დაყენება, ახალი მინები და ზუსტი რეგულირება.",
          result: "კრისტალური ოპტიკა და უძლიერესი ახლო/შორი განათება სწორი საზღვრით.",
        },
        {
          id: "cayenne-biled",
          car: "Porsche Cayenne — Bi-LED დაყენება და მინების რესტავრაცია",
          beforeImage: "/images/cases/cayenne-before.webp",
          afterImage: "/images/cases/cayenne-after.webp",
          problem: "დამღვრეული მინები და ქარხნული ლინზების ცვეთა ამცირებდა ხილვადობას.",
          solution:
            "მინების გამჭვირვალობის აღდგენა, წმენდა და Bi-LED მოდულების დაყენება/რეგულირება.",
          result: "ქარხნული სუფთა ვიზუალი და ძლიერი თეთრი განათება ღამის გზაზე.",
        },
      ],
    },
    pricing: {
      eyebrow: "გამჭვირვალე პირობები",
      title: "რაზეა დამოკიდებული Bi-LED დაყენების ფასი",
      subtitle:
        "ფასი დამოკიდებულია მანქანის მოდელზე, ჰერმეტიკის ტიპზე, შერჩეულ ლინზებზე და მინის მდგომარეობაზე. სამუშაოზე წინასწარ გადახდა არ არის საჭირო.",
      basePrice: "ავტოს მიხედვით",
      priceHint:
        "საბაზისო დაშლა-აწყობა — 350 ₾-დან. საბოლოო ფასი დამოკიდებულია არჩეულ ლინზებსა და ავტოს მოდელზე.",
      includedTitle: "რა შედის სრულ მომსახურებაში:",
      included: [
        "დახმარება Bi-LED ლინზების შერჩევასა და შეკვეთაში",
        "ბამპერისა და ფარების მოხსნა/დაყენება ადგილზე",
        "დაშლა თერმოღუმელში და ძველი ჰერმეტიკის გაწმენდა",
        "ლინზების მონტაჟი, გასწორება და შეცდომების მოგვარება",
        "აწყობა თერმოპლასტიკურ ჰერმეტიკზე და ჰაერის ტესტი",
        "განათების რეგულირება ტექინსპექტირებისთვის (PTI)",
      ],
      honestNote:
        "გადახდა ბარათით (POS-ტერმინალი), გადარიცხვით ან ნაღდით შედეგის ნახვის შემდეგ. 1 წლიანი გარანტია ჰერმეტულობაზე.",
    },
    showBiLedVideos: true,
    faq: {
      eyebrow: "ხშირი კითხვები",
      title: "კითხვები Bi-LED ლინზების დაყენებაზე",
      items: [
        {
          question: "გაივლის თუ არა მანქანა ტექინსპექტირებას (PTI) Bi-LED-ის შემდეგ?",
          answer:
            "დიახ. ვაყენებთ ევროპული სწორი საზღვრის მქონე Bi-LED მოდულებს და სავალდებულოდ ვარეგულირებთ სინათლეს — მანქანები უპრობლემოდ გადიან ტექინსპექტირებას.",
        },
        {
          question: "აინთება თუ არა შეცდომა პანელზე?",
          answer:
            "არა, წინასწარ ვითვალისწინებთ კონკრეტული მოდელის ელექტრონიკას და სწორად ვაგვარებთ შეცდომების საკითხს.",
        },
        {
          question: "შეიძლება ჩემი ლინზების მოტანა?",
          answer:
            "დიახ, შეგიძლიათ მოიტანოთ თქვენი Bi-LED ლინზები, ან ჩვენ შეგირჩევთ და შეგიკვეთავთ გამოცდილ მოდელებს.",
        },
        {
          question: "რამდენი დრო სჭირდება დაყენებას?",
          answer:
            "ლინზების არსებობის შემთხვევაში სამუშაო სრულდება 1 სამუშაო დღეში. უმჯობესია რამდენიმე დღით ადრე ჩაწერა.",
        },
      ],
    },
    cta: {
      title: "გინდათ ძლიერი და უსაფრთხო განათება? გამოგვიგზავნეთ ფოტო",
      subtitle:
        "მოგვწერეთ მანქანის მოდელი და წელი WhatsApp-ში ან Telegram-ში — შეგირჩევთ Bi-LED ლინზებს და გეტყვით ზუსტ ფასს.",
      backToAll: "← ყველა სერვისზე დაბრუნება",
    },
  },

  en: {
    slug: "bi-led",
    meta: {
      title:
        "Bi-LED Projector Retrofit in Batumi — Sharp Cutoff & PTI Inspection Ready | ProLight Batumi",
      description:
        "Professional Bi-LED headlight projector installation in Batumi at 39 Mikheil Javakhishvili St. Crisp cutoff line without blinding oncoming traffic, dashboard error fix, Georgia PTI inspection ready. 1-day turnaround, 1-year seal warranty.",
      keywords: [
        "Bi-LED lens installation Batumi",
        "Bi-LED projector retrofit Georgia",
        "headlight upgrade Batumi",
        "brighter headlights Batumi",
        "headlight retrofit Batumi PTI",
        "car lighting upgrade Batumi",
      ],
      ogTitle: "Bi-LED Projector Retrofit in Batumi — Safe Night Driving in 1 Day",
      ogDescription:
        "Replace burned-out factory projectors or dim reflectors with modern Bi-LED lenses. Crisp cutoff, no glare, Georgia PTI inspection ready.",
    },
    breadcrumbs: {
      home: "Home",
      services: "Services",
      current: "Bi-LED Projector Retrofit",
    },
    hero: {
      badge: "Batumi · 39 Mikheil Javakhishvili St",
      title: "Bi-LED Projector Retrofit in Batumi —",
      titleAccent: "Crisp Night Visibility & PTI Ready in 1 Day",
      subtitle:
        "We replace burned-out factory xenon/halogen projectors or weak reflector headlights with modern Bi-LED lenses. You get a razor-sharp cutoff line without blinding oncoming drivers, clean dashboard diagnostics, and full compliance with Georgia's PTI technical inspection.",
      priceValue: "By model",
      priceLabel: "tailored to your headlight type",
      durationValue: "1 day*",
      durationLabel: "when lenses are in stock · yard test",
      warrantyValue: "1 year",
      warrantyLabel: "seal watertightness warranty",
      whatsappPrefill:
        "Hi Vladimir! I'm interested in a Bi-LED projector upgrade. Sending photos of my headlights and car model:",
      sliderTitle: "Bi-LED Projector Upgrade on a Dark Road",
      sliderHint: "Drag slider ↔",
      beforeImage: "/images/cases/biled-road-before.webp",
      afterImage: "/images/cases/biled-road-after.webp",
    },
    causes: {
      eyebrow: "Why Bi-LED",
      title: "Why Stock Headlights Go Dim — and Why Bi-LED Beats Drop-In LED Bulbs",
      subtitle:
        "On wet Batumi roads and unlit mountain highways in Adjara, dim headlights strain your eyes and hide hazards.",
      items: [
        {
          tag: "Burned Reflector Bowls",
          title: "New Bulbs Won't Fix a Burned Factory Projector",
          body: "After 4–6 years of halogen or xenon heat, the chrome bowl inside your stock projector burns and turns dull. Even expensive replacement bulbs output a fraction of normal brightness.",
        },
        {
          tag: "Drop-In LED Trap",
          title: "Why LED Bulbs in Old Reflectors Blind Other Drivers",
          body: "Standard reflector housings aren't engineered for LED chips: light scatters upward, blinds oncoming traffic, washes out on wet asphalt, and often fails Georgia's PTI beam test.",
        },
        {
          tag: "The Bi-LED Advantage",
          title: "Razor-Sharp Cutoff + Powerful Low & High Beam",
          body: "A Bi-LED module integrates the LED chip, precision bowl, cutoff shield, and glass lens into one optical unit — putting bright, wide light strictly on the road where you need it.",
        },
      ],
    },
    steps: {
      eyebrow: "Installation Process",
      title: "How We Perform a Bi-LED Retrofit in Our Workshop",
      subtitle:
        "Including complex and permanently sealed (permaseal / polyurethane) headlights, keeping your factory exterior look intact.",
      items: [
        {
          step: "01",
          title: "Lens Selection & On-Site Removal",
          body: "We help choose and order the right Bi-LED modules for your car (or install your own). We carefully remove the bumper and headlights on-site without breaking clips.",
        },
        {
          step: "02",
          title: "Thermal-Oven Opening & Channel Cleaning",
          body: "The headlight is heated evenly in a dedicated oven to separate the lens cleanly without warping the housing, then all old sealant is stripped.",
        },
        {
          step: "03",
          title: "Bi-LED Mounting, Alignment & Canbus",
          body: "We mount the projectors with proper brackets, level the horizon line precisely, wire low/high beam cleanly, and resolve any dashboard bulb-out errors.",
        },
        {
          step: "04",
          title: "Hot-Melt Resealing & Air-Pressure Test",
          body: "We reseal with fresh automotive hot-melt sealant and test every headlight with pressurized air and soapy water to guarantee zero leaks.",
        },
        {
          step: "05",
          title: "PTI Beam Aiming & Live Yard Demo",
          body: "We reinstall the headlights, aim the cutoff for Georgia's PTI inspection, and demonstrate the finished beam in our yard before payment.",
        },
      ],
    },
    cases: {
      eyebrow: "Real Work in Batumi",
      title: "Bi-LED Upgrade Before & After",
      subtitle:
        "Drag the slider to compare optics clarity and lighting performance before and after retrofitting.",
      items: [
        {
          id: "lexus-gx-biled",
          car: "Lexus GX 470 — Quad Bi-LED Retrofit (4 Projectors)",
          beforeImage: "/images/cases/lexus-gx-before.webp",
          afterImage: "/images/cases/lexus-gx-after.webp",
          problem:
            "Heavily yellowed, oxidized lenses and weak stock halogen output on dark roads.",
          solution:
            "Full disassembly, quad Bi-LED installation (4 modules), new lenses, and precise cutoff alignment.",
          result:
            "Crystal-clear lenses and massive low/high beam output with a clean horizontal cutoff.",
        },
        {
          id: "cayenne-biled",
          car: "Porsche Cayenne — Bi-LED Retrofit & Lens Restoration",
          beforeImage: "/images/cases/cayenne-before.webp",
          afterImage: "/images/cases/cayenne-after.webp",
          problem:
            "Hazy lenses and aging factory projectors severely reduced nighttime visibility.",
          solution:
            "Lens clarity restoration, interior optics cleaning, Bi-LED installation, and beam aiming.",
          result:
            "Fresh OEM look and confident, bright white illumination in the city and on highways.",
        },
      ],
    },
    pricing: {
      eyebrow: "Transparent Terms",
      title: "What Determines Bi-LED Retrofit Pricing",
      subtitle:
        "Pricing depends on your car model, sealant type (butyl vs. permaseal), chosen Bi-LED modules, and whether new lenses are needed. No upfront prepayment for labor — only for ordered parts.",
      basePrice: "By car model",
      priceHint:
        "Base disassembly & resealing labor starts from 350 ₾. Final total depends on chosen lenses and car model.",
      includedTitle: "Included in a turnkey retrofit:",
      included: [
        "Guidance choosing & ordering Bi-LED lenses (or installing yours)",
        "On-site bumper and headlight removal & reinstallation",
        "Thermal-oven opening and complete old-sealant removal",
        "Projector mounting, horizon leveling & dashboard error fix",
        "Automotive hot-melt resealing & air-pressure leak test",
        "PTI beam alignment and live result check before payment",
      ],
      honestNote:
        "Pay by card (POS terminal), bank transfer, or cash only after seeing the finished beam. Backed by a 1-year seal watertightness warranty on intact housings.",
    },
    showBiLedVideos: true,
    faq: {
      eyebrow: "FAQ",
      title: "Bi-LED Retrofit Questions",
      items: [
        {
          question: "Will my car pass Georgia's PTI technical inspection with Bi-LED?",
          answer:
            "Yes. We install Bi-LED projectors with a crisp European-style cutoff line and aim the beam properly so vehicles pass PTI without issues.",
        },
        {
          question: "Will dashboard bulb-out warnings appear after installation?",
          answer:
            "No — we account for your vehicle's electronics (BMW, Mercedes, Porsche, Audi, Lexus, VW, etc.) and resolve dashboard error codes properly.",
        },
        {
          question: "Can I bring my own Bi-LED lenses or do you supply them?",
          answer:
            "Both work. We can help select and order proven lenses for your car and budget, or install lenses you bring yourself with zero markup.",
        },
        {
          question: "How long does a Bi-LED installation take?",
          answer:
            "When lenses and brackets are on hand, installation typically takes 1 working day. Booking a few days in advance helps us prepare parts smoothly.",
        },
      ],
    },
    cta: {
      title: "Ready for Bright, Safe Night Driving? Send a Headlight Photo",
      subtitle:
        "Send us your car model, year, and a quick headlight photo on WhatsApp or Telegram — we'll recommend the best Bi-LED setup and give an exact turnkey quote.",
      backToAll: "← Back to all services",
    },
  },
};
