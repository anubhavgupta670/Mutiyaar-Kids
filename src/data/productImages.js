import {
  productImages,
  categoryImages,
} from './imageManifest'

const basePath = `${import.meta.env.BASE_URL}images/`

export function getProductImages(slug) {
  const files = productImages[slug] || []

  return files.map(
    filename =>
      `${basePath}products/${encodeURIComponent(filename)}`
  )
}

export function getCategoryImage(name) {
  const filename =
    categoryImages[name.toLowerCase()]

  if (!filename) {
    return null
  }

  return `${basePath}categories/${encodeURIComponent(filename)}`
}