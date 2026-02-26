export default function AdminPage() {
  return (
    <div className="space-y-4">
      <div className="card">
        <h2 className="text-xl font-semibold">Admin Console</h2>
        <p className="text-sm text-slate-600">Manage sources, moderation queue, cache and API health.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card"><h3 className="font-semibold">Data Sources</h3><p className="text-sm">API keys, scraping endpoint toggles.</p></div>
        <div className="card"><h3 className="font-semibold">Moderation</h3><p className="text-sm">Approve/reject reviews and Q&A.</p></div>
        <div className="card"><h3 className="font-semibold">System Health</h3><p className="text-sm">Redis, queue depth, cache hit rate.</p></div>
      </div>
    </div>
  );
}
