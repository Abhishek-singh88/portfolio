export interface ExperienceItem {
  company: string;
  role: string;
  logo: string;
  duration: string;
  status?: "current" | "former" | "cohort";
  type?: string;
}

export const experiences: ExperienceItem[] = [
  {
    company: "Cardium Games",
    role: "Backend Developer Intern",
    logo: "/cardium.jpg",
    duration: "04.2026 – 08.2026",
    status: "former",
    type: "Internship",
  },
  {
    company: "Turbin3",
    role: "Builder",
    logo: "/turbin3.jpg",
    duration: "01.2026 – 03.2026",
    status: "cohort",
    type: "Solana Cohort",
  },
  {
    company: "Solia Network",
    role: "Blockchain Development Intern",
    logo: "/solia.jpg",
    duration: "10.2025 – 01.2026",
    status: "former",
    type: "Internship",
  },
];
