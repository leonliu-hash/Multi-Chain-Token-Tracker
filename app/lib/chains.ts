export type ChainKey = "ethereum" | "binance-smart-chain" | "polygon-pos" | "arbitrum-one" | "optimistic-ethereum";

export const CHAINS: { key: ChainKey; label: string; platformId: string }[] = [
  { key: "ethereum", label: "Ethereum", platformId: "ethereum" },
  { key: "binance-smart-chain", label: "BNB Smart Chain", platformId: "binance-smart-chain" },
  { key: "polygon-pos", label: "Polygon", platformId: "polygon-pos" },
  { key: "arbitrum-one", label: "Arbitrum One", platformId: "arbitrum-one" },
  { key: "optimistic-ethereum", label: "Optimism", platformId: "optimistic-ethereum" }
];
