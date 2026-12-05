export interface WritingItem {
  title: string;
  platform: string;
  url: string;
  date?: string;
  tags?: string[];
}

export const articles: WritingItem[] = [
  {
    title:
      "Designing a Cross-Chain P2P Escrow System on Injective EVM: Architecture and Governance",
    platform: "Medium",
    url: "https://medium.com/@abhisheksingh4928_63559/designing-a-cross-chain-p2p-escrow-system-on-injective-evm-architecture-and-governance-1eb637d70703?sharedUserId=abhisheksingh4928_63559",
    tags: ["Injective EVM", "Cross-Chain", "System Architecture"],
  },
];
