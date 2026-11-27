import { SectionHeader } from "./section-divider";

const categories = [
  {
    title: "Frontend",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "Python", "MongoDB", "MySQL", "REST API", "JWT"],
  },
  {
    title: "Web3 / Blockchain",
    skills: [
      "Solidity",
      "Rust",
      "Anchor",
      "Hardhat",
      "Ethers.js",
      "Web3.js",
      "IPFS",
    ],
  },
  {
    title: "Tools & DevOps",
    skills: ["Git", "GitHub", "Postman", "GitHub Actions", "Vercel", "Netlify"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 screen-line-after">
      <SectionHeader
        title="Tech Stack"
        subtitle="Languages, frameworks, and tools I build with"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 divide-[var(--edge)]">
        {categories.map((category, idx) => (
          <div
            key={category.title}
            className={`px-4 sm:px-6 py-4 space-y-3 ${idx % 2 === 1 ? "sm:border-l sm:border-[var(--edge)]" : ""
              } ${idx >= 2 ? "sm:border-t sm:border-[var(--edge)]" : ""}`}
          >
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
              {category.title}
            </h3>

            <div className="flex flex-wrap gap-1.5">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-[var(--edge)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--fg)] hover:border-[var(--edge-strong)] transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
