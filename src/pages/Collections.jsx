import { Link, useSearchParams } from "react-router-dom";
import { useState } from "react";
import { ChevronRight, Home } from "lucide-react";

import ProductCard from "../components/ProductCard";
import { collections, products, shopCategories } from "../data/dummyData";

export default function Collections({ requireAuth }) {
  const [params] = useSearchParams();

  const category = params.get("category");
  const collection = params.get("collection");

  const selectedCategory = shopCategories.find(
    (item) => item.id === category
  );

  const selectedCollection = collections.find(
    (item) => item.id === collection
  );

  const list = category
    ? products.filter((product) => product.categoryId === category)
    : collection
      ? products.filter((product) => product.collectionId === collection)
      : [];

  const [visible, setVisible] = useState(12);

  const pageTitle =
    selectedCategory?.name ||
    selectedCollection?.name ||
    "School Uniform Collections";

  const pageDescription = selectedCategory
    ? `Explore all ${selectedCategory.name.toLowerCase()} products designed for comfortable and smart schoolwear.`
    : selectedCollection?.description ||
      "Explore our complete range of quality school uniform collections designed for everyday school requirements.";

  return (
    <main className="bg-[#f7f8fa]">

      {/* =====================================================
          HERO + CENTERED BREADCRUMB
      ====================================================== */}
      <section className="bg-[#243346] py-8 text-white sm:py-10 lg:py-12">
        <div className="container-site">

          {/* Breadcrumb */}
          <div className="mb-4 flex items-center justify-center gap-2 overflow-x-auto whitespace-nowrap text-sm">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-semibold text-slate-300 transition hover:text-[#D9A537]"
            >
              <Home size={15} />
              Home
            </Link>

            <ChevronRight
              size={15}
              className="shrink-0 text-slate-500"
            />

            <Link
              to="/collections"
              className={`font-semibold transition ${
                category || collection
                  ? "text-slate-300 hover:text-[#D9A537]"
                  : "text-[#D9A537]"
              }`}
            >
              Collections
            </Link>

            {selectedCategory && (
              <>
                <ChevronRight
                  size={15}
                  className="shrink-0 text-slate-500"
                />

                <span className="font-semibold text-[#D9A537]">
                  {selectedCategory.name}
                </span>
              </>
            )}

            {selectedCollection && (
              <>
                <ChevronRight
                  size={15}
                  className="shrink-0 text-slate-500"
                />

                <span className="font-semibold text-[#D9A537]">
                  {selectedCollection.name}
                </span>
              </>
            )}
          </div>

          {/* Hero Content */}
          <div className="text-center">

            <p className="text-sm font-extrabold uppercase tracking-[.2em] text-[#D9A537]">
              {category || collection ? "Shop" : "Our Collections"}
            </p>

            <h1 className="mt-3 text-4xl font-black sm:text-5xl lg:text-6xl">
              {pageTitle}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              {pageDescription}
            </p>

          </div>
        </div>
      </section>

      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}
      <div className="container-site py-10 sm:py-14">

        {/* =================================================
            ALL COLLECTIONS PAGE
        ================================================== */}
        {!category && !collection && (
          <>
            {/* Section Heading */}
            <div className="mb-9 text-center">
              <p className="text-sm font-extrabold uppercase tracking-[.2em] text-[#D9A537]">
                Explore
              </p>

              <h2 className="mt-2 text-3xl font-black text-[#243346] sm:text-4xl">
                Shop Our Collections
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-slate-500">
                Choose a collection and discover all the related school
                uniform products.
              </p>
            </div>

            {/* Collection Cards */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

              {collections.map((item) => (
                <Link
                  key={item.id}
                  to={`/collections?collection=${item.id}`}
                  className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* Image */}
                  <div className="overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-5">

                    <h2 className="text-xl font-black text-[#243346] transition group-hover:text-[#D9A537]">
                      {item.name}
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                      {item.description}
                    </p>

                    {/* <span className="mt-5 inline-flex items-center font-bold text-[#D9A537]">
                      View Collection
                      <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </span> */}

                  </div>
                </Link>
              ))}

            </div>
          </>
        )}

        {/* =================================================
            CATEGORY / COLLECTION PRODUCTS
        ================================================== */}
        {(category || collection) && (
          <>
            {/* Products Heading */}
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

              <div>
                <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
                  Related Products
                </p>

                <h2 className="mt-1 text-2xl font-black text-[#243346] sm:text-3xl">
                  All {pageTitle} Products
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Browse all products available in this category.
                </p>
              </div>

              <span className="text-sm font-semibold text-slate-500">
                {list.length} Products
              </span>

            </div>

            {/* Product Grid */}
            {list.length > 0 ? (
             <div
              className=" grid grid-cols-2  gap-2 sm:grid-cols-3
                sm:gap-4 lg:grid-cols-4 lg:gap-5 "
            >
              {list.slice(0, visible).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  requireAuth={requireAuth}
                />
              ))}
            </div>
            ) : (
              /* Empty State */
              <div className="rounded-3xl bg-white px-6 py-16 text-center shadow-sm">

                <div className="mx-auto max-w-md">

                  <h2 className="text-2xl font-black text-[#243346]">
                    No Products Found
                  </h2>

                  <p className="mt-3 leading-7 text-slate-500">
                    There are currently no products available in this
                    collection.
                  </p>

                  <Link
                    to="/collections"
                    className="btn-gold mt-6 inline-flex"
                  >
                    View All Collections
                  </Link>

                </div>

              </div>
            )}

            {/* =================================================
                LOAD MORE
            ================================================== */}
            {list.length > visible && (
              <div className="mt-10 flex justify-center">

                <button
                  type="button"
                  onClick={() =>
                    setVisible((current) =>
                      Math.min(current + 8, list.length)
                    )
                  }
                  className="btn-gold min-w-[190px] px-8"
                >
                  Load More Products
                </button>

              </div>
            )}

            {/* All Products Button after everything */}
            {list.length > 0 && (
              <div className="mt-14 text-center">

                <Link
                  to="/collections"
                  className="font-bold text-[#243346] transition hover:text-[#D9A537]"
                >
                  ← Back to All Collections
                </Link>

              </div>
            )}
          </>
        )}

      </div>
    </main>
  );
}