import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { shopCategories } from "../data/dummyData";
import { useRef } from "react";

export default function ShopByCategory() {
  const ref=useRef(null);
  const move=(n)=>ref.current?.scrollBy({left:n*260,behavior:"smooth"});
  return <section className="section-pad bg-white">
    <div className="container-site">
      <div className="mb-9 text-center">
        <p className="text-sm font-extrabold uppercase tracking-[.2em] text-[#D9A537]">Shop By Category</p>
        <h2 className="mt-2 text-3xl font-black text-[#243346] sm:text-4xl">Shop School Essentials</h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-500">Choose a category to view all related products.</p>
      </div>
      <div className="relative">
        <button onClick={()=>move(-1)} className="absolute left-0 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[#243346] shadow-xl ring-1 ring-slate-100 hover:bg-[#D9A537]" aria-label="Previous"><ChevronLeft size={22}/></button>
        <div ref={ref} className="flex snap-x snap-mandatory gap-7 overflow-x-auto px-8 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-10 sm:px-12">
          {shopCategories.map(c=><Link key={c.id} to={`/collections?category=${c.id}`} className="group min-w-[125px] snap-start text-center sm:min-w-[155px]">
            <div className="mx-auto aspect-square overflow-hidden rounded-full bg-slate-100 ring-1 ring-slate-200 transition duration-300 group-hover:-translate-y-1 group-hover:ring-2 group-hover:ring-[#D9A537]">
              <img src={c.image} alt={c.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-110"/>
            </div>
            <h3 className="mt-4 text-base font-extrabold text-[#243346] group-hover:text-[#D9A537]">{c.name}</h3>
          </Link>)}
        </div>
        <button onClick={()=>move(1)} className="absolute right-0 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[#243346] shadow-xl ring-1 ring-slate-100 hover:bg-[#D9A537]" aria-label="Next"><ChevronRight size={22}/></button>
      </div>
    </div>
  </section>;
}
