import type { MallStore } from "@/types";

const ACCENTS = ["#F2B807", "#E31E3D", "#3B82F6", "#33C481", "#A855F7", "#F97316", "#22D3EE"];
const accent = (i: number) => ACCENTS[i % ACCENTS.length];

const HOURS = { open: "10:00", close: "22:00" };

// Floor 2 — Fashion Gallery (grid: columns x=15/32/68/85, rows y=12..84)
export const blockbusterStores: MallStore[] = [
  { id: "reserved", name: "Reserved", categoryId: "fashion", floorId: "bb-1", unit: "2-01", description: "Європейський бренд повсякденного та святкового одягу для всієї родини.", hours: HOURS, tags: ["одяг", "жінкам", "чоловікам"], accent: accent(0), mapX: 15, mapY: 12 },
  { id: "mohito", name: "MOHITO", categoryId: "fashion", floorId: "bb-1", unit: "2-02", description: "Жіночий одяг та аксесуари з актуальними колекціями кожного сезону.", hours: HOURS, tags: ["одяг", "жінкам"], accent: accent(1), mapX: 15, mapY: 24 },
  { id: "sinsay", name: "Sinsay", categoryId: "fashion", floorId: "bb-1", unit: "2-03", description: "Доступна мода для жінок, чоловіків та дітей.", hours: HOURS, tags: ["одяг", "родина"], accent: accent(2), mapX: 15, mapY: 36 },
  { id: "cropp", name: "Cropp", categoryId: "fashion", floorId: "bb-1", unit: "2-04", description: "Стріт-стайл одяг для молоді з акцентом на комфорт.", hours: HOURS, tags: ["одяг", "молодь"], accent: accent(3), mapX: 15, mapY: 48 },
  { id: "house", name: "House", categoryId: "fashion", floorId: "bb-1", unit: "2-05", description: "Сучасний гардероб для тих, хто стежить за трендами.", hours: HOURS, tags: ["одяг"], accent: accent(4), mapX: 15, mapY: 60 },
  { id: "lc-waikiki", name: "LC Waikiki", categoryId: "fashion", floorId: "bb-1", unit: "2-06", description: "Турецький бренд одягу для всієї родини за доступними цінами.", hours: HOURS, tags: ["одяг", "родина"], accent: accent(5), mapX: 15, mapY: 72 },
  { id: "defacto", name: "DeFacto", categoryId: "fashion", floorId: "bb-1", unit: "2-07", description: "Базовий та трендовий одяг для жінок, чоловіків і дітей.", hours: HOURS, tags: ["одяг", "родина"], accent: accent(6), mapX: 15, mapY: 84 },
  { id: "tezenis", name: "Tezenis", categoryId: "fashion", floorId: "bb-1", unit: "2-08", description: "Італійська білизна, домашній одяг та купальники.", hours: HOURS, tags: ["білизна", "жінкам"], accent: accent(0), mapX: 32, mapY: 12 },
  { id: "anabel-arto", name: "Anabel Arto", categoryId: "fashion", floorId: "bb-1", unit: "2-09", description: "Жіноча білизна та купальники преміального крою.", hours: HOURS, tags: ["білизна", "купальники"], accent: accent(1), mapX: 32, mapY: 24 },
  { id: "the-athletes-foot", name: "The Athlete's Foot", categoryId: "footwear", floorId: "bb-1", unit: "2-10", description: "Спортивне взуття провідних світових брендів.", hours: HOURS, tags: ["взуття", "спорт"], accent: accent(2), mapX: 32, mapY: 36 },
  { id: "intertop", name: "INTERTOP", categoryId: "footwear", floorId: "bb-1", unit: "2-11", description: "Найбільший вибір взуття та аксесуарів відомих брендів.", hours: HOURS, tags: ["взуття"], accent: accent(3), mapX: 32, mapY: 48 },
  { id: "estro", name: "Estro", categoryId: "footwear", floorId: "bb-1", unit: "2-12", description: "Жіноче взуття та сумки власного виробництва.", hours: HOURS, tags: ["взуття", "сумки"], accent: accent(4), mapX: 32, mapY: 60 },
  { id: "aromateque", name: "Aromateque", categoryId: "beauty", floorId: "bb-1", unit: "2-13", description: "Селективна парфумерія та косметика преміум-класу.", hours: HOURS, tags: ["краса", "парфуми"], accent: accent(5), mapX: 32, mapY: 72 },
  { id: "brocard", name: "Brocard", categoryId: "beauty", floorId: "bb-1", unit: "2-14", description: "Косметика та парфумерія для всієї родини.", hours: HOURS, tags: ["краса", "парфуми"], accent: accent(6), mapX: 32, mapY: 84 },
  { id: "aurum", name: "AURUM", categoryId: "jewelry", floorId: "bb-1", unit: "2-15", description: "Ювелірні прикраси зі золота та срібла.", hours: HOURS, tags: ["прикраси", "подарунки"], accent: accent(0), mapX: 68, mapY: 12 },
  { id: "jysk", name: "JYSK", categoryId: "home", floorId: "bb-1", unit: "2-16", description: "Товари для дому, спальні та декору за скандинавським стилем.", hours: HOURS, tags: ["дім", "текстиль"], accent: accent(1), mapX: 68, mapY: 24 },
  { id: "english-home", name: "English Home", categoryId: "home", floorId: "bb-1", unit: "2-17", description: "Домашній текстиль та декор в англійському стилі.", hours: HOURS, tags: ["дім", "декор"], accent: accent(2), mapX: 68, mapY: 36 },
  { id: "procredit-bank", name: "ProCredit Bank", categoryId: "services", floorId: "bb-1", unit: "2-18", description: "Відділення банку: обслуговування карток, консультації.", hours: { open: "09:00", close: "19:00" }, tags: ["банк", "послуги"], accent: accent(3), mapX: 68, mapY: 48 },
  { id: "epicentr", name: "Епіцентр", categoryId: "grocery", floorId: "bb-1", unit: "2-19", description: "Гіпермаркет товарів для дому, ремонту та продуктів.", hours: HOURS, tags: ["гіпермаркет", "продукти"], accent: accent(4), mapX: 68, mapY: 60 },
  { id: "arber", name: "Arber", categoryId: "fashion", floorId: "bb-1", unit: "2-20", description: "Класичний та повсякденний одяг для чоловіків і жінок.", hours: HOURS, tags: ["одяг"], accent: accent(5), mapX: 68, mapY: 72 },
  { id: "gepur", name: "Gepur", categoryId: "fashion", floorId: "bb-1", unit: "2-21", description: "Український бренд жіночого одягу сучасного крою.", hours: HOURS, tags: ["одяг", "жінкам"], accent: accent(6), mapX: 68, mapY: 84 },

  // Floor 3 — Entertainment & family
  { id: "galaxy", name: "Galaxy", categoryId: "entertainment", floorId: "bb-2", unit: "3-01", description: "Родинний парк розваг з атракціонами європейського рівня.", hours: { open: "10:00", close: "22:00" }, tags: ["розваги", "діти"], accent: accent(0), mapX: 15, mapY: 12 },
  { id: "planeta-kino", name: "Planeta Kino", categoryId: "entertainment", floorId: "bb-2", unit: "3-02", description: "Кінотеатр з залами IMAX, 4DX, CINETECH та RE'LUX.", hours: { open: "10:00", close: "23:30" }, tags: ["кіно", "розваги"], accent: accent(1), mapX: 15, mapY: 24 },
  { id: "kfc", name: "KFC", categoryId: "food", floorId: "bb-2", unit: "3-03", description: "Смажена курка та фаст-фуд у фірмовому форматі.", hours: HOURS, tags: ["фастфуд"], accent: accent(2), mapX: 15, mapY: 36 },
  { id: "lviv-croissants", name: "Львівські круасани", categoryId: "food", floorId: "bb-2", unit: "3-04", description: "Круасани, кава та випічка за львівськими рецептами.", hours: HOURS, tags: ["кав'ярня", "випічка"], accent: accent(3), mapX: 15, mapY: 48 },
  { id: "barvy-kavy", name: "Барви Кави", categoryId: "food", floorId: "bb-2", unit: "3-05", description: "Обсмажена кава та напої на винос.", hours: HOURS, tags: ["кава"], accent: accent(4), mapX: 15, mapY: 60 },
  { id: "city-foodhall", name: "City Foodhall", categoryId: "food", floorId: "bb-2", unit: "3-06", description: "Фудхол з корнерами кухонь світу в одному просторі.", hours: HOURS, tags: ["фудкорт", "кухні світу"], accent: accent(5), mapX: 15, mapY: 72 },
  { id: "budynok-igrashok", name: "Будинок іграшок", categoryId: "kids", floorId: "bb-2", unit: "3-07", description: "Іграшки для дітей усіх вікових категорій.", hours: HOURS, tags: ["іграшки", "діти"], accent: accent(6), mapX: 15, mapY: 84 },
  { id: "librarium", name: "LIBRARIUM", categoryId: "kids", floorId: "bb-2", unit: "3-08", description: "Книгарня з дитячою та дорослою літературою.", hours: HOURS, tags: ["книги"], accent: accent(0), mapX: 32, mapY: 12 },
  { id: "sandalet", name: "Sandalet", categoryId: "kids", floorId: "bb-2", unit: "3-09", description: "Дитяче взуття від народження до підліткового віку.", hours: HOURS, tags: ["взуття", "діти"], accent: accent(1), mapX: 32, mapY: 24 },
  { id: "reima", name: "Reima", categoryId: "kids", floorId: "bb-2", unit: "3-10", description: "Технологічний дитячий верхній одяг для будь-якої погоди.", hours: HOURS, tags: ["одяг", "діти"], accent: accent(2), mapX: 32, mapY: 36 },
  { id: "sony", name: "SONY", categoryId: "electronics", floorId: "bb-2", unit: "3-11", description: "Фірмовий магазин електроніки та аксесуарів SONY.", hours: HOURS, tags: ["техніка"], accent: accent(3), mapX: 32, mapY: 48 },
  { id: "bosch-siemens", name: "Bosch-Siemens", categoryId: "electronics", floorId: "bb-2", unit: "3-12", description: "Побутова техніка для кухні та дому.", hours: HOURS, tags: ["техніка", "дім"], accent: accent(4), mapX: 32, mapY: 60 },
  { id: "miele", name: "Miele", categoryId: "electronics", floorId: "bb-2", unit: "3-13", description: "Преміальна побутова техніка німецького виробництва.", hours: HOURS, tags: ["техніка", "преміум"], accent: accent(5), mapX: 32, mapY: 72 },
  { id: "blanche", name: "Blanche", categoryId: "home", floorId: "bb-2", unit: "3-14", description: "Меблі та предмети інтер'єру для дому.", hours: HOURS, tags: ["меблі", "дім"], accent: accent(6), mapX: 32, mapY: 84 },
];
