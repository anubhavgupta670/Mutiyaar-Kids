const imagePath = `${import.meta.env.BASE_URL}images/`

const collections = [
  {
    id: 1,
    name: 'Everyday Sunshine',
    subtitle: 'Little moments, big smiles.',
    description:
      'Colourful everyday favourites for school days, playdates and everything in between.',
    category: 'tops',
    image: `${imagePath}hero-campaign.webp`,
    background: '#ffda65',
  },

  {
    id: 2,
    name: 'Better Together',
    subtitle: 'Double the little joy.',
    description:
      'Playful matching sets designed for comfort, movement and effortless styling.',
    category: 'sets',
    image: `${imagePath}product-still-life.webp`,
    background: '#ded2f7',
  },

  {
    id: 3,
    name: 'Made to Twirl',
    subtitle: 'A little extra magic.',
    description:
      'Expressive dresses for celebrations, adventures and ordinary days made special.',
    category: 'dresses',
    image: `${imagePath}about-editorial.webp`,
    background: '#ffb5a7',
  },

  {
    id: 4,
    name: 'Little Explorers',
    subtitle: 'Room for adventure.',
    description:
      'Easy-going bottoms for running, jumping, discovering and growing.',
    category: 'bottoms',
    image: `${imagePath}product-still-life.webp`,
    background: '#dce8c8',
  },
]

export default collections