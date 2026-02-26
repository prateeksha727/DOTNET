import PriceHistoryChart from "../../../components/PriceHistoryChart";
import { api } from "../../../lib/api";

export default async function ProductPage({ params }) {
  const history = await api(`/api/products/${params.id}/price-history`);

  return (
    <div className="space-y-4">
      <div className="card"><h2 className="text-xl font-bold">Product Detail: {params.id}</h2></div>
      <PriceHistoryChart points={history.points} />
      <div className="card">
        <h3 className="font-semibold mb-2">Reviews & Q&A</h3>
        <p className="text-sm text-slate-600">Starter placeholder for moderated reviews and customer questions.</p>
      </div>
    </div>
  );
}
