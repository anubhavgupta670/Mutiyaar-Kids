import { useEffect, useState } from "react";

import { Link, useParams } from "react-router-dom";

import {
  ChevronRight,
  Plus,
  Minus,
  Heart,
  ShoppingBag,
  Ruler,
  Truck,
  RotateCcw,
  ShieldCheck,
  PackageSearch,
} from "lucide-react";

import toast from "react-hot-toast";

import products, { getProductBySlug } from "../data/products";

import formatCurrency from "../utils/formatCurrency";
import useRecentlyViewed from "../hooks/useRecentlyViewed";

import ProductGallery from "../components/ProductGallery";
import SizeGuide from "../components/SizeGuide";
import RelatedProducts from "../components/RelatedProducts";

import useShopping from "../hooks/useShopping";

function Accordion({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="border-b border-black/10">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((previous) => !previous)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold"
      >
        {title}

        {open ? <Minus size={18} /> : <Plus size={18} />}
      </button>

      {open && (
        <div className="animate-fade-in pb-6 text-sm leading-7 text-black/65">
          {children}
        </div>
      )}
    </section>
  );
}

function ProductNotFound() {
  return (
    <main className="container-custom flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <PackageSearch size={75} strokeWidth={1} />

      <p className="eyebrow mt-6">Oops!</p>

      <h1 className="my-5 text-5xl font-bold">Little product lost.</h1>

      <p className="mb-8 text-black/60">
        We couldn't find the product you're looking for.
      </p>

      <Link to="/shop" className="btn-dark">
        Explore the shop
      </Link>
    </main>
  );
}

