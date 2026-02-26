import "./globals.css";

export const metadata = {
  title: "CommerceCompare",
  description: "Compare products across e-commerce sources"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="bg-gradient-to-r from-brand-600 to-indigo-600 text-white">
          <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between">
            <h1 className="font-bold text-xl">CommerceCompare</h1>
            <nav className="space-x-4 text-sm">
              <a href="/">Home</a>
              <a href="/compare">Compare</a>
              <a href="/watchlist">Watchlist</a>
              <a href="/admin">Admin</a>
            </nav>
          </div>
        </header>
        <main className="max-w-6xl mx-auto p-4 space-y-4">{children}</main>
      </body>
    </html>
  );
}
