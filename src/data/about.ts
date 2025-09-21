type RequiredPick<T, K extends keyof T> = Required<Pick<T, K>> &
  Partial<Omit<T, K>>;

interface Education {
  institution: {
    abbr: string;
    full: string;
  };
  specialty: {
    abbr: string;
    full: string;
  };
  location: string;
  level: string;
  degree: string;
}

interface PersonInfo {
  location: string;
  available: string;
  focus: string;
}

interface Profile {
  name: string;
  keywords: string;
  role: string;
  work_summary: string[];
  info: PersonInfo;
  education: Education[];
  description: string[];
}

export type ProfilePreview = RequiredPick<
  Profile,
  "name" | "role" | "info" | "education"
>;

const profile: Profile = {
  name: "Вероника",
  keywords: "CSS-ниндзя. Accessibility-адвокат. UX-интуит.",
  role: "Разработчик интерфейсов",
  work_summary: [
    "Знаю, как правильно интегрировать дизайн, чтобы учесть все нюансы пользователя.",
    "Никакой магии — только опыт и чувство стиля.",
  ],
  description: [
    "Cоздаю продукты, которые приятно использовать.",
    "За годы практики я научилась продумывать детали и находить оптимальные решения для любого проекта.",
    "В свободное время исследую новые CSS-техники, экспериментирую с анимациями и делюсь опытом.",
  ],
  info: {
    location: "Уфа, Россия",
    available: "Открыта для предложений",
    focus: "React & Современный CSS",
  },
  education: [
    {
      institution: {
        abbr: "МГВРК",
        full: "Минский государственный высший радио-технический колледж",
      },
      specialty: {
        abbr: "ПОИТ",
        full: "Программное обеспечение информационных технологий",
      },
      location: "Минск, Беларусь",
      level: "Среднее-специальное",
      degree: "техник-программист",
    },
    {
      institution: {
        abbr: "ИИТ БГУИР",
        full: "Институт информационных технологий при Белорусском государственном университете информатики и радиоэлектроники",
      },
      specialty: { abbr: "ЭЭБ", full: "Экономика электронного бизнеса" },
      location: "Минск, Беларусь",
      level: "Высшее",
      degree: "инженер-экономист-программист",
    },
  ],
};

export default profile;
