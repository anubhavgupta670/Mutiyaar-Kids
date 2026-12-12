import { Link } from "react-router-dom";
import { ArrowUpRight, Heart } from "lucide-react";

import formatCurrency from "../utils/formatCurrency";
import useShopping from "../hooks/useShopping";

export default function ProductCard({ product, onQuickView }) {
  const { toggleWishlist, isWishlisted } = useShopping();

  const saved = isWishlisted(product.id);

  const productUrl = `/product/${product.slug}`;

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  return (
    <article className="group min-w-0">
      <div
        className="relative aspect-[4/5] overflow-hidden rounded-[24px]"
        style={{
          backgroundColor: product.background,
        }}
      >
        <Link
          to={productUrl}
          aria-label={`View ${product.name}`}
          className="absolute inset-0 flex items-center justify-center"
        >
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <span
              aria-hidden="true"
              className="text-8xl transition-transform duration-500 group-hover:scale-110 md:text-[130px]"
            >
              {product.symbol}
            </span>
          )}
        </Link>

        {product.badge && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#fff9ef] px-3 py-2 text-[10px] font-bold uppercase">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          aria-label={
            saved
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={saved}
          onClick={() => toggleWishlist(product.id)}
          className={`absolute right-3 top-3 rounded-full p-2.5 transition-colors ${
            saved ? "bg-[#ff775f]" : "bg-[#fff9ef] hover:bg-[#ff775f]"
          }`}
        >
          <Heart size={18} fill={saved ? "currentColor" : "none"} />
        </button>

        {discount > 0 && (
          <span className="pointer-events-none absolute left-3 top-14 rounded-full bg-[#25231f] px-3 py-2 text-[10px] font-bold text-white">
            -{discount}%
          </span>
        )}

        {onQuickView ? (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="absolute bottom-3 left-3 right-3 flex items-center justify-center gap-2 rounded-full bg-[#fff9ef] px-3 py-3 text-xs font-bold hover:bg-[#25231f] hover:text-white"
          >
            Quick view
            <ArrowUpRight size={15} />
          </button>
        ) : (
          <Link
            to={productUrl}
            className="absolute bottom-3 left-3 right-3 flex items-center justify-center gap-2 rounded-full bg-[#fff9ef] px-3 py-3 text-xs font-bold hover:bg-[#25231f] hover:text-white"
          >
            View product
            <ArrowUpRight size={15} />
          </Link>
        )}
      </div>

      <div className="px-1 py-4">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-black/50">
          {product.category}
        </p>

        <Link to={productUrl}>
          <h3 className="text-lg font-bold hover:text-[#c94734] md:text-xl">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-sm font-bold">
            {formatCurrency(product.price)}
          </span>

          {product.originalPrice && (
            <span className="text-xs text-black/50 line-through">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>

        <div className="mt-3 flex items-center gap-2">
          <span
            className="h-4 w-4 rounded-full border border-black/10"
            style={{
              backgroundColor: product.background,
            }}
          />

          <span className="text-xs text-black/60">{product.colour}</span>
        </div>
      </div>
    </article>
  );
}
