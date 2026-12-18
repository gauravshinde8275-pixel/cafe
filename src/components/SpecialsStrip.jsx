import { Flame, Minus, Plus, Sparkles } from 'lucide-react'
import DietaryBadge from './DietaryBadge'

export default function SpecialsStrip({ specials, cart, onAdd, onRemove }) {
  return (
    <section id="specials" className="mx-auto max-w-7xl px-8 py-14">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#FDBA74]/30 bg-[#C45C3E]/15 px-3.5 py-1 text-xs font-bold text-[#FDBA74]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Updated Daily · Fresh Off the Bar &amp; Oven</span>
          </div>
          <h2 className="font-poster text-5xl tracking-wide text-white">
            BESTSELLERS &amp; TODAY&apos;S SPECIALS
          </h2>
        </div>
        <a
          href="#menu"
          className="text-sm font-semibold text-[#FDBA74] underline-offset-4 hover:underline"
        >
          Jump to full menu ↓
        </a>
      </div>

      <div className="grid grid-cols-4 gap-5">
        {specials.map((item) => {
          const qty = cart[item.id] || 0
          return (
            <div
              key={item.id}
              className={`glass-card card-sheen group flex flex-col overflow-hidden rounded-3xl bg-gradient-to-b ${item.tint} transition-all duration-300 hover:-translate-y-1.5 hover:border-white/30`}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 ${item.imagePosition || 'object-center'}`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                {item.tag && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                    <Flame className="h-3 w-3 text-[#FDBA74]" />
                    {item.tag}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <DietaryBadge type={item.dietary} dark />
                    <span className="text-[11px] font-medium text-white/60">
                      ~{item.prepMins} mins
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold leading-snug text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/70">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5">
                  <div>
                    <span className="text-lg font-bold text-white">₹{item.price}</span>
                    {item.originalPrice && (
                      <span className="ml-1.5 text-xs text-white/45 line-through">
                        ₹{item.originalPrice}
                      </span>
                    )}
                  </div>

                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onAdd(item)}
                      className="btn-shiny inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-md transition-all hover:bg-white hover:text-[#1A100B] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add</span>
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-2 rounded-full bg-white px-2.5 py-1 text-[#1A100B] shadow-md">
                      <button
                        type="button"
                        onClick={() => onRemove(item)}
                        className="rounded-full p-0.5 hover:bg-black/10 cursor-pointer"
                        aria-label={`Remove one ${item.name}`}
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-4 text-center text-xs font-extrabold">{qty}</span>
                      <button
                        type="button"
                        onClick={() => onAdd(item)}
                        className="rounded-full p-0.5 hover:bg-black/10 cursor-pointer"
                        aria-label={`Add one more ${item.name}`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
