import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { useState } from "react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/dummyData";

export default function Products({ requireAuth }) {
  const [visibleRows, setVisibleRows] = useState(3);

  const productsPerRow = 2;

  const visibleProducts = products.slice(
    0,
    visibleRows * productsPerRow
  );

  const hasMoreProducts = visibleProducts.length < products.length;

  const handleLoadMore = () => {
    setVisibleRows((prev) => prev + 2);
  };

  return (
    <main>
      {/* =====================================================
          HERO / BREADCRUMB SECTION
          Same style as About page
          ===================================================== */}
      <section className="bg-[#243346] py-6 text-white sm:py-8 lg:py-10">
        <div className="container-site">

          {/* Breadcrumb */}
          <div className="mb-4 flex items-center justify-center gap-2 overflow-x-auto whitespace-nowrap text-sm">
            <Link to="/" className="inline-flex items-center gap-1.5 font-semibold text-slate-300 transition hover:text-[#D9A537]">
              <Home size={15} />
              Home
            </Link>

            <ChevronRight size={15} className="shrink-0 text-slate-500" />

            <span className="font-semibold text-[#D9A537]">
              Products
            </span>
          </div>

          {/* Hero Content */}
          <div className="text-center">
            <p className="text-sm font-extrabold uppercase tracking-[.2em] text-[#D9A537]">
              Shop
            </p>

            <h1 className="mt-2 text-4xl font-black sm:text-5xl lg:text-6xl">
              School Uniform Products
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Browse products from the Brass Leaf school-uniform database categories.
            </p>
          </div>

        </div>
      </section>

      {/* =====================================================
          PRODUCTS SECTION
          ===================================================== */}
      <section className="bg-[#f7f8fa]">
        <div className="container-site py-10 sm:py-14">

          {/* Products Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {visibleProducts.map((p) => (
              <ProductCard key={p.id} product={p} requireAuth={requireAuth} />
            ))}
          </div>

          {/* =================================================
              LOAD MORE BUTTON
              ================================================= */}
          {hasMoreProducts && (
            <div className="mt-10 flex justify-center">
              <button type="button" onClick={handleLoadMore} className="btn-gold">
                Load More
              </button>
            </div>
          )}

          {/* =================================================
              ALL PRODUCTS MESSAGE
              ================================================= */}
          {!hasMoreProducts && products.length > 0 && (
            <div className="mt-10 text-center">
              <p className="text-sm font-semibold text-slate-500">
                You have viewed all products.
              </p>
            </div>
          )}

        </div>
      </section>
    </main>
  );
}