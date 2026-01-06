import { Project } from "../types/index";

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "E-Commerce de Tecnologia",
    description:
      "Uma plataforma completa de vendas com integração de pagamentos e carrinho persistente.",
    image: "https://picsum.photos/seed/tech/800/600",
    tags: ["React", "TypeScript", "Tailwind", "Node.js"],
    link: "#",
    github: "#",
  },
  {
    id: 2,
    title: "Dashboard Financeiro",
    description:
      "Visualização de dados complexos com gráficos interativos e análise de gastos em tempo real.",
    image: "https://picsum.photos/seed/dashboard/800/600",
    tags: ["D3.js", "React", "Recharts", "Firebase"],
    link: "#",
    github: "#",
  },
  {
    id: 3,
    title: "App de Gestão de Freelancer",
    description:
      "Ferramenta para controle de horas, projetos e faturamento direto com o cliente.",
    image: "https://picsum.photos/seed/freelance/800/600",
    tags: ["React Native", "Expo", "SQLite"],
    link: "#",
    github: "#",
  },
];
