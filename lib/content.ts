import {
  Sparkles,
  ShieldCheck,
  Droplets,
  Layers,
  Gem,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  index: string;
  desc: string;
  preview: string;
};

export const NAV: NavItem[] = [
  { label: "Студия", href: "#about", index: "01", desc: "Кто мы и как работаем", preview: "linear-gradient(160deg,#262a30,#0e1014 55%,#050709)" },
  { label: "Услуги", href: "#services", index: "02", desc: "Коррекция, керамика, плёнка", preview: "linear-gradient(160deg,#202a2a,#0e1414 55%,#050807)" },
  { label: "Работы", href: "#cases", index: "03", desc: "Автомобили из студии", preview: "linear-gradient(160deg,#2a2530,#15101a 55%,#080510)" },
  { label: "Команда", href: "#team", index: "04", desc: "Те, кто ведёт ваш авто", preview: "linear-gradient(160deg,#26221c,#141009 55%,#080603)" },
  { label: "Контакты", href: "#contact", index: "05", desc: "Запись и адрес", preview: "linear-gradient(160deg,#1d2230,#0d1018 55%,#05070b)" },
];

export type Service = {
  id: string;
  image?: string;
  index: string;
  title: string;
  blurb: string;
  detail: string;
  icon: LucideIcon;
  // CSS finish for the preview panel
  finish: string;
};

export const SERVICES: Service[] = [
  {
    id: "correction",
    index: "01",
    title: "Коррекция лака",
    blurb: "Снимаем голограммы и риски, возвращаем глубину чёрного.",
    detail:
      "Многоступенчатая полировка под раскосым светом. Замеряем толщину ЛКП, работаем по слоям, доводим панель до зеркала без перегрева кромок.",
    icon: Sparkles,
    finish: "linear-gradient(160deg,#1c2026,#0e1014 48%,#060709)",
    image: "/01.jpg",
  },
  {
    id: "ceramic",
    index: "02",
    title: "Керамическая защита",
    blurb: "Гидрофобный слой, который держит блеск годами.",
    detail:
      "Профессиональные составы 9H+. Несколько слоёв с межслойной полимеризацией. Вода скатывается, грязь не въедается, мойка занимает минуты.",
    icon: ShieldCheck,
    finish: "linear-gradient(160deg,#202a2a,#0e1414 48%,#050807)",
    image: "/02.jpg",

  },
  {
    id: "detail",
    index: "03",
    title: "Химчистка салона",
    blurb: "Кожа, алькантара и пластик — как из салона дилера.",
    detail:
      "Бережная экстракция, антибактериальная обработка, кондиционирование кожи. Без разводов, запаха химии и переувлажнения.",
    icon: Droplets,
    finish: "linear-gradient(160deg,#26221c,#141009 48%,#080603)",
    image: "/03.jpg",

  },
  {
    id: "ppf",
    index: "04",
    title: "Оклейка плёнкой",
    blurb: "Антигравийная защита кузова без видимых швов.",
    detail:
      "Полиуретановая плёнка с самовосстановлением. Раскрой по лекалам под конкретную модель, аккуратные подвороты, незаметные стыки.",
    icon: Layers,
    finish: "linear-gradient(160deg,#1d2230,#0d1018 48%,#05070b)",
    image: "/04.jpg",

  },
  {
    id: "coating",
    index: "05",
    title: "Защитные покрытия",
    blurb: "Дисков, стекла и салона — комплексно.",
    detail:
      "Антидождь на стёкла, керамика на диски и суппорты, защита текстиля. Машина дольше остаётся чистой и проще обслуживается.",
    icon: Gem,
    finish: "linear-gradient(160deg,#2a2530,#15101a 48%,#080510)",
    image: "/05.jpg",

  },
];

export type CaseItem = {
  id: string;
  marque: string;
  model: string;
  finish: string; // paint name
  work: string;
  meta: { label: string; value: string }[];
  // CSS gradient describing the paint
  paint: string;
  flake?: boolean;
  image?: string;
};

