import { SectionHeader } from "./section-divider";

const stackRows = [
  {
    label: "Languages",
    items: ["Rust", "C / C++", "TypeScript", "JavaScript", "Python", "Solidity"],
  },
  {
    label: "Backend & Distributed",
    items: [
      "Fastify",
      "Node.js",
      "Express",
      "FastAPI",
      "WebSockets",
      "Redis (Pub/Sub)",
      "Yjs CRDTs",
      "REST APIs",
    ],
  },
  {
    label: "Data & Retrieval",
    items: ["PostgreSQL", "pgvector", "MongoDB", "MySQL"],
  },
  {
    label: "Web3 & Infra",
    items: [
      "Anchor",
      "LiteSVM",
      "Hardhat",
      "Ethers.js",
      "Docker",
      "GitHub Actions",
    ],
  },
  {
    label: "Client",
    items: ["Next.js", "React", "Tailwind CSS"],
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 screen-line-after">
      <SectionHeader
        title="About"
        subtitle="Backend architecture, distributed systems, and protocol infrastructure"
      />

      <div className="px-4 sm:px-6 py-5 space-y-4 font-mono text-xs sm:text-sm leading-relaxed text-[var(--fg-muted)]">
        <p>
          I&rsquo;m a{" "}
          <span className="text-[var(--fg)]">
            Backend &amp; Distributed Systems Engineer
          </span>{" "}
          focused on designing fault-tolerant services, real-time state
          synchronization pipelines, and on-chain infrastructure. I care about
          throughput, data consistency, and clean system boundaries over surface
          complexity.
        </p>

        <p>
          My recent engineering work spans horizontally scalable CRDT
          collaboration engines over Redis Pub/Sub and WebSockets, hybrid
          dense-sparse retrieval systems on PostgreSQL (pgvector + BM25), and
          automated testing tooling for Rust/Anchor smart contracts.
        </p>

        <ul className="list-disc pl-5 space-y-1.5 text-[var(--fg-muted)]">
          <li>
            <span className="text-[var(--fg)]">Distributed Systems:</span>{" "}
            Conflict-free real-time state sync (Yjs CRDTs), Redis Pub/Sub
            backplanes, atomic rate limiting, and I/O write-batching
          </li>
          <li>
            <span className="text-[var(--fg)]">Backend &amp; Data:</span>{" "}
            Low-latency APIs (Fastify, Node.js, FastAPI), hybrid vector +
            full-text search (pgvector, RRF), and relational/NoSQL modeling
          </li>
          <li>
            <span className="text-[var(--fg)]">Web3 Infrastructure:</span>{" "}
            Solana/Anchor programs, automated edge-case validator suites
            (LiteSVM), and EVM smart contracts in Solidity
          </li>
        </ul>
      </div>

      {/* Compact Key-Value Tech Stack Strip */}
      <div className="border-t border-[var(--edge)] divide-y divide-[var(--edge)]">
        {stackRows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-1.5 sm:gap-4 px-4 sm:px-6 py-3"
          >
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--fg-subtle)] sm:pt-0.5">
              {row.label}
            </div>
            <div className="font-mono text-xs sm:text-sm text-[var(--fg)] leading-relaxed">
              {row.items.join(" · ")}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
