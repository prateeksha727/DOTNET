export default function ComparisonTable({ items }) {
  if (!items?.length) return <p className="text-slate-500">Select 2-5 items to compare.</p>;

  const rows = ["price", "rating", "availability"];

  return (
    <div className="card overflow-auto">
      <h3 className="text-lg font-semibold mb-2">Comparison Sheet</h3>
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr>
            <th className="text-left p-2 border-b">Metric</th>
            {items.map((p) => <th className="text-left p-2 border-b" key={p.externalId}>{p.title}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row}>
              <td className="font-medium p-2 border-b">{row}</td>
              {items.map((p) => <td className="p-2 border-b" key={`${row}-${p.externalId}`}>{String(p[row])}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
