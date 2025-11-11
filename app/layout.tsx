export const metadata = {
  title: "Multi-Chain Token Tracker",
  description: "Track tokens across chains via contract address."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-950 text-gray-100">
        <div className="max-w-5xl mx-auto p-6">
          <header className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Multi-Chain Token Tracker</h1>
              <p className="text-sm text-gray-400">CoinGecko + Next.js (no API keys)</p>
            </div>
            <a
              className="text-xs px-3 py-1 rounded-xl bg-white/10 hover:bg-white/20 transition"
              href="https://www.coingecko.com/en/api"
              target="_blank" rel="noreferrer"
            >CoinGecko API</a>
          </header>
          <main>{children}</main>
          <footer className="mt-12 text-xs text-gray-500">© {new Date().getFullYear()} · Built for Vercel deploy</footer>
        </div>
      </body>
    </html>
  );
}
