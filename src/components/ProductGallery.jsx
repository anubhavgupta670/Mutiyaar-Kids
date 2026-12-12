import { useState } from 'react'
import { ZoomIn, ZoomOut, ImageOff } from 'lucide-react'

export default function ProductGallery({ product }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [zoomed, setZoomed] = useState(false)

  const images = product.images?.length
    ? product.images
    : product.image
      ? [product.image]
      : []

  const activeImage = images[activeIndex]

  return (
    <div className="min-w-0">

      {/* Main product image */}

      <div
        className="relative aspect-[4/5] overflow-hidden rounded-[28px]"
        style={{
          backgroundColor: product.background,
        }}
      >

        {activeImage ? (
          <img
            src={activeImage}
            alt={`${product.name} — view ${activeIndex + 1}`}
            className={`h-full w-full object-cover transition-transform duration-500 ${
              zoomed ? 'scale-150' : 'scale-100'
            }`}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center">

            <span
              aria-hidden="true"
              className={`text-[clamp(100px,20vw,220px)] transition-transform duration-500 ${
                zoomed ? 'scale-125' : 'scale-100'
              }`}
            >
              {product.symbol}
            </span>

            <p className="absolute bottom-6 flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-xs">
              <ImageOff size={14} />
              Illustrative product preview
            </p>

          </div>
        )}

        {product.badge && (
          <span className="absolute left-5 top-5 rounded-full bg-[#fff9ef] px-4 py-2 text-xs font-bold uppercase tracking-wider">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
          aria-pressed={zoomed}
          onClick={() => setZoomed(previous => !previous)}
          className="absolute right-5 top-5 rounded-full bg-white p-3 shadow-sm transition-colors hover:bg-[#ffda65]"
        >
          {zoomed ? <ZoomOut size={21} /> : <ZoomIn size={21} />}
        </button>

      </div>

      {/* Image thumbnails */}

      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3">

          {images.map((image, index) => (
            <button
              type="button"
              key={`${image}-${index}`}
              aria-label={`View product image ${index + 1}`}
              aria-pressed={activeIndex === index}
              onClick={() => {
                setActiveIndex(index)
                setZoomed(false)
              }}
              className={`aspect-square overflow-hidden rounded-2xl border-2 ${
                activeIndex === index
                  ? 'border-[#25231f]'
                  : 'border-transparent'
              }`}
            >

              <img
                src={image}
                alt={`${product.name} thumbnail ${index + 1}`}
                loading="lazy"
                className="h-full w-full object-cover"
              />

            </button>
          ))}

        </div>
      )}

    </div>
  )
}