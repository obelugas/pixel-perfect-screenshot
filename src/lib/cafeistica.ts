import labPhoto from "@/assets/coffee-lab.jpg";

export const WHATSAPP_NUMBER = "5511998772919";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function contactMessage(values: {
  name: string;
  city: string;
  interest: string;
  message: string;
}) {
  return `Olá, Cafeística!\nMeu nome é ${values.name}.\nCidade: ${values.city}\nInteresse: ${values.interest}\n\n${values.message}`;
}

export interface Course {
  id: string;
  name: string;
  description: string;
  tag: string;
  date: string | null;
  price: number | null;
  vacancies: number | null;
  photo: string | null;
  active: boolean;
  icon: string;
  tone: string;
}

export const courses: Course[] = [
  {
    id: "lab",
    name: "Presencial no Cafeística Lab",
    description: "Aulas práticas em São Paulo, com equipamento profissional e turmas pequenas.",
    tag: "SÃO PAULO · SP",
    date: null,
    price: null,
    vacancies: null,
    photo: labPhoto,
    active: true,
    icon: "☕",
    tone: "pink",
  },
  {
    id: "online",
    name: "Aulas on-line",
    description: "Café e barismo de onde você estiver, no seu ritmo.",
    tag: "ON-LINE",
    date: null,
    price: null,
    vacancies: null,
    photo: null,
    active: true,
    icon: "💻",
    tone: "orange",
  },
  {
    id: "personal",
    name: "Personal Barista Trainer",
    description:
      "Aulas individuais e à domicílio, focadas no que você quer aprender e aperfeiçoar.",
    tag: "DO SEU JEITO",
    date: null,
    price: null,
    vacancies: null,
    photo: null,
    active: true,
    icon: "🎯",
    tone: "blue",
  },
  {
    id: "brasil",
    name: "Aulas pelo Brasil",
    description: "Turmas presenciais em outras cidades. Quer levar para a sua?",
    tag: "ITINERANTE",
    date: null,
    price: null,
    vacancies: null,
    photo: null,
    active: true,
    icon: "📍",
    tone: "warm",
  },
];

export const activeCourses = (items: Course[]) => items.filter((course) => course.active);
