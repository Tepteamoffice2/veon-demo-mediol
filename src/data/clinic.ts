// Facts for the homepage. Source: veon/client.json (ids in comments). Nothing here is invented.

export const phones = [
  { href: "tel:+380506003436", label: "+38 050 600 34 36" }, // company.contacts.phones[0]
  { href: "tel:+380671127128", label: "+38 067 112 71 28" }, // company.contacts.phones[1]
] as const;

export const telegram = { href: "https://t.me/clinic_mediol", label: "@clinic_mediol" }; // messengers[0], K-002
export const email = { href: "mailto:info@mediol.com.ua", label: "info@mediol.com.ua" }; // emails[0]

const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const addresses = [
  {
    id: "akhmatovoi",
    street: "вул. Анни Ахматової, 30",
    district: "Позняки",
    full: "м. Київ, вул. Анни Ахматової, 30",
    map: maps("Київ, вулиця Анни Ахматової, 30"),
    photo: "akhmatovoi-30",
    alt: "Вхід до клініки «Медіол» на вулиці Анни Ахматової, 30: вивіска «Медіол. Медичний центр» над вітриною",
  },
  {
    id: "hmyri",
    street: "вул. Бориса Гмирі, 4",
    district: "",
    full: "м. Київ, вул. Бориса Гмирі, 4",
    map: maps("Київ, вулиця Бориса Гмирі, 4"),
    photo: "hmyri-4",
    alt: "Вхід до клініки «Медіол» на вулиці Бориса Гмирі, 4: синя вивіска «Медіол» над скляними дверима",
  },
] as const;

// C-020 (one schedule until the client confirms it is the same for both addresses, R-208)
export const schedule = [
  { days: "Пн, Ср, Пт", hours: "9:00–20:00" },
  { days: "Вт, Чт", hours: "9:00–18:00" },
  { days: "Сб", hours: "9:00–16:00" },
  { days: "Нд", hours: "вихідний" },
] as const;

// W-F006: nine problems from the current homepage, grouped from neck to foot
export const zones = [
  { zone: "Шия", items: ["Біль у шиї"] },
  { zone: "Спина", items: ["Біль у спині", "Міжхребцева грижа", "Протрузія", "Сколіоз"] },
  { zone: "Суглоби", items: ["Біль у суглобах", "Пошкодження меніска", "Артроз меніска"] },
  { zone: "Стопи", items: ["Плоскостопість"] },
] as const;

// W-F001, business_lines: the complex from the current hero
export const formula = [
  "Авторська методика",
  "прикладна кінезіологія",
  "остеопатія",
  "лікувальний масаж",
  "реабілітація",
] as const;

// W-F003
export const steps = [
  { title: "Консультація", text: "Огляд ортопеда-травматолога, невролога, вертебролога." },
  { title: "Обстеження", text: "Фотометрія, рентген, МРТ." },
  { title: "Програма лікування", text: "Корекції, фізіопроцедури, масаж." },
] as const;
export const months = [1, 3, 6, 12] as const;

// W-F004 (specialties as in W-F004; Lytovchenko: the specialty shared by both versions on the site, R-205)
export const founder = {
  name: "Олійник Федір Володимирович",
  photo: "oliynyk-f",
  roles: "Провідний лікар ортопед-травматолог, вертебролог, прикладний кінезіолог, лікар вищої категорії.",
  member: "Член Асоціації вертебрологів України та Української асоціації прикладної кінезіології.",
};

export const team = [
  { name: "Левицький Владислав Ігоревич", role: "Ортопед-травматолог, вертебролог, остеопат", photo: "levytskyi" },
  { name: "Облетов Гліб Ігорович", role: "Вертебролог, остеопат", photo: "obletov" },
  { name: "Зосіменко Ілля Сергійович", role: "Вертебролог", photo: "zosimenko" },
  { name: "Сафаров Олексій Султанович", role: "Прикладний кінезіолог, реабілітолог", photo: "safarov" },
  { name: "Калюжна Тетяна Василівна", role: "Невролог", photo: "kalyuzhna" },
  { name: "Олійник Наталія Георгіївна", role: "Дерматовенеролог, косметолог", photo: "oliynyk-n" },
] as const;
export const teamNoPhoto = { name: "Литовченко А. А.", role: "прикладний кінезіолог" };

// products_services[0..3]
export const mainPrice = { title: "Консультація головного лікаря", meta: "Ортопед-травматолог, вертебролог. Доросла, 40 хв", price: "1400" };
export const prices = [
  { title: "Консультація головного лікаря, дитяча", time: "30–40 хв", price: "1000" },
  { title: "Консультація вертебролога з прикладної кінезіології", time: "30 хв", price: "1000" },
  { title: "Індивідуальні устілки Foot care, дорослі", time: "", price: "1700" },
  { title: "Індивідуальні устілки Foot care, дитячі", time: "", price: "1500" },
  { title: "Корекція устілок", time: "", price: "500" },
] as const;

// business_lines (I-214: back and joints first, aesthetics separately)
export const directions = [
  "Вертебрологія",
  "Ортопедія",
  "Остеопатія",
  "Неврологія",
  "Прикладна кінезіологія",
  "Реабілітація",
  "Фізіотерапія",
  "Індивідуальні устілки",
] as const;
export const directionsAlso = ["дерматологія", "косметологія"] as const;

export const nav = [
  { href: "#problems", label: "З чим звертаються" },
  { href: "#method", label: "Методика" },
  { href: "#doctors", label: "Лікарі" },
  { href: "#prices", label: "Ціни" },
  { href: "#contacts", label: "Контакти" },
] as const;

export const SOON = "Розділ у розробці";
