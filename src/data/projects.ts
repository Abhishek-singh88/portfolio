export interface ProjectItem {
  title: string;
  category: string;
  description?: string;
  highlights?: string[];
  tech: string[];
  github: string;
  demo?: string;
  image?: string;
}

export const projects: ProjectItem[] = [
    {
    title: "broll",
    category: "CLI Tool · Developer Tooling",
    highlights: [
      "Built and published a zero-config Node.js CLI (broll-cli on npm) that converts declarative YAML workflows or interactive Chrome sessions (broll record) into compressed GIF and H.264 MP4 product demos.",
      "Engineered a Playwright Core automation and DOM overlay pipeline featuring interpolated cursor paths, click ripples, keystroke HUDs, step captions, managed dev-server lifecycles, and blank-frame trimming.",
      "Implemented a multi-stage FFmpeg filtergraph combining frame-evaluated auto-zoom, rounded macOS window compositing via alphamerge, and two-pass palettegen/paletteuse compression under GitHub's 10 MB limit.",
    ],
    tech: [
      "Node.js",
      "Playwright Core",
      "FFmpeg",
      "JavaScript (ESM)",
      "Commander.js",
      "YAML",
      "HTML/CSS",
    ],
    github: "https://github.com/Abhishek-singh88/broll",
    demo: "https://www.npmjs.com/package/broll-cli",
  },
    {
    title: "SyncMesh",
    category: "Distributed Real-Time Engine",
    highlights: [
      "Architected a horizontally scalable, real-time collaboration engine using Yjs CRDTs and Fastify WebSockets, mathematically eliminating edit conflicts across concurrent document editors.",
      "Implemented a Redis Pub/Sub backplane to synchronize binary CRDT payloads across multiple server nodes, and a sliding-window debouncer to batch keystrokes into single MongoDB writes, reducing database I/O by 99%.",
      "Hardened the ingestion pipeline with a Redis atomic rate limiter (200 ops/sec per session) and validated system performance under concurrent load using Artillery stress testing.",
    ],
    tech: [
      "TypeScript",
      "Yjs CRDTs",
      "Fastify",
      "WebSockets",
      "Redis Pub/Sub",
      "MongoDB",
      "Artillery",
    ],
    github: "https://github.com/Abhishek-singh88/syncMesh",
    demo: "https://sync-mesh.vercel.app/",
  },
  {
    title: "Anchor Testing Suite",
    category: "CLI Tool · Solana",
    description:
      "Automated CLI tool that scans Solana smart contracts built with the Anchor framework, generates 50+ edge-case test scenarios automatically, and executes them against a local validator—delivering test coverage reports and PDA state analysis in minutes instead of hours.",
    tech: [
      "Anchor",
      "Rust",
      "LiteSVM",
      "clap",
      "GitHub Actions",
      "TypeScript",
      "Serde JSON",
      "Anyhow",
    ],
    github: "https://github.com/Abhishek-singh88/anchor-testing-suite",
  },
  {
    title: "Research Desk (Multi-Document RAG Engine)",
    category: "Enterprise AI · Hybrid RAG",
    highlights: [
      "Architected a full-stack, enterprise RAG platform with Next.js (TypeScript) and a containerized FastAPI backend to ingest, segment, and index 100+ page technical PDFs into a 3,072-dimensional vector space.",
      "Engineered a hybrid retrieval engine in PostgreSQL using pgvector and full-text BM25 tsvectors, fusing dense cosine similarity and sparse keyword search via Reciprocal Rank Fusion (RRF) for sub-second candidate retrieval.",
      "Integrated Gemini 3.5 for multi-turn query rewriting to resolve pronoun ambiguity, coupled with a Cohere cross-encoder reranker to suppress irrelevant context and enforce verifiable, page-level citations.",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Gemini 3.5",
      "Cohere",
      "Docker",
    ],
    github: "https://github.com/Abhishek-singh88/Research-Desk",
  },
  {
    title: "MaskMind",
    category: "Full-Stack Web App",
    description:
      "Modern anonymous-feedback app inspired by NGL. Lets users share a public link, collect anonymous messages, and moderate their inbox with spam controls and blocked words.",
    tech: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Tailwind CSS",
      "NextAuth",
      "Zod",
      "Resend",
    ],
    github: "https://github.com/Abhishek-singh88/maskMind",
    demo: "https://mask-mind.vercel.app/",
    image: "/maskmind.png",
  },
  {
    title: "Decentralized Drive",
    category: "dApp · Ethereum & IPFS",
    description:
      "Decentralized application enabling users to store and share images securely using IPFS and Ethereum. Users connect crypto wallets, upload files to IPFS, and share access with other Ethereum addresses with full data ownership.",
    tech: ["React", "Solidity", "Web3.js", "IPFS", "Pinata", "Alchemy"],
    github: "https://github.com/Abhishek-singh88/Decentralize-drive",
    demo: "https://decentralize-drive77.netlify.app/",
    image: "/Decentralized.png",
  },
];
