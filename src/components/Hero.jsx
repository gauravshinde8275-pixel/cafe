import { useEffect, useRef, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Gift,
  MapPin,
  Plus,
  Sparkles,
  Star,
} from 'lucide-react'
import { HERO_SHOWCASE } from '../data/cafeData'

const SIZES = [
  { id: 'regular', label: 'Regular', delta: 0 },
  { id: 'large', label: 'Large', delta: 40 },
]

const MILKS = [
  { id: 'classic', label: 'House Standard', delta: 0 },
  { id: 'oat', label: 'Barista Oat', delta: 30 },
  { id: 'almond', label: 'Almond', delta: 30 },
]

const TEMPS = ['Iced', 'Less Ice', 'Light Sweet', 'Extra Shot (+₹45)']

export default function Hero({ onAddConfigured, loyaltyOrdersCount }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [selectedSize, setSelectedSize] = useState('regular')
  const [selectedMilk, setSelectedMilk] = useState('classic')
  const [selectedTemp, setSelectedTemp] = useState('Iced')
  const [addedFlash, setAddedFlash] = useState(false)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 })

  const dragStartX = useRef(null)
  const activeDrink = HERO_SHOWCASE[activeIndex]

  const goNext = () => setActiveIndex((prev) => (prev + 1) % HERO_SHOWCASE.length)
  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + HERO_SHOWCASE.length) % HERO_SHOWCASE.length)

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft') goPrev()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const sizeDelta = SIZES.find((s) => s.id === selectedSize)?.delta || 0
  const milkDelta = MILKS.find((m) => m.id === selectedMilk)?.delta || 0
  const extraShotDelta = selectedTemp === 'Extra Shot (+₹45)' ? 45 : 0
  const finalPrice = activeDrink.basePrice + sizeDelta + milkDelta + extraShotDelta

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX
  }

  const handlePointerUp = (e) => {
    if (dragStartX.current === null) return
    const delta = e.clientX - dragStartX.current
    dragStartX.current = null
    if (delta < -50) goNext()
    if (delta > 50) goPrev()
  }

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setTilt({
      ry: (x - 0.5) * 14,
      rx: (0.5 - y) * 12,
      gx: x * 100,
      gy: y * 100,
    })
  }

  const handleCardMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })
  }

  const handleAdd = () => {
    onAddConfigured(activeDrink.id, finalPrice)
    setAddedFlash(true)
    setTimeout(() => setAddedFlash(false), 1200)
  }

  return (
    <section
      id="top"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      style={{ background: activeDrink.theme.bgStyle }}
      className="relative overflow-hidden border-b border-white/10 transition-all duration-700 select-none"
    >
      {/* Ambient Radial Aura & Subtle Noise Sheen */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px] transition-all duration-700"
        style={{ background: activeDrink.theme.glowColor }}
      />

      {/* Giant Kinetic Backdrop Word */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-center overflow-hidden">
        <span
          key={`word-${activeDrink.id}`}
          style={{ color: activeDrink.theme.backdropTextColor }}
          className="font-poster animate-hero-pop text-[190px] leading-none tracking-[0.06em] whitespace-nowrap transition-colors duration-700"
        >
          {activeDrink.backdropWord}
        </span>
      </div>

      <div className="relative mx-auto max-w-7xl px-8 pt-10 pb-8">
        {/* Main 12-Column Interactive Stage */}
        <div className="grid grid-cols-12 items-center gap-8">
          {/* LEFT: Editorial Drink Copy & Price */}
          <div key={`left-${activeDrink.id}`} className="animate-hero-pop col-span-4 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] text-white/90 uppercase backdrop-blur-md">
              <span style={{ color: activeDrink.theme.accentColor }}>
                {activeDrink.indexLabel}
              </span>
              <span className="opacity-40">·</span>
              <span>{activeDrink.kicker}</span>
            </div>

            <div>
              <h1 className="font-display text-5xl leading-[1.05] font-semibold text-white drop-shadow-sm">
                {activeDrink.title}
              </h1>
              <p
                style={{ color: activeDrink.theme.accentColor }}
                className="font-poster mt-2 text-2xl tracking-wider"
              >
                {activeDrink.subtitle}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-white/80">
              {activeDrink.description}
            </p>

            {/* Flavor Note Glass Chips */}
            <div className="flex flex-wrap gap-2">
              {activeDrink.notes.map((note) => (
                <span
                  key={note}
                  style={{ backgroundColor: activeDrink.theme.pillBg }}
                  className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-bold tracking-wider text-white/95 backdrop-blur-md"
                >
                  {note}
                </span>
              ))}
            </div>

            {/* Price + Loyalty + Directions */}
            <div className="flex items-end justify-between border-t border-white/15 pt-5">
              <div>
                <p className="text-[10px] font-bold tracking-widest text-white/55 uppercase">
                  Direct Price · Zero App Markup
                </p>
                <p className="font-display mt-0.5 text-4xl font-semibold text-white">
                  ₹{activeDrink.basePrice}
                </p>
              </div>

              <a
                href="#visit"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white/90 backdrop-blur-md transition-all hover:bg-white/20"
              >
                <MapPin className="h-3.5 w-3.5" style={{ color: activeDrink.theme.accentColor }} />
                <span>Directions</span>
              </a>
            </div>
          </div>

          {/* CENTER: 3D Tilt Glassy Spotlight Card + Floating Particles */}
          <div className="relative col-span-4 flex items-center justify-center py-4">
            {/* Prev / Next Floating Glass Arrows */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous drink"
              className="absolute -left-2 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition-all hover:scale-110 hover:bg-black/60 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next drink"
              className="absolute -right-2 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition-all hover:scale-110 hover:bg-black/60 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* 3D Tilt Centerpiece */}
            <div
              key={`center-${activeDrink.id}`}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: 'transform 0.18s ease-out',
              }}
              className="animate-hero-pop relative w-[330px]"
            >
              {/* Floating Glass Badges */}
              {activeDrink.floatingBadges.map((badge, idx) => (
                <div
                  key={badge.label}
                  className={`glass-panel absolute z-30 rounded-full px-3.5 py-1.5 text-[11px] font-bold text-white shadow-xl ${
                    idx === 0 ? 'animate-float-slow' : 'animate-float-delayed'
                  } ${badge.pos}`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles
                      className="h-3 w-3"
                      style={{ color: activeDrink.theme.accentColor }}
                    />
                    {badge.label}
                  </span>
                </div>
              ))}

              {/* Main Glossy Showcase Frame */}
              <div className="glass-panel card-sheen relative overflow-hidden rounded-[2.2rem] p-3">
                {/* Dynamic Specular Light Spot following Cursor */}
                <div
                  className="pointer-events-none absolute inset-0 z-10 opacity-60 transition-opacity"
                  style={{
                    background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.28), transparent 55%)`,
                  }}
                />
                <div className="relative h-[410px] overflow-hidden rounded-[1.7rem] bg-black/30">
                  <img
                    src={activeDrink.image}
                    alt={activeDrink.title}
                    className={`h-full w-full object-cover ${activeDrink.imagePosition}`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />

                  {/* Bottom Embedded Pill on Showcase Photo */}
                  <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between rounded-2xl border border-white/20 bg-black/45 px-3.5 py-2.5 backdrop-blur-md">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <span>4.9 Google</span>
                    </div>
                    <span className="text-[11px] font-semibold text-white/80">
                      Ready in ~6 mins
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Frosted Glass "MAKE IT YOURS" Customizer Panel */}
          <div className="col-span-4">
            <div className="glass-panel rounded-3xl p-6 text-white">
              <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-white/60 uppercase">
                    Customize &amp; Order
                  </p>
                  <h2 className="font-poster mt-0.5 text-2xl tracking-wider text-white">
                    MAKE IT YOURS
                  </h2>
                </div>
                <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/90">
                  <Gift className="h-3 w-3" style={{ color: activeDrink.theme.accentColor }} />
                  <span>{loyaltyOrdersCount % 8}/8 free</span>
                </div>
              </div>

              {/* Size Selector */}
              <div className="mt-4">
                <p className="mb-2 text-[11px] font-bold tracking-wider text-white/65 uppercase">
                  Size
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {SIZES.map((s) => {
                    const active = selectedSize === s.id
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSelectedSize(s.id)}
                        className={`rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? 'border-white/50 bg-white/20 text-white shadow-inner'
                            : 'border-white/10 bg-white/5 text-white/70 hover:bg-white/10'
                        }`}
                      >
                        <span>{s.label}</span>
                        {s.delta > 0 && (
                          <span className="ml-1.5 text-[10px] opacity-80">+₹{s.delta}</span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Milk / Base Selector */}
              <div className="mt-4">
                <p className="mb-2 text-[11px] font-bold tracking-wider text-white/65 uppercase">
                  Milk / Base
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {MILKS.map((m) => {
                    const active = selectedMilk === m.id
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSelectedMilk(m.id)}
                        className={`rounded-xl border px-2.5 py-2 text-center text-[11px] font-semibold transition-all cursor-pointer ${
                          active
                            ? 'border-white/50 bg-white/20 text-white'
                            : 'border-white/10 bg-white/5 text-white/70 hover:bg-white/10'
                        }`}
                      >
                        <span className="block truncate">{m.label}</span>
                        {m.delta > 0 && (
                          <span className="text-[10px] opacity-75">+₹{m.delta}</span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Ice / Finish Pills */}
              <div className="mt-4">
                <p className="mb-2 text-[11px] font-bold tracking-wider text-white/65 uppercase">
                  Finish &amp; Boost
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {TEMPS.map((temp) => {
                    const active = selectedTemp === temp
                    return (
                      <button
                        key={temp}
                        type="button"
                        onClick={() => setSelectedTemp(temp)}
                        className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-all cursor-pointer ${
                          active
                            ? 'border-white/60 bg-white text-[#1A100B]'
                            : 'border-white/15 bg-white/5 text-white/75 hover:bg-white/15'
                        }`}
                      >
                        {temp}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Shiny Primary Add CTA */}
              <button
                type="button"
                onClick={handleAdd}
                style={{
                  backgroundColor: activeDrink.theme.buttonBg,
                  color: activeDrink.theme.buttonText,
                }}
                className="btn-shiny mt-6 flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-extrabold tracking-wide shadow-xl transition-all hover:brightness-110 active:scale-[0.99] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>
                  {addedFlash
                    ? 'ADDED TO YOUR ORDER ✓'
                    : `ADD TO ORDER — ₹${finalPrice}`}
                </span>
              </button>

              <p className="mt-2.5 text-center text-[11px] text-white/60">
                Pay by UPI, Card, or Cash · Pickup, Delivery &amp; Table QR
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Circular Thumbnail Switcher + Swipe Hint */}
        <div className="mt-6 flex flex-col items-center gap-3">
          <div className="flex items-center gap-3 rounded-full border border-white/15 bg-black/30 px-3 py-2 backdrop-blur-xl">
            {HERO_SHOWCASE.map((drink, idx) => {
              const isSelected = idx === activeIndex
              return (
                <button
                  key={drink.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  title={drink.title}
                  className={`group relative flex items-center gap-2 rounded-full transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white/18 pr-3.5 pl-1 py-1 ring-2 ring-white/70'
                      : 'p-0.5 opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={drink.image}
                    alt={drink.title}
                    className={`h-9 w-9 rounded-full object-cover ${drink.imagePosition}`}
                  />
                  {isSelected && (
                    <span className="text-xs font-bold text-white whitespace-nowrap">
                      {drink.title}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
          <p className="text-[10px] font-bold tracking-[0.25em] text-white/50 uppercase">
            ← Swipe, Drag or Click Thumbnails to Unlock Flavours →
          </p>
        </div>
      </div>
    </section>
  )
}