export const CASES: CaseItem[] = [
  {
    id: "bmw",
    marque: "BMW",
    model: "M5 Competition",
    finish: "Frozen Black",
    work: "Защитная плёнка по кругу + керамика на матовый лак",
    meta: [
      { label: "Работа", value: "PPF · Ceramic" },
      { label: "Срок", value: "6 дней" },
      { label: "Гарантия", value: "до 7 лет" },
    ],
    paint: "linear-gradient(155deg,#23262b,#15171b 55%,#0a0b0d)",
    image: "/001.jpg",
  },
  {
    id: "mercedes",
    marque: "Mercedes-Benz",
    model: "S 580",
    finish: "Obsidian Black Metallic",
    work: "Коррекция в 3 этапа + керамика 9H, 4 слоя",
    meta: [
      { label: "Работа", value: "Correction · Ceramic" },
      { label: "Срок", value: "4 дня" },
      { label: "Глубина", value: "+ зеркало" },
    ],
    paint: "linear-gradient(155deg,#191b20,#0d0e12 55%,#050507)",
    image: "/002.jpg",
    flake: true,
  },
  {
    id: "audi",
    marque: "Audi",
    model: "RS6 Avant",
    finish: "Daytona Grey Pearl",
    work: "Полировка + керамика + антидождь по кругу",
    meta: [
      { label: "Работа", value: "Polish · Ceramic" },
      { label: "Срок", value: "3 дня" },
      { label: "Покрытие", value: "кузов + диски" },
    ],
    paint: "linear-gradient(155deg,#3a3f45,#22262b 55%,#101316)",
    image: "/003.jpg",
  },
  {
    id: "porsche",
    marque: "Porsche",
    model: "911 Turbo S",
    finish: "GT Silver Metallic",
    work: "Антигравийная плёнка фронт + детейлинг салона",
    meta: [
      { label: "Работа", value: "PPF · Interior" },
      { label: "Срок", value: "5 дней" },
      { label: "Зона", value: "front clip" },
    ],
    paint: "linear-gradient(155deg,#9aa0a6,#5c6166 52%,#2c2f33)",
    image: "/004.jpg",
  },
  {
    id: "mercedes",
    marque: "Mercedes-Benz",
    model: "G63",
    finish: "OBSIDIAN BLACK METALLIC",
    work: "Полная детейлинг-подготовка + керамика 10H + защита дисков",
    meta: [
      { label: "Работа", value: "Ceramic · Wheels" },
      { label: "Срок", value: "5 дней" },
      { label: "Защита", value: "до 8 лет" },
    ],
    paint: "linear-gradient(155deg,#9aa0a6,#5c6166 52%,#2c2f33)",
    image: "/005.jpg",
  },
  {
    id: "bmw",
    marque: "BMW",
    model: "X6Competition",
    finish: "BLACK SAPPHIRE METALLIC",
    work: "Коррекция в 2 этапа + керамика кузова + защита кожи салона",
    meta: [
      { label: "Работа", value: "Correction · Ceramic" },
      { label: "Срок", value: "4 дня" },
      { label: "Эффект", value: "максимальный глянец" },
    ],
    paint: "linear-gradient(155deg,#9aa0a6,#5c6166 52%,#2c2f33)",
    image: "/006.jpg",
  },
];

export const STATS = [
  { value: 1280, suffix: "+", label: "автомобилей в студии" },
  { value: 98, suffix: "%", label: "клиентов возвращаются" },
  { value: 8, suffix: " лет", label: "в премиум-детейлинге" },
  { value: 7, suffix: " лет", label: "гарантия на покрытия" },
];

export type Member = {
  id: string;
  name: string;
  role: string;
  note: string;
  tone: string; // gradient
  image?: string;
};

