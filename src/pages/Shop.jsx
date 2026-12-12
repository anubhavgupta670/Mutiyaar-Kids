import { useEffect, useMemo, useRef, useState } from "react";

import { Link, useSearchParams } from "react-router-dom";

import {
  Search,
  SlidersHorizontal,
  X,
  PackageSearch,
  RotateCcw,
} from "lucide-react";

import products, { categories, colours, sizes } from "../data/products";

import ProductCard from "../components/ProductCard";
import formatCurrency from "../utils/formatCurrency";

const MAX_PRICE = Math.max(...products.map((product) => product.price));

const sortOptions = [
  ["featured", "Featured"],
  ["newest", "Newest arrivals"],
  ["popular", "Most popular"],
  ["price-low", "Price: Low to High"],
  ["price-high", "Price: High to Low"],
  ["name-az", "Name: A to Z"],
  ["name-za", "Name: Z to A"],
];

function FilterSection({ title, children }) {
  return (
    <section className="border-b border-black/10 py-6">
      <h3 className="mb-4 text-lg font-bold">{title}</h3>

      {children}
    </section>
  );
}

function QuickView({ product, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[92%] max-w-3xl overflow-y-auto rounded-[28px] bg-[#fff9ef] p-0 text-[#25231f] shadow-2xl backdrop:bg-black/50"
      aria-labelledby="quick-view-title"
    >
      <div className="relative grid gap-6 p-6 md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product preview"
          className="absolute right-4 top-4 z-10 rounded-full bg-white p-2 shadow"
        >
          <X size={20} />
        </button>

        <div
          className="flex aspect-square items-center justify-center overflow-hidden rounded-[24px]"
          style={{
            backgroundColor: product.background,
          }}
        >
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-[120px]" aria-hidden="true">
              {product.symbol}
            </span>
          )}
        </div>

        <div className="flex flex-col justify-center py-4">
          <p className="eyebrow">{product.category}</p>

          <h2 id="quick-view-title" className="my-4 text-4xl font-bold">
            {product.name}
          </h2>

          <div className="flex items-center gap-3">
            <p className="text-xl font-bold">{formatCurrency(product.price)}</p>

            {product.originalPrice && (
              <p className="text-sm text-black/50 line-through">
                {formatCurrency(product.originalPrice)}
              </p>
            )}
          </div>

          <p className="my-5 text-sm leading-7 text-black/70">
            {product.description}
          </p>

          <p className="mb-3 text-sm font-bold">Available sizes</p>

          <div className="flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <span
                key={size}
                className="rounded-full border border-black/20 px-3 py-2 text-xs"
              >
                {size}
              </span>
            ))}
          </div>

          <p className="mt-5 text-xs text-black/60">Colour: {product.colour}</p>

          <Link
            to={`/product/${product.slug}`}
            onClick={onClose}
            className="btn-dark mt-6"
          >
            View full product details
          </Link>
        </div>
      </div>
    </dialog>
  );
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("q") || "";

  const selectedCategory = searchParams.get("category") || "all";

  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColours, setSelectedColours] = useState([]);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [sortBy, setSortBy] = useState("featured");
  const [saleOnly, setSaleOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [quickView, setQuickView] = useState(null);

  const searchRef = useRef(null);

  useEffect(() => {
    if (searchParams.get("search") === "1") {
      searchRef.current?.focus();
    }
  }, [searchParams]);

  function updateParam(key, value) {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous);

        if (!value || value === "all") {
          next.delete(key);
        } else {
          next.set(key, value);
        }

        next.delete("search");

        return next;
      },
      { replace: true },
    );
  }

  function toggleSize(size) {
    setSelectedSizes((previous) =>
      previous.includes(size)
        ? previous.filter((item) => item !== size)
        : [...previous, size],
    );
  }

  function toggleColour(colour) {
    setSelectedColours((previous) =>
      previous.includes(colour)
        ? previous.filter((item) => item !== colour)
        : [...previous, colour],
    );
  }

  function resetFilters() {
    setSearchParams({});
    setSelectedSizes([]);
    setSelectedColours([]);
    setMaxPrice(MAX_PRICE);
    setSortBy("featured");
    setSaleOnly(false);
  }

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = products.filter((product) => {
      const searchableText = [
        product.name,
        product.category,
        product.colour,
        product.description,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = !query || searchableText.includes(query);

      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;

      const matchesSizes =
        selectedSizes.length === 0 ||
        selectedSizes.some((size) => product.sizes.includes(size));

      const matchesColours =
        selectedColours.length === 0 ||
        selectedColours.includes(product.colour);

      const matchesPrice = product.price <= maxPrice;

      const matchesSale =
        !saleOnly ||
        (product.originalPrice && product.originalPrice > product.price);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesSizes &&
        matchesColours &&
        matchesPrice &&
        matchesSale
      );
    });

    switch (sortBy) {
      case "price-low":
        return result.sort((a, b) => a.price - b.price);

      case "price-high":
        return result.sort((a, b) => b.price - a.price);

      case "name-az":
        return result.sort((a, b) => a.name.localeCompare(b.name));

      case "name-za":
        return result.sort((a, b) => b.name.localeCompare(a.name));

      case "newest":
        return result.sort(
          (a, b) => Number(b.isNew) - Number(a.isNew) || b.id - a.id,
        );

      case "popular":
        return result.sort((a, b) => b.popularity - a.popularity);

      default:
        return result;
    }
  }, [
    search,
    selectedCategory,
    selectedSizes,
    selectedColours,
    maxPrice,
    sortBy,
    saleOnly,
  ]);

  const activeFilterCount =
    Number(selectedCategory !== "all") +
    selectedSizes.length +
    selectedColours.length +
    Number(maxPrice < MAX_PRICE) +
    Number(saleOnly);

  return (
    <main>
      {/* SHOP HERO */}

      <section className="container-custom py-6">
        <div className="rounded-[32px] bg-[#ded2f7] px-6 py-16 text-center md:py-24">
          <p className="eyebrow">The Mutiyaar edit</p>

          <h1 className="my-6 text-5xl font-bold md:text-8xl">
            Little clothes.
            <br />
            <em className="text-[#c94734]">Big energy.</em>
          </h1>

          <p className="mx-auto max-w-xl text-sm leading-7 md:text-base">
            Discover colourful favourites for every little adventure, every mood
            and every personality.
          </p>
        </div>
      </section>

      {/* CATEGORY NAVIGATION */}

      <section className="container-custom py-8">
        <div className="flex flex-wrap justify-center gap-3">
          {["all", ...categories].map((category) => (
            <button
              type="button"
              key={category}
              onClick={() => updateParam("category", category)}
              aria-pressed={selectedCategory === category}
              className={`rounded-full border px-5 py-3 text-sm font-semibold capitalize transition-colors ${
                selectedCategory === category
                  ? "border-[#25231f] bg-[#25231f] text-white"
                  : "border-black/15 hover:bg-[#ffda65]"
              }`}
            >
              {category === "all" ? "Shop all" : category}
            </button>
          ))}
        </div>
      </section>

      {/* SHOP CONTENT */}

      <section className="container-custom pb-24">
        {/* SEARCH AND SORT TOOLBAR */}

        <div className="mb-8 flex flex-col gap-4 border-b border-black/10 pb-6 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-black/50"
            />

            <input
              ref={searchRef}
              type="search"
              value={search}
              onChange={(event) => updateParam("q", event.target.value)}
              placeholder="Find something colourful..."
              aria-label="Search products"
              className="w-full rounded-full border border-black/15 bg-white py-3.5 pl-12 pr-5"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((previous) => !previous)}
            aria-expanded={showFilters}
            className="flex items-center justify-center gap-2 rounded-full border border-black/20 px-5 py-3 text-sm font-semibold lg:hidden"
          >
            <SlidersHorizontal size={17} />
            Filters
            {activeFilterCount > 0 && (
              <span className="rounded-full bg-[#ffda65] px-2 py-1 text-xs">
                {activeFilterCount}
              </span>
            )}
          </button>

          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            aria-label="Sort products"
            className="rounded-full border border-black/15 bg-white px-5 py-3.5 text-sm"
          >
            {sortOptions.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
          {/* FILTER SIDEBAR */}

          <aside
            className={`rounded-[24px] border border-black/10 p-5 lg:block ${
              showFilters ? "block" : "hidden"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-2xl font-bold">Filters</h2>

              <button
                type="button"
                onClick={resetFilters}
                className="flex items-center gap-1 text-xs font-semibold text-[#c94734]"
              >
                <RotateCcw size={13} />
                Reset
              </button>
            </div>

            {/* CATEGORY FILTER */}

            <FilterSection title="Category">
              <div className="flex flex-col gap-3">
                {["all", ...categories].map((category) => (
                  <label
                    key={category}
                    className="flex cursor-pointer items-center gap-3 text-sm capitalize"
                  >
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === category}
                      onChange={() => updateParam("category", category)}
                      className="accent-[#c94734]"
                    />

                    {category === "all" ? "All products" : category}
                  </label>
                ))}
              </div>
            </FilterSection>

            {/* SIZE FILTER */}

            <FilterSection title="Size">
              <div className="flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <button
                    type="button"
                    key={size}
                    onClick={() => toggleSize(size)}
                    aria-pressed={selectedSizes.includes(size)}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
                      selectedSizes.includes(size)
                        ? "border-[#25231f] bg-[#25231f] text-white"
                        : "border-black/15 hover:bg-[#ffda65]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </FilterSection>

            {/* COLOUR FILTER */}

            <FilterSection title="Colour">
              <div className="flex flex-col gap-3">
                {colours.map((colour) => (
                  <label
                    key={colour.name}
                    className="flex cursor-pointer items-center gap-3 text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={selectedColours.includes(colour.name)}
                      onChange={() => toggleColour(colour.name)}
                      className="accent-[#c94734]"
                    />

                    <span
                      className="h-5 w-5 rounded-full border border-black/10"
                      style={{
                        backgroundColor: colour.hex,
                      }}
                    />

                    {colour.name}
                  </label>
                ))}
              </div>
            </FilterSection>

            {/* PRICE FILTER */}

            <FilterSection title="Price">
              <input
                type="range"
                min="0"
                max={MAX_PRICE}
                step="1"
                value={maxPrice}
                onChange={(event) => setMaxPrice(Number(event.target.value))}
                aria-label="Maximum product price"
                className="w-full accent-[#c94734]"
              />

              <div className="mt-3 flex justify-between text-xs font-semibold">
                <span>₹0</span>

                <span>{formatCurrency(maxPrice)}</span>
              </div>
            </FilterSection>

            {/* SALE FILTER */}

            <FilterSection title="Special offers">
              <label className="flex cursor-pointer items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={saleOnly}
                  onChange={(event) => setSaleOnly(event.target.checked)}
                  className="accent-[#c94734]"
                />
                Sale items only
              </label>
            </FilterSection>

            <button
              type="button"
              onClick={() => setShowFilters(false)}
              className="btn-dark mt-5 w-full lg:hidden"
            >
              Show {filteredProducts.length} products
            </button>
          </aside>

          {/* PRODUCT RESULTS */}

          <div className="min-w-0">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p aria-live="polite" className="text-sm text-black/60">
                Showing{" "}
                <strong className="text-[#25231f]">
                  {filteredProducts.length}
                </strong>{" "}
                of {products.length} products
              </p>

              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="flex items-center gap-2 rounded-full bg-[#ded2f7] px-4 py-2 text-xs font-semibold"
                >
                  {activeFilterCount} active filters
                  <X size={14} />
                </button>
              )}
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-7 xl:grid-cols-3 2xl:grid-cols-4">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={setQuickView}
                  />
                ))}
              </div>
            ) : (
              <div className="flex min-h-[450px] flex-col items-center justify-center rounded-[28px] bg-[#ded2f7] p-8 text-center">
                <PackageSearch size={65} strokeWidth={1} />

                <h2 className="my-5 text-4xl font-bold">Nothing found.</h2>

                <p className="mb-7 max-w-sm text-sm leading-7">
                  Try a different search or clear your filters to discover more
                  colourful favourites.
                </p>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="btn-dark"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* QUICK VIEW MODAL */}

      {quickView && (
        <QuickView product={quickView} onClose={() => setQuickView(null)} />
      )}
    </main>
  );
}
