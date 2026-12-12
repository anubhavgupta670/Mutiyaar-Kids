import { Link } from 'react-router-dom'
import { Ruler, MoveVertical, Circle, Shirt } from 'lucide-react'

import PageHero from '../components/PageHero'

const measurements = [
  ['1-2Y', '80–92', '52–54', '50–52'],
  ['2-3Y', '92–98', '54–56', '52–53'],
  ['3-4Y', '98–104', '56–58', '53–54'],
  ['4-5Y', '104–110', '58–60', '54–55'],
  ['5-6Y', '110–116', '60–62', '55–56'],
  ['6-7Y', '116–122', '62–64', '56–58'],
  ['7-8Y', '122–128', '64–67', '58–60'],
]

const instructions = [
  {
    icon: MoveVertical,
    title: 'Height',
    description:
      'Measure from the top of the head to the floor while standing upright.',
  },
  {
    icon: Shirt,
    title: 'Chest',
    description:
      'Measure around the fullest part of the chest using a flexible measuring tape.',
  },
  {
    icon: Circle,
    title: 'Waist',
    description:
      'Measure around the natural waist without pulling the tape too tightly.',
  },
]

export default function SizeGuidePage() {
  return (
    <main>

      <PageHero
        eyebrow="Finding the perfect fit"
        title="Little sizes."
        accent="Room to grow."
        description="Use our illustrative measurement guide to explore suitable sizes."
        background="#ded2f7"
      />

      <section className="container-custom section-padding">

        <div className="mx-auto max-w-4xl">

          <Ruler size={35} />

          <h2 className="my-6 text-4xl font-bold">
            Size chart.
          </h2>

          <p className="mb-8 text-sm leading-7 text-black/60">
            All measurements are in centimetres.
            This chart is illustrative and does not
            represent verified garment specifications.
          </p>

          <div className="overflow-x-auto rounded-[24px] border border-black/10">

            <table className="w-full min-w-[420px] text-left">

              <thead className="bg-[#ffda65]">

                <tr>
                  <th className="p-5">Size</th>
                  <th className="p-5">Height</th>
                  <th className="p-5">Chest</th>
                  <th className="p-5">Waist</th>
                </tr>

              </thead>

              <tbody>

                {measurements.map(row => (

                  <tr
                    key={row[0]}
                    className="border-b border-black/10 even:bg-white"
                  >

                    {row.map((value, index) => (

                      <td
                        key={index}
                        className={`p-5 ${
                          index === 0 ? 'font-bold' : ''
                        }`}
                      >
                        {value}
                      </td>

                    ))}

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          <h2 className="mb-8 mt-16 text-4xl font-bold">
            How to measure.
          </h2>

          <div className="grid gap-5 md:grid-cols-3">

            {instructions.map(({
              icon: Icon,
              title,
              description,
            }) => (

              <article
                key={title}
                className="rounded-[24px] bg-[#dce8c8] p-6"
              >

                <Icon size={30} />

                <h3 className="my-5 text-2xl font-bold">
                  {title}
                </h3>

                <p className="text-sm leading-7">
                  {description}
                </p>

              </article>

            ))}

          </div>

          <div className="mt-10 rounded-[24px] bg-[#ffda65] p-8">

            <h2 className="mb-4 text-3xl font-bold">
              A little fitting tip.
            </h2>

            <p className="leading-8">
              Children grow at different rates.
              Use measurements rather than age alone,
              and consider extra room when between sizes.
            </p>

          </div>

          <div className="mt-10 flex flex-wrap gap-4">

            <Link to="/shop" className="btn-dark">
              Explore the shop
            </Link>

            <Link to="/contact" className="btn-outline">
              Need help?
            </Link>

          </div>

        </div>

      </section>

    </main>
  )
}