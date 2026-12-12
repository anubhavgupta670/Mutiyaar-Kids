import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(
  new URL('../', import.meta.url)
)

const productDirectory = path.join(
  root,
  'public/images/products'
)

const categoryDirectory = path.join(
  root,
  'public/images/categories'
)

const outputFile = path.join(
  root,
  'src/data/imageManifest.js'
)

const supportedExtensions = [
  '.webp',
  '.avif',
  '.jpg',
  '.jpeg',
  '.png',
]

const productSlugs = [
  'sunshine-tee',
  'little-bloom-top',
  'cloud-nine-tee',
  'happy-days-shirt',
  'peachy-pocket-tee',
  'lavender-dream-top',

  'playdate-co-ord',
  'sunday-fun-set',
  'peach-party-set',
  'little-explorer-set',
  'berry-sweet-set',
  'blue-skies-co-ord',

  'twirl-time-dress',
  'daisy-day-dress',
  'lavender-fairy-dress',
  'garden-party-dress',
  'peach-blossom-dress',
  'ocean-breeze-dress',

  'adventure-shorts',
  'everyday-joggers',
  'peach-play-pants',
  'little-sunshine-skirt',
  'lavender-lounge-pants',
  'berry-happy-shorts',
]

const categoryNames = [
  'tops',
  'sets',
  'dresses',
  'bottoms',
]

function getBaseName(filename) {
  return path
    .basename(filename, path.extname(filename))
    .toLowerCase()
}

function getPriority(filename) {
  return supportedExtensions.indexOf(
    path.extname(filename).toLowerCase()
  )
}

function readImages(directory) {
  if (!fs.existsSync(directory)) {
    return []
  }

  const files = fs
    .readdirSync(directory, {
      withFileTypes: true,
    })
    .filter(entry => entry.isFile())
    .map(entry => entry.name)
    .filter(filename =>
      supportedExtensions.includes(
        path.extname(filename).toLowerCase()
      )
    )

  const preferredFiles = new Map()

  for (const filename of files) {
    const base = getBaseName(filename)
    const existing = preferredFiles.get(base)

    if (
      !existing ||
      getPriority(filename) < getPriority(existing)
    ) {
      preferredFiles.set(base, filename)
    }
  }

  return [...preferredFiles.values()].sort()
}

const productFiles = readImages(productDirectory)
const categoryFiles = readImages(categoryDirectory)

const productImages = {}
const categoryImages = {}

const missingProducts = []
const missingCategories = []

for (const slug of productSlugs) {
  const matching = productFiles.filter(filename => {
    const base = getBaseName(filename)

    return (
      base === slug ||
      base.startsWith(`${slug}-view-`)
    )
  })

  matching.sort((a, b) => {
    const mainA = getBaseName(a) === slug
    const mainB = getBaseName(b) === slug

    return (
      Number(mainB) - Number(mainA) ||
      a.localeCompare(b, undefined, {
        numeric: true,
      })
    )
  })

  if (matching.length) {
    productImages[slug] = matching
  } else {
    missingProducts.push(slug)
  }
}

for (const category of categoryNames) {
  const matching = categoryFiles.find(
    filename => getBaseName(filename) === category
  )

  if (matching) {
    categoryImages[category] = matching
  } else {
    missingCategories.push(category)
  }
}

const output = `// Automatically generated.
// Run node scripts/generate-images.mjs to update.

export const productImages = ${JSON.stringify(
  productImages,
  null,
  2
)}

export const categoryImages = ${JSON.stringify(
  categoryImages,
  null,
  2
)}
`

fs.mkdirSync(path.dirname(outputFile), {
  recursive: true,
})

fs.writeFileSync(outputFile, output, 'utf8')

console.log('\nMUTIYAAR KIDS — IMAGE MANIFEST')
console.log('--------------------------------')

console.log(
  `Products connected: ${Object.keys(productImages).length}/24`
)

console.log(
  `Categories connected: ${Object.keys(categoryImages).length}/4`
)

console.log('Preferred image format: WebP')

if (missingProducts.length) {
  console.log('\nMissing product images:')

  missingProducts.forEach(slug => {
    console.log(`- ${slug}`)
  })
}

if (missingCategories.length) {
  console.log('\nMissing category images:')

  missingCategories.forEach(category => {
    console.log(`- ${category}`)
  })
}

if (
  missingProducts.length === 0 &&
  missingCategories.length === 0
) {
  console.log('\nAll 28 image entries are connected!')
}

console.log('\nManifest generated successfully.')