const hubs = [
  {
    icon: TrainIcon,
    title: "ЖД вокзал",
    text: "Расписание поездов, билеты, услуги и контакты",
    href: "#railway",
  },
  {
    icon: PlaneIcon,
    title: "Аэропорт",
    text: "Статус рейсов, маршруты и трансфер по городу",
    href: "#airport",
    id: "airport",
  },
  {
    icon: ShipIcon,
    title: "Морвокзал",
    text: "Паромы, круизный терминал и городские маршруты",
    href: "#sea-port",
    id: "sea-port",
  },
  {
    icon: BusIcon,
    title: "Автовокзал",
    text: "Автобусы, направления, билеты и справочная",
    href: "#bus-station",
    id: "bus-station",
  },
];

const benefits = [
  {
    icon: ClockIcon,
    title: "Актуальные расписания",
    text: "Быстрый доступ к отправлениям, прибытию и изменениям маршрутов",
  },
  {
    icon: InfoIcon,
    title: "Проверенные данные",
    text: "Собираем справочную информацию вокруг официальных источников",
  },
  {
    icon: PinIcon,
    title: "Удобные маршруты",
    text: "Помогаем сориентироваться между вокзалами и районами Одессы",
  },
  {
    icon: HeadsetIcon,
    title: "Справка и контакты",
    text: "Нужные телефоны, адреса и сервисы рядом с пассажиром",
  },
];

const scheduleLinks = [
  "Поезда дальнего следования",
  "Пригородные электрички",
  "Автобусы из Одессы",
  "Авиарейсы и трансфер",
];

const services = [
  "Кассы и покупка билетов",
  "Возврат билетов",
  "Камеры хранения",
  "Залы ожидания",
  "Багаж и грузовые услуги",
  "Как добраться до вокзала",
];

