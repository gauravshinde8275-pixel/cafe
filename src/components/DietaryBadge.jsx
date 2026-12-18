export default function DietaryBadge({ type = 'veg', showLabel = true, dark = false }) {
  const isVeg = type === 'veg'
  const textColor = dark
    ? isVeg
      ? 'text-emerald-300'
      : 'text-amber-300'
    : isVeg
    ? 'text-[#2E6B3E]'
    : 'text-[#A65319]'

  const borderBg = dark
    ? isVeg
      ? 'border-emerald-400/70 bg-emerald-400/10'
      : 'border-amber-400/70 bg-amber-400/10'
    : isVeg
    ? 'border-[#2E6B3E] bg-[#2E6B3E]/5'
    : 'border-[#B45309] bg-[#B45309]/5'

  const dotColor = dark
    ? isVeg
      ? 'bg-emerald-400'
      : 'bg-amber-400'
    : isVeg
    ? 'bg-[#2E6B3E]'
    : 'bg-[#B45309]'

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium ${textColor}`}
      title={isVeg ? 'Vegetarian' : 'Contains Egg'}
    >
      <span
        className={`inline-flex h-4 w-4 items-center justify-center rounded-[3px] border ${borderBg}`}
      >
        <span className={`h-2 w-2 rounded-full ${dotColor}`} />
      </span>
      {showLabel && <span>{isVeg ? 'Veg' : 'Egg'}</span>}
    </span>
  )
}
