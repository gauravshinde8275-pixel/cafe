import {
  Car,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  QrCode,
  Shield,
  Truck,
} from 'lucide-react'
import { CAFE_INFO } from '../data/cafeData'

export default function VisitFooter({ onOpenTableQR }) {
  const whatsappHref = `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${CAFE_INFO.name}! I have a quick question about ordering.`
  )}`

  return (
    <>
      <section id="visit" className="border-t border-white/10 bg-[#120B08] py-16">
        <div className="mx-auto max-w-7xl px-8">
          <div className="mb-8">
            <p className="text-xs font-bold tracking-[0.2em] text-[#FDBA74] uppercase">
              Drop By or Message Us
            </p>
            <h2 className="font-poster mt-1 text-5xl tracking-wide text-white">
              VISIT US IN INDIRANAGAR
            </h2>
          </div>

          <div className="grid grid-cols-12 gap-8">
            {/* Left Map & Parking Glass Card */}
            <div className="glass-card col-span-6 flex flex-col justify-between overflow-hidden rounded-3xl">
              <div className="relative h-72 w-full overflow-hidden bg-[#1D130E]">
                <svg
                  viewBox="0 0 600 320"
                  className="h-full w-full"
                  role="img"
                  aria-label="Map showing Hearth & Brew at 12th Main Road, Indiranagar"
                >
                  <rect width="600" height="320" fill="#1E1410" />
                  <rect x="40" y="30" width="140" height="90" rx="10" fill="#2B1D17" />
                  <rect x="220" y="30" width="170" height="90" rx="10" fill="#2B1D17" />
                  <rect x="430" y="30" width="130" height="90" rx="10" fill="#2B1D17" />
                  <rect x="40" y="160" width="140" height="120" rx="10" fill="#2B1D17" />
                  <rect x="220" y="160" width="170" height="120" rx="10" fill="#1C2A21" />
                  <rect x="430" y="160" width="130" height="120" rx="10" fill="#2B1D17" />

                  <path d="M0 140 H600" stroke="#3A2820" strokeWidth="18" />
                  <path d="M200 0 V320" stroke="#3A2820" strokeWidth="18" />
                  <path d="M410 0 V320" stroke="#3A2820" strokeWidth="14" />

                  <text x="206" y="88" fill="#D5C2AE" fontSize="11" fontWeight="600" transform="rotate(-90 206 88)">
                    12th Main Rd
                  </text>
                  <text x="64" y="144" fill="#D5C2AE" fontSize="11" fontWeight="600">
                    100 Feet Cross · Indiranagar
                  </text>
                  <text x="248" y="224" fill="#6EE7B7" fontSize="11" fontWeight="600">
                    Banyan Courtyard
                  </text>

                  <rect x="438" y="176" width="114" height="26" rx="13" fill="#0F0907" stroke="#ffffff33" />
                  <text x="495" y="193" textAnchor="middle" fill="#FAF5EE" fontSize="10" fontWeight="600">
                    M Indiranagar (6m)
                  </text>

                  <circle cx="200" cy="140" r="28" fill="#C45C3E" fillOpacity="0.28" />
                  <circle cx="200" cy="140" r="10" fill="#FDBA74" stroke="#120B08" strokeWidth="3" />
                </svg>

                <div className="glass-panel absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-2xl px-4 py-3">
                  <div>
                    <p className="text-xs font-bold text-white">{CAFE_INFO.name}</p>
                    <p className="text-[11px] text-white/70">{CAFE_INFO.landmark}</p>
                  </div>
                  <a
                    href={CAFE_INFO.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-shiny inline-flex items-center gap-1.5 rounded-full bg-[#C45C3E] px-4 py-2 text-xs font-bold text-white shadow-md transition-colors hover:bg-[#DF704D]"
                  >
                    <span>Open Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="space-y-3 p-6">
                <div className="flex items-start gap-3">
                  <Car className="mt-0.5 h-4 w-4 shrink-0 text-[#FDBA74]" />
                  <div>
                    <p className="text-xs font-bold text-white">Parking Notes</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/70">
                      {CAFE_INFO.parkingNotes}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-white/10 pt-3">
                  <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#FDBA74]" />
                  <div>
                    <p className="text-xs font-bold text-white">Delivery &amp; Cut-offs</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/70">
                      {CAFE_INFO.deliveryArea} · ₹{CAFE_INFO.packagingCharge} eco-packaging on delivery ·{' '}
                      {CAFE_INFO.deliveryCutoff}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Info + Call & WhatsApp Card */}
            <div className="glass-card col-span-6 flex flex-col justify-between rounded-3xl p-8">
              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#FDBA74]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Address</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/75">
                      {CAFE_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#FDBA74]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div className="w-full">
                    <h3 className="text-sm font-bold text-white">Opening Hours</h3>
                    <div className="mt-1.5 space-y-1 text-sm text-white/70">
                      {CAFE_INFO.hours.map((row) => (
                        <div key={row.days} className="flex justify-between">
                          <span>{row.days}</span>
                          <span className="font-semibold text-white">{row.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold text-white">Need Table QR Codes for Dine-in?</p>
                      <p className="mt-0.5 text-xs text-white/65">
                        Preview how guests scan at the table and pay in 30 seconds.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onOpenTableQR}
                      className="btn-shiny inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-xs font-bold text-white hover:bg-white/25 cursor-pointer"
                    >
                      <QrCode className="h-3.5 w-3.5" />
                      <span>Preview Table QR</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                <a
                  href={`tel:${CAFE_INFO.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
                >
                  <Phone className="h-4 w-4 text-[#FDBA74]" />
                  <span>Call {CAFE_INFO.phone}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-shiny inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#25804B] to-[#2F9E5D] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#25804B]/25 transition-all hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Glass Footer */}
      <footer className="border-t border-white/10 bg-[#0A0604] text-[#D5C2AE]">
        <div className="mx-auto max-w-7xl px-8 py-10">
          <div className="flex items-start justify-between gap-8 border-b border-white/10 pb-8">
            <div className="max-w-md space-y-2.5">
              <p className="font-display text-2xl font-semibold text-white">
                {CAFE_INFO.name}
              </p>
              <p className="text-xs leading-relaxed text-white/60">
                {CAFE_INFO.address}
              </p>
              <div className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-semibold text-white">
                <Shield className="h-3.5 w-3.5 text-[#FDBA74]" />
                <span>FSSAI Lic. No. {CAFE_INFO.fssai}</span>
              </div>
            </div>

            <div className="max-w-md space-y-2 text-right">
              <p className="text-xs font-bold tracking-wider text-[#FDBA74] uppercase">
                Privacy &amp; Contact Policy
              </p>
              <p className="text-xs leading-relaxed text-white/60">
                {CAFE_INFO.privacyNote}
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between text-xs text-white/50">
            <p>© {new Date().getFullYear()} {CAFE_INFO.name}. Direct ordering powered by UPI &amp; WhatsApp.</p>
            <div className="flex items-center gap-5">
              <a
                href={`https://instagram.com/${CAFE_INFO.instagramHandle.replace('@', '')}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>{CAFE_INFO.instagramHandle}</span>
              </a>
              <a href={CAFE_INFO.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                Google Maps
              </a>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="hover:text-white">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
