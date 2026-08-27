import {
  ArrowLeft,
  ChevronDown,
  FileText,
  Minus,
  Plus,
  Ruler,
  ShoppingCart,
  Truck,
  X,
  Zap,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { products, shopCategories } from "../data/dummyData";
import { useCart } from "../context/CartContext";
import SizeSelectModal from "../components/SizeSelectModal";
import ProductCard from "../components/ProductCard";
import Breadcrumb from "../components/Breadcrumb";

export default function ProductDetails({ requireAuth }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find(
    (p) => p.id === Number(id)
  );

  const { addToCart } = useCart();

  const [image, setImage] = useState(product?.image || "");
  const [selectedSize, setSelectedSize] = useState("");
  const [qty, setQty] = useState(1);
  const [open, setOpen] = useState(false);
  const [action, setAction] = useState("cart");

  const [productDetailsOpen, setProductDetailsOpen] = useState(true);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    if (!product) return;

    setImage(product.image || "");
    setSelectedSize("");
    setQty(1);

    const old = JSON.parse(
      localStorage.getItem("uniforms_recent") || "[]"
    );

    const next = [
      product.id,
      ...old.filter((x) => x !== product.id),
    ].slice(0, 6);

    localStorage.setItem(
      "uniforms_recent",
      JSON.stringify(next)
    );
  }, [product]);

  if (!product) {
    return (
      <main className="container-site py-24 text-center">
        <h1 className="text-3xl font-black text-[#243346]">
          Product not found
        </h1>

        <Link
          to="/products"
          className="btn-gold mt-6 inline-flex"
        >
          Back to Products
        </Link>
      </main>
    );
  }

  const category = shopCategories.find(
    (x) => x.id === product.categoryId
  );

  const similar = products
    .filter(
      (p) =>
        p.categoryId === product.categoryId &&
        p.id !== product.id
    )
    .slice(0, 4);

  const recentIds = JSON.parse(
    localStorage.getItem("uniforms_recent") || "[]"
  ).filter((x) => x !== product.id);

  const recent = recentIds
    .map((x) => products.find((p) => p.id === x))
    .filter(Boolean)
    .slice(0, 4);

  const productImages =
    product.images && product.images.length > 0
      ? product.images
      : [product.image];

  const proceed = (type) => {
    if (requireAuth && !requireAuth()) return;

    setAction(type);

    if (!selectedSize) {
      setOpen(true);
      return;
    }

    for (let i = 0; i < qty; i++) {
      addToCart(product, selectedSize);
    }

    if (type === "buy") {
      navigate("/cart");
    }
  };

  const confirm = () => {
    if (!selectedSize) return;

    for (let i = 0; i < qty; i++) {
      addToCart(product, selectedSize);
    }

    setOpen(false);

    if (action === "buy") {
      navigate("/cart");
    }
  };

  return (
    <main className="bg-white">

      {/* =====================================================
          BREADCRUMB
          ===================================================== */}
      <Breadcrumb
        items={[
          {
            label: "Products",
            to: "/products",
          },
          {
            label: category?.name || product.category,
            to: `/collections?category=${product.categoryId}`,
          },
          {
            label: product.name,
          },
        ]}
      />

      {/* =====================================================
          MAIN PRODUCT SECTION
          ===================================================== */}
      <div className="container-site py-7 sm:py-10 lg:py-12">

        {/* Back */}
        <Link
          to="/products"
          className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-[#D9A537]"
        >
          <ArrowLeft size={16} />
          Back to Products
        </Link>

        <div className="grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-14">

          {/* =================================================
              LEFT IMAGE GALLERY
              ================================================= */}
          <div className="lg:sticky lg:top-24">

            {/* Main Image */}
            <div className="overflow-hidden rounded-3xl bg-slate-100">
              <img
                src={image}
                alt={product.name}
                className="h-[380px] w-full object-cover transition duration-500 sm:h-[500px] md:h-[560px] lg:h-[600px]"
              />
            </div>

            {/* Thumbnails */}
            {productImages.length > 0 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                {productImages.map((img, index) => (
                  <button
                    key={`${img}-${index}`}
                    type="button"
                    onClick={() => setImage(img)}
                    className={`shrink-0 overflow-hidden rounded-xl border-2 transition ${
                      image === img
                        ? "border-[#D9A537]"
                        : "border-transparent"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${index + 1}`}
                      className="h-20 w-20 object-cover sm:h-24 sm:w-24"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* =================================================
              RIGHT SIDE CONTENT
              ================================================= */}
          <div className="lg:sticky lg:top-24">

            {/* Category */}
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
              {product.category}
            </p>

            {/* Product Name */}
            <h1 className="mt-2 text-3xl font-black leading-tight text-[#243346] sm:text-4xl lg:text-[40px]">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <b className="text-3xl text-[#243346]">
                ₹{product.price}
              </b>

              <span className="text-base text-slate-400 line-through">
                ₹{product.oldPrice}
              </span>

              <span className="rounded-full bg-[#D9A537]/15 px-3 py-1 text-xs font-bold text-[#9A6F10]">
                {product.discount}% OFF
              </span>
            </div>

            {/* =================================================
                SELECT SIZE
                ================================================= */}
            <div className="mt-7">

              <div className="flex items-center justify-between">
                <label className="text-sm font-extrabold text-[#243346]">
                  Select Size
                </label>

                <span className="text-xs font-semibold text-slate-400">
                  Required
                </span>
              </div>

              <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-7">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-xl border px-2 py-3 text-sm font-bold transition ${
                      selectedSize === size
                        ? "border-[#D9A537] bg-[#D9A537] text-[#243346]"
                        : "border-slate-200 bg-white text-[#243346] hover:border-[#D9A537]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              {!selectedSize && (
                <p className="mt-2 text-xs font-semibold text-slate-400">
                  Please select a size before adding to cart.
                </p>
              )}
            </div>

            {/* =================================================
                QUANTITY
                ================================================= */}
            <div className="mt-6 flex items-center gap-3">
              <span className="text-sm font-extrabold text-[#243346]">
                Quantity
              </span>

              <div className="flex items-center rounded-xl border border-slate-200">
                <button
                  type="button"
                  onClick={() =>
                    setQty((q) => Math.max(1, q - 1))
                  }
                  className="p-3 text-[#243346] transition hover:text-[#D9A537]"
                >
                  <Minus size={16} />
                </button>

                <span className="w-10 text-center font-bold text-[#243346]">
                  {qty}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQty((q) => q + 1)
                  }
                  className="p-3 text-[#243346] transition hover:text-[#D9A537]"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* =================================================
                BUTTONS
                BUY NOW + ADD TO CART SIDE BY SIDE
                ================================================= */}
            <div className="mt-7 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => proceed("cart")}
                className="btn-gold px-3 text-sm sm:px-5 sm:text-base"
              >
                <ShoppingCart size={18} />
                Add to Cart
              </button>
              <button
                type="button"
                onClick={() => proceed("buy")}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#243346] px-3 py-3.5 text-sm font-bold text-white transition hover:bg-[#1E2E3E] sm:px-5 sm:text-base"
              >
                <Zap size={18} />
                Buy Now
              </button>

            </div>

            {/* =================================================
                PRODUCT DETAILS ACCORDION
                OPEN BY DEFAULT
                ================================================= */}
            <div className="mt-7 border-t border-slate-200">

              <button type="button" onClick={() => setProductDetailsOpen((value) => !value)} className="flex w-full items-center justify-between py-5 text-left">
                <div className="flex items-center gap-2">
                  <FileText size={19} className="text-[#D9A537]" />
                  <span className="text-lg font-black text-[#243346]">Product Details</span>
                </div>

                <ChevronDown size={21} className={`text-[#243346] transition-transform duration-300 ${productDetailsOpen ? "rotate-180" : ""}`} />
              </button>
              {productDetailsOpen && (
                <div className="pb-6">
                  <p className="leading-7 text-slate-600">
                    {product.description}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-[#f7f8fa] p-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                        Fabric
                      </p>

                      <p className="mt-1 text-sm font-bold text-[#243346]">
                        {product.fabric}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#f7f8fa] p-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                        Stock
                      </p>

                      <p className="mt-1 text-sm font-bold text-[#243346]">
                        {product.stock} available
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* =================================================
                SIZE GUIDE ACCORDION
                OPEN BY DEFAULT
                ================================================= */}
            <div className="border-t border-slate-200">

              <button
                type="button"
                onClick={() =>
                  setSizeGuideOpen(
                    (value) => !value
                  )
                }
                className="flex w-full items-center justify-between py-5 text-left"
              >
                <div className="flex items-center gap-2">
                  <Ruler
                    size={19}
                    className="text-[#D9A537]"
                  />

                  <span className="text-lg font-black text-[#243346]">
                    Size Guide
                  </span>
                </div>

                <ChevronDown
                  size={21}
                  className={`text-[#243346] transition-transform duration-300 ${
                    sizeGuideOpen
                      ? "rotate-180"
                      : ""
                  }`}
                />
              </button>

              {sizeGuideOpen && (
                <div className="pb-6">

                  <p className="mb-4 text-sm leading-6 text-slate-500">
                    Please refer to the available size options below
                    and choose the size that fits you best.
                  </p>

                  <div className="overflow-x-auto rounded-2xl border border-slate-200">
                    <table className="w-full min-w-[420px] text-left text-sm">
                      <thead className="bg-[#f7f8fa]">
                        <tr>
                          <th className="px-4 py-3 font-extrabold text-[#243346]">
                            Size
                          </th>

                          <th className="px-4 py-3 font-extrabold text-[#243346]">
                            Chest
                          </th>

                          <th className="px-4 py-3 font-extrabold text-[#243346]">
                            Waist
                          </th>

                          <th className="px-4 py-3 font-extrabold text-[#243346]">
                            Length
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {product.sizes.map((size, index) => (
                          <tr
                            key={size}
                            className="border-t border-slate-100"
                          >
                            <td className="px-4 py-3 font-bold text-[#243346]">
                              {size}
                            </td>

                            <td className="px-4 py-3 text-slate-500">
                              {30 + index * 2} in
                            </td>

                            <td className="px-4 py-3 text-slate-500">
                              {26 + index * 2} in
                            </td>

                            <td className="px-4 py-3 text-slate-500">
                              {22 + index * 2} in
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* =================================================
                DELIVERY
                ================================================= */}
            <div className="border-t border-slate-200 py-5">

              <div className="flex items-start gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D9A537]/15 text-[#9A6F10]">
                  <Truck size={19} />
                </div>

                <div>
                  <h3 className="text-sm font-black text-[#243346]">
                    Delivery
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    Reliable delivery with your order carefully packed
                    and shipped to your selected address.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* =====================================================
          SIMILAR + RECENTLY VIEWED
          SAME BACKGROUND
          ===================================================== */}
      {(similar.length > 0 || recent.length > 0) && (
        <section className="bg-[#f7f8fa] py-12 sm:py-16">

          {/* =================================================
              SIMILAR PRODUCTS
              ================================================= */}
          {similar.length > 0 && (
            <div className="container-site">

              <div className="mb-6">
                <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
                  You May Also Like
                </p>

                <h2 className="mt-1 text-2xl font-black text-[#243346] sm:text-3xl">
                  Similar Products
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
                {similar.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    requireAuth={requireAuth}
                  />
                ))}
              </div>

            </div>
          )}

          {/* =================================================
              RECENTLY VIEWED
              ================================================= */}
          {recent.length > 0 && (
            <div className="container-site mt-14 sm:mt-16">

              <div className="mb-6">
                <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#D9A537]">
                  Continue Shopping
                </p>

                <h2 className="mt-1 text-2xl font-black text-[#243346] sm:text-3xl">
                  Recently Viewed
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
                {recent.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    requireAuth={requireAuth}
                  />
                ))}
              </div>

            </div>
          )}

        </section>
      )}

      {/* =====================================================
          SIZE SELECT MODAL
          ===================================================== */}
      <SizeSelectModal
        product={product}
        open={open}
        size={selectedSize}
        setSize={setSelectedSize}
        onConfirm={confirm}
        onClose={() => setOpen(false)}
        action={
          action === "buy"
            ? "Continue to Cart"
            : "Select Size & Add to Cart"
        }
      />

    </main>
  );
}