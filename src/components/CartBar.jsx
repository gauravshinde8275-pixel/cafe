import { ArrowRight, CheckCircle2, Gift, ShoppingBag } from 'lucide-react'

export default function CartBar({
  cartCount,
  subtotal,
  loyaltyOrdersCount,
  latestCustomerOrder,
  onOpenCheckout,
  onOpenOrderTracker,
}) {
  if (cartCount === 0 && !latestCustomerOrder) return null

  const stampsLeft = Math.max(0, 8 - (loyaltyOrdersCount % 8))

  return (
    <div className="fixed right-0 bottom-4 left-0 z-40 mx-auto max-w-4xl px-6">
      {cartCount > 0 ? (
        <div className="glass-panel flex items-center justify-between gap-6 rounded-2xl bg-[#1C110C]/85 px-6 py-3.5 text-white shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#C45C3E] to-[#DF704D] text-white shadow-md">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold">
                {cartCount} {cartCount === 1 ? 'item' : 'items'} · ₹{subtotal}
              </p>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs text-white/75">
                <Gift className="h-3.5 w-3.5 text-[#FDBA74]" />
                <span>
                  {stampsLeft === 1
                    ? 'This order unlocks a FREE drink on your next visit!'
                    : `Loyalty: ${loyaltyOrdersCount % 8}/8 orders (${stampsLeft} away from a free drink)`}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenCheckout}
            className="btn-shiny inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C45C3E] to-[#E87352] px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#C45C3E]/30 transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
          >
            <span>Checkout &amp; Pay by UPI</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : (
        latestCustomerOrder && (
          <div className="glass-panel flex items-center justify-between gap-6 rounded-2xl bg-[#16221B]/85 px-6 py-3 text-white shadow-xl">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              <div>
                <p className="text-sm font-bold">
                  Live Order #{latestCustomerOrder.id} · Status:{' '}
                  <span className="text-[#FDBA74]">{latestCustomerOrder.status}</span>
                </p>
                <p className="text-xs text-white/70">
                  {latestCustomerOrder.schedule} · {latestCustomerOrder.paymentMethod}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenOrderTracker}
              className="btn-shiny rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-xs font-semibold text-white hover:bg-white/25 cursor-pointer"
            >
              View Live Order &amp; Kitchen Status
            </button>
          </div>
        )
      )}
    </div>
  )
}
