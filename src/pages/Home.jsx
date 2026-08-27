import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Truck,
  Ruler,
} from "lucide-react";
import { Link } from "react-router-dom";
import HeroSlider from "../components/HeroSlider";
import ProductCard from "../components/ProductCard";
import ShopByCategory from "../components/ShopByCategory";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import { collections, products } from "../data/dummyData";

export default function Home({ requireAuth }) {
  return (
    <>
      <HeroSlider />
      <ShopByCategory />
      {/* =========================
    COLLECTIONS
========================= */}
<section className="section-pad bg-[#f7f8fa]">
  <div className="container-site">

    {/* Section Heading */}
    <div className="mx-auto mb-9 max-w-2xl text-center">
      <p className="text-sm font-extrabold uppercase tracking-[.2em] text-[#D9A537]">
        Collections
      </p>

      <h2 className="mt-2 text-3xl font-black text-[#243346] sm:text-4xl">
        Explore Our Collections
      </h2>
    </div>

    {/* Collection Cards */}
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">

      {collections.map((c) => (
        <Link
          key={c.id}
          to={`/collections?collection=${c.id}`}
          className="
            group
            overflow-hidden
            rounded-2xl
            bg-white
            shadow-sm
            transition
            duration-300
            hover:-translate-y-1
            hover:shadow-lg
          "
        >

          {/* Image */}
          <div className="overflow-hidden">
            <img
              src={c.image}
              alt={c.name}
              className="
                h-40
                w-full
                object-cover
                transition
                duration-500
                group-hover:scale-105

                sm:h-48
                lg:h-52
              "
            />
          </div>

          {/* Name */}
          <div className="flex items-center justify-between gap-2 px-4 py-4 sm:px-5 sm:py-5">

            <h3 className="text-sm font-black text-[#243346] sm:text-base lg:text-lg">
              {c.name}
            </h3>

            {/* <span
              className="
                flex
                h-8
                w-8
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-[#D9A537]/10
                text-[#D9A537]
                transition
                duration-300
                group-hover:bg-[#D9A537]
                group-hover:text-white
              "
            >
              <ArrowRight size={16} />
            </span> */}

          </div>

        </Link>
      ))}

    </div>

  </div>
</section>
      {/* =====================================================
    FEATURED PRODUCTS
===================================================== */}
<section className="section-pad bg-white">
  <div className="container-site">

    {/* =========================
        CENTER HEADING
    ========================== */}
    <div className="mx-auto mb-7 max-w-2xl text-center sm:mb-9">

      <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#D9A537] sm:text-sm">
        Featured
      </p>

      <h2 className="mt-2 text-2xl font-black text-[#243346] sm:text-3xl lg:text-4xl">
        School Uniform Products
      </h2>

      <p className="mx-auto mt-2 max-w-xl text-xs leading-5 text-slate-500 sm:mt-3 sm:text-sm sm:leading-6">
        Explore our popular school uniform products designed for
        comfort, quality and everyday school use.
      </p>

    </div>

    {/* =========================
        PRODUCT GRID
    ========================== */}
    <div
      className="
        grid

        /* MOBILE - 2 PRODUCTS */
        grid-cols-2
        gap-2

        /* TABLET - 3 PRODUCTS */
        sm:grid-cols-3
        sm:gap-4

        /* LAPTOP / DESKTOP - 4 PRODUCTS */
        lg:grid-cols-4
        lg:gap-5
      "
    >
      {products.slice(0, 8).map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          requireAuth={requireAuth}
        />
      ))}
    </div>

    {/* =========================
        VIEW ALL PRODUCTS
    ========================== */}
    <div className="mt-7 flex justify-center sm:mt-9">

      <Link
        to="/products"
        className="
          inline-flex
          h-10
          items-center
          justify-center
          gap-2
          rounded-xl
          border
          border-[#243346]
          px-5
          text-xs
          font-bold
          text-[#243346]
          transition
          duration-300
          hover:border-[#D9A537]
          hover:bg-[#D9A537]
          hover:text-[#243346]

          sm:h-11
          sm:px-7
          sm:text-sm
        "
      >
        View All Products
        <ArrowRight size={16} />
      </Link>

    </div>

  </div>
</section>
      <section className="section-pad bg-[#243346] text-white">
        <div className="container-site">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-sm font-extrabold uppercase tracking-[.2em] text-[#D9A537]">
              Why Choose Us
            </p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">
              Quality Schoolwear, Made Simple
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [
                ShieldCheck,
                "Quality Fabrics",
                "Comfortable materials for daily school use.",
              ],
              [
                Ruler,
                "Easy Sizing",
                "Select your exact size before adding to cart.",
              ],
              [Truck, "Reliable Delivery", "A simple shopping and order flow."],
              [
                CheckCircle2,
                "Easy Checkout",
                "Cart, checkout and success flow in one place.",
              ],
            ].map(([I, t, d]) => (
              <div
                key={t}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <I className="text-[#D9A537]" size={30} />
                <h3 className="mt-5 font-bold">{t}</h3>
                <p className="mt-2 text-sm text-slate-300">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Testimonials />
      <FAQ />
    </>
  );
}
