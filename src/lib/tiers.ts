export type Tier = "cub" | "prowl" | "apex";

export interface TierConfig {
  tier: Tier;
  name: string;
  tagline: string;
  price: number;
  specs: string[];
  color: string;
  borderColor: string;
  popular?: boolean;
}

export const tiers: TierConfig[] = [
  {
    tier: "cub",
    name: "CUB",
    tagline: "The entry point to OpenClawd",
    price: 555,
    specs: [
      "Mac mini base config",
      "Custom matte black shell",
      "Neon claw-mark finish",
      "OpenClawd pre-installed",
      "1-year community support",
    ],
    color: "#c8ff00",
    borderColor: "border-[#c8ff00]/20 hover:border-[#c8ff00]/50",
  },
  {
    tier: "prowl",
    name: "PROWL",
    tagline: "For the serious builder",
    price: 1111,
    specs: [
      "Mac mini upgraded config",
      "Hand-painted obsidian shell",
      "Ember claw-mark artwork",
      "OpenClawd + tool suite",
      "Priority support + updates",
      "Exclusive PROWL badge NFT",
    ],
    color: "#ff6b2b",
    borderColor: "border-[#ff6b2b]/20 hover:border-[#ff6b2b]/50",
    popular: true,
  },
  {
    tier: "apex",
    name: "APEX",
    tagline: "The ultimate predator",
    price: 3333,
    specs: [
      "Mac mini maxed config",
      "Artist-edition custom shell",
      "UV-reactive claw design",
      "Full OpenClawd ecosystem",
      "Lifetime priority support",
      "1:1 setup call",
      "Apex Predator NFT + merch",
    ],
    color: "#a855f7",
    borderColor: "border-[#a855f7]/20 hover:border-[#a855f7]/50",
  },
];
