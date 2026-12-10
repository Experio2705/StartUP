export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const isCentered = align === 'center'

  return (
    <div className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="text-xs font-medium uppercase tracking-[0.3em] text-electric-300">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist-400">{description}</p>
    </div>
  )
}
