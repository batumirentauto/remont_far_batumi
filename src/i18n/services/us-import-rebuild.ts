import type { Locale } from "@/config/site";
import type { ServicePageData } from "./types";

export const usImportRebuildPage: Record<Locale, ServicePageData> = {
  ru: {
    slug: "us-import-rebuild",
    meta: {
      title:
        "Ремонт и пересборка фар авто из США в Батуми — замена стёкол и корпусов от 350 ₾ | ProLight Batumi",
      description:
        "Пересборка фар и замена стёкол для авто из США (Copart / IAAI) в Батуми на ул. Джавахишвили, 39. Перенос штатной электроники, Matrix/Laser и AFS в новый корпус. Подбор и заказ запчастей (~1 неделя), работа от 350 ₾ за 1 день, тест воздухом, гарантия 1 год.",
      keywords: [
        "ремонт фар авто из США Батуми",
        "пересборка фар Батуми",
        "замена стекла фары Батуми",
        "замена корпуса фары Батуми",
        "ремонт фар после ДТП Батуми",
        "ремонт фар Copart IAAI Грузия",
        "восстановление фар после аукциона США Батуми",
      ],
      ogTitle: "Пересборка фар и замена стёкол для авто из США в Батуми — от 350 ₾",
      ogDescription:
        "Переносим штатные линзы, блоки и адаптивную электронику в новый корпус и стекло. Срок работы 1 день, тест герметичности воздухом, регулировка под техосмотр (PTI).",
    },
    breadcrumbs: {
      home: "Главная",
      services: "Услуги",
      current: "Пересборка фар и замена стёкол (авто из США)",
    },
    hero: {
      badge: "Батуми · ул. Михаила Джавахишвили, 39",
      title: "Ремонт и пересборка фар авто из США в Батуми —",
      titleAccent: "новый корпус, чистое стекло и родная электроника",
      subtitle:
        "Машина пришла с аукциона Copart / IAAI с разбитым стеклом или треснувшим корпусом? Не нужно покупать новую оригинальную фару за $1000+. Переносим всю штатную начинку (линзы, блоки, AFS, Matrix / Laser) в новый корпус и стекло, проверяем воздухом и регулируем свет под техосмотр (PTI).",
      priceValue: "от 350 ₾",
      priceLabel: "работа по пересборке / замене стекла",
      durationValue: "1 день*",
      durationLabel: "при наличии корпуса и стекла",
      warrantyValue: "1 год",
      warrantyLabel: "гарантия на герметичность шва",
      whatsappPrefill:
        "Здравствуйте, Владимир! Нужно восстановить/пересобрать фару на авто из США. Присылаю фото повреждений и модель:",
      sliderTitle: "Mercedes-Benz CLS — восстановление прозрачности и оптики",
      sliderHint: "Потяните ползунок ↔",
      beforeImage: "/images/cases/cls-lens-before.webp",
      afterImage: "/images/cases/cls-lens-after.webp",
    },
    causes: {
      eyebrow: "Честный подход к восстановлению",
      title: "Почему пересборка в новый корпус лучше склейки «из кусочков» и покупки б/у",
      subtitle:
        "После небольшого удара в США на большинстве свежих авто сама начинка фары остаётся полностью рабочей — страдают только пластиковый корпус и внешнее стекло.",
      items: [
        {
          tag: "Вибрации и влага",
          title: "Почему нельзя собирать разбитый корпус «из кусочков»",
          body: "Автомобиль — это постоянные вибрации, ямы и перепады температур. Склеенный из обломков корпус почти всегда расходится, начинает пропускать влагу и в итоге убивает дорогие штатные блоки.",
        },
        {
          tag: "Сохранение оригинала",
          title: "Вся родная электроника и адаптив остаются на месте",
          body: "В отличие от дешёвого китайского дубликата фары в сборе (который часто даёт ошибки и плохо светит), пересборка в новый корпус сохраняет оригинальные линзы, поворотный свет (AFS), автокорректор и Matrix/Laser.",
        },
        {
          tag: "Удобство с запчастями",
          title: "Закажем корпус и стекло сами или соберём из ваших",
          body: "Подберём новый корпус и стекло лучшего доступного качества (доставка около 1 недели, предоплата только за детали), либо без наценок и проблем соберём фару из привезённых вами запчастей.",
        },
      ],
    },
    steps: {
      eyebrow: "Технология пересборки",
      title: "Как проходит пересборка фары в новый корпус",
      subtitle:
        "Работаем с частными владельцами, автоподборщиками и кузовными СТО в Батуми и Поти.",
      items: [
        {
          step: "01",
          title: "Оценка по фото и подбор запчастей",
          body: "Вы присылаете фото повреждённой фары и VIN/модель. Проверяем, что цело внутри, называем цену работы и при необходимости заказываем новый корпус и стекло (~1 неделя).",
        },
        {
          step: "02",
          title: "Бережная разборка повреждённой фары",
          body: "Снимаем фару на месте (или принимаем уже снятую), аккуратно вскрываем в термопечке и извлекаем целые линзы, блоки, проводку и адаптивные механизмы.",
        },
        {
          step: "03",
          title: "Перенос электроники и оптики в новый корпус",
          body: "Проверяем состояние проводки, очищаем внутренние элементы и точно переносим всю штатную начинку в новый корпус с сохранением заводских креплений.",
        },
        {
          step: "04",
          title: "Вклейка нового стекла и тест воздухом",
          body: "Закладываем свежий термоплавкий герметик, собираем фару в термопечке и проверяем герметичность избыточным давлением воздуха с мыльным раствором.",
        },
        {
          step: "05",
          title: "Установка и регулировка света под PTI",
          body: "Ставим фару на авто, проверяем работу всех режимов без ошибок на приборке и регулируем пучок света под техосмотр (PTI).",
        },
      ],
    },
    cases: {
      eyebrow: "Реальные работы в Батуми",
      title: "Примеры восстановления стёкол и оптики «До / После»",
      subtitle:
        "Потяните ползунок на фото, чтобы оценить качество восстановления и чистоту оптики.",
      items: [
        {
          id: "cls-lens-rebuild",
          car: "Mercedes-Benz CLS (W219) — восстановление стёкол и оптики",
          beforeImage: "/images/cases/cls-lens-before.webp",
          afterImage: "/images/cases/cls-lens-after.webp",
          problem:
            "Сильно помутневшие, пожелтевшие стёкла съедали большую часть светового потока и портили вид авто.",
          solution:
            "Глубокое восстановление прозрачности, чистка и проверка оптики в мастерской.",
          result:
            "Кристально чистые фары, свежий заводской вид и заметный прирост яркости света.",
        },
        {
          id: "w212-lens-rebuild",
          car: "Mercedes-Benz E-Class (W212) — реставрация передней оптики",
          beforeImage: "/images/cases/w212-before.webp",
          afterImage: "/images/cases/w212-after.webp",
          problem:
            "Помутнение и налёт на стёклах рассеивали световой пучок и мешали ночной езде.",
          solution:
            "Комплексная чистка и восстановление прозрачности стёкол, проверка герметичности.",
          result:
            "Чёткий прозрачный пластик и аккуратный ухоженный вид передней оптики.",
        },
      ],
    },
    pricing: {
      eyebrow: "Прозрачная стоимость",
      title: "Сколько стоит замена стекла или пересборка фары",
      subtitle:
        "Базовая работа по замене стекла и пересборке стоит от 350 ₾ (без стоимости самого корпуса/стекла). За работу предоплата не берётся — предоплата нужна только на заказ запчастей.",
      basePrice: "от 350 ₾",
      priceHint:
        "Цена указана за базовую работу. Итоговая сумма зависит от сложности оптики (обычная / адаптивная / Matrix LED) и стоимости нового корпуса или стекла.",
      includedTitle: "Что входит в работу:",
      included: [
        "Подбор и заказ корпуса/стекла (или работа с вашими деталями без наценок)",
        "Снятие/установка на месте или приём уже снятой фары (удобно для СТО)",
        "Бережный перенос штатных линз, блоков, AFS и всей электроники",
        "Сборка в термопечке на новый термоплавкий герметик",
        "Обязательный тест герметичности воздухом и мыльным раствором",
        "Регулировка света под техосмотр (PTI) и гарантия 1 год на шов",
      ],
      honestNote:
        "Работаем также с автоподборщиками, малярками и СТО в Батуми и Поти (можно привезти снятые фары отдельно). Оплата картой через POS-терминал, переводом или наличными.",
    },
    faq: {
      eyebrow: "Частые вопросы",
      title: "Вопросы по ремонту фар авто из США",
      items: [
        {
          question: "Сколько ждать новый корпус или стекло, если заказывать через вас?",
          answer:
            "В среднем доставка корпуса или стекла занимает около 1 недели. Как только запчасти приезжают в Батуми, саму пересборку и тест герметичности мы делаем за 1 рабочий день.",
        },
        {
          question: "Можно ли привезти уже снятую фару из кузовного цеха?",
          answer:
            "Да, это частая практика для машин из США, которые стоят на ремонте в малярке или на СТО. Вы можете привезти снятую фару и запчасти — мы пересоберём её, проверим воздухом и отдадим готовой к установке.",
        },
        {
          question: "Сохранятся ли адаптивный свет (AFS), матричные или лазерные функции?",
          answer:
            "Да — именно в этом главный плюс пересборки: мы переносим всю вашу оригинальную электронику, сервоприводы и модули в новый корпус, ничего не отключая.",
        },
        {
          question: "Пройдёт ли машина из США техосмотр (PTI) в Грузии после пересборки?",
          answer:
            "После установки на авто мы выставляем правильную регулировку света. Если оптика из США требует адаптации светового пучка под требования техосмотра, заранее предупредим и предложим решение.",
        },
      ],
    },
    cta: {
      title: "Пришла машина из США с битой фарой? Пришлите фото",
      subtitle:
        "Отправьте фото фары и модель авто в WhatsApp или Telegram — оценим, что можно спасти, и подскажем стоимость корпуса, стекла и работы.",
      backToAll: "← Вернуться ко всем услугам",
    },
  },

  ka: {
    slug: "us-import-rebuild",
    meta: {
      title:
        "ამერიკული მანქანის ფარების შეკეთება და გადაწყობა ბათუმში — 350 ₾-დან | ProLight Batumi",
      description:
        "აშშ-დან (Copart / IAAI) ჩამოყვანილი ავტომობილების ფარების გადაწყობა ახალ კორპუსში და მინის შეცვლა ბათუმში, ჯავახიშვილის ქ. 39. ორიგინალი ელექტრონიკის გადატანა, ნაწილების შეკვეთა (~1 კვირა), სამუშაო 350 ₾-დან 1 დღეში.",
      keywords: [
        "ამერიკული მანქანის ფარების შეკეთება ბათუმი",
        "ფარის მინის შეცვლა ბათუმი",
        "ფარის კორპუსის შეცვლა ბათუმი",
        "ფარების აღდგენა ავარიის შემდეგ ბათუმი",
        "Copart IAAI ფარების შეკეთება",
      ],
      ogTitle: "ამერიკული ავტოების ფარების გადაწყობა და მინის შეცვლა ბათუმში — 350 ₾-დან",
      ogDescription:
        "გადაგვაქვს ქარხნული ლინზები, ბლოკები და ელექტრონიკა ახალ კორპუსში. სამუშაო 1 დღეში, ჰერმეტულობის ტესტი ჰაერით, გარანტია 1 წელი.",
    },
    breadcrumbs: {
      home: "მთავარი",
      services: "სერვისები",
      current: "ფარის გადაწყობა და მინის შეცვლა (აშშ ავტო)",
    },
    hero: {
      badge: "ბათუმი · მიხეილ ჯავახიშვილის ქ. 39",
      title: "ამერიკული მანქანის ფარების შეკეთება და გადაწყობა ბათუმში —",
      titleAccent: "ახალი კორპუსი, სუფთა მინა და ორიგინალი ელექტრონიკა",
      subtitle:
        "ავტომობილი ჩამოვიდა Copart / IAAI-დან გატეხილი მინით ან კორპუსით? არ არის საჭირო ახალი ორიგინალი ფარის ყიდვა $1000+-ად. გადაგვაქვს მთელი ქარხნული შიგთავსი (ლინზები, ბლოკები, AFS, Matrix / Laser) ახალ კორპუსსა და მინაში, ვამოწმებთ ჰაერით და ვარეგულირებთ ტექინსპექტირებისთვის (PTI).",
      priceValue: "350 ₾-დან",
      priceLabel: "გადაწყობის / მინის შეცვლის სამუშაო",
      durationValue: "1 დღე*",
      durationLabel: "კორპუსისა და მინის არსებობისას",
      warrantyValue: "1 წელი",
      warrantyLabel: "გარანტია ნაკერის ჰერმეტულობაზე",
      whatsappPrefill:
        "გამარჯობა ვლადიმირ! აშშ-დან ჩამოყვანილ მანქანაზე მჭირდება ფარის გადაწყობა/მინის შეცვლა. გიგზავნით ფოტოს და მოდელს:",
      sliderTitle: "Mercedes-Benz CLS — მინის გამჭვირვალობის და ოპტიკის აღდგენა",
      sliderHint: "გაასრიალეთ ↔",
      beforeImage: "/images/cases/cls-lens-before.webp",
      afterImage: "/images/cases/cls-lens-after.webp",
    },
    causes: {
      eyebrow: "გულწრფელი მიდგომა",
      title: "რატომ ჯობს ახალ კორპუსში გადაწყობა ნატეხების წებებას",
      subtitle:
        "მცირე დარტყმის შემდეგ თანამედროვე ფარებში ელექტრონიკა და ლინზები ხშირად მთელია — ზიანდება მხოლოდ პლასტმასის კორპუსი და მინა.",
      items: [
        {
          tag: "ვიბრაცია და ტენი",
          title: "რატომ არ შეიძლება გატეხილი კორპუსის ნატეხებიდან აწყობა",
          body: "ავტომობილი მუდმივ ვიბრაციაშია. წებოთი აწყობილი კორპუსი მალე იხსნება, უშვებს წყალს და აზიანებს ძვირადღირებულ ბლოკებს.",
        },
        {
          tag: "ორიგინალის შენარჩუნება",
          title: "ყველა ქარხნული ფუნქცია და ადაპტივი ნარჩუნდება",
          body: "იაფი დუბლიკატისგან განსხვავებით, ახალ კორპუსში გადაწყობა ინარჩუნებს ორიგინალ ლინზებს, AFS-ს, ავტოკორექტორს და Matrix/Laser-ს.",
        },
        {
          tag: "ნაწილების მოხერხებული შეკვეთა",
          title: "შეგიკვეთავთ კორპუსს და მინას ან ვიმუშავებთ თქვენი ნაწილებით",
          body: "ვარჩევთ საუკეთესო ხარისხის კორპუსსა და მინას (მიწოდება ~1 კვირა), ან უპრობლემოდ ვაწყობთ თქვენს მიერ მოტანილი ნაწილებით.",
        },
      ],
    },
    steps: {
      eyebrow: "გადაწყობის ტექნოლოგია",
      title: "როგორ ხდება ფარის გადაწყობა ახალ კორპუსში",
      subtitle:
        "ვმუშაობთ როგორც კერძო მფლობელებთან, ისე ავტოსერვისებთან და იმპორტიორებთან ბათუმსა და ფოთში.",
      items: [
        {
          step: "01",
          title: "შეფასება ფოტოთი და ნაწილების შერჩევა",
          body: "გვიგზავნით დაზიანებული ფარის ფოტოს და მოდელს. გეტყვით ფასს და საჭიროების შემთხვევაში ვუკვეთავთ კორპუსსა და მინას (~1 კვირა).",
        },
        {
          step: "02",
          title: "დაზიანებული ფარის ფრთხილი დაშლა",
          body: "ვხსნით ფარს ადგილზე (ან ვიღებთ უკვე მოხსნილს), ფრთხილად ვშლით თერმოღუმელში და ვიღებთ მთელ შიგთავსს.",
        },
        {
          step: "03",
          title: "ელექტრონიკისა და ოპტიკის გადატანა",
          body: "ვამოწმებთ გაყვანილობას, ვწმენდთ ოპტიკას და ზუსტად გადაგვაქვს ყველა ორიგინალი მოდული ახალ კორპუსში.",
        },
        {
          step: "04",
          title: "ახალი მინის ჩასმა და ჰაერის ტესტი",
          body: "ვაწყობთ ახალ თერმოპლასტიკურ ჰერმეტიკზე და ვამოწმებთ ჰერმეტულობას ჰაერის წნევით და საპნიანი ხსნარით.",
        },
        {
          step: "05",
          title: "დაყენება და რეგულირება PTI-სთვის",
          body: "ვაყენებთ მანქანაზე, ვამოწმებთ შეცდომების არარსებობას და ვარეგულირებთ სინათლეს ტექინსპექტირებისთვის.",
        },
      ],
    },
    cases: {
      eyebrow: "რეალური ნამუშევრები ბათუმში",
      title: "მინისა და ოპტიკის აღდგენის მაგალითები «მდე / შემდეგ»",
      subtitle:
        "გაასრიალეთ სლაიდერი, რომ ნახოთ ფარების მდგომარეობა აღდგენამდე და შემდეგ.",
      items: [
        {
          id: "cls-lens-rebuild",
          car: "Mercedes-Benz CLS (W219) — მინისა და ოპტიკის აღდგენა",
          beforeImage: "/images/cases/cls-lens-before.webp",
          afterImage: "/images/cases/cls-lens-after.webp",
          problem: "ძლიერად დამღვრეული და გაყვითლებული მინები ამცირებდა სინათლეს.",
          solution: "მინის გამჭვირვალობის ღრმა აღდგენა და ოპტიკის შემოწმება.",
          result: "კრისტალურად სუფთა ფარები და გაზრდილი სიკაშკაშე.",
        },
        {
          id: "w212-lens-rebuild",
          car: "Mercedes-Benz E-Class (W212) — წინა ოპტიკის რესტავრაცია",
          beforeImage: "/images/cases/w212-before.webp",
          afterImage: "/images/cases/w212-after.webp",
          problem: "დამღვრეული მინა ფანტავდა სინათლის სხივს ღამის გზაზე.",
          solution: "მინის გამჭვირვალობის აღდგენა და ჰერმეტულობის შემოწმება.",
          result: "სუფთა, გამჭვირვალე პლასტმასი და ქარხნული ვიზუალი.",
        },
      ],
    },
    pricing: {
      eyebrow: "გამჭვირვალე ფასები",
      title: "რა ღირს მინის შეცვლა ან ფარის გადაწყობა",
      subtitle:
        "საბაზისო სამუშაო იწყება 350 ₾-დან (კორპუსის/მინის ღირებულების გარეშე). სამუშაოზე წინასწარ გადახდა არ არის საჭირო — მხოლოდ ნაწილების შეკვეთაზე.",
      basePrice: "350 ₾-დან",
      priceHint:
        "ფასი მითითებულია საბაზისო სამუშაოზე. საბოლოო თანხა დამოკიდებულია ფარის სირთულეზე და კორპუსის/მინის ფასზე.",
      includedTitle: "რა შედის სამუშაოში:",
      included: [
        "კორპუსის/მინის შერჩევა და შეკვეთა (ან თქვენი ნაწილებით მუშაობა)",
        "ადგილზე მოხსნა/დაყენება ან მოხსნილი ფარის მიღება",
        "ორიგინალი ლინზების, ბლოკების და AFS ელექტრონიკის გადატანა",
        "აწყობა თერმოღუმელში ახალ თერმოპლასტიკურ ჰერმეტიკზე",
        "ჰერმეტულობის სავალდებულო ტესტი ჰაერით და საპნიანი ხსნარით",
        "განათების რეგულირება PTI-სთვის და 1 წლიანი გარანტია",
      ],
      honestNote:
        "ვთანამშრომლობთ ავტოსერვისებთან და იმპორტიორებთან ბათუმსა და ფოთში. გადახდა ბარათით (POS), გადარიცხვით ან ნაღდით.",
    },
    faq: {
      eyebrow: "ხშირი კითხვები",
      title: "კითხვები ამერიკული მანქანების ფარების შეკეთებაზე",
      items: [
        {
          question: "რამდენ ხანში ჩამოდის ახალი კორპუსი ან მინა?",
          answer:
            "საშუალოდ მიწოდებას დაახლოებით 1 კვირა სჭირდება. ნაწილების ჩამოსვლის შემდეგ გადაწყობა 1 სამუშაო დღეში სრულდება.",
        },
        {
          question: "შეიძლება მოხსნილი ფარის მოტანა სხვა სერვისიდან?",
          answer:
            "დიახ, შეგიძლიათ მოიტანოთ მხოლოდ მოხსნილი ფარა — გადავაწყობთ, შევამოწმებთ ჰაერით და მზას დაგიბრუნებთ.",
        },
        {
          question: "ნარჩუნდება თუ არა AFS, Matrix ან Laser ფუნქციები?",
          answer:
            "დიახ — გადაგვაქვს მთელი თქვენი ორიგინალი ელექტრონიკა და მექანიზმები, ყველა ქარხნული ფუნქციის შენარჩუნებით.",
        },
        {
          question: "გაივლის თუ არა ამერიკული მანქანა ტექინსპექტირებას (PTI)?",
          answer:
            "დაყენების შემდეგ ვარეგულირებთ განათებას ტექინსპექტირების სტანდარტზე; საჭიროების შემთხვევაში წინასწარ გირჩევთ ოპტიმალურ გამოსავალს.",
        },
      ],
    },
    cta: {
      title: "ჩამოვიდა მანქანა აშშ-დან დაზიანებული ფარით? გამოგვიგზავნეთ ფოტო",
      subtitle:
        "მოგვწერეთ WhatsApp-ში ან Telegram-ში — შევაფასებთ რა გადარჩა და გეტყვით კორპუსის, მინის და სამუშაოს ზუსტ ფასს.",
      backToAll: "← ყველა სერვისზე დაბრუნება",
    },
  },

  en: {
    slug: "us-import-rebuild",
    meta: {
      title:
        "US-Import Headlight Rebuild & Lens Replacement in Batumi — From 350 ₾ | ProLight Batumi",
      description:
        "Headlight housing rebuild and lens replacement for US auction cars (Copart / IAAI) in Batumi at 39 Mikheil Javakhishvili St. Transfer OEM projectors, Matrix/Laser & AFS electronics into a new housing. Parts delivery ~1 week, labor from 350 ₾ in 1 day.",
      keywords: [
        "US car headlight rebuild Batumi",
        "Copart IAAI headlight repair Georgia",
        "headlight lens replacement Batumi",
        "headlight housing replacement Batumi",
        "accident damaged headlight repair Batumi",
        "Matrix LED headlight rebuild Georgia",
      ],
      ogTitle: "US-Import Headlight Rebuild & Glass Replacement in Batumi — From 350 ₾",
      ogDescription:
        "Transfer your intact OEM lenses, ballasts, and AFS/Matrix electronics into a brand-new housing & lens. 1-day labor, air-pressure leak test, PTI ready.",
    },
    breadcrumbs: {
      home: "Home",
      services: "Services",
      current: "US-Import Headlight Rebuild & Lens Replacement",
    },
    hero: {
      badge: "Batumi · 39 Mikheil Javakhishvili St",
      title: "US-Import Headlight Rebuild & Lens Replacement in Batumi —",
      titleAccent: "New Housing, Clear Lens & Original Electronics",
      subtitle:
        "Did your Copart or IAAI car arrive in Batumi/Poti with a cracked lens or broken headlight housing? Skip paying $1,000+ for a brand-new OEM assembly. We transfer your intact factory projectors, modules, AFS, and Matrix/Laser internals into a fresh housing & lens, pressure-test with air, and aim for Georgia's PTI inspection.",
      priceValue: "from 350 ₾",
      priceLabel: "rebuild / lens replacement labor",
      durationValue: "1 day*",
      durationLabel: "once housing & lens are ready",
      warrantyValue: "1 year",
      warrantyLabel: "seal watertightness warranty",
      whatsappPrefill:
        "Hi Vladimir! I need a headlight rebuild / lens replacement for a US-import car. Sending damage photos and model:",
      sliderTitle: "Mercedes-Benz CLS — Lens Clarity & Optics Restoration",
      sliderHint: "Drag slider ↔",
      beforeImage: "/images/cases/cls-lens-before.webp",
      afterImage: "/images/cases/cls-lens-after.webp",
    },
    causes: {
      eyebrow: "Honest Engineering",
      title: "Why a Fresh Housing Rebuild Beats Gluing Pieces or Buying Cheap Copies",
      subtitle:
        "In most light front-end auction impacts, the expensive internal optics and electronics survive — only the outer lens and plastic housing crack.",
      items: [
        {
          tag: "Vibration & Leaks",
          title: "Why Gluing a Shattered Housing 'Back Together' Fails",
          body: "Road vibrations and temperature swings quickly reopen glued seams. Moisture gets inside, corroding expensive OEM control modules and ballasts.",
        },
        {
          tag: "Keep True OEM Quality",
          title: "All Factory Adaptive & Matrix Functions Stay Working",
          body: "Unlike cheap aftermarket replica headlights that throw dashboard errors and produce poor beam patterns, transferring your OEM internals keeps AFS cornering, auto-leveling, and Matrix/Laser intact.",
        },
        {
          tag: "Flexible Parts Sourcing",
          title: "We Can Order the Housing/Lens or Use Your Parts",
          body: "We source the best available replacement housings and lenses (~1 week delivery; deposit only for parts), or gladly assemble parts you bring yourself with zero markup.",
        },
      ],
    },
    steps: {
      eyebrow: "Rebuild Process",
      title: "How We Rebuild a Damaged Headlight into a New Housing",
      subtitle:
        "Serving private owners, car importers, and body shops across Batumi and Poti.",
      items: [
        {
          step: "01",
          title: "Photo Assessment & Parts Sourcing",
          body: "Send damage photos and your car model/VIN. We assess what's intact, quote labor transparently, and order the replacement housing/lens (~1 week) if needed.",
        },
        {
          step: "02",
          title: "Safe Thermal-Oven Disassembly",
          body: "We remove the headlight on-site (or accept removed headlights from your body shop), open it cleanly in our thermal oven, and extract all intact modules and projectors.",
        },
        {
          step: "03",
          title: "OEM Internals & Electronics Transfer",
          body: "We inspect wiring, clean internal optics, and precisely transfer all factory projectors, AFS motors, and control modules into the new housing.",
        },
        {
          step: "04",
          title: "New Lens Sealing & Air-Pressure Test",
          body: "We seal the new lens with fresh automotive hot-melt sealant in the oven and verify 100% airtightness using pressurized air and soapy water.",
        },
        {
          step: "05",
          title: "Installation & PTI Beam Aiming",
          body: "We reinstall the headlight, verify zero dashboard errors across all modes, and align the beam for Georgia's PTI inspection.",
        },
      ],
    },
    cases: {
      eyebrow: "Real Work in Batumi",
      title: "Lens & Optics Restoration Before & After",
      subtitle:
        "Drag the slider to compare lens clarity and finished optics quality.",
      items: [
        {
          id: "cls-lens-rebuild",
          car: "Mercedes-Benz CLS (W219) — Lens & Optics Restoration",
          beforeImage: "/images/cases/cls-lens-before.webp",
          afterImage: "/images/cases/cls-lens-after.webp",
          problem:
            "Heavily hazy, yellowed lenses absorbed most of the light output and aged the car's front end.",
          solution:
            "Deep lens clarity restoration, internal optics inspection, and workshop polishing.",
          result:
            "Crystal-clear lenses, fresh OEM appearance, and noticeably brighter illumination.",
        },
        {
          id: "w212-lens-rebuild",
          car: "Mercedes-Benz E-Class (W212) — Front Optics Restoration",
          beforeImage: "/images/cases/w212-before.webp",
          afterImage: "/images/cases/w212-after.webp",
          problem:
            "Surface haze and oxidation scattered the beam pattern and reduced night visibility.",
          solution:
            "Complete lens restoration, optics cleaning, and watertightness verification.",
          result:
            "Sharp transparent polycarbonate and a clean, well-kept factory look.",
        },
      ],
    },
    pricing: {
      eyebrow: "Transparent Pricing",
      title: "How Much Does Lens Replacement or Housing Rebuild Cost?",
      subtitle:
        "Base labor for lens replacement and housing rebuild starts from 350 ₾ (excluding replacement housing/lens cost). No upfront prepayment for labor — deposit only for ordered parts.",
      basePrice: "from 350 ₾",
      priceHint:
        "Base labor rate. Final total depends on headlight complexity (standard / AFS / Matrix LED) and replacement housing or lens pricing.",
      includedTitle: "Included in the service:",
      included: [
        "Sourcing & ordering replacement housing/lens (or using yours at zero markup)",
        "On-site removal/installation or drop-off of already removed headlights",
        "Careful transfer of OEM projectors, ballasts, AFS & Matrix electronics",
        "Thermal-oven assembly with fresh automotive hot-melt sealant",
        "Mandatory air-pressure and soap-solution leak test",
        "PTI beam alignment and 1-year seal watertightness warranty",
      ],
      honestNote:
        "We also partner with importers, auto scouts, and body shops in Batumi & Poti (you can drop off removed headlights directly). Pay by card (POS), transfer, or cash.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "US-Import Headlight Rebuild Questions",
      items: [
        {
          question: "How long does it take to get a replacement housing or lens?",
          answer:
            "Delivery typically takes about 1 week. Once parts arrive in Batumi, the actual rebuild and leak test take 1 working day.",
        },
        {
          question: "Can I bring just the removed headlight while the car is at a body shop?",
          answer:
            "Yes — that's very common for US-import cars undergoing bodywork. Bring the removed headlight and parts; we'll rebuild it, pressure-test it with air, and return it ready to bolt on.",
        },
        {
          question: "Will AFS cornering, Matrix LED, or Laser functions keep working?",
          answer:
            "Yes — that's the main advantage of rebuilding into a new housing: we transfer all your original modules, actuators, and electronics without disabling anything.",
        },
        {
          question: "Will my US-import car pass Georgia's PTI inspection afterward?",
          answer:
            "Once installed, we align the beam to meet inspection standards. If your US-spec optics require beam adaptation for PTI, we'll advise you upfront.",
        },
      ],
    },
    cta: {
      title: "US Auction Car Arrived with a Damaged Headlight? Send a Photo",
      subtitle:
        "Message us damage photos and your car model on WhatsApp or Telegram — we'll tell you what can be saved and quote the housing, lens, and labor.",
      backToAll: "← Back to all services",
    },
  },
};