export default function Home() {
  return (
    <main className="site-shell">
      <header className="topbar" aria-label="Служебная панель">
        <div className="container topbar__inner">
          <span className="topbar__location">
            <PinIcon />
            Одесса, Украина
          </span>
          <span className="topbar__message">
            Актуальная информация и расписания транспорта Одессы
          </span>
          <nav className="language-switcher" aria-label="Выбор языка">
            <a href="#uk">Українська</a>
            <a className="is-active" href="#ru" aria-current="true">
              Русский
            </a>
            <a href="#en">English</a>
          </nav>
        </div>
      </header>

      <nav className="mainnav" aria-label="Основная навигация">
        <div className="container mainnav__inner">
          <a className="brand" href="#" aria-label="Vokzal Odessa">
            <span className="brand__mark" aria-hidden="true">
              <BuildingIcon />
            </span>
            <span className="brand__name">
              <strong>Vokzal</strong>
              <strong>Odessa</strong>
            </span>
            <span className="brand__tagline">Ваш путеводитель по Одессе</span>
          </a>

          <div className="mainnav__links">
            <a className="is-active" href="#railway">
              <TrainIcon />
              ЖД вокзал
            </a>
            <a href="#airport">
              <PlaneIcon />
              Аэропорт
            </a>
            <a href="#sea-port">
              <ShipIcon />
              Морвокзал
            </a>
            <a href="#bus-station">
              <BusIcon />
              Автовокзал
            </a>
          </div>

          <a className="search-link" href="#search">
            <SearchIcon />
            Поиск
          </a>
        </div>
      </nav>

      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <p className="eyebrow">Транспортный портал Одессы</p>
            <h1>Все дороги ведут в Одессу</h1>
            <p className="hero__lead">
              Расписания, справочная информация, маршруты и полезные советы для
              поездки через главные транспортные узлы города.
            </p>

            <form className="hero-search" id="search" role="search">
              <label htmlFor="site-search">Поиск по сайту</label>
              <SearchIcon />
              <input
                id="site-search"
                name="q"
                type="search"
                placeholder="Поиск расписаний, маршрутов, вокзалов и услуг"
              />
              <button type="submit">Найти</button>
            </form>

            <div className="hero__quicklinks" aria-label="Популярные разделы">
              <a href="#schedule">Расписания</a>
              <a href="#tickets">Билеты</a>
              <a href="#map">Карта вокзала</a>
              <a href="#contacts">Контакты</a>
            </div>
          </div>

          <div className="hero__visual" aria-hidden="true">
            <div className="hero__sun" />
            <div className="hero__station">
              <span className="hero__arch hero__arch--one" />
              <span className="hero__arch hero__arch--two" />
              <span className="hero__arch hero__arch--three" />
              <span className="hero__dome" />
              <span className="hero__roof" />
              <span className="hero__base" />
            </div>
          </div>
        </div>
      </section>

      <section className="hub-strip" id="map" aria-label="Транспортные узлы">
        <div className="container hub-grid">
          {hubs.map((hub) => {
            const Icon = hub.icon;

            return (
              <a
                className="hub-card"
                href={hub.href}
                id={hub.id}
                key={hub.title}
              >
                <span className="hub-card__icon">
                  <Icon />
                </span>
                <span className="hub-card__body">
                  <strong>{hub.title}</strong>
                  <span>{hub.text}</span>
                </span>
                <ArrowIcon />
              </a>
            );
          })}
        </div>
      </section>

      <section className="benefit-band" aria-label="Преимущества">
        <div className="container benefit-grid">
          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <article className="benefit" key={item.title}>
                <span className="benefit__icon">
                  <Icon />
                </span>
                <div>
                  <h2>{item.title}</h2>
                  <p>{item.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="content-band" id="schedule">
        <div className="container content-grid">
          <div className="section-heading">
            <p className="eyebrow">Расписания</p>
            <h2>Быстрый доступ к главным направлениям</h2>
          </div>

          <div className="tool-list">
            {scheduleLinks.map((item) => (
              <a href="#schedule" key={item}>
                <span>{item}</span>
                <ArrowIcon />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="split-band" id="railway">
        <div className="container split-grid">
          <div>
            <p className="eyebrow">Одесса-Главная</p>
            <h2>Вокзал как отправная точка города</h2>
            <p>
              Новый портал строится вокруг практических пассажирских задач:
              расписаний, билетов, справочной информации, сервисов на вокзале и
              понятных маршрутов между транспортными узлами.
            </p>
          </div>

          <div className="service-grid" id="services">
            {services.map((item) => (
              <a href="#services" key={item}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="guide-band" id="transfers">
        <div className="container guide-grid">
          <article>
            <p className="eyebrow">Маршруты</p>
            <h2>Пересадки между вокзалом, аэропортом, портом и автостанциями</h2>
            <p>
              Следующий слой сайта станет городским помощником для приезда:
              какие узлы рядом, как доехать, где купить билет и куда обратиться
              за справкой.
            </p>
          </article>
          <a className="guide-action" href="#transfers">
            Открыть маршруты
            <ArrowIcon />
          </a>
        </div>
      </section>

      <footer className="footer" id="contacts">
        <div className="container footer__inner">
          <a className="footer__brand" href="#">
            Vokzal Odessa
          </a>
          <div className="footer__links">
            <a href="#schedule">Расписания</a>
            <a href="#services">Услуги</a>
            <a href="#transfers">Маршруты</a>
            <a href="#contacts">Контакты</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function BuildingIcon() {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="Здание вокзала">
      <path d="M6 41h36M10 41V19l14-9 14 9v22M16 41V23h16v18M21 41V29h6v12M14 17V11h4v3M30 14v-3h4v6M9 25h30" />
    </svg>
  );
}

function TrainIcon() {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="Поезд">
      <path d="M16 6h16c4 0 7 3 7 7v16c0 4-3 7-7 7H16c-4 0-7-3-7-7V13c0-4 3-7 7-7Z" />
      <path d="M15 16h18M15 25h18M17 36l-4 6M31 36l4 6M17 12h14M18 31h.1M30 31h.1" />
    </svg>
  );
}

function PlaneIcon() {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="Самолет">
      <path d="M5 28 43 9l-9 30-9-12-12 8 5-13L5 28Z" />
      <path d="m25 27 18-18" />
    </svg>
  );
}

function ShipIcon() {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="Корабль">
      <path d="M10 28h28l-4 10H14l-4-10Z" />
      <path d="M17 28V15h14v13M21 15V8h6v7M7 38c3 2 6 2 9 0s6-2 9 0 6 2 9 0 5-2 7-1" />
    </svg>
  );
}

function BusIcon() {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="Автобус">
      <path d="M12 8h24c3 0 5 2 5 5v19c0 3-2 5-5 5H12c-3 0-5-2-5-5V13c0-3 2-5 5-5Z" />
      <path d="M11 19h30M14 37v5M34 37v5M15 31h.1M33 31h.1" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label="Поиск">
      <path d="m21 21-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label="Перейти">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="Время">
      <path d="M24 42a18 18 0 1 0 0-36 18 18 0 0 0 0 36Z" />
      <path d="M24 14v11l7 4" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="Информация">
      <path d="M24 42a18 18 0 1 0 0-36 18 18 0 0 0 0 36Z" />
      <path d="M24 22v11M24 15h.1" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="Местоположение">
      <path d="M24 43s14-13 14-25a14 14 0 0 0-28 0c0 12 14 25 14 25Z" />
      <path d="M24 23a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" />
    </svg>
  );
}

function HeadsetIcon() {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="Поддержка">
      <path d="M10 29v-5a14 14 0 0 1 28 0v5M10 29h7v10h-5c-1 0-2-1-2-2v-8ZM38 29h-7v10h5c1 0 2-1 2-2v-8ZM31 39c0 3-3 5-7 5h-4" />
    </svg>
  );
}
