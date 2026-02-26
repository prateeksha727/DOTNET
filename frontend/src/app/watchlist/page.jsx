export default function WatchlistPage() {
  return (
    <div className="card">
      <h2 className="text-xl font-semibold">My Watchlist</h2>
      <p className="text-slate-600 mt-1">Track favorites and receive price-drop alerts.</p>
      <ul className="list-disc pl-5 mt-2 text-sm text-slate-700">
        <li>iPhone Pro — alert at $799</li>
        <li>Gaming Laptop X — alert at $1299</li>
      </ul>
    </div>
  );
}
