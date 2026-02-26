"use client";
import { useEffect, useState } from "react";
import { api } from "../lib/api";

export default function SearchBar({ onResults }) {
  const [q, setQ] = useState("iphone");
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const t = setTimeout(async () => {
      if (!q) return;
      const data = await api(`/api/products/suggest?q=${encodeURIComponent(q)}`);
      setSuggestions(data);
    }, 250);
    return () => clearTimeout(t);
  }, [q]);

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-2">Smart Product Search</h2>
      <div className="flex gap-2">
        <input className="w-full border rounded-lg px-3 py-2" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products..." />
        <button className="btn-primary" onClick={async () => onResults(await api(`/api/products/search?q=${encodeURIComponent(q)}`))}>Search</button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <span key={s.id} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">{s.title}</span>
        ))}
      </div>
    </div>
  );
}
