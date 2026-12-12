const imagePath = `${import.meta.env.BASE_URL}images/`

const articles = [
  {
    id: 1,
    slug: 'the-joy-of-colour',
    title: 'The joy of colour.',
    category: 'Style',
    readTime: '3 min read',
    image: `${imagePath}hero-campaign.webp`,
    background: '#ffda65',

    excerpt:
      'Why colourful clothing can make everyday dressing a little more playful.',

    content: [
      {
        heading: 'Colour is a little adventure',
        text:
          'Childhood is full of discovery. Clothing can become another way for children to explore their preferences and express their individuality.',
      },
      {
        heading: 'Mix, match and experiment',
        text:
          'Pair a colourful top with comfortable bottoms, experiment with contrasting shades and allow little ones to choose their favourite combinations.',
      },
      {
        heading: 'Make it their own',
        text:
          'There is no single correct way to dress creatively. The best outfits are often the ones that make children feel comfortable and confident.',
      },
    ],
  },

  {
    id: 2,
    slug: 'comfort-first',
    title: 'Comfort comes first.',
    category: 'Parenting',
    readTime: '4 min read',
    image: `${imagePath}product-still-life.webp`,
    background: '#ded2f7',

    excerpt:
      'A little guide to choosing comfortable everyday clothing for growing children.',

    content: [
      {
        heading: 'Room to move',
        text:
          'Children spend their days running, playing and exploring. Clothing with a comfortable fit can make everyday movement easier.',
      },
      {
        heading: 'Think about the fabric',
        text:
          'Consider soft fabrics appropriate for the weather. Check garment labels and care instructions before washing.',
      },
      {
        heading: 'Choose the right fit',
        text:
          'Use body measurements alongside age-based size labels. Children grow at different rates, so measurements are often more useful than age alone.',
      },
    ],
  },

  {
    id: 3,
    slug: 'little-moments-big-memories',
    title: 'Little moments, big memories.',
    category: 'Lifestyle',
    readTime: '3 min read',
    image: `${imagePath}about-editorial.webp`,
    background: '#ffb5a7',

    excerpt:
      'Celebrating the wonderfully ordinary moments that make childhood special.',

    content: [
      {
        heading: 'The beauty of ordinary days',
        text:
          'Not every memorable childhood moment needs a special occasion. A walk outside, a favourite story or an afternoon of drawing can become a treasured memory.',
      },
      {
        heading: 'Leave room for imagination',
        text:
          'Simple activities can create opportunities for curiosity and creativity. Let children explore their interests at their own pace.',
      },
      {
        heading: 'Enjoy the little things',
        text:
          'Childhood changes quickly. Finding time to enjoy everyday moments can be just as meaningful as planning big celebrations.',
      },
    ],
  },

  {
    id: 4,
    slug: 'building-a-playful-wardrobe',
    title: 'Building a playful wardrobe.',
    category: 'Style',
    readTime: '4 min read',
    image: `${imagePath}product-still-life.webp`,
    background: '#dce8c8',

    excerpt:
      'Simple ways to create a versatile wardrobe with plenty of personality.',

    content: [
      {
        heading: 'Start with everyday essentials',
        text:
          'Comfortable tops, easy-to-wear bottoms and practical layers create a useful foundation for a child’s wardrobe.',
      },
      {
        heading: 'Add a little colour',
        text:
          'A few expressive colours and playful patterns can make simple combinations feel fresh and personal.',
      },
      {
        heading: 'Keep it practical',
        text:
          'Choose pieces that are easy to combine, suitable for everyday activities and manageable to wash and care for.',
      },
    ],
  },
]

export default articles