function ProductContent({ product }) {
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const { addToCart, toggleWishlist, isWishlisted } = useShopping();

  const wishlisted = isWishlisted(product.id);

  const recentIds = useRecentlyViewed(product.id);

  useEffect(() => {
    const previousTitle = document.title;

    document.title = `${product.name} — Mutiyaar Kids`;

    return () => {
      document.title = previousTitle;
    };
  }, [product.name]);

  const relatedProducts = products
    .filter(
      (item) => item.category === product.category && item.id !== product.id,
    )
    .slice(0, 4);

  const recentlyViewed = recentIds
    .map((id) => products.find((item) => item.id === id))
    .filter(Boolean)
    .slice(0, 4);

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  function selectSize(size) {
    setSelectedSize(size);
    setSizeError(false);
  }

  function handleAddToBag() {
    if (!selectedSize) {
      setSizeError(true);
      toast.error("Please select a size first.");
      return;
    }

    addToCart(product, selectedSize, quantity);
  }

  function handleWishlist() {
    toggleWishlist(product.id);
  }

  return (
    <main>
      {/* BREADCRUMBS */}

      <div className="container-custom flex flex-wrap items-center gap-2 py-6 text-xs text-black/60 md:text-sm">
        <Link to="/" className="hover:text-[#c94734]">
          Home
        </Link>

        <ChevronRight size={14} />

        <Link to="/shop" className="hover:text-[#c94734]">
          Shop
        </Link>

        <ChevronRight size={14} />

        <Link
          to={`/shop?category=${product.category}`}
          className="capitalize hover:text-[#c94734]"
        >
          {product.category}
        </Link>

        <ChevronRight size={14} />

        <span className="font-semibold text-[#25231f]">{product.name}</span>
      </div>

      {/* PRODUCT DETAILS */}

      <section className="container-custom grid items-start gap-10 pb-20 lg:grid-cols-2 lg:gap-16">
        {/* PRODUCT GALLERY */}

        <ProductGallery product={product} />

        {/* PRODUCT INFORMATION */}

        <div className="min-w-0 py-2">
          <p className="eyebrow capitalize">
            {product.category} / Mutiyaar edit
          </p>

          <h1 className="my-5 text-5xl font-bold leading-tight md:text-6xl">
            {product.name}
          </h1>

          {/* PRICE */}

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-3xl font-bold">
              {formatCurrency(product.price)}
            </span>

            {product.originalPrice && (
              <span className="text-lg text-black/45 line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}

            {discount > 0 && (
              <span className="rounded-full bg-[#dce8c8] px-4 py-2 text-xs font-bold">
                Save {discount}%
              </span>
            )}
          </div>

          <p className="mt-2 text-xs text-black/50">
            Sample price, inclusive of applicable taxes.
          </p>

          {/* DESCRIPTION */}

          <p className="my-7 leading-8 text-black/65">{product.description}</p>

          {/* COLOUR */}

          <div className="border-t border-black/10 py-6">
            <p className="mb-4 text-sm font-bold">Colour: {product.colour}</p>

            <div className="flex items-center gap-3">
              <span
                className="h-10 w-10 rounded-full border-2 border-[#25231f] ring-4 ring-white"
                style={{
                  backgroundColor: product.background,
                }}
              />

              <span className="text-sm">{product.colour}</span>
            </div>
          </div>

          {/* SIZE SELECTION */}

          <div className="border-t border-black/10 py-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-bold">
                Select size
                {selectedSize && (
                  <span className="ml-2 text-[#c94734]">— {selectedSize}</span>
                )}
              </p>

              <button
                type="button"
                onClick={() => setShowSizeGuide(true)}
                className="flex items-center gap-2 text-xs font-semibold underline underline-offset-4"
              >
                <Ruler size={16} />
                Size guide
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              {product.sizes.map((size) => (
                <button
                  type="button"
                  key={size}
                  onClick={() => selectSize(size)}
                  aria-pressed={selectedSize === size}
                  className={`min-w-[65px] rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                    selectedSize === size
                      ? "border-[#25231f] bg-[#25231f] text-white"
                      : "border-black/20 hover:bg-[#ffda65]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>

            {sizeError && (
              <p role="alert" className="mt-3 text-sm text-[#b42318]">
                Please select your preferred size.
              </p>
            )}
          </div>

          {/* QUANTITY */}

          <div className="border-t border-black/10 py-6">
            <p className="mb-4 text-sm font-bold">Quantity</p>

            <div className="flex items-center justify-between gap-5">
              <div className="inline-flex items-center overflow-hidden rounded-full border border-black/20">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                  onClick={() =>
                    setQuantity((previous) => Math.max(1, previous - 1))
                  }
                  className="p-4 hover:bg-[#ffda65]"
                >
                  <Minus size={18} />
                </button>

                <span
                  aria-live="polite"
                  className="min-w-10 text-center font-bold"
                >
                  {quantity}
                </span>

                <button
                  type="button"
                  aria-label="Increase quantity"
                  disabled={quantity >= 10}
                  onClick={() =>
                    setQuantity((previous) => Math.min(10, previous + 1))
                  }
                  className="p-4 hover:bg-[#ffda65]"
                >
                  <Plus size={18} />
                </button>
              </div>

              <div className="text-right">
                <p className="text-xs text-black/50">Subtotal</p>

                <p className="text-xl font-bold">
                  {formatCurrency(product.price * quantity)}
                </p>
              </div>
            </div>
          </div>

          {/* ADD TO BAG AND WISHLIST */}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleAddToBag}
              disabled={!product.inStock}
              className="btn-dark flex-1"
            >
              <ShoppingBag size={20} />

              {product.inStock ? "Add to bag" : "Out of stock"}
            </button>

            <button
              type="button"
              aria-label={
                wishlisted ? "Remove wishlist selection" : "Select for wishlist"
              }
              aria-pressed={wishlisted}
              onClick={handleWishlist}
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full border transition-colors ${
                wishlisted
                  ? "border-[#ff775f] bg-[#ff775f]"
                  : "border-black/20 hover:bg-[#ffda65]"
              }`}
            >
              <Heart size={23} fill={wishlisted ? "currentColor" : "none"} />
            </button>
          </div>

          <p className="mt-3 text-xs text-black/50">
            Your shopping selections are saved on this device.
          </p>

          {/* DELIVERY BENEFITS */}

          <div className="my-8 grid grid-cols-3 gap-3 rounded-2xl bg-[#dce8c8] p-5 text-center">
            <div>
              <Truck size={23} className="mx-auto mb-2" />
              <p className="text-xs font-semibold">Free shipping over ₹1,499</p>
            </div>

            <div>
              <RotateCcw size={23} className="mx-auto mb-2" />
              <p className="text-xs font-semibold">Easy returns</p>
            </div>

            <div>
              <ShieldCheck size={23} className="mx-auto mb-2" />
              <p className="text-xs font-semibold">Comfort first</p>
            </div>
          </div>

          {/* PRODUCT ACCORDIONS */}

          <div className="border-t border-black/10">
            <Accordion title="Product details" defaultOpen>
              <p>{product.description}</p>

              <p className="mt-3">Category: {product.category}</p>

              <p>Colour: {product.colour}</p>
            </Accordion>

            <Accordion title="Material and care">
              <p className="mb-3">Material: {product.material}</p>

              <ul className="list-disc space-y-2 pl-5">
                {product.care.map((instruction) => (
                  <li key={instruction}>{instruction}</li>
                ))}
              </ul>
            </Accordion>

            <Accordion title="Shipping and delivery">
              <p>
                Sample delivery estimate: 3–7 business days. Free shipping on
                orders over ₹1,499.
              </p>

              <Link
                to="/shipping"
                className="mt-3 inline-block font-semibold underline"
              >
                Shipping information
              </Link>
            </Accordion>

            <Accordion title="Returns and exchanges">
              <p>
                This demonstration store does not process real purchases or
                returns. A sample returns policy will be added to the website.
              </p>
            </Accordion>
          </div>
        </div>
      </section>

      {/* RELATED PRODUCTS */}

      <div className="border-t border-black/10">
        <RelatedProducts products={relatedProducts} />
      </div>

      {/* RECENTLY VIEWED */}

      {recentlyViewed.length > 0 && (
        <div className="border-t border-black/10">
          <RelatedProducts
            products={recentlyViewed}
            title="Seen something you love?"
            subtitle="Recently viewed"
          />
        </div>
      )}

      {/* SIZE GUIDE MODAL */}

      {showSizeGuide && <SizeGuide onClose={() => setShowSizeGuide(false)} />}
    </main>
  );
}

export default function ProductDetails() {
  const { slug } = useParams();

  const product = getProductBySlug(slug);

  if (!product) {
    return <ProductNotFound />;
  }

  return <ProductContent key={product.id} product={product} />;
}
