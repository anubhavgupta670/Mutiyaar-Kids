import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = fileURLToPath(
  new URL('../', import.meta.url)
)

const sourceDirectory = path.join(
  root,
  'public/images'
)

const outputDirectory = path.join(
  root,
  'optimized-images'
)

const supportedExtensions = [
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.avif',
]

let originalBytes = 0
let optimizedBytes = 0
let convertedCount = 0
let failedCount = 0

const outputPaths = new Set()

function formatSize(bytes) {
  return `${(bytes / 1024).toFixed(2)} KB`
}

async function optimizeDirectory(directory) {
  const entries = await fs.readdir(directory, {
    withFileTypes: true,
  })

  for (const entry of entries) {
    const sourcePath = path.join(
      directory,
      entry.name
    )

    if (entry.isDirectory()) {
      await optimizeDirectory(sourcePath)
      continue
    }

    const extension = path
      .extname(entry.name)
      .toLowerCase()

    if (!supportedExtensions.includes(extension)) {
      continue
    }

    const relativePath = path.relative(
      sourceDirectory,
      sourcePath
    )

    const destinationPath = path.join(
      outputDirectory,
      relativePath.replace(/\.[^.]+$/, '.webp')
    )

    try {
      if (outputPaths.has(destinationPath)) {
        throw new Error('Duplicate output filename')
      }

      outputPaths.add(destinationPath)

      await fs.mkdir(
        path.dirname(destinationPath),
        { recursive: true }
      )

      const original = await fs.stat(sourcePath)

      const isProduct = relativePath.startsWith(
        `products${path.sep}`
      )

      const isCategory = relativePath.startsWith(
        `categories${path.sep}`
      )

      const width = isProduct
        ? 900
        : isCategory
          ? 1000
          : 1800

      const height = isProduct
        ? 1200
        : isCategory
          ? 1200
          : 1800

      await sharp(sourcePath)
        .rotate()
        .resize({
          width,
          height,
          fit: 'inside',
          withoutEnlargement: true,
        })
        .webp({
          quality: 85,
          effort: 5,
        })
        .toFile(destinationPath)

      const optimized = await fs.stat(
        destinationPath
      )

      originalBytes += original.size
      optimizedBytes += optimized.size
      convertedCount++

      const reduction = (
        (1 - optimized.size / original.size) * 100
      ).toFixed(1)

      console.log(
        `${relativePath} -> WebP`
      )

      console.log(
        `  ${formatSize(original.size)} -> ` +
        `${formatSize(optimized.size)} ` +
        `(${reduction}% reduction)`
      )

    } catch (error) {
      failedCount++

      console.error(
        `Failed: ${relativePath}`,
        error.message
      )
    }
  }
}

async function main() {
  console.log('\nMUTIYAAR KIDS IMAGE OPTIMIZER')
  console.log('----------------------------\n')

  await optimizeDirectory(sourceDirectory)

  const savings = originalBytes > 0
    ? (
        (1 - optimizedBytes / originalBytes) * 100
      ).toFixed(2)
    : 0

  console.log('\nOPTIMIZATION SUMMARY')
  console.log('----------------------------')

  console.log(`Images converted: ${convertedCount}`)
  console.log(`Failed images: ${failedCount}`)

  console.log(
    `Original size: ${(originalBytes / 1024 / 1024).toFixed(2)} MB`
  )

  console.log(
    `Optimized size: ${(optimizedBytes / 1024 / 1024).toFixed(2)} MB`
  )

  console.log(`Total reduction: ${savings}%`)

  console.log(
    '\nOptimized images saved in optimized-images/'
  )

  console.log(
    'Original photographs have not been modified.'
  )
}

main().catch(error => {
  console.error('Optimization failed:', error)
})