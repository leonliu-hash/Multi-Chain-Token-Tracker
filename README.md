# Multi-Chain Token Tracker

Track tokens **by contract address** across multiple chains (Ethereum, BNB Smart Chain, Polygon, Arbitrum, Optimism) with price, 24h %, market cap, and 24h volume — powered by **CoinGecko**.

- Next.js 15 (App Router) + TypeScript
- TailwindCSS
- No API keys
- Uses Next.js **Route Handlers** to proxy CoinGecko endpoints (avoid CORS & simplify client code)

## Run Locally

```bash
pnpm i   # or npm i / yarn
pnpm dev
```

Open http://localhost:3000

## Deploy (GitHub → Vercel)

1. Create a new GitHub repo and push this folder:

```bash
git init
git add .
git commit -m "init: Multi-Chain Token Tracker"
git branch -M main
git remote add origin https://github.com/<your-username>/multi-chain-token-tracker.git
git push -u origin main
```

2. Import the repo in **Vercel**
   - Framework preset: **Next.js**
   - Root Directory: project root
   - Build Command: `next build` (default)
   - Output Directory: `.next` (default)
   - **No environment variables needed**

## How to Use

1. 在「Track by Contract」區塊：選擇鏈（Ethereum/BNB/Polygon/Arbitrum/Optimism），貼上合約位址，按 **Fetch**。
2. 結果表會顯示：**Price**, **24h %**, **Market Cap**, **24h Volume**。
3. 在「Search by Name」可快速搜尋代幣（跳轉至 CoinGecko 詳頁）。

## Notes

- CoinGecko 公共端點有節流限制，若遇到 `429` 可稍等或換網路。
- 其他鏈的 `platform id` 可參考 CoinGecko API 文件（本專案已內建 5 條常用鏈）。
- 你可以在 `app/lib/chains.ts` 自行擴充支援鏈。

---

MIT © 2025
