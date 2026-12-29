import type { Locale } from "@/config/site";
import type { ServicePageData } from "./types";

export const drlRepairPage: Record<Locale, ServicePageData> = {
  ru: {
    slug: "drl-repair",
    meta: {
      title:
        "Ремонт ДХО и «ангельских глазок» в Батуми — устранение желтизны за 1 день | ProLight Batumi",
      description:
        "Профессиональный ремонт дневных ходовых огней (ДХО) и «ангельских глазок» в Батуми на ул. Джавахишвили, 39. Восстановление пожелтевших и потухших световодов и LED-модулей BMW, Kia, Mercedes, Audi. Срок 1 день, гарантия 1 год на герметичность.",
      keywords: [
        "ремонт ДХО Батуми",
        "ремонт ходовых огней Батуми",
        "ремонт ангельских глазок Батуми",
        "пожелтели ангельские глазки BMW Батуми",
        "восстановление световодов фар Батуми",
        "потухли ДХО ремонт Батуми",
        "ремонт DRL Батуми",
      ],
      ogTitle: "Ремонт ДХО и «ангельских глазок» в Батуми — ровный белый свет за 1 день",
      ogDescription:
        "Убираем желтизну, провалы яркости и перегоревшие диоды ДХО без покупки новой дорогой фары. Термопечка, тест герметичности воздухом, гарантия 1 год.",
    },
    breadcrumbs: {
      home: "Главная",
      services: "Услуги",
      current: "Ремонт ДХО и «ангельских глазок»",
    },
    hero: {
      badge: "Батуми · ул. Михаила Джавахишвили, 39",
      title: "Ремонт ДХО и «ангельских глазок» в Батуми —",
      titleAccent: "ровный заводской белый свет без покупки новой фары",
      subtitle:
        "Пожелтели, потускнели или перестали гореть дневные ходовые огни? Восстанавливаем выгоревшие светодиодные модули и подгоревшие световоды на BMW, Kia, Hyundai, Mercedes, Audi и других авто. В разы дешевле замены оригинальной фары в сборе.",
      priceValue: "По оценке",
      priceLabel: "в разы дешевле новой фары",
      durationValue: "1 день",
      durationLabel: "снятие, ремонт и тест на месте",
      warrantyValue: "1 год",
      warrantyLabel: "гарантия на герметичность шва",
      whatsappPrefill:
        "Здравствуйте, Владимир! Нужен ремонт ДХО / «ангельских глазок». Присылаю фото фар и модель авто:",
      sliderTitle: "BMW X3 / X4 — восстановление пожелтевшего кольца ДХО",
      sliderHint: "Потяните ползунок ↔",
      beforeImage: "/images/cases/bmw-angel-before.webp",
      afterImage: "/images/cases/bmw-angel-after.webp",
    },
    causes: {
      eyebrow: "Почему это происходит",
      title: "Почему желтеют и тухнут ДХО и «ангельские глазки» — и как мы это лечим",
      subtitle:
        "Даже на свежих автомобилях ходовые огни работают постоянно при каждом запуске двигателя и со временем перегреваются.",
      items: [
        {
          tag: "Подгорание световода",
          title: "Торец оптоволоконного световода оплавляется и желтеет",
          body: "На BMW F/G-серии, Mercedes и Kia мощный светодиод греет край акрилового световода. Он темнеет, начинает пропускать свет с жёлтым оттенком, а яркость кольца или полосы резко падает.",
        },
        {
          tag: "Выгорание LED-модуля",
          title: "Перегорают светодиоды или деградирует драйвер ДХО",
          body: "Из-за перегрева или попавшей в фару влаги плата ДХО начинает моргать, светить тускло или гаснет полностью — на приборной панели при этом часто появляется ошибка по свету.",
        },
        {
          tag: "Экономия без потери качества",
          title: "Зачем переплачивать за новую фару, если оптика жива?",
          body: "Дилеры предлагают только замену всей фары в сборе за сотни и тысячи долларов. Мы восстанавливаем сам световод и LED-модуль — визуально и по оттенку фара снова как с завода.",
        },
      ],
    },
    steps: {
      eyebrow: "Технология восстановления",
      title: "Как проходит ремонт ДХО и «ангельских глазок»",
      subtitle:
        "Аккуратная работа со сложной LED-оптикой, без колхоза и без разницы по оттенку между левой и правой фарой.",
      items: [
        {
          step: "01",
          title: "Диагностика и снятие фар на месте",
          body: "Проверяем работу ДХО, оттенок свечения обеих фар и ошибки. Аккуратно снимаем бампер и фары прямо в мастерской.",
        },
        {
          step: "02",
          title: "Бережная разборка в термопечке",
          body: "Разогреваем фару в профессиональной термопечке и отделяем стекло без повреждений. Получаем чистый доступ к световодам и платам.",
        },
        {
          step: "03",
          title: "Восстановление световодов и LED-модулей",
          body: "Убираем подгоревший слой, полируем/восстанавливаем или меняем световод и устанавливаем исправный светодиодный модуль с точным подбором цветовой температуры.",
        },
        {
          step: "04",
          title: "Сборка на термоплавкий герметик и тест воздухом",
          body: "Закладываем свежий термоплавкий герметик, собираем фару в печке и проверяем герметичность воздухом с мыльным раствором.",
        },
        {
          step: "05",
          title: "Установка, проверка оттенка и выдача",
          body: "Ставим фары на авто, убеждаемся, что обе стороны светят одинаковым чистым белым светом и ошибок на приборке нет.",
        },
      ],
    },
    cases: {
      eyebrow: "Реальные работы в Батуми",
      title: "Примеры восстановления ДХО «До / После»",
      subtitle:
        "Потяните ползунок на фото, чтобы сравнить цвет и яркость ходовых огней до и после ремонта.",
      items: [
        {
          id: "bmw-angel-eyes",
          car: "BMW X3 / X4 (F-серия) — ремонт «ангельских глазок»",
          beforeImage: "/images/cases/bmw-angel-before.webp",
          afterImage: "/images/cases/bmw-angel-after.webp",
          problem:
            "Внутреннее кольцо ДХО выгорело, пожелтело и светило заметно тусклее соседнего.",
          solution:
            "Разборка, восстановление подгоревшего световода и светодиодного модуля кольца, герметизация.",
          result:
            "Оба кольца светят ровным заводским белым светом без разницы по оттенку и яркости.",
        },
        {
          id: "kia-drl",
          car: "Kia Rio X — восстановление светодиодной полосы ДХО",
          beforeImage: "/images/cases/kia-drl-before.webp",
          afterImage: "/images/cases/kia-drl-after.webp",
          problem:
            "Верхняя секция ходового огня потускнела и перестала равномерно просвечиваться по длине.",
          solution:
            "Разборка фары в печке, диагностика и восстановление LED-подсветки ДХО, тест герметичности.",
          result:
            "Равномерное яркое заводское свечение по всей длине световода.",
        },
      ],
    },
    pricing: {
      eyebrow: "Прозрачная стоимость",
      title: "Сколько стоит ремонт ДХО и «ангельских глазок»",
      subtitle:
        "Итоговая цена зависит от модели авто, конструкции фары и того, нужно ли только восстановить световод или менять LED-модуль. Предоплата за работу не берётся.",
      basePrice: "По диагностике",
      priceHint:
        "Базовая работа по разборке и сборке фары — от 350 ₾. Итоговая сумма зависит от состояния световода и LED-модуля — назовём точную цену по фото.",
      includedTitle: "Что входит в ремонт:",
      included: [
        "Снятие и установка бампера и фар на месте",
        "Бережная разборка в термопечке и чистка паза",
        "Восстановление подгоревшего световода и/или замена LED-модуля",
        "Выравнивание яркости и оттенка по заводскому белому свету",
        "Сборка на новый термоплавкий герметик и тест воздухом",
        "Гарантия 1 год на герметичность шва (для живого корпуса)",
      ],
      honestNote:
        "Оплата картой через POS-терминал, переводом или наличными после того, как вы сами оцените ровный белый свет на автомобиле.",
    },
    faq: {
      eyebrow: "Частые вопросы",
      title: "Вопросы по ремонту ДХО и «ангельских глазок»",
      items: [
        {
          question: "Будет ли отличаться цвет отремонтированного ДХО от второй фары?",
          answer:
            "Нет — мы подбираем и настраиваем светодиодные модули так, чтобы оттенок и яркость обеих фар совпадали и выглядели как с завода.",
        },
        {
          question: "Обязательно ли менять всю фару, если пожелтели «ангельские глазки» на BMW?",
          answer:
            "В большинстве случаев — нет. Если сам корпус и стекло живы, достаточно восстановить подгоревший торец световода и LED-модуль. Это в разы дешевле новой оригинальной фары.",
        },
        {
          question: "Сколько времени занимает ремонт ДХО?",
          answer:
            "Обычно 1 рабочий день (при наличии нужного модуля). Если требуется заказ специфической платы под редкую модель, предупреждаем о сроке заранее.",
        },
        {
          question: "Не начнёт ли фара потеть после разборки и ремонта ДХО?",
          answer:
            "Нет: сборка идёт в термопечке на новый термоплавкий герметик, после чего каждая фара обязательно проходит тест герметичности воздухом и мыльным раствором с гарантией 1 год на шов.",
        },
      ],
    },
    cta: {
      title: "Пожелтели или потухли ДХО? Пришлите фото — оценим за 10 минут",
      subtitle:
        "Сфотографируйте включённые ходовые огни и напишите модель авто в WhatsApp или Telegram. Подскажем точную стоимость и ближайший свободный день.",
      backToAll: "← Вернуться ко всем услугам",
    },
  },

  ka: {
    slug: "drl-repair",
    meta: {
      title:
        "დღის განათების (DRL) და «ანგელოზის თვალების» შეკეთება ბათუმში | ProLight Batumi",
      description:
        "პროფესიონალური დღის განათების (DRL) შეკეთება ბათუმში, მიხეილ ჯავახიშვილის ქ. 39. გაყვითლებული და ჩამქრალი სინათლის გამტარების და LED-მოდულების აღდგენა BMW, Kia, Mercedes, Audi-ზე. ვადა 1 დღე, გარანტია 1 წელი.",
      keywords: [
        "დღის განათების DRL შეკეთება ბათუმი",
        "გაყვითლებული ფარის აღდგენა ბათუმი",
        "BMW ანგელოზის თვალების შეკეთება ბათუმი",
        "ფარის LED მოდულის შეკეთება ბათუმი",
        "ფარების შეკეთება ბათუმი",
      ],
      ogTitle: "დღის განათების (DRL) შეკეთება ბათუმში — თეთრი ქარხნული სინათლე 1 დღეში",
      ogDescription:
        "ვაშორებთ სიყვითლეს და აღვადგენთ ჩამქრალ DRL-ს ახალი ძვირადღირებული ფარის ყიდვის გარეშე. თერმოღუმელი და ჰაერის ტესტი.",
    },
    breadcrumbs: {
      home: "მთავარი",
      services: "სერვისები",
      current: "დღის განათების (DRL) შეკეთება",
    },
    hero: {
      badge: "ბათუმი · მიხეილ ჯავახიშვილის ქ. 39",
      title: "დღის განათების (DRL) და «ანგელოზის თვალების» შეკეთება ბათუმში —",
      titleAccent: "სუფთა ქარხნული თეთრი განათება ახალი ფარის ყიდვის გარეშე",
      subtitle:
        "გაყვითლდა, ჩაქრა ან სუსტად ანათებს დღის განათება (DRL)? აღვადგენთ გადამწვარ LED-მოდულებს და დამწვარ სინათლის გამტარებს BMW, Kia, Hyundai, Mercedes, Audi და სხვა ავტომობილებზე. ბევრად იაფი, ვიდრე ახალი ორიგინალი ფარის შეცვლა.",
      priceValue: "დიაგნოსტიკით",
      priceLabel: "ბევრად იაფი ახალ ფარზე",
      durationValue: "1 დღე",
      durationLabel: "მოხსნა, შეკეთება და ტესტი ადგილზე",
      warrantyValue: "1 წელი",
      warrantyLabel: "გარანტია ნაკერის ჰერმეტულობაზე",
      whatsappPrefill:
        "გამარჯობა ვლადიმირ! მინდა დღის განათების (DRL) შეკეთების შეფასება. გიგზავნით ფოტოს და მანქანის მოდელს:",
      sliderTitle: "BMW X3 / X4 — გაყვითლებული DRL რგოლის აღდგენა",
      sliderHint: "გაასრიალეთ ↔",
      beforeImage: "/images/cases/bmw-angel-before.webp",
      afterImage: "/images/cases/bmw-angel-after.webp",
    },
    causes: {
      eyebrow: "რატომ ხდება ეს",
      title: "რატომ ყვითლდება და ქრება დღის განათება (DRL)",
      subtitle:
        "დღის განათება მუდმივად მუშაობს ძრავის ყოველი ჩართვისას და დროთა განმავლობაში გადახურებას განიცდის.",
      items: [
        {
          tag: "გამტარის გადაწვა",
          title: "სინათლის გამტარის კიდე იწვის და ყვითლდება",
          body: "BMW F/G სერიებზე, Mercedes-ზე და Kia-ზე მძლავრი დიოდი ათბობს აკრილის გამტარს. ის მუქდება, ყვითელ ელფერს იღებს და სიკაშკაშე მკვეთრად ეცემა.",
        },
        {
          tag: "LED მოდულის დაზიანება",
          title: "იწვება LED დიოდები ან დრაივერი",
          body: "გადახურების ან ტენიანობის გამო DRL პლატა იწყებს ციმციმს ან სრულად ქრება, პანელზე კი ჩნდება შეცდომა.",
        },
        {
          tag: "ეკონომია ხარისხის დაკარგვის გარეშე",
          title: "არ არის საჭირო ახალი ორიგინალი ფარის ყიდვა",
          body: "ჩვენ აღვადგენთ დაზიანებულ გამტარს და LED-მოდულს — ფარი ვიზუალურად და ფერით ისევ ქარხნულივით ანათებს.",
        },
      ],
    },
    steps: {
      eyebrow: "აღდგენის ტექნოლოგია",
      title: "როგორ ხდება DRL-ის შეკეთება ჩვენს სახელოსნოში",
      subtitle:
        "ფრთხილი მუშაობა თანამედროვე LED-ოპტიკასთან, ორივე ფარის ფერის სრული თანხვედრით.",
      items: [
        {
          step: "01",
          title: "დიაგნოსტიკა და მოხსნა ადგილზე",
          body: "ვამოწმებთ DRL-ის მუშაობას და ფერს. ბამპერსა და ფარებს ფრთხილად ვხსნით ადგილზე.",
        },
        {
          step: "02",
          title: "ფრთხილი დაშლა თერმოღუმელში",
          body: "ფარი თბება თერმოღუმელში და მინა იხსნება დაზიანების გარეშე, რაც გვაძლევს წვდომას გამტარებზე.",
        },
        {
          step: "03",
          title: "გამტარის და LED მოდულის აღდგენა",
          body: "ვაშორებთ დამწვარ ფენას, აღვადგენთ ან ვცვლით გამტარს და LED მოდულს ქარხნული თეთრი ტემპერატურით.",
        },
        {
          step: "04",
          title: "თერმოპლასტიკური ჰერმეტიკი და ჰაერის ტესტი",
          body: "ვაწყობთ ახალ ჰერმეტიკზე და ვამოწმებთ ჰერმეტულობას ჰაერის წნევით და საპნიანი ხსნარით.",
        },
        {
          step: "05",
          title: "დაყენება და შედეგის შემოწმება",
          body: "ვაყენებთ ფარებს მანქანაზე და ვრწმუნდებით, რომ ორივე მხარე თანაბარ თეთრ სინათლეს იძლევა.",
        },
      ],
    },
    cases: {
      eyebrow: "რეალური ნამუშევრები ბათუმში",
      title: "DRL-ის აღდგენის მაგალითები «მდე / შემდეგ»",
      subtitle:
        "გაასრიალეთ სლაიდერი, რომ ნახოთ დღის განათების ფერი და სიკაშკაშე შეკეთებამდე და შემდეგ.",
      items: [
        {
          id: "bmw-angel-eyes",
          car: "BMW X3 / X4 (F-სერია) — «ანგელოზის თვალების» შეკეთება",
          beforeImage: "/images/cases/bmw-angel-before.webp",
          afterImage: "/images/cases/bmw-angel-after.webp",
          problem: "შიდა DRL რგოლი გაყვითლდა და მეზობელზე სუსტად ანათებდა.",
          solution: "დაშლა, სინათლის გამტარისა და LED მოდულის აღდგენა, ჰერმეტიზაცია.",
          result: "ორივე რგოლი თანაბარი ქარხნული თეთრი სინათლით ანათებს.",
        },
        {
          id: "kia-drl",
          car: "Kia Rio X — LED DRL ზოლის აღდგენა",
          beforeImage: "/images/cases/kia-drl-before.webp",
          afterImage: "/images/cases/kia-drl-after.webp",
          problem: "დღის განათების ზედა სექცია ჩაქრა და აღარ ანათებდა თანაბრად.",
          solution: "ფარის დაშლა, LED განათების აღდგენა და ჰერმეტულობის ტესტი.",
          result: "თანაბარი კაშკაშა ქარხნული განათება მთელ სიგრძეზე.",
        },
      ],
    },
    pricing: {
      eyebrow: "გამჭვირვალე ფასები",
      title: "რა ღირს დღის განათების (DRL) შეკეთება",
      subtitle:
        "ფასი დამოკიდებულია მანქანის მოდელზე და გამტარის/LED-მოდულის მდგომარეობაზე. სამუშაოზე წინასწარი გადახდა არ არის საჭირო.",
      basePrice: "დიაგნოსტიკით",
      priceHint:
        "ფარის საბაზისო დაშლა-აწყობა — 350 ₾-დან. ზუსტ ფასს გეტყვით ფოტოს ნახვის შემდეგ.",
      includedTitle: "რა შედის შეკეთებაში:",
      included: [
        "ბამპერისა და ფარების მოხსნა/დაყენება ადგილზე",
        "ფრთხილი დაშლა თერმოღუმელში და წმენდა",
        "სინათლის გამტარის აღდგენა და/ან LED მოდულის შეცვლა",
        "ორივე ფარის ფერისა და სიკაშკაშის გასწორება",
        "აწყობა თერმოპლასტიკურ ჰერმეტიკზე და ჰაერის ტესტი",
        "1 წლიანი გარანტია ნაკერის ჰერმეტულობაზე",
      ],
      honestNote:
        "გადახდა ბარათით (POS-ტერმინალი), გადარიცხვით ან ნაღდით შედეგის ნახვის შემდეგ.",
    },
    faq: {
      eyebrow: "ხშირი კითხვები",
      title: "კითხვები DRL-ის შეკეთებაზე",
      items: [
        {
          question: "განსხვავდება თუ არა შეკეთებული DRL-ის ფერი მეორე ფარისგან?",
          answer:
            "არა — ვარჩევთ LED მოდულებს ისე, რომ ორივე ფარის ფერი და სიკაშკაშე სრულად ემთხვეოდეს ქარხნულს.",
        },
        {
          question: "აუცილებელია თუ არა მთელი ფარის შეცვლა BMW-ზე სიყვითლის დროს?",
          answer:
            "უმეტეს შემთხვევაში არა — საკმარისია გამტარისა და LED მოდულის აღდგენა, რაც ბევრად იაფია ახალ ფარზე.",
        },
        {
          question: "რამდენი დრო სჭირდება DRL-ის შეკეთებას?",
          answer:
            "სტანდარტულად 1 სამუშაო დღე (მოდულის არსებობის შემთხვევაში).",
        },
        {
          question: "დაიორთქლება თუ არა ფარი შეკეთების შემდეგ?",
          answer:
            "არა — აწყობა ხდება ახალ თერმოპლასტიკურ ჰერმეტიკზე და ყოველი ფარი მოწმდება ჰაერის წნევით (გარანტია 1 წელი).",
        },
      ],
    },
    cta: {
      title: "გაყვითლდა ან ჩაქრა DRL? გამოგვიგზავნეთ ფოტო — შევაფასებთ 10 წუთში",
      subtitle:
        "გადაუღეთ ფოტო ჩართულ დღის განათებას და მოგვწერეთ მოდელი WhatsApp-ში ან Telegram-ში.",
      backToAll: "← ყველა სერვისზე დაბრუნება",
    },
  },

  en: {
    slug: "drl-repair",
    meta: {
      title:
        "DRL & Angel Eyes Repair in Batumi — Fix Yellowed or Dead Daytime Running Lights | ProLight Batumi",
      description:
        "Professional daytime running light (DRL) and BMW angel eyes repair in Batumi at 39 Mikheil Javakhishvili St. Restore burned light guides and LED modules on BMW, Kia, Mercedes, Audi in 1 day. 1-year seal warranty.",
      keywords: [
        "DRL repair Batumi",
        "daytime running lights repair Batumi",
        "BMW angel eyes yellow fix Batumi",
        "headlight LED tube restoration Georgia",
        "dead DRL fix Batumi",
        "headlight repair Batumi",
      ],
      ogTitle: "DRL & Angel Eyes Repair in Batumi — Crisp OEM White Light in 1 Day",
      ogDescription:
        "Eliminate yellowing, dim rings, and dead DRL strips without buying a pricey new headlight assembly. Thermal oven, air-pressure leak test, 1-year warranty.",
    },
    breadcrumbs: {
      home: "Home",
      services: "Services",
      current: "DRL & Angel Eyes Repair",
    },
    hero: {
      badge: "Batumi · 39 Mikheil Javakhishvili St",
      title: "DRL & Angel Eyes Repair in Batumi —",
      titleAccent: "Even OEM White Light Without Buying a New Headlight",
      subtitle:
        "Yellowed, dim, or dead daytime running lights? We restore burned acrylic light guides and failed LED modules on BMW, Kia, Hyundai, Mercedes, Audi, and more — at a fraction of the cost of a new OEM headlight assembly.",
      priceValue: "By quote",
      priceLabel: "far cheaper than a new headlight",
      durationValue: "1 day",
      durationLabel: "removal, repair & leak test on-site",
      warrantyValue: "1 year",
      warrantyLabel: "seal watertightness warranty",
      whatsappPrefill:
        "Hi Vladimir! I need DRL / angel eyes repair. Sending photos of my headlights and car model:",
      sliderTitle: "BMW X3 / X4 — Yellowed Angel Eye Ring Restoration",
      sliderHint: "Drag slider ↔",
      beforeImage: "/images/cases/bmw-angel-before.webp",
      afterImage: "/images/cases/bmw-angel-after.webp",
    },
    causes: {
      eyebrow: "Why It Happens",
      title: "Why DRL Strips & Angel Eyes Turn Yellow or Die — and How We Fix Them",
      subtitle:
        "Daytime running lights run continuously whenever the engine is on, generating concentrated heat at the LED entry point.",
      items: [
        {
          tag: "Burned Light Guide",
          title: "The Acrylic Fiber-Optic Tube Scorches and Turns Yellow",
          body: "On BMW F/G-series, Mercedes, and Kia headlights, heat from the LED chip scorches the tip of the acrylic tube. The ring turns amber/yellow and loses brightness.",
        },
        {
          tag: "Failed LED Module",
          title: "LED Chips Burn Out or the DRL Driver Fails",
          body: "Heat or moisture inside the headlight causes the DRL board to flicker, dim, or die completely — often triggering a dashboard lighting warning.",
        },
        {
          tag: "Smart Alternative",
          title: "No Need to Replace a $1,000+ OEM Headlight",
          body: "Dealers only sell complete headlight assemblies. We restore the light guide and LED module directly so your optics look factory-fresh again.",
        },
      ],
    },
    steps: {
      eyebrow: "Restoration Process",
      title: "How We Repair DRLs & Angel Eyes in Our Workshop",
      subtitle:
        "Precision LED optics work ensuring exact color-temperature match between left and right headlights.",
      items: [
        {
          step: "01",
          title: "Diagnostics & On-Site Removal",
          body: "We inspect DRL brightness, color tint on both sides, and error codes, then carefully remove the bumper and headlights on-site.",
        },
        {
          step: "02",
          title: "Thermal-Oven Opening",
          body: "The headlight is heated evenly in a dedicated oven to separate the lens cleanly and access internal light guides and boards.",
        },
        {
          step: "03",
          title: "Light Guide & LED Module Restoration",
          body: "We remove scorched material, polish/restore or replace the light guide, and fit a matched OEM-white LED module.",
        },
        {
          step: "04",
          title: "Hot-Melt Resealing & Air-Pressure Test",
          body: "We reseal with fresh automotive hot-melt sealant and verify watertightness with pressurized air and soapy water.",
        },
        {
          step: "05",
          title: "Reinstallation & Color-Match Check",
          body: "We reinstall the headlights and verify identical bright white output on both sides with zero dashboard errors.",
        },
      ],
    },
    cases: {
      eyebrow: "Real Work in Batumi",
      title: "DRL & Angel Eyes Before & After",
      subtitle:
        "Drag the slider to compare DRL color and brightness before and after repair.",
      items: [
        {
          id: "bmw-angel-eyes",
          car: "BMW X3 / X4 (F-Series) — Angel Eyes Restoration",
          beforeImage: "/images/cases/bmw-angel-before.webp",
          afterImage: "/images/cases/bmw-angel-after.webp",
          problem:
            "Inner DRL ring burned, turned yellow, and looked noticeably dimmer than the outer ring.",
          solution:
            "Disassembly, burned light-guide and LED module restoration, full hot-melt resealing.",
          result:
            "Both rings glow with crisp, even OEM white light with zero tint difference.",
        },
        {
          id: "kia-drl",
          car: "Kia Rio X — LED DRL Strip Restoration",
          beforeImage: "/images/cases/kia-drl-before.webp",
          afterImage: "/images/cases/kia-drl-after.webp",
          problem:
            "Upper daytime running light section dimmed and failed to illuminate evenly.",
          solution:
            "Thermal-oven opening, LED DRL circuit restoration, and air-pressure leak test.",
          result:
            "Uniform, bright factory illumination along the entire light guide.",
        },
      ],
    },
    pricing: {
      eyebrow: "Transparent Pricing",
      title: "How Much Does DRL & Angel Eyes Repair Cost?",
      subtitle:
        "Final pricing depends on your vehicle model, headlight design, and whether only the light guide or also the LED module needs replacement. No upfront labor prepayment.",
      basePrice: "By diagnosis",
      priceHint:
        "Base headlight disassembly & resealing starts from 350 ₾. Send a photo for an exact quote based on your car model.",
      includedTitle: "Included in the repair:",
      included: [
        "On-site bumper and headlight removal & reinstallation",
        "Safe thermal-oven opening and channel cleaning",
        "Burned light-guide restoration and/or LED module replacement",
        "Color-temperature and brightness matching to OEM white",
        "Automotive hot-melt resealing & air-pressure leak test",
        "1-year seal watertightness warranty (on intact housings)",
      ],
      honestNote:
        "Pay by card (POS terminal), bank transfer, or cash only after inspecting the finished even white light on your car.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "DRL & Angel Eyes Repair Questions",
      items: [
        {
          question: "Will the repaired DRL color match the other headlight?",
          answer:
            "Yes — we match LED module color temperature and brightness carefully so both headlights look uniform and factory-original.",
        },
        {
          question: "Do I have to replace the whole BMW headlight when angel eyes turn yellow?",
          answer:
            "In most cases, no. If the housing and lens are intact, restoring the scorched light-guide tip and LED module solves it for a fraction of a new headlight's cost.",
        },
        {
          question: "How long does DRL repair take?",
          answer:
            "Typically 1 working day when components are on hand. If a specialized board must be ordered for a rare model, we let you know the lead time upfront.",
        },
        {
          question: "Will the headlight fog up after being opened for DRL repair?",
          answer:
            "No — we reseal in a thermal oven with fresh automotive hot-melt sealant and pressure-test every headlight with air and soapy water, backed by a 1-year seal warranty.",
        },
      ],
    },
    cta: {
      title: "Yellowed or Dead DRLs? Send a Photo for a 10-Minute Quote",
      subtitle:
        "Snap a photo with your daytime running lights turned on and send your car model via WhatsApp or Telegram.",
      backToAll: "← Back to all services",
    },
  },
};
