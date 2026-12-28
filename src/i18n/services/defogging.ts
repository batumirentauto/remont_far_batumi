import type { Locale } from "@/config/site";
import type { ServicePageData } from "./types";

export const defoggingPage: Record<Locale, ServicePageData> = {
  ru: {
    slug: "defogging",
    meta: {
      title:
        "Устранение запотевания и перепаковка фар в Батуми — от 350 ₾ за 1 день | ProLight Batumi",
      description:
        "Профессиональное устранение запотевания фар в Батуми на ул. Джавахишвили, 39. Разборка в термопечке, замена герметика на термоплавкий, просушка, проверка герметичности воздухом и мыльным раствором. От 350 ₾, гарантия 1 год.",
      keywords: [
        "устранение запотевания фар Батуми",
        "потеет фара Батуми",
        "перепаковка фар Батуми",
        "герметизация фар Батуми",
        "вода в фаре Батуми",
        "ремонт фар Батуми 350 лари",
        "просушка фары Батуми",
      ],
      ogTitle: "Устранение запотевания и перепаковка фар в Батуми — от 350 ₾",
      ogDescription:
        "Термопечка, термоплавкий герметик, тест герметичности воздухом, гарантия 1 год на шов. Спасаем блоки розжига и LED-драйверы от влаги.",
    },
    breadcrumbs: {
      home: "Главная",
      services: "Услуги",
      current: "Устранение запотевания и перепаковка фар",
    },
    hero: {
      badge: "Батуми · ул. Михаила Джавахишвили, 39",
      title: "Устранение запотевания и перепаковка фар в Батуми —",
      titleAccent: "сухая оптика и живые блоки за 1 день",
      subtitle:
        "Полная разборка фары в термопечке, удаление старого пересохшего герметика, чистка и просушка, сборка на новый термоплавкий герметик и обязательная проверка герметичности воздухом. Спасаем блоки розжига и LED-драйверы от окисления во влажном климате Батуми.",
      priceValue: "от 350 ₾",
      priceLabel: "перепаковка / устранение течи",
      durationValue: "1 день",
      durationLabel: "снятие, ремонт и тест на месте",
      warrantyValue: "1 год",
      warrantyLabel: "гарантия на герметичность шва",
      whatsappPrefill:
        "Здравствуйте, Владимир! Потеет фара, нужна оценка устранения запотевания. Присылаю фото и модель авто:",
      sliderTitle: "Porsche Cayenne — устранение сильного запотевания",
      sliderHint: "Потяните ползунок ↔",
      beforeImage: "/images/cases/cayenne-condensation-before.webp",
      afterImage: "/images/cases/cayenne-condensation-after.webp",
    },
    causes: {
      eyebrow: "Почему нельзя тянуть",
      title: "Почему фары потеют в Батуми — и чем опасен конденсат внутри",
      subtitle:
        "Высокая влажность, частые ливни и перепады температур быстро превращают микрощель в старом герметике в серьёзную поломку электроники.",
      items: [
        {
          tag: "Главная причина",
          title: "Пересыхание заводского герметика и микротрещины",
          body: "Через 3–5 лет заводской шов теряет эластичность, либо после мойки высокого давления, мелкого удара или неаккуратной замены лампы появляется зазор для влаги.",
        },
        {
          tag: "Риск для электроники",
          title: "Вода стекает прямо на блоки розжига и LED-драйверы",
          body: "На большинстве современных авто (BMW, Mercedes, Porsche, Audi, Lexus) электронные блоки стоят в нижней части фары. Конденсат стекает вниз, контакты окисляются, и блок выходит из строя.",
        },
        {
          tag: "Ошибки гаражного ремонта",
          title: "Промазка «сверху силиконом» не решает проблему",
          body: "Обычный силиконовый герметик не держит вибрации и выделяет пары, которые мутят стекло изнутри. Правильное решение — только полная перепаковка шва на специальный термоплавкий герметик.",
        },
      ],
    },
    steps: {
      eyebrow: "Технология работы",
      title: "Как проходит перепаковка фары в нашей мастерской",
      subtitle:
        "Без кустарного распиливания и «промазки сверху» — соблюдаем заводскую технологию герметизации на каждом этапе.",
      items: [
        {
          step: "01",
          title: "Снятие и диагностика утечки",
          body: "При необходимости снимаем бампер и фару на месте. Осматриваем корпус, крепления, крышки, вентиляционные клапаны и проверяем состояние электроники.",
        },
        {
          step: "02",
          title: "Бережная разборка в термопечке",
          body: "Равномерно прогреваем фару в профессиональной термопечке и аккуратно отделяем стекло без деформации корпуса и сколов.",
        },
        {
          step: "03",
          title: "Полная чистка паза и просушка",
          body: "Удаляем старый пересохший или некачественный герметик, просушиваем внутренние элементы и очищаем стекло изнутри от разводов конденсата.",
        },
        {
          step: "04",
          title: "Сборка на новый термоплавкий герметик",
          body: "Закладываем свежий термоплавкий герметик, предназначенный специально для автооптики, и собираем фару в термопечке с равномерным прижимом.",
        },
        {
          step: "05",
          title: "Тест герметичности воздухом и мыльным раствором",
          body: "Проверяем готовую фару избыточным давлением воздуха с мыльным раствором. Только после 100% прохождения теста устанавливаем фару обратно и регулируем свет.",
        },
      ],
    },
    cases: {
      eyebrow: "Реальные работы в Батуми",
      title: "Примеры устранения запотевания «До / После»",
      subtitle:
        "Потяните ползунок на фото, чтобы сравнить состояние оптики до и после перепаковки.",
      items: [
        {
          id: "cayenne-condensation",
          car: "Porsche Cayenne — устранение сильного запотевания",
          beforeImage: "/images/cases/cayenne-condensation-before.webp",
          afterImage: "/images/cases/cayenne-condensation-after.webp",
          problem:
            "Обильный конденсат и капли влаги на внутренней стороне стекла, риск залития штатных блоков.",
          solution:
            "Разборка в термопечке, чистка и просушка, перепаковка на новый термоплавкий герметик, тест воздухом.",
          result:
            "Идеально чистое и сухое стекло, 100% герметичность шва, гарантия 1 год.",
        },
        {
          id: "gl-condensation",
          car: "Mercedes-Benz GL — перепаковка и спасение оптики",
          beforeImage: "/images/cases/gl-condensation-before.webp",
          afterImage: "/images/cases/gl-condensation-after.webp",
          problem:
            "Постоянное запотевание после дождей в Батуми и мутный налёт изнутри стекла.",
          solution:
            "Полная замена старого герметика, чистка внутренней поверхности, проверка давления воздухом.",
          result:
            "Фара полностью герметична, конденсат больше не возвращается даже после мойки и ливня.",
        },
      ],
    },
    pricing: {
      eyebrow: "Прозрачная стоимость",
      title: "Сколько стоит устранение запотевания фар",
      subtitle:
        "Базовая перепаковка одной фары стоит от 350 ₾. Точную цену мастер называет сразу после оценки по фото в WhatsApp или Telegram.",
      basePrice: "от 350 ₾",
      includedTitle: "Что входит в работу:",
      included: [
        "Разборка фары в профессиональной термопечке",
        "Полное удаление старого герметика и чистка паза",
        "Просушка внутренних элементов и очистка стекла изнутри",
        "Закладка нового термоплавкого герметика и сборка",
        "Проверка герметичности воздухом и мыльным раствором",
        "Гарантия 1 год на герметичность шва (для живого корпуса)",
      ],
      honestNote:
        "Честный подход: если при осмотре выясняется, что корпус сильно разбит или ранее склеен «из кусочков», мы не будем брать деньги за временную латку — честно порекомендуем замену корпуса, чтобы проблема ушла навсегда.",
    },
    faq: {
      eyebrow: "Частые вопросы",
      title: "Вопросы по устранению запотевания фар",
      items: [
        {
          question: "Сколько времени занимает устранение запотевания?",
          answer:
            "В большинстве случаев работа занимает 1 рабочий день (утром оставляете машину — вечером забираете с сухой и проверенной фарой). Если требуется заказ нового корпуса или стекла, срок доставки составляет около 1 недели.",
        },
        {
          question: "Нужно ли заранее снимать фару или бампер?",
          answer:
            "Нет, мы снимаем бампер и фару прямо у себя в мастерской на ул. Джавахишвили, 39, а после теста герметичности устанавливаем всё на место и регулируем свет.",
        },
        {
          question: "Можно ли просто просушить фару феном и залить сверху герметиком?",
          answer:
            "Это помогает максимум на пару недель. Пока не удалён старый пересохший герметик и не восстановлен шов в пазе, влага снова зайдёт при первом дожде или мойке, а пары бытового силикона испортят стекло изнутри.",
        },
        {
          question: "Что делать, если из-за влаги фара уже перестала гореть?",
          answer:
            "Привозите машину как можно быстрее. Помимо перепаковки, мы диагностируем и восстанавливаем сгнившую проводку, меняем залитые блоки розжига и LED-драйверы.",
        },
      ],
    },
    cta: {
      title: "Потеет фара? Пришлите фото — оценим стоимость за 10 минут",
      subtitle:
        "Сфотографируйте фару и напишите марку/год авто в WhatsApp или Telegram. Подскажем точную цену и ближайший свободный день.",
      backToAll: "← Вернуться ко всем услугам",
    },
  },

  ka: {
    slug: "defogging",
    meta: {
      title:
        "ფარების დაორთქვლის მოშორება და გადაფუთვა ბათუმში — 350 ₾-დან 1 დღეში | ProLight Batumi",
      description:
        "პროფესიონალური ფარების დაორთქვლის მოშორება ბათუმში, მიხეილ ჯავახიშვილის ქ. 39. დაშლა თერმოღუმელში, ახალი თერმოპლასტიკური ჰერმეტიკი, გაშრობა და ჰერმეტულობის შემოწმება ჰაერით. 350 ₾-დან, გარანტია 1 წელი.",
      keywords: [
        "ფარების დაორთქვლის მოშორება ბათუმი",
        "ფარის დაორთქვლა ბათუმი",
        "ფარების გადაფუთვა ბათუმი",
        "ფარების ჰერმეტიზაცია ბათუმი",
        "წყალი ფარში ბათუმი",
        "ფარების შეკეთება ბათუმი 350 ლარი",
      ],
      ogTitle: "ფარების დაორთქვლის მოშორება ბათუმში — 350 ₾-დან 1 დღეში",
      ogDescription:
        "თერმოღუმელი, სპეციალური თერმოპლასტიკური ჰერმეტიკი, ჰერმეტულობის ტესტი ჰაერით, 1 წლიანი გარანტია.",
    },
    breadcrumbs: {
      home: "მთავარი",
      services: "სერვისები",
      current: "დაორთქვლის მოშორება და გადაფუთვა",
    },
    hero: {
      badge: "ბათუმი · მიხეილ ჯავახიშვილის ქ. 39",
      title: "ფარების დაორთქვლის მოშორება და გადაფუთვა ბათუმში —",
      titleAccent: "მშრალი ოპტიკა და დაცული ბლოკები 1 დღეში",
      subtitle:
        "ფარის სრული დაშლა თერმოღუმელში, ძველი გამომშრალი ჰერმეტიკის მოშორება, გაწმენდა და გაშრობა, აწყობა ახალ თერმოპლასტიკურ ჰერმეტიკზე და ჰერმეტულობის სავალდებულო შემოწმება ჰაერით. ვიცავთ ბლოკებს და LED-დრაივერებს დაჟანგვისგან.",
      priceValue: "350 ₾-დან",
      priceLabel: "გადაფუთვა / დაორთქვლის მოშორება",
      durationValue: "1 დღე",
      durationLabel: "მოხსნა, შეკეთება და ტესტი ადგილზე",
      warrantyValue: "1 წელი",
      warrantyLabel: "გარანტია ნაკერის ჰერმეტულობაზე",
      whatsappPrefill:
        "გამარჯობა ვლადიმირ! ფარი იორთქლება, მინდა შეკეთების შეფასება. გიგზავნით ფოტოს და მანქანის მოდელს:",
      sliderTitle: "Porsche Cayenne — ძლიერი დაორთქვლის მოშორება",
      sliderHint: "გაასრიალეთ ↔",
      beforeImage: "/images/cases/cayenne-condensation-before.webp",
      afterImage: "/images/cases/cayenne-condensation-after.webp",
    },
    causes: {
      eyebrow: "რატომ არ ღირს გადადება",
      title: "რატომ იორთქლება ფარები ბათუმში — და რითია საშიში კონდენსატი",
      subtitle:
        "მაღალი ტენიანობა და ხშირი წვიმები ბათუმში პატარა მიკრონაპრალს სწრაფად აქცევს ძვირადღირებულ ელექტრონიკის დაზიანებად.",
      items: [
        {
          tag: "მთავარი მიზეზი",
          title: "ქარხნული ჰერმეტიკის გამოშრობა და მიკრონაპრალები",
          body: "დროთა განმავლობაში ქარხნული ჰერმეტიკი კარგავს ელასტიურობას, ან რეცხვისა და ნათურის შეცვლის შემდეგ რჩება მცირე ღრიჭო, საიდანაც ტენი შედის.",
        },
        {
          tag: "რისკი ელექტრონიკისთვის",
          title: "წყალი პირდაპირ ბლოკებსა და LED-დრაივერებზე ჩაედინება",
          body: "თანამედროვე ავტომობილებზე (BMW, Mercedes, Porsche, Audi, Lexus) ბლოკები ფარის ქვედა ნაწილშია განთავსებული. კონდენსატი იწვევს კონტაქტების დაჟანგვას და ბლოკის გადაწვას.",
        },
        {
          tag: "იაფი შეკეთების შეცდომა",
          title: "ჩვეულებრივი სილიკონის წასმა ზემოდან პრობლემას ვერ აგვარებს",
          body: "საყოფაცხოვრებო სილიკონი ვერ უძლებს ვიბრაციას და შიგნიდან ამღვრევს მინას. სწორი გამოსავალია მხოლოდ სრული გადაფუთვა სპეციალურ თერმოპლასტიკურ ჰერმეტიკზე.",
        },
      ],
    },
    steps: {
      eyebrow: "მუშაობის ტექნოლოგია",
      title: "როგორ ხდება ფარის გადაფუთვა ჩვენს სახელოსნოში",
      subtitle:
        "ქარხნული ჰერმეტიზაციის ტექნოლოგიის სრული დაცვით — ყოველ ეტაპზე.",
      items: [
        {
          step: "01",
          title: "მოხსნა და გაჟონვის დიაგნოსტიკა",
          body: "საჭიროების შემთხვევაში ბამპერსა და ფარს ვხსნით ადგილზე. ვამოწმებთ კორპუსს, სამაგრებს, ხუფებს და ელექტრონიკის მდგომარეობას.",
        },
        {
          step: "02",
          title: "ფრთხილი დაშლა თერმოღუმელში",
          body: "ფარი თანაბრად თბება პროფესიონალურ თერმოღუმელში, რის შედეგადაც მინა იხსნება კორპუსის დაზიანების გარეშე.",
        },
        {
          step: "03",
          title: "ძველი ჰერმეტიკის გაწმენდა და გაშრობა",
          body: "სრულად ვასუფთავებთ ძველ გამომშრალ ჰერმეტიკს, ვაშრობთ შიდა ელემენტებს და ვწმენდთ მინას შიგნიდან.",
        },
        {
          step: "04",
          title: "აწყობა ახალ თერმოპლასტიკურ ჰერმეტიკზე",
          body: "ვდებთ ახალ სპეციალურ თერმოპლასტიკურ ჰერმეტიკს და ვაწყობთ ფარს თერმოღუმელში თანაბარი დაჭერით.",
        },
        {
          step: "05",
          title: "ჰერმეტულობის ტესტი ჰაერით და საპნიანი ხსნარით",
          body: "მზა ფარს ვამოწმებთ ჰაერის წნევით და საპნიანი ხსნარით. მხოლოდ 100%-იანი შედეგის შემდეგ ვაყენებთ მანქანაზე და ვარეგულირებთ სინათლეს.",
        },
      ],
    },
    cases: {
      eyebrow: "რეალური ნამუშევრები ბათუმში",
      title: "დაორთქვლის მოშორების მაგალითები «მდე / შემდეგ»",
      subtitle:
        "გაასრიალეთ სლაიდერი, რომ ნახოთ ფარის მდგომარეობა გადაფუთვამდე და გადაფუთვის შემდეგ.",
      items: [
        {
          id: "cayenne-condensation",
          car: "Porsche Cayenne — ძლიერი დაორთქვლის მოშორება",
          beforeImage: "/images/cases/cayenne-condensation-before.webp",
          afterImage: "/images/cases/cayenne-condensation-after.webp",
          problem:
            "ძლიერი კონდენსატი და წყლის წვეთები მინის შიგნით, ბლოკების დაზიანების რისკი.",
          solution:
            "დაშლა თერმოღუმელში, გაწმენდა, ახალი თერმოპლასტიკური ჰერმეტიკი, ტესტი ჰაერით.",
          result: "იდეალურად სუფთა და მშრალი მინა, 1 წლიანი გარანტია.",
        },
        {
          id: "gl-condensation",
          car: "Mercedes-Benz GL — გადაფუთვა და ჰერმეტიზაცია",
          beforeImage: "/images/cases/gl-condensation-before.webp",
          afterImage: "/images/cases/gl-condensation-after.webp",
          problem: "მუდმივი დაორთქვლა წვიმისა და რეცხვის შემდეგ ბათუმში.",
          solution:
            "ძველი ჰერმეტიკის სრული შეცვლა, შიდა გაწმენდა, ჰერმეტულობის ტესტი ჰაერით.",
          result: "ფარი სრულად ჰერმეტულია, კონდენსატი აღარ ბრუნდება.",
        },
      ],
    },
    pricing: {
      eyebrow: "გამჭვირვალე ფასები",
      title: "რა ღირს ფარის დაორთქვლის მოშორება",
      subtitle:
        "ერთი ფარის საბაზისო გადაფუთვა იწყება 350 ₾-დან. ზუსტ ფასს ოსტატი გეტყვით ფოტოს ნახვის შემდეგ WhatsApp-ში ან Telegram-ში.",
      basePrice: "350 ₾-დან",
      includedTitle: "რა შედის სამუშაოში:",
      included: [
        "ფარის დაშლა პროფესიონალურ თერმოღუმელში",
        "ძველი ჰერმეტიკის სრული მოშორება და გაწმენდა",
        "შიდა ელემენტების გაშრობა და მინის გაწმენდა",
        "ახალი თერმოპლასტიკური ჰერმეტიკის ჩასმა და აწყობა",
        "ჰერმეტულობის ტესტი ჰაერით და საპნიანი ხსნარით",
        "1 წლიანი გარანტია ნაკერის ჰერმეტულობაზე (მთელი კორპუსისთვის)",
      ],
      honestNote:
        "გულწრფელი მიდგომა: თუ კორპუსი ძლიერად არის გატეხილი, დროებით წებოს არ ვიყენებთ — გულწრფელად გირჩევთ ახალი კორპუსის შეცვლას, რომ პრობლემა სამუდამოდ მოგვარდეს.",
    },
    faq: {
      eyebrow: "ხშირი კითხვები",
      title: "კითხვები ფარების დაორთქვლის შესახებ",
      items: [
        {
          question: "რამდენი დრო სჭირდება დაორთქვლის მოშორებას?",
          answer:
            "უმეტეს შემთხვევაში სამუშაო სრულდება 1 სამუშაო დღეში. თუ საჭიროა ახალი კორპუსის ან მინის შეკვეთა, მიწოდებას დაახლოებით 1 კვირა სჭირდება.",
        },
        {
          question: "საჭიროა თუ არა ფარის ან ბამპერის წინასწარ მოხსნა?",
          answer:
            "არა, ბამპერსა და ფარს ჩვენ თვითონ ვხსნით ადგილზე, ჯავახიშვილის ქ. 39-ში, ხოლო შემოწმების შემდეგ ვაყენებთ და ვარეგულირებთ სინათლეს.",
        },
        {
          question: "შეიძლება უბრალოდ გაშრობა და ზემოდან სილიკონის წასმა?",
          answer:
            "ეს მხოლოდ რამდენიმე კვირა მუშაობს. სანამ ძველი ჰერმეტიკი სრულად არ შეიცვლება, წყალი პირველივე წვიმაზე ისევ შევა ფარში.",
        },
        {
          question: "რა ვქნა, თუ ტენის გამო ფარი უკვე აღარ ანათებს?",
          answer:
            "რაც შეიძლება მალე მოიყვანეთ მანქანა. გადაფუთვასთან ერთად ვაკეთებთ გაყვანილობის აღდგენას და ბლოკების/LED-დრაივერების შეცვლას.",
        },
      ],
    },
    cta: {
      title: "იორთქლება ფარი? გამოგვიგზავნეთ ფოტო — შევაფასებთ 10 წუთში",
      subtitle:
        "გადაუღეთ ფოტო ფარს და მოგვწერეთ მოდელი WhatsApp-ში ან Telegram-ში. გეტყვით ზუსტ ფასს და უახლოეს თავისუფალ დღეს.",
      backToAll: "← ყველა სერვისზე დაბრუნება",
    },
  },

  en: {
    slug: "defogging",
    meta: {
      title:
        "Headlight Condensation Fix & Resealing in Batumi — From 350 ₾ in 1 Day | ProLight Batumi",
      description:
        "Professional headlight condensation removal and resealing in Batumi at 39 Mikheil Javakhishvili St. Thermal oven opening, hot-melt sealant replacement, drying, and air-pressure leak testing. From 350 ₾, 1-year warranty.",
      keywords: [
        "headlight condensation fix Batumi",
        "foggy headlight repair Batumi",
        "headlight resealing Batumi",
        "water inside headlight Georgia",
        "headlight moisture removal Batumi",
        "headlight repair Batumi 350 GEL",
      ],
      ogTitle: "Headlight Condensation Fix & Resealing in Batumi — From 350 ₾",
      ogDescription:
        "Thermal oven opening, hot-melt sealant, air-pressure leak test, 1-year seal warranty. Protect your ballasts and LED modules from Batumi humidity.",
    },
    breadcrumbs: {
      home: "Home",
      services: "Services",
      current: "Condensation Fix & Resealing",
    },
    hero: {
      badge: "Batumi · 39 Mikheil Javakhishvili St",
      title: "Headlight Condensation Fix & Resealing in Batumi —",
      titleAccent: "Dry Optics & Safe Electronics in 1 Day",
      subtitle:
        "Full thermal-oven disassembly, complete removal of dried factory sealant, interior cleaning and drying, reassembly with automotive hot-melt sealant, and mandatory air-pressure leak testing. Protect your ballasts and LED drivers in Batumi's humid coastal climate.",
      priceValue: "from 350 ₾",
      priceLabel: "full resealing / leak fix",
      durationValue: "1 day",
      durationLabel: "removal, repair & leak test on-site",
      warrantyValue: "1 year",
      warrantyLabel: "seal watertightness warranty",
      whatsappPrefill:
        "Hi Vladimir! My headlight has condensation inside. Sending photos and my car model for an estimate:",
      sliderTitle: "Porsche Cayenne — Severe Condensation Fix",
      sliderHint: "Drag slider ↔",
      beforeImage: "/images/cases/cayenne-condensation-before.webp",
      afterImage: "/images/cases/cayenne-condensation-after.webp",
    },
    causes: {
      eyebrow: "Why Not to Wait",
      title: "Why Headlights Fog Up in Batumi — and What Moisture Destroys",
      subtitle:
        "Coastal humidity, heavy rain, and temperature swings quickly turn a tiny sealant gap into an expensive electrical failure.",
      items: [
        {
          tag: "Root Cause",
          title: "Dried Factory Sealant & Micro-Cracks",
          body: "After 3–5 years, factory sealant loses elasticity. Pressure washing, minor impacts, or an improperly seated bulb cap opens a path for moisture.",
        },
        {
          tag: "Electronics Risk",
          title: "Water Drains Straight onto Ballasts & LED Modules",
          body: "On modern BMW, Mercedes, Porsche, Audi, and Lexus headlights, control modules sit at the bottom of the housing. Condensation pools there, corroding connectors and killing expensive modules.",
        },
        {
          tag: "Cheap-Fix Trap",
          title: "Smearing Silicone Over the Seam Doesn't Work",
          body: "Household silicone shrinks under vibration and releases vapors that haze the inside of the lens. The only lasting fix is full channel cleaning and automotive hot-melt resealing.",
        },
      ],
    },
    steps: {
      eyebrow: "Our Process",
      title: "How We Reseal a Headlight in Our Workshop",
      subtitle:
        "No hacking or surface-level caulking — we follow factory-grade resealing standards from start to finish.",
      items: [
        {
          step: "01",
          title: "On-Site Removal & Leak Inspection",
          body: "We remove the bumper and headlight right at our shop, inspecting the housing, mounting tabs, rear caps, vents, and control modules.",
        },
        {
          step: "02",
          title: "Controlled Thermal-Oven Opening",
          body: "The headlight is heated evenly in a dedicated thermal oven so the lens separates cleanly without warping or cracking the housing.",
        },
        {
          step: "03",
          title: "Full Channel Cleaning & Drying",
          body: "We strip all old dried sealant from the channel, dry internal components thoroughly, and clean water spots off the inner lens.",
        },
        {
          step: "04",
          title: "New Automotive Hot-Melt Sealant",
          body: "We lay fresh automotive hot-melt sealant into the channel and reassemble the lens under even pressure in the oven.",
        },
        {
          step: "05",
          title: "Air-Pressure & Soap-Solution Leak Test",
          body: "Every sealed headlight is pressurized with air and checked with soapy water. Only after passing 100% do we reinstall and aim the beam.",
        },
      ],
    },
    cases: {
      eyebrow: "Real Work in Batumi",
      title: "Condensation Removal Before & After",
      subtitle:
        "Drag the slider to compare headlight clarity before and after full resealing.",
      items: [
        {
          id: "cayenne-condensation",
          car: "Porsche Cayenne — Severe Condensation Removal",
          beforeImage: "/images/cases/cayenne-condensation-before.webp",
          afterImage: "/images/cases/cayenne-condensation-after.webp",
          problem:
            "Heavy moisture droplets across the inside of the lens with high risk to lower LED control modules.",
          solution:
            "Thermal-oven opening, interior drying & cleaning, fresh hot-melt sealant, air-pressure leak test.",
          result:
            "Crystal-clear dry lens, 100% airtight seam, backed by a 1-year seal warranty.",
        },
        {
          id: "gl-condensation",
          car: "Mercedes-Benz GL — Full Resealing & Protection",
          beforeImage: "/images/cases/gl-condensation-before.webp",
          afterImage: "/images/cases/gl-condensation-after.webp",
          problem:
            "Recurring fogging after Batumi rainstorms and hazy moisture residue inside the lens.",
          solution:
            "Complete removal of failed sealant, inner lens cleaning, hot-melt resealing, pressure testing.",
          result:
            "Fully watertight headlight with zero condensation even after car washes and heavy rain.",
        },
      ],
    },
    pricing: {
      eyebrow: "Transparent Pricing",
      title: "How Much Does Headlight Condensation Repair Cost?",
      subtitle:
        "Standard resealing starts from 350 ₾ per headlight. Send a photo via WhatsApp or Telegram for an exact quote before visiting.",
      basePrice: "from 350 ₾",
      includedTitle: "Included in the service:",
      included: [
        "Safe disassembly in a dedicated thermal oven",
        "Complete removal of old dried sealant & channel prep",
        "Thorough drying and inner lens cleaning",
        "Fresh automotive hot-melt sealant & precision reassembly",
        "Air-pressure and soap-solution leak verification",
        "1-year seal watertightness warranty (on intact housings)",
      ],
      honestNote:
        "Honest policy: if inspection shows the housing is shattered or previously glued together from pieces, we won't charge you for a temporary patch — we'll honestly recommend replacing the housing so the leak stays gone.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Headlight Condensation Questions",
      items: [
        {
          question: "How long does condensation repair take?",
          answer:
            "Most resealing jobs are completed in 1 working day (drop off in the morning, pick up dry and pressure-tested by evening). If a replacement housing or lens must be ordered, delivery takes about 1 week.",
        },
        {
          question: "Do I need to remove the headlight or bumper beforehand?",
          answer:
            "No — we remove and reinstall the bumper and headlight right at our Batumi workshop (39 Mikheil Javakhishvili St) and check beam alignment afterward.",
        },
        {
          question: "Can I just dry it with a hairdryer and add silicone on top?",
          answer:
            "That rarely lasts more than a couple of weeks. Until old dried sealant is stripped from the channel and replaced properly, moisture returns on the next rain or wash, and silicone fumes haze the inside of the lens.",
        },
        {
          question: "What if the headlight already stopped working due to water?",
          answer:
            "Bring the car in as soon as possible. Alongside resealing, we diagnose and repair corroded wiring and replace water-damaged ballasts or LED drivers.",
        },
      ],
    },
    cta: {
      title: "Foggy Headlight? Send a Photo for a 10-Minute Estimate",
      subtitle:
        "Message us a photo of your headlight and your car model on WhatsApp or Telegram. We'll give you an exact quote and the earliest available slot.",
      backToAll: "← Back to all services",
    },
  },
};
