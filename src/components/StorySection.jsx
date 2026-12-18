import { Cake, Coffee, Sparkles, Users } from 'lucide-react'

export default function StorySection({ onOpenBulkModal }) {
  return (
    <section id="story" className="mx-auto max-w-7xl px-8 py-16">
      <div className="glass-panel grid grid-cols-12 items-center gap-12 rounded-[2rem] bg-gradient-to-br from-[#2B1B14]/75 via-[#1C110C]/85 to-[#120B08]/95 p-10">
        <div className="card-sheen col-span-5 overflow-hidden rounded-3xl border border-white/15 bg-black/30">
          <img
            src="/images/cafe-interior.jpg"
            alt="Cosy sunlit seating corner inside Hearth & Brew"
            className="h-[390px] w-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>

        <div className="col-span-7 space-y-5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-bold text-[#FDBA74] backdrop-blur-md">
            <Coffee className="h-3.5 w-3.5" />
            <span>Our Story · Roasted &amp; Baked In-House</span>
          </div>

          <h2 className="font-display text-4xl font-semibold leading-tight text-white">
            A quiet neighbourhood corner built around honest coffee and morning bread.
          </h2>

          <p className="text-base leading-relaxed text-white/75">
            We started Hearth &amp; Brew with a simple rule: roast single-estate Chikmagalur beans
            in small weekly batches and bake our sourdough and croissants from scratch before sunrise.
            Whether you&apos;re grabbing a quick 9 AM flat white before the office or settling into a
            window table for the afternoon, every cup is pulled to order with zero shortcuts.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Sparkles className="h-4 w-4 text-[#FDBA74]" />
                <span>8-Order Loyalty Club</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                Every direct order counts automatically toward your loyalty card — your 8th drink is on the house.
              </p>
            </div>

            <div className="glass-card flex flex-col justify-between rounded-2xl p-5">
              <div>
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <Cake className="h-4 w-4 text-[#FDBA74]" />
                  <span>Cakes, Gifts &amp; Catering</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                  Pre-order whole Basque cheesecakes, pastry boxes, or 2L coffee flasks for office teams.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenBulkModal}
                className="mt-3 inline-flex w-fit items-center gap-1.5 text-xs font-bold text-[#FDBA74] hover:underline cursor-pointer"
              >
                <Users className="h-3.5 w-3.5" />
                <span>Request bulk / gift order →</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
