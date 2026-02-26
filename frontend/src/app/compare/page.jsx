"use client";
import { useState } from "react";
import ComparisonTable from "../../components/ComparisonTable";
import { api } from "../../lib/api";

export default function ComparePage() {
  const [ids, setIds] = useState("amazon:AMZ-1,ebay:EBY-22");
  const [items, setItems] = useState([]);

  return (
    <div className="space-y-4">
      <div className="card">
        <h2 className="text-xl font-semibold">Compare up to 5 products</h2>
        <input className="w-full border rounded-lg px-3 py-2 mt-2" value={ids} onChange={(e) => setIds(e.target.value)} />
        <button className="btn-primary mt-2" onClick={async () => {
          const data = await api('/api/products/compare', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ids: ids.split(',').map((x) => x.trim()) }) });
          setItems(data.items);
        }}>Run Comparison</button>
      </div>
      <ComparisonTable items={items} />
    </div>
  );
}
