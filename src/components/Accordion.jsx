import { useId, useState } from 'react'
import { Plus, Minus } from 'lucide-react'

export default function Accordion({
  title,
  children,
  defaultOpen = false,
}) {
  const [open, setOpen] = useState(defaultOpen)
  const contentId = useId()

  return (
    <section className="border-b border-black/10">

      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen(previous => !previous)}
        className="flex w-full items-center justify-between gap-5 py-6 text-left font-semibold"
      >

        <span>{title}</span>

        {open ? (
          <Minus size={20} className="shrink-0" />
        ) : (
          <Plus size={20} className="shrink-0" />
        )}

      </button>

      <div
        id={contentId}
        hidden={!open}
        className="pb-6 text-sm leading-8 text-black/65"
      >
        {children}
      </div>

    </section>
  )
}