import { useMemo, useState } from 'react'
import { Minus, Plus, QrCode, Search } from 'lucide-react'
import { MENU_CATEGORIES } from '../data/cafeData'
import DietaryBadge from './DietaryBadge'

export default function MenuSection({
  items,
  cart,
  onAdd,
  onRemove,
  activeTable,
  onOpenTableQR,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [vegOnly, setVegOnly] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false
      if (vegOnly && item.dietary !== 'veg') return false
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        return (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [items, selectedCategory, vegOnly, searchQuery])

  return (
    <section
      id="menu"
      className="relative border-y border-white/10 bg-gradient-to-b from-[#170F0B] via-[#1C120D] to-[#120B08] py-16"
    >
      <div className="mx-auto max-w-7xl px-8">
        {/* Stacked Display Header ("THE MENU") + Table QR Banner */}
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] text-[#FDBA74] uppercase">
              Direct Ordering · Zero Commission Fees
            </p>
            <h2 className="font-poster mt-1 text-6xl leading-none tracking-wide text-white">
              THE MENU
            </h2>
          </div>

          <div className="glass-panel flex items-center gap-3.5 rounded-2xl px-4 py-3">
            <QrCode className="h-5 w-5 text-[#FDBA74]" />
            <div className="text-xs">
              <p className="font-bold text-white">
                {activeTable
                  ? `Dining at Table #${activeTable}`
                  : 'Ordering from a cafe table?'}
              </p>
              <p className="text-white/65">
                {activeTable
                  ? 'Everything you add goes straight to your table.'
                  : 'Tap to switch to Table QR dine-in service.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenTableQR}
              className="btn-shiny rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-white/25 cursor-pointer"
            >
              {activeTable ? 'Change' : 'Select Table'}
            </button>
          </div>
        </div>

        {/* Frosted Glass Filter Bar */}
        <div className="glass-panel mb-9 flex items-center justify-between gap-4 rounded-2xl p-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {MENU_CATEGORIES.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold tracking-wide uppercase transition-all cursor-pointer ${
                    active
                      ? 'bg-white text-[#1A100B] shadow-md'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-3 pr-1">
            <button
              type="button"
              onClick={() => setVegOnly((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                vegOnly
                  ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                  : 'border-white/15 bg-white/5 text-white/80 hover:bg-white/10'
              }`}
            >
              <DietaryBadge type="veg" showLabel={false} dark />
              <span>Veg only</span>
            </button>

            <div className="relative w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-white/45" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search matcha, croissant..."
                className="w-full rounded-xl border border-white/15 bg-black/30 py-2 pr-3 pl-9 text-sm text-white placeholder-white/40 focus:border-[#FDBA74]/60 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* 3-Column Glossy Tinted Glass Cards */}
        {filteredItems.length === 0 ? (
          <div className="glass-card rounded-3xl p-12 text-center">
            <p className="font-display text-2xl text-white">No items match that filter</p>
            <p className="mt-1 text-sm text-white/65">
              Try clearing your search or switching back to All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All')
                setVegOnly(false)
                setSearchQuery('')
              }}
              className="mt-4 rounded-full bg-white px-5 py-2 text-xs font-bold text-[#1A100B] cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const qty = cart[item.id] || 0
              return (
                <div
                  key={item.id}
                  className={`glass-card card-sheen group flex gap-4 rounded-3xl bg-gradient-to-br ${item.tint} p-4 transition-all duration-300 hover:-translate-y-1 hover:border-white/30`}
                >
                  <div className="relative h-32 w-28 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-black/30">
                    <img
                      src={item.image}
                      alt={item.name}
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 ${item.imagePosition || 'object-center'}`}
                    />
                    {item.tag && (
                      <span className="absolute right-1.5 bottom-1.5 left-1.5 truncate rounded-lg border border-white/15 bg-black/65 px-1.5 py-0.5 text-center text-[10px] font-bold text-white backdrop-blur-sm">
                        {item.tag}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <DietaryBadge type={item.dietary} dark />
                        <span className="text-[11px] font-medium text-white/55">
                          {item.category}
                        </span>
                      </div>
                      <h3 className="font-display mt-1 text-lg font-semibold leading-tight text-white">
                        {item.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/70">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between pt-2">
                      <div>
                        <span className="text-base font-bold text-white">₹{item.price}</span>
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
        )}
      </div>
    </section>
  )
}
