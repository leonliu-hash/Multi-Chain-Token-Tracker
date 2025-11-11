"use client";

import { useMemo, useState } from "react";
import { CHAINS } from "@/app/lib/chains";

type Row = {
  id: string;
  chain: string;
  address: string;
  loading?: boolean;
  data?: any;
  error?: string | null;
};

type SearchCoin = {
  id: string;
  name: string;
  api_symbol: string;
  symbol: string;
  market_cap_rank: number;
  thumb: string;
};

export default function Page() {
  const [rows, setRows] = useState<Row[]>([
    { id: crypto.randomUUID(), chain: "ethereum", address: "" }
  ]);
  const [searchQ, setSearchQ] = useState("");
  const [searchRes, setSearchRes] = useState<SearchCoin[]>([]);
  const [sortKey, setSortKey] = useState<"price"|"change"|"mcap"|"vol">("price");
  const [sortAsc, setSortAsc] = useState(false);

  async function fetchRow(row: Row) {
    setRows(prev => prev.map(r => r.id === row.id ? { ...r, loading: true, error: null } : r));
    try {
      const r = await fetch(`/api/coingecko/contract?platform=${row.chain}&address=${row.address}`);
      const j = await r.json();
      if (j.error) throw new Error(j.error);
      setRows(prev => prev.map(r => r.id === row.id ? ({ ...r, data: j, loading: false }) : r));
    } catch (e:any) {
      setRows(prev => prev.map(r => r.id === row.id ? ({ ...r, error: e.message, loading: false }) : r));
    }
  }

  function addRow() {
    setRows(prev => [...prev, { id: crypto.randomUUID(), chain: "ethereum", address: "" }]);
  }
  function removeRow(id: string) { setRows(prev => prev.filter(r => r.id !== id)); }

  async function doSearch() {
    if (!searchQ.trim()) return;
    const r = await fetch(`/api/coingecko/search?query=${encodeURIComponent(searchQ.trim())}`);
    const j = await r.json();
    setSearchRes((j.coins || []).slice(0, 12));
  }

  const sorted = useMemo(() => {
    const arr = rows.filter(r => r.data?.market_data);
    const f = (v:number) => sortAsc ? v : -v;
    return arr.sort((a,b) => {
      const ma = a.data.market_data, mb = b.data.market_data;
      if (sortKey === "price") return f((ma.current_price.usd ?? 0) - (mb.current_price.usd ?? 0));
      if (sortKey === "change") return f((ma.price_change_percentage_24h ?? 0) - (mb.price_change_percentage_24h ?? 0));
      if (sortKey === "mcap") return f((ma.market_cap.usd ?? 0) - (mb.market_cap.usd ?? 0));
      if (sortKey === "vol") return f((ma.total_volume.usd ?? 0) - (mb.total_volume.usd ?? 0));
      return 0;
    });
  }, [rows, sortKey, sortAsc]);

  function headerButton(key: typeof sortKey, label: string) {
    return (
      <button
        onClick={() => { setSortKey(key); setSortAsc(k => key===sortKey ? !k : false); }}
        className="text-left"
        title="Sort"
      >
        {label}{sortKey===key ? (sortAsc ? " ↑" : " ↓") : ""}
      </button>
    );
  }

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Track by Contract</h2>
        <div className="space-y-2">
          {rows.map((row, idx) => (
            <div key={row.id} className="flex flex-wrap gap-2 items-center">
              <select
                value={row.chain}
                onChange={(e)=>setRows(prev => prev.map(r => r.id===row.id ? ({...r, chain: e.target.value}) : r))}
                className="px-3 py-2 rounded-xl bg-gray-900 ring-1 ring-white/10"
              >
                {CHAINS.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
              </select>
              <input
                placeholder="Contract 0x..."
                value={row.address}
                onChange={(e)=>setRows(prev => prev.map(r => r.id===row.id ? ({...r, address: e.target.value.trim()}) : r))}
                className="flex-1 min-w-[260px] px-3 py-2 rounded-xl bg-gray-900 ring-1 ring-white/10"
              />
              <button onClick={()=>fetchRow(row)} className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition">
                {row.loading ? "Loading…" : "Fetch"}
              </button>
              <button onClick={()=>removeRow(row.id)} className="px-3 py-2 text-sm text-red-300 hover:text-red-200">Remove</button>
              {row.error && <span className="text-xs text-red-400">{row.error}</span>}
            </div>
          ))}
          <button onClick={addRow} className="text-sm px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20">+ Add row</button>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-end justify-between gap-3">
          <h3 className="text-lg font-semibold">Results</h3>
          <div className="flex gap-2 text-sm">
            {headerButton("price","Price")}
            {headerButton("change","24h %")}
            {headerButton("mcap","Market Cap")}
            {headerButton("vol","24h Volume")}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-gray-400">
              <tr className="[&>th]:px-3 [&>th]:py-2 text-left">
                <th>Token</th>
                <th>Chain</th>
                <th>Price</th>
                <th>24h %</th>
                <th>Market Cap</th>
                <th>24h Volume</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((r) => {
                const d = r.data;
                const md = d?.market_data;
                return (
                  <tr key={r.id} className="border-t border-white/5 [&>td]:px-3 [&>td]:py-2">
                    <td className="flex items-center gap-2">
                      {d?.image?.thumb && <img src={d.image.thumb} alt="" className="w-5 h-5 rounded" />}
                      <div>
                        <div className="font-medium">{d?.name ?? "-"}</div>
                        <div className="text-xs text-gray-400 uppercase">{d?.symbol ?? ""}</div>
                      </div>
                    </td>
                    <td className="text-xs">{r.chain}</td>
                    <td>${md?.current_price?.usd?.toLocaleString?.() ?? "-"}</td>
                    <td className={(md?.price_change_percentage_24h ?? 0) >= 0 ? "text-green-400" : "text-red-400"}>
                      {md?.price_change_percentage_24h?.toFixed?.(2) ?? "-"}%
                    </td>
                    <td>${md?.market_cap?.usd?.toLocaleString?.() ?? "-"}</td>
                    <td>${md?.total_volume?.usd?.toLocaleString?.() ?? "-"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {sorted.length === 0 && <div className="text-sm text-gray-400">尚未有結果，請輸入合約地址並點擊 Fetch。</div>}
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Search by Name</h2>
        <div className="flex gap-2">
          <input
            placeholder="e.g. uniswap, tether, aave"
            value={searchQ}
            onChange={(e)=>setSearchQ(e.target.value)}
            className="flex-1 px-3 py-2 rounded-xl bg-gray-900 ring-1 ring-white/10"
          />
          <button onClick={doSearch} className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition">Search</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {searchRes.map(c => (
            <div key={c.id} className="p-3 rounded-2xl bg-gray-900 ring-1 ring-white/10">
              <div className="flex items-center gap-2">
                {c.thumb && <img src={c.thumb} width={24} height={24} className="rounded" alt="" />}
                <div>
                  <div className="font-medium">{c.name}</div>
                  <div className="text-xs text-gray-400 uppercase">{c.symbol}</div>
                </div>
              </div>
              <a
                href={`https://www.coingecko.com/en/coins/${c.id}`}
                target="_blank" rel="noreferrer"
                className="text-xs mt-2 inline-block px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20"
              >
                View on CoinGecko
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
