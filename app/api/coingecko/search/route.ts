import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("query") ?? "";
  if (!query) return new Response(JSON.stringify({ coins: [] }), { headers: { "content-type": "application/json" } });

  const r = await fetch(`https://api.coingecko.com/api/v3/search?query=${encodeURIComponent(query)}`, { next: { revalidate: 15 } });
  const j = await r.json();
  return new Response(JSON.stringify(j), { headers: { "content-type": "application/json" } });
}
