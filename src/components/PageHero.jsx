export default function PageHero({
  eyebrow = 'Mutiyaar Kids',
  title,
  accent,
  description,
  background = '#ded2f7',
  children,
}) {
  return (
    <section className="container-custom py-6">

      <div
        className="animate-fade-in rounded-[32px] px-6 py-16 text-center md:px-12 md:py-24"
        style={{ backgroundColor: background }}
      >

        <p className="eyebrow">
          {eyebrow}
        </p>

        <h1 className="my-6 text-[clamp(2.8rem,7vw,6rem)] font-bold leading-tight">

          {title}

          {accent && (
            <>
              <br />

              <em className="text-[#c94734]">
                {accent}
              </em>
            </>
          )}

        </h1>

        {description && (
          <p className="mx-auto max-w-2xl text-sm leading-8 md:text-base">
            {description}
          </p>
        )}

        {children && (
          <div className="mt-8">
            {children}
          </div>
        )}

      </div>

    </section>
  )
}