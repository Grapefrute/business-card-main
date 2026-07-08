import { Building2, Phone, Mail, MapPin, Users, Wrench, Zap, CheckCircle2, Calendar, Award, Target, TrendingUp, Flame, Factory, Settings, FileSearch, Droplets, Gauge, ClipboardCheck } from 'lucide-react';
import { useState } from 'react';

// Номер хранится в base64, чтобы парсеры/боты не вытащили его регуляркой из
// разметки или JS-бандла. Реальная строка собирается только по клику пользователя.
const PHONE_B64 = 'Kzc5MjAwNTAwNDQ0';

function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, ''); // 79200500444
  return `+7 ${d.slice(1, 4)} ${d.slice(4, 7)} ${d.slice(7, 9)} ${d.slice(9, 11)}`;
}

function RevealPhone({ buttonClassName = '', linkClassName = '' }: { buttonClassName?: string; linkClassName?: string }) {
  const [phone, setPhone] = useState<string | null>(null);

  if (phone) {
    return (
      <a href={`tel:${phone}`} className={linkClassName}>
        {formatPhone(phone)}
      </a>
    );
  }

  return (
    <button type="button" onClick={() => setPhone(atob(PHONE_B64))} className={buttonClassName}>
      Показать телефон
    </button>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState(0);

  const projects = [
    {
      year: "2021-2022",
      title: "Свинокомплексы в Ардатовском и Сергачском районах",
      location: "Нижегородская область",
      description: "Устройство Силового электрооборудования и Электроосвещения, Автоматизация комплексная",
      client: "Russia Baltic Pork Invest AS (RBPI)",
      image: "https://images.unsplash.com/photo-1560700105-ef025fd710af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
    },
    {
      year: "2022",
      title: "Концертный зал на 426 мест и галерея",
      location: "г. Нижний Новгород, Пакгаузы",
      description: "Общестроительные и электромонтажные работы",
      client: "АНО «Центр 800»",
      image: "https://images.unsplash.com/photo-1560700105-7a3450fd2531?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
    },
    {
      year: "2021-2024",
      title: "Капитальный ремонт подмостового пространства моста Автозаводский ТТК",
      location: "г. Москва, ЮАО, Даниловский район",
      description: "Полный комплекс инженерных работ: электроснабжение, водоснабжение, вентиляция, автоматизация, системы безопасности",
      client: "Москва",
      image: "https://images.unsplash.com/photo-1768839724701-e7e777ce1b60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
    },
    {
      year: "2021-2024",
      title: "Электросталеплавильный комплекс полного цикла",
      location: "г. Выкса",
      description: "Электромонтажные работы",
      client: "Промышленный комплекс",
      image: "https://images.unsplash.com/photo-1622426385889-4fc93a72423a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
    },
    {
      year: "2023-2025",
      title: "Общеобразовательная школа на 800 мест",
      location: "г. Нижний Новгород",
      description: "Система вентиляции, наружное электроосвещение, пожарная сигнализация, охранная сигнализация, сети связи",
      client: "Образовательное учреждение",
      image: "https://images.unsplash.com/photo-1661660860311-dc26ed236d5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
    },
    {
      year: "2023-2024",
      title: "Троицкая линия метрополитена",
      location: "Станции метро «Новаторская» - «Бачуринская»",
      description: "Монтаж электрического освещения, силового электрооборудования, архитектурного освещения",
      client: "Московский метрополитен",
      image: "https://images.unsplash.com/photo-1768839722330-6e26bafdc88d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
    },
    {
      year: "2024",
      title: "Академия Дзюдо России",
      location: "Дивеево",
      description: "Электроснабжение, наружное электроосвещение, силовое электрооборудование",
      client: "Текущий объект",
      image: "https://images.unsplash.com/photo-1728808668131-76d40d112271?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
    },
    {
      year: "2024",
      title: "Агрокомплекс полного цикла по производству томатной пасты",
      location: "г. Астрахань",
      description: "Электромонтаж внешнего освещения, монтаж трансформаторных подстанций",
      client: "Агропромышленный комплекс",
      image: "https://images.unsplash.com/photo-1761695939621-846420b4d901?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
    }
  ];

  const services = [
    {
      title: "Комплексная поставка оборудования",
      description: "Вентиляционное и электросиловое оборудование",
      icon: <Wrench className="w-6 h-6" />
    },
    {
      title: "Монтаж оборудования",
      description: "Профессиональная установка любой сложности",
      icon: <Zap className="w-6 h-6" />
    },
    {
      title: "Пусконаладочные работы",
      description: "Комплексная настройка и запуск систем",
      icon: <CheckCircle2 className="w-6 h-6" />
    },
    {
      title: "Силовое электрооборудование",
      description: "Проектирование и монтаж силовых сетей",
      icon: <Zap className="w-6 h-6" />
    },
    {
      title: "Системы электроосвещения",
      description: "Внутреннее и наружное освещение",
      icon: <Zap className="w-6 h-6" />
    },
    {
      title: "Автоматизация и диспетчеризация",
      description: "Современные системы управления",
      icon: <Zap className="w-6 h-6" />
    },
    {
      title: "Системы пожарной безопасности",
      description: "Сигнализация и управление эвакуацией",
      icon: <CheckCircle2 className="w-6 h-6" />
    },
    {
      title: "Вентиляция и кондиционирование",
      description: "Системы климат-контроля",
      icon: <Wrench className="w-6 h-6" />
    }
  ];

  const stats = [
    { number: "110+", label: "Специалистов" },
    { number: "20+", label: "Лет опыта" },
    { number: "100+", label: "Проектов" },
    { number: "99%", label: "Довольных клиентов" }
  ];

  // Направление «Арсенал Тепло»: энергетика и теплоснабжение
  const energyCapabilities = [
    {
      title: "Обследование энергообъектов",
      description: "Обследование текущего состояния энергообъектов предприятий",
      icon: <FileSearch className="w-6 h-6" />
    },
    {
      title: "Технические задания и концепции",
      description: "Составление Технических заданий, концепции развития энергосистем предприятия",
      icon: <ClipboardCheck className="w-6 h-6" />
    },
    {
      title: "Проектирование энергоцентров",
      description: "Паровые и водогрейные котельные, генерирующие мощности на базе ГПУ",
      icon: <Factory className="w-6 h-6" />
    },
    {
      title: "Сети электроснабжения 0,4 / 10 кВ",
      description: "Строительство и реконструкция сетей, кабельные линии и подстанции",
      icon: <Zap className="w-6 h-6" />
    },
    {
      title: "Сети теплоснабжения",
      description: "Строительство и реконструкция сетей, водоподготовка и системы сбора конденсата",
      icon: <Flame className="w-6 h-6" />
    },
    {
      title: "Водоснабжение и пожаротушение",
      description: "Наружные сети водоснабжения, насосные станции пожаротушения",
      icon: <Droplets className="w-6 h-6" />
    },
    {
      title: "Строительство и ввод в эксплуатацию",
      description: "Проектирование, строительство и ввод в эксплуатацию энергоцентров и инженерных коммуникаций, монтаж технологического оборудования, пусконаладочные работы",
      icon: <Settings className="w-6 h-6" />
    },
    {
      title: "Инженерное сопровождение",
      description: "Сопровождение на всех этапах строительства, подготовка исполнительной документации (ИД) и отчётов о ПНР",
      icon: <Gauge className="w-6 h-6" />
    }
  ];

  const energyProjects = [
    {
      year: "2022",
      title: "Энергоцентр 4 МВт на базе ГПУ с системой утилизации тепла",
      location: "г. Клинцы, Брянская обл.",
      image: "/images/energy-center-gpu.jpg",
      works: [
        "Получено ТУ на параллельную работу энергоцентра с сетями 10 кВ",
        "Получены ТУ на газоснабжение",
        "Выполнено проектирование сетей и здания ТЭС со всеми инженерными сетями",
        "Проекты согласованы с «Газпром» и МРСК",
        "Выполнено строительство здания, прокладка и подключение наружных сетей газоснабжения, электроснабжения и теплоснабжения"
      ]
    },
    {
      year: "2021",
      title: "Реконструкция сетей электроснабжения 10 кВ с заменой ячеек",
      location: "Предприятие, подключение собственных генерирующих мощностей",
      image: "/images/switchgear-10kv.jpg",
      works: [
        "Получено ТУ на параллельную работу энергоцентра с сетями 10 кВ",
        "Разработано и согласовано ТЗ на реконструкцию",
        "Выполнено проектирование сетей ЭС 10 кВ, проект согласован с МРСК",
        "Выполнены СМР и ПНР нового оборудования"
      ]
    },
    {
      year: "2020–2021",
      title: "Реконструкция паровой котельной с заменой котла ДКВР с 6,3 до 10 т пара/час",
      location: "г. Шахунья, Нижегородская обл.",
      image: "/images/boiler-house.jpg",
      works: [
        "Разработано и согласовано ТЗ на реконструкцию",
        "Разработан проект реконструкции в рамках действующей котельной без остановки производства",
        "Получено разрешение на реконструкцию",
        "Проведены СМР в стеснённых условиях без отключения и остановки действующих рядом котлов и производства",
        "Реконструкция / замена системы АСУ котельной, установлено современное оборудование и системы безопасности",
        "Проведена пуско-наладка и испытание на максимальной производительности нового котла"
      ]
    },
    {
      year: "2021–2022",
      title: "Реконструкция ЦТП Автозаводского моста",
      location: "г. Москва",
      image: "/images/ctp-heat-exchangers.jpg",
      works: [
        "Проведён анализ проектных решений, предложены решения по оптимизации подключения потребителей к коллекторам",
        "Выполнен монтаж технологического оборудования без отключения суб-абонента (потребителя тепла)",
        "Выполнен монтаж новой системы управления (АСУ) на базе контроллеров PLC",
        "Проведена ПНР и запуск в эксплуатацию"
      ]
    },
    {
      year: "2018",
      title: "Реконструкция ЦТП — перевод в полностью автоматический режим",
      location: "г. Дзержинск, Нижегородская обл.",
      image: "/images/steam-boiler.jpg",
      works: [
        "Выполнены СМР согласно проекта: замена технологического оборудования",
        "Запуск в работу нового оборудования (теплообменников, насосов)",
        "Комплексные ПНР и тестирование систем управления (наладка режимов)",
        "Перевод ЦТП в работу без присутствия оператора"
      ]
    },
    {
      year: "2017",
      title: "Строительство системы отопления вторичным паром",
      location: "«Экоин» Лукойл, Нижегородская обл.",
      image: "/images/energy-center-building.jpg",
      works: [
        "Разработка Технического задания по использованию вторичного пара",
        "Разработка проекта системы отопления на основе парового конденсатора с современной системой управления и безопасности",
        "СМР технологического оборудования, насосов, системы АСУ",
        "ПНР и ввод в эксплуатацию"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Background */}
      <header className="relative min-h-[600px] flex flex-col items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1560700105-ef025fd710af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 to-blue-800/90"></div>
        </div>

        {/* Logo: stacked above the text below 1220px, top-left corner from 1220px up */}
        <img
          src="/images/logo-hero-v2.png"
          alt="ООО «Арсенал-Про»"
          className="relative z-20 h-40 sm:h-52 w-auto mx-auto mb-8 min-[1220px]:mb-0 min-[1220px]:absolute min-[1220px]:top-6 min-[1220px]:left-6 min-[1220px]:h-52"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-white text-center">
          <h1 className="text-5xl md:text-6xl mb-6 leading-tight">
            Инженерные решения<br />любой сложности
          </h1>

          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Профессиональный подход и нацеленность на долговременное партнёрство с Заказчиками
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a
              href="#contacts"
              className="bg-white text-blue-900 px-8 py-4 rounded-lg hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg"
            >
              Связаться с нами
            </a>
            <a
              href="#projects"
              className="bg-blue-800/50 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-blue-700/50 transition-all"
            >
              Наши проекты
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="text-4xl mb-2">{stat.number}</div>
                <div className="text-blue-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* About Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4 text-slate-800">О компании</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/images/energy-center-gpu.jpg"
                alt="Энергоцентр на базе ГПУ"
                className="rounded-2xl shadow-2xl mb-6"
              />
              <p className="text-slate-600 leading-relaxed">
                В организации трудятся специалисты различного профиля. Руководство компании
                и инженерный состав включает специалистов с богатым практическим опытом.
                Способность решать сложные инженерные и технические задачи позволяет нам
                успешно конкурировать на строительном рынке. Профессиональный подход
                и нацеленность на долговременное партнёрство с заказчиками — отличительная
                черта нашей компании.
              </p>
            </div>

            <div>
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
                <h3 className="text-2xl mb-6 text-blue-900 flex items-center gap-3">
                  <Award className="w-8 h-8 text-blue-600" />
                  Сильные стороны
                </h3>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                    <CheckCircle2 className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">Комплексная поставка вентиляционного и электросилового оборудования</span>
                  </li>
                  <li className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                    <CheckCircle2 className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">Более 110 специалистов различного профиля</span>
                  </li>
                  <li className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                    <CheckCircle2 className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">Способность решать сложные инженерные и технические задачи</span>
                  </li>
                  <li className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                    <CheckCircle2 className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">Богатый практический опыт руководства и инженерного состава</span>
                  </li>
                </ul>

                <div className="mt-8 pt-6 border-t border-slate-200">
                  <div className="flex items-start gap-3 text-slate-700">
                    <Users className="w-6 h-6 mt-1 text-blue-600 flex-shrink-0" />
                    <div>
                      <p className="mb-1"><strong>Директор:</strong> Архипов Михаил Юрьевич</p>
                      <p className="text-sm text-slate-500">ИНН/КПП: 5250069251/525001001</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Наши услуги</h2>
            <div className="w-24 h-1 bg-white/50 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all transform hover:scale-105 hover:shadow-2xl"
              >
                <div className="bg-blue-600 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="text-lg mb-2">{service.title}</h3>
                <p className="text-blue-100 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Energy Direction — Capabilities */}
      <section id="energy" className="py-20 px-6 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4 bg-orange-100 text-orange-700 px-5 py-2 rounded-full">
              <Flame className="w-5 h-5" />
              <span>Направление «Арсенал Тепло»</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-4 text-slate-800">Энергетика и теплоснабжение</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-orange-400 mx-auto mb-4"></div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Полный цикл работ по энергоцентрам, котельным и инженерным сетям предприятий — от обследования до пусконаладки и ввода в эксплуатацию
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {energyCapabilities.map((cap, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg border border-slate-100 hover:shadow-2xl transition-all transform hover:-translate-y-1"
              >
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  {cap.icon}
                </div>
                <h3 className="text-lg mb-2 text-slate-800">{cap.title}</h3>
                <p className="text-slate-600 text-sm">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Energy Direction — Detailed Projects */}
      <section className="py-20 px-6 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Реализованные энергопроекты</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-orange-400 mx-auto mb-4"></div>
            <p className="text-xl text-slate-300">Энергоцентры, котельные и ЦТП «под ключ»</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {energyProjects.map((project, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-orange-500/40 transition-all"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 bg-orange-600 px-3 py-1.5 rounded-full text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{project.year}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl mb-3 leading-tight">{project.title}</h3>
                  <div className="flex items-start gap-2 text-slate-300 mb-4">
                    <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-orange-400" />
                    <p className="text-sm">{project.location}</p>
                  </div>

                  <ul className="space-y-2">
                    {project.works.map((work, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-400" />
                        <span>{work}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4 text-slate-800">Наши проекты</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto mb-4"></div>
            <p className="text-xl text-slate-600">Более 100 успешно реализованных объектов</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 text-white/90 mb-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{project.year}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl mb-3 text-slate-800 leading-tight">{project.title}</h3>

                  <div className="flex items-start gap-2 text-slate-600 mb-3">
                    <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-blue-600" />
                    <p className="text-sm">{project.location}</p>
                  </div>

                  <p className="text-slate-600 text-sm mb-4 line-clamp-3">{project.description}</p>

                  <div className="pt-4 border-t border-slate-100">
                    <p className="text-sm text-slate-500">
                      <strong>Заказчик:</strong> {project.client}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacts" className="py-20 px-6 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 rounded-full filter blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Свяжитесь с нами</h2>
            <div className="w-24 h-1 bg-white/50 mx-auto mb-4"></div>
            <p className="text-xl text-blue-100">Мы всегда рады новым проектам и партнёрству</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 text-center hover:bg-white/20 transition-all transform hover:scale-105">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8" />
              </div>
              <p className="text-blue-200 text-sm mb-2">Телефон</p>
              <RevealPhone
                linkClassName="text-xl hover:text-blue-200 transition-colors"
                buttonClassName="text-xl text-blue-100 hover:text-white underline decoration-dotted underline-offset-4 transition-colors cursor-pointer"
              />
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 text-center hover:bg-white/20 transition-all transform hover:scale-105">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8" />
              </div>
              <p className="text-blue-200 text-sm mb-2">Email</p>
              <a href="mailto:arhi-pov@mail.ru" className="text-xl hover:text-blue-200 transition-colors break-all">
                arhi-pov@mail.ru
              </a>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 text-center hover:bg-white/20 transition-all transform hover:scale-105">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8" />
              </div>
              <p className="text-blue-200 text-sm mb-2">Адрес</p>
              <p className="text-lg leading-relaxed">
                607657, Нижегородская область,<br />
                г. Кстово, проезд Типографский, д. 15
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-8 text-center md:text-left">
            <div className="flex flex-col items-center md:items-start">
              <div className="mb-4">
                <img src="/images/logo-hero-v2.png" alt="ООО «Арсенал-Про»" className="h-40 md:h-32 w-auto" />
              </div>
              <p className="text-sm">
                Профессиональный подход и нацеленность на долговременное партнёрство с Заказчиками
              </p>
            </div>

            <div>
              <h4 className="text-white mb-4">Контакты</h4>
              <div className="space-y-2 text-sm">
                <RevealPhone
                  linkClassName="hover:text-white transition-colors"
                  buttonClassName="hover:text-white underline decoration-dotted underline-offset-4 transition-colors cursor-pointer"
                />
                <p>arhi-pov@mail.ru</p>
                <p>г. Кстово, Нижегородская область</p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center text-sm">
            <p>© 2024 ООО «Арсенал-Про». Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}