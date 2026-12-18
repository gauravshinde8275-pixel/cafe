import { Bell, Coffee, QrCode, ShoppingBag } from 'lucide-react'
import { CAFE_INFO } from '../data/cafeData'

export default function Header({
  cartCount,
  pendingAlertsCount,
  activeTable,
  onOrderNow,
  onOpenKitchen,
  onOpenTableQR,
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#120B08]/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-8 py-3.5">
        {/* Brand + Open Now Glass Pill */}
        <div className="flex items-center gap-4">
          <a href="#top" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-gradient-to-br from-[#C45C3E] to-[#6E2C1B] text-white shadow-lg shadow-[#C45C3E]/25 transition-transform group-hover:scale-105">
              <Coffee className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display block text-lg font-semibold tracking-tight text-white">
                {CAFE_INFO.name}
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#D5C2AE] uppercase">
                Indiranagar · 12th Main
              </span>
            </div>
          </a>

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-300 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>
              {CAFE_INFO.statusLabel} · Closes {CAFE_INFO.closesAt}
            </span>
          </div>
        </div>

        {/* Centered Laptop Navigation */}
        <nav className="flex items-center gap-7 text-sm font-medium text-white/75">
          <a href="#top" className="transition-colors hover:text-white">
            Explore
          </a>
          <a href="#menu" className="transition-colors hover:text-white">
            The Menu
          </a>
          <a href="#specials" className="transition-colors hover:text-white">
            Specials
          </a>
          <a href="#story" className="transition-colors hover:text-white">
            Our Story
          </a>
          <a href="#gallery" className="transition-colors hover:text-white">
            Gallery
          </a>
          <a href="#visit" className="transition-colors hover:text-white">
            Visit Us
          </a>
        </nav>

        {/* Glass Action Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenTableQR}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold backdrop-blur-md transition-all cursor-pointer ${
              activeTable
                ? 'border-[#E87352] bg-[#C45C3E]/25 text-[#FDBA74]'
                : 'border-white/15 bg-white/8 text-white/85 hover:border-white/30 hover:bg-white/15'
            }`}
          >
            <QrCode className="h-3.5 w-3.5" />
            <span>{activeTable ? `Table #${activeTable}` : 'Table QR'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenKitchen}
            className="relative inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3.5 py-2 text-xs font-semibold text-white/90 backdrop-blur-md transition-all hover:border-white/30 hover:bg-white/15 cursor-pointer"
          >
            <Bell className="h-3.5 w-3.5 text-[#FDBA74]" />
            <span>Kitchen</span>
            {pendingAlertsCount > 0 && (
              <span className="ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C45C3E] px-1.5 text-[11px] font-bold text-white shadow-sm">
                {pendingAlertsCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOrderNow}
            className="btn-shiny inline-flex items-center gap-2 rounded-full border border-white/25 bg-gradient-to-r from-[#C45C3E] to-[#DF704D] px-5 py-2 text-xs font-bold text-white shadow-lg shadow-[#C45C3E]/30 transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>{cartCount > 0 ? `Order (${cartCount})` : 'Order Now'}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
