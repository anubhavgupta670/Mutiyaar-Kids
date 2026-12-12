export default function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center"
    >

      <div
        aria-hidden="true"
        className="mb-8 flex items-center gap-3"
      >

        {[
          '#ff775f',
          '#ffda65',
          '#ded2f7',
          '#dce8c8',
        ].map((colour, index) => (

          <span
            key={colour}
            className="loading-dot h-5 w-5 rounded-full"
            style={{
              backgroundColor: colour,
              animationDelay: `${index * 0.12}s`,
            }}
          />

        ))}

      </div>

      <h2 className="text-4xl font-bold md:text-5xl">

        mutiyaar

        <span className="text-[#ff775f]">
          kids.
        </span>

      </h2>

      <p className="mt-5 text-sm text-black/60">
        Loading a little happiness...
      </p>

    </div>
  )
}