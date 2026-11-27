import { SectionHeader } from "./section-divider";

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 screen-line-after">
      <SectionHeader title="About" />

      <div className="px-4 sm:px-6 py-5 space-y-4 font-mono text-xs sm:text-sm leading-relaxed text-[var(--fg-muted)]">
        <p>
          I&rsquo;m a Software &amp; Blockchain Developer with a strong focus on{" "}
          <span className="text-[var(--fg)]">
            Backend Engineering, System Design, and Web3 infrastructure
          </span>
          . I enjoy building scalable software and decentralized applications
          across both traditional web stacks and blockchain ecosystems.
        </p>

        <p>
          My work spans full-stack TypeScript and Next.js applications, smart
          contracts in Solidity and Rust (Anchor), and developer tooling for
          testing and automating on-chain workflows.
        </p>

        <ul className="list-disc pl-5 space-y-1.5 text-[var(--fg-muted)]">
          <li>Backend APIs, data modeling, and scalable system architecture</li>
          <li>Solana programs, Anchor testing suites, and DeFi mechanics</li>
          <li>EVM smart contracts (Solidity, Hardhat) and IPFS storage dApps</li>
          <li>Full-stack Next.js, TypeScript, and modern UI engineering</li>
        </ul>
      </div>
    </section>
  );
}
