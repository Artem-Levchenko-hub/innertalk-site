export const brand = {
  name: 'Innertalk',
  nameFull: 'Innertalk Studio',
  city: 'Moscow',
  coords: '55.751244° N / 37.618423° E',
  timezone: 'MSK, UTC+3',
  est: 'EST. 2021',
  email: 'studio@innertalk.ru',
  availability: 'Принимаем 2 новых проекта до Q3 2026',
} as const;

export const home = {
  hero: {
    eyebrow: `${brand.nameFull.toUpperCase()} / ${brand.city.toUpperCase()} / ${brand.est}`,
    title1: 'Звучим тише.',
    title2: 'Работаем точнее.',
    sub: 'Студия полного цикла — дизайн, разработка и бренд. Делаем продукты, по которым слышно, что они живые.',
    cta: 'Обсудить проект',
    ctaGhost: 'Смотреть работы',
  },
  manifesto: {
    eyebrow: '01 / МАНИФЕСТ',
    lines: [
      'Мы не делаем шум.',
      'Мы убираем его.',
      'Остаётся — продукт, который слышно.',
    ],
  },
  services: {
    eyebrow: '02 / ДИСЦИПЛИНЫ',
    title: 'Шесть направлений.',
    titleAccent: 'Один процесс.',
    cta: 'Все услуги',
  },
  works: {
    eyebrow: '03 / ИЗБРАННЫЕ ПРОЕКТЫ',
    title: 'Работы,',
    titleAccent: 'которые живут.',
    cta: 'Все работы',
  },
  stats: {
    eyebrow: '04 / СТУДИЯ В ЧИСЛАХ',
    items: [
      { k: '12', v: 'проектов в год' },
      { k: '4', v: 'человека в студии' },
      { k: '8', v: 'лет практики' },
      { k: '1', v: 'редакция в Москве' },
    ],
  },
  cta: {
    eyebrow: '05 / НАЧАТЬ',
    title1: 'Есть проект?',
    title2: 'Обсудим за 30 минут.',
    button: 'Обсудить проект',
  },
};

export const services = {
  eyebrow: 'УСЛУГИ',
  title: 'Дисциплины.',
  sub: 'Шесть направлений. Один процесс. От задачи клиента до запуска и развития продукта.',
  process: {
    eyebrow: '02 / ПРОЦЕСС',
    title: 'От брифа до запуска —',
    titleAccent: 'прозрачно.',
    steps: [
      { n: '01', title: 'Бриф', body: 'Слушаем задачу, фиксируем KPI, определяем границы проекта.' },
      { n: '02', title: 'Исследование', body: 'Анализ аудитории, рынка и конкурентов. Выводы, а не отчёты.' },
      { n: '03', title: 'Дизайн', body: 'Прототипы, визуальный язык, UI-система. Проверяем на живых людях.' },
      { n: '04', title: 'Разработка', body: 'Next.js, TypeScript, современный стек. Надёжно и быстро.' },
      { n: '05', title: 'Запуск', body: 'Деплой, наблюдение, итерации. Продукт живёт и развивается.' },
    ],
  },
};

export const worksIndex = {
  eyebrow: 'РАБОТЫ',
  title: 'Работы. Избранное.',
  sub: 'Сортировка по времени. Фильтр по дисциплине.',
  empty: 'Работы скоро появятся.',
  filterAll: 'ВСЕ',
};

export const about = {
  eyebrow: 'СТУДИЯ',
  title1: 'Четыре человека.',
  title2: 'Один голос.',
  sub: 'Небольшая редакция. Большой диапазон задач. Делаем, как для себя.',
  values: {
    eyebrow: '01 / ПРИНЦИПЫ',
    items: [
      {
        n: '01',
        title: 'Говорим прямо.',
        body: 'Если что-то не работает — скажем первыми. Без красивых слов и прокрастинации.',
      },
      {
        n: '02',
        title: 'Меряем результатом.',
        body: 'Запуск важнее презентаций. Продукт в проде важнее деливерабла.',
      },
      {
        n: '03',
        title: 'Слушаем клиента.',
        body: 'Ваш бизнес знает то, что мы не знаем. Наша работа — перевести это в форму.',
      },
      {
        n: '04',
        title: 'Отвечаем за запуск.',
        body: 'От первой линии кода до первого пользователя — мы рядом. И после него тоже.',
      },
    ],
  },
  principles: {
    eyebrow: '02 / КАК РАБОТАЕМ',
    items: [
      'Форма следует за смыслом.',
      'Меньше слоёв. Больше тишины.',
      'Продукт важнее процесса.',
      'Скорость — не признак качества.',
    ],
  },
};

export const contact = {
  eyebrow: 'КОНТАКТ',
  title: 'Напишите.',
  sub: 'Ответим в течение одного рабочего дня.',
  form: {
    name: 'Имя',
    email: 'Почта',
    message: 'О проекте',
    submit: 'Отправить',
    success: `Получили. Ответим с почты ${brand.email}.`,
    error: 'Что-то пошло не так. Попробуйте снова или напишите нам на почту.',
  },
  meta: {
    availability: brand.availability,
    email: brand.email,
    city: `${brand.city}, RU`,
    tz: brand.timezone,
    coords: brand.coords,
  },
};

export const nav = {
  items: [
    { label: 'Услуги', href: '/services' },
    { label: 'Работы', href: '/works' },
    { label: 'Студия', href: '/about' },
    { label: 'Контакт', href: '/contact' },
  ],
  cta: { label: 'Обсудить проект', href: '/contact' },
};

export const footer = {
  tagline: 'Студия продуктового дизайна и разработки. Москва.',
  columns: [
    {
      title: 'Студия',
      links: [
        { label: 'О студии', href: '/about' },
        { label: 'Услуги', href: '/services' },
      ],
    },
    {
      title: 'Работы',
      links: [
        { label: 'Портфолио', href: '/works' },
        { label: 'Связаться', href: '/contact' },
      ],
    },
    {
      title: 'Контакт',
      links: [
        { label: brand.email, href: `mailto:${brand.email}` },
      ],
    },
  ],
  coords: brand.coords,
  copyright: `© ${new Date().getFullYear()} ${brand.nameFull}. Все права защищены.`,
};
