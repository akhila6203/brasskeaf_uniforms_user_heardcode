import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/dummyData";

export default function SearchModal({ onClose }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products.filter(p => `${p.name} ${p.category}`.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="fixed inset-0 z-[80] bg-[#243346]/70 p-4 backdrop-blur-sm" onMouseDown={onClose}>
      <div className="mx-auto mt-16 max-w-2xl rounded-2xl bg-white p-5 shadow-2xl" onMouseDown={e => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-[#243346]">Search Uniforms</h2>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-slate-100"><X size={20}/></button>
        </div>
        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={19}/>
          <input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="Search school uniforms, corporate uniforms..." className="input-field pl-10"/>
        </div>
        <div className="mt-5 max-h-[55vh] overflow-auto">
          {results.length ? results.map(p => (
            <Link key={p.id} to={`/products/${p.id}`} onClick={onClose} className="flex items-center gap-4 rounded-xl p-3 hover:bg-slate-50">
              <img src={p.image} alt={p.name} className="h-16 w-16 rounded-lg object-cover"/>
              <div className="flex-1"><p className="font-bold text-[#243346]">{p.name}</p><p className="text-sm text-slate-500">{p.category}</p></div>
              <strong className="text-[#D9A537]">₹{p.price}</strong>
            </Link>
          )) : <p className="py-10 text-center text-slate-500">No products found.</p>}
        </div>
      </div>
    </div>
  );
}