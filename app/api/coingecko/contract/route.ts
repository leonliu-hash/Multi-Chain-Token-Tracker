import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const platform = searchParams.get("platform");
  const address = searchParams.get("address");
  if (!platform || !address) {
    return new Response(JSON.stringify({ error: "platform and address required" }), { status: 400 });
  }
  // GET /coins/{id}/contract/{contract_address}
  const url = `https://api.coingecko.com/api/v3/coins/${encodeURIComponent(platform)}/contract/${encodeURIComponent(address)}`;
  const r = await fetch(url, { next: { revalidate: 10 } });
  if (!r.ok) {
    const text = await r.text();
    return new Response(JSON.stringify({ error: `upstream ${r.status}`, body: text }), { status: r.status });
  }
  const j = await r.json();
  return new Response(JSON.stringify(j), { headers: { "content-type": "application/json" } });
}
