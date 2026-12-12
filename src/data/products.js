import { getProductImages } from './productImages'

const catalogue = [
  // =====================================
  // TOPS
  // =====================================

  [1, 'Sunshine Tee', 'tops', 599, 799, 'Yellow', '#ffda65', '✿', 'Bestseller'],

  [2, 'Little Bloom Top', 'tops', 699, 899, 'Pink', '#ffb5a7', '❋', 'New'],

  [3, 'Cloud Nine Tee', 'tops', 549, null, 'Blue', '#c8def5', '☁', ''],

  [4, 'Happy Days Shirt', 'tops', 799, 999, 'Green', '#dce8c8', '☀', 'Sale'],

  [5, 'Peachy Pocket Tee', 'tops', 649, null, 'Orange', '#ffd0b5', '♡', 'New'],

  [6, 'Lavender Dream Top', 'tops', 749, null, 'Purple', '#ded2f7', '✦', ''],

  // =====================================
  // SETS
  // =====================================

  [7, 'Playdate Co-ord', 'sets', 1299, 1599, 'Purple', '#ded2f7', '✦', 'Bestseller'],

  [8, 'Sunday Fun Set', 'sets', 1399, null, 'Yellow', '#ffda65', '☀', 'New'],

  [9, 'Peach Party Set', 'sets', 1199, 1499, 'Orange', '#ffd0b5', '♡', 'Sale'],

  [10, 'Little Explorer Set', 'sets', 1499, null, 'Green', '#dce8c8', '✳', ''],

  [11, 'Berry Sweet Set', 'sets', 1599, null, 'Pink', '#ffb5a7', '❋', 'New'],

  [12, 'Blue Skies Co-ord', 'sets', 1299, null, 'Blue', '#c8def5', '☁', ''],

  // =====================================
  // DRESSES
  // =====================================

  [13, 'Twirl Time Dress', 'dresses', 1199, 1499, 'Pink', '#ffb5a7', '❋', 'Bestseller'],

  [14, 'Daisy Day Dress', 'dresses', 1299, null, 'Yellow', '#ffda65', '✿', 'New'],

  [15, 'Lavender Fairy Dress', 'dresses', 1599, 1899, 'Purple', '#ded2f7', '✦', 'Sale'],

  [16, 'Garden Party Dress', 'dresses', 1499, null, 'Green', '#dce8c8', '✳', ''],

  [17, 'Peach Blossom Dress', 'dresses', 1399, null, 'Orange', '#ffd0b5', '♡', 'New'],

  [18, 'Ocean Breeze Dress', 'dresses', 1199, null, 'Blue', '#c8def5', '☁', ''],

  // =====================================
  // BOTTOMS
  // =====================================

  [19, 'Adventure Shorts', 'bottoms', 699, 899, 'Green', '#dce8c8', '☀', 'Bestseller'],

  [20, 'Everyday Joggers', 'bottoms', 899, null, 'Blue', '#c8def5', '✳', ''],

  [21, 'Peach Play Pants', 'bottoms', 799, 999, 'Orange', '#ffd0b5', '♡', 'Sale'],

  [22, 'Little Sunshine Skirt', 'bottoms', 749, null, 'Yellow', '#ffda65', '✿', 'New'],

  [23, 'Lavender Lounge Pants', 'bottoms', 999, null, 'Purple', '#ded2f7', '✦', ''],

  [24, 'Berry Happy Shorts', 'bottoms', 649, null, 'Pink', '#ffb5a7', '❋', 'New'],
]

export const categories = [
  'tops',
  'sets',
  'dresses',
  'bottoms',
]

export const sizes = [
  '1-2Y',
  '2-3Y',
  '3-4Y',
  '4-5Y',
  '5-6Y',
  '6-7Y',
  '7-8Y',
]

export const colours = [
  { name: 'Yellow', hex: '#ffda65' },
  { name: 'Pink', hex: '#ffb5a7' },
  { name: 'Blue', hex: '#c8def5' },
  { name: 'Green', hex: '#dce8c8' },
  { name: 'Orange', hex: '#ffd0b5' },
  { name: 'Purple', hex: '#ded2f7' },
]

export const products = catalogue.map(
  ([
    id,
    name,
    category,
    price,
    originalPrice,
    colour,
    background,
    symbol,
    badge,
  ]) => {

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')

    const images = getProductImages(slug)

    return {
      id,
      name,
      slug,
      category,
      price,
      originalPrice,
      colour,
      background,
      symbol,
      badge,

      // Main product photograph
      image: images[0] || null,

      // Complete product gallery
      images,

      sizes:
        id % 3 === 0
          ? sizes.slice(2)
          : id % 2 === 0
            ? sizes.slice(0, 5)
            : [...sizes],

      description:
        `${name} brings playful colour and everyday comfort ` +
        'to little wardrobes. Designed for big adventures ' +
        'and even bigger personalities.',

      material: 'Sample cotton fabric',

      care: [
        'Gentle machine wash',
        'Wash with similar colours',
        'Do not bleach',
        'Air dry in shade',
      ],

      popularity:
        badge === 'Bestseller'
          ? 100 - id
          : 50 - id,

      isNew: badge === 'New',

      inStock: true,
    }
  }
)

export function getProductBySlug(slug) {
  return products.find(
    product => product.slug === slug
  )
}

export function getProductsByCategory(category) {
  return products.filter(
    product => product.category === category
  )
}

export default products