const dateStart = new Date("2017-08-01");
const today = new Date();

const fullYears = today.getFullYear() - dateStart.getFullYear();

const highlights: string[] = [
  `>${fullYears} лет опыта`,
  "15+ завершённых проектов",
  "100% доступный код",
  "5★ отзывы клиентов",
];

export default highlights;