export const TEAM: Member[] = [
  {
    id: "1",
    name: "Тимур Аскаров",
    role: "Основатель · мастер коррекции",
    note: "12 лет за полировальной машинкой. Видит риску там, где другие видят блеск.",
    tone: "linear-gradient(165deg,#262a30,#101216)",
    image: "/1.jpg",
  },
  {
    id: "2",
    name: "Дамир Сейтов",
    role: "Технолог покрытий",
    note: "Подбирает составы под климат и стиль езды. Отвечает за гарантию.",
    tone: "linear-gradient(165deg,#2a2620,#141009)",
    image: "/2.jpg",
  },
  {
    id: "3",
    name: "Алия Нурлан",
    role: "Мастер интерьера",
    note: "Кожа, алькантара, дерево. Тот случай, когда салон пахнет новым.",
    tone: "linear-gradient(165deg,#222730,#0f131a)",
    image: "/3.jpg",
  },
  {
    id: "4",
    name: "Ербол Касым",
    role: "Оклейка PPF",
    note: "Кроит плёнку без единого видимого шва. Перфекционист по кромкам.",
    tone: "linear-gradient(165deg,#1f2531,#0d111a)",
    image: "/4.jpg",
  },
];

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  car: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote:
      "Забрал машину и не узнал чёрный цвет — он стал глубже, чем с завода. Под лампой ни одной риски. Это другой уровень.",
    name: "Арман Т.",
    car: "Mercedes S 580",
  },
  {
    id: "2",
    quote:
      "Оклеили перед сезоном. Швов не видно вообще, камни отлетают без следа. Объяснили каждый шаг, без воды и навязывания.",
    name: "Никита В.",
    car: "Porsche 911",
  },
  {
    id: "3",
    quote:
      "После керамики мойка стала ритуалом на 15 минут. Вода скатывается, грязь не липнет. Жалею, что не сделал раньше.",
    name: "Дмитрий К.",
    car: "Audi RS6",
  },
  {
    id: "4",
    quote:
      "Салон вернули в состояние нового авто — кожа, потолок, все швы. Аккуратность на уровне ателье, а не автомойки.",
    name: "Сабина М.",
    car: "BMW X7",
  },
];

export const FAQ = [
  {
    q: "Сколько времени занимает детейлинг?",
    a: "Зависит от объёма: экспресс-уход — день, полная коррекция с керамикой — 3–4 дня, комплекс с оклейкой — до недели. Точный срок называем после осмотра.",
  },
  {
    q: "Чем керамика отличается от обычной полировки?",
    a: "Полировка убирает дефекты и возвращает блеск, но эффект временный. Керамика — это защитный слой поверх, который держит гидрофоб и глубину цвета годами.",
  },
  {
    q: "Плёнка желтеет со временем?",
    a: "Современные полиуретановые плёнки премиум-класса не желтеют и имеют эффект самовосстановления мелких царапин. На них действует гарантия производителя.",
  },
  {
    q: "Нужно ли что-то делать перед визитом?",
    a: "Ничего. Мойку, оценку ЛКП и подготовку берём на себя. Достаточно записаться и привезти автомобиль к назначенному времени.",
  },
  {
    q: "Даёте гарантию на работы?",
    a: "Да. На керамические покрытия — до 7 лет с ежегодным ТО, на оклейку — гарантия производителя плёнки. Все условия фиксируем в договоре.",
  },
];

export const CONTACTS = {
  city: "Астана, Казахстан",
  address: "ул. Кабанбай батыра, 53 · бокс 12",
  phone: "+7 700 000 00 00",
  hours: "Ежедневно · 09:00 — 21:00",
  telegram: "@obsidian_detailing",
  instagram: "@obsidian.detailing",
};

export const MARQUES = [
  "Porsche",
  "Mercedes-Benz",
  "BMW",
  "Audi",
  "Bentley",
  "Range Rover",
  "Lexus",
  "Tesla",
];
