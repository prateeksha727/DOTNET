"use client";
import { useState } from "react";
import SearchBar from "../components/SearchBar";

export default function HomePage() {
  const [results, setResults] = useState([]);
  return (
    <div className="space-y-4">
      <section className="card bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <h2 className="text-2xl font-bold">Find the best product deal in seconds</h2>
        <p className="text-slate-600">Compare live price, stock, ratings, and reviews from multiple stores.</p>
      </section>
      <SearchBar onResults={(data) => setResults(data.items || [])} />
      <section className="grid md:grid-cols-2 gap-4">
        {results.map((p) => (
          <article key={`${p.source}-${p.externalId}`} className="card">
            <p className="text-xs text-slate-500 uppercase">{p.source}</p>
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-2xl font-bold text-brand-700">${p.price}</p>
            <p className="text-sm">⭐ {p.rating} ({p.reviewCount} reviews)</p>
          </article>
        ))}
      </section>
    </div>
  );
}
