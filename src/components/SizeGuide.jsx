import { useEffect, useRef } from 'react'
import { X, Ruler } from 'lucide-react'

const measurements = [
  ['1-2Y', '80–92', '52–54', '50–52'],
  ['2-3Y', '92–98', '54–56', '52–53'],
  ['3-4Y', '98–104', '56–58', '53–54'],
  ['4-5Y', '104–110', '58–60', '54–55'],
  ['5-6Y', '110–116', '60–62', '55–56'],
  ['6-7Y', '116–122', '62–64', '56–58'],
  ['7-8Y', '122–128', '64–67', '58–60'],
]

export default function SizeGuide({ onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (dialog && !dialog.open) {
      dialog.showModal()
    }

    return () => {
      if (dialog?.open) {
        dialog.close()
      }
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
      aria-labelledby="size-guide-title"
      className="fixed inset-0 m-auto max-h-[90dvh] w-[94%] max-w-2xl overflow-y-auto rounded-[28px] bg-[#fff9ef] p-0 text-[#25231f] shadow-2xl backdrop:bg-black/50"
    >

      <div className="relative p-6 md:p-10">

        <button
          type="button"
          aria-label="Close size guide"
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full bg-white p-2"
        >
          <X size={21} />
        </button>

        <Ruler size={32} strokeWidth={1.5} />

        <p className="eyebrow mt-5">
          Finding the perfect fit
        </p>

        <h2
          id="size-guide-title"
          className="my-4 text-4xl font-bold"
        >
          Little size guide.
        </h2>

        <p className="mb-6 text-sm leading-7 text-black/60">
          Use height, chest and waist measurements
          to find a suitable size. All measurements
          are in centimetres.
        </p>

        <div className="overflow-x-auto rounded-2xl border border-black/10">

          <table className="w-full min-w-[340px] text-left text-sm">

            <thead className="bg-[#ffda65]">

              <tr>
                <th className="p-4">Size</th>
                <th className="p-4">Height</th>
                <th className="p-4">Chest</th>
                <th className="p-4">Waist</th>
              </tr>

            </thead>

            <tbody>

              {measurements.map(row => (
                <tr
                  key={row[0]}
                  className="border-b border-black/10 even:bg-white/60"
                >

                  {row.map((value, index) => (
                    <td
                      key={index}
                      className={`p-4 ${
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

        <div className="mt-6 rounded-2xl bg-[#ded2f7] p-5">

          <p className="font-bold">
            A little tip ✦
          </p>

          <p className="mt-2 text-sm leading-7">
            If your child is between sizes, consider
            choosing the larger size for extra room.
          </p>

        </div>

        <p className="mt-5 text-xs text-black/60">
          Illustrative size chart for this demo project.
          Actual garment measurements may vary.
        </p>

        <button
          type="button"
          onClick={onClose}
          className="btn-dark mt-6 w-full"
        >
          Got it!
        </button>

      </div>

    </dialog>
  )
}