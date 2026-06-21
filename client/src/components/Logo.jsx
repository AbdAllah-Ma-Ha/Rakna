export default function Logo({ size = 'md', dark = false }) {
  const sizes = {
    sm: { wrap:'w-8 h-8 rounded-lg text-base',  text:'text-base' },
    md: { wrap:'w-10 h-10 rounded-xl text-lg',  text:'text-lg'   },
    lg: { wrap:'w-12 h-12 rounded-xl text-xl',  text:'text-xl'   },
  }
  return (
    <div className="flex items-center gap-3">
      <div className={`${sizes[size].wrap} flex items-center justify-center font-bold text-white flex-shrink-0`}
        style={{ background: 'var(--primary)' }}>
        <i className="fa-solid fa-square-parking" />
      </div>
      <span className={`${sizes[size].text} font-bold`}
        style={{ color: dark ? '#ffffff' : 'var(--text)' }}>
        موقفي
      </span>
    </div>
  )
}