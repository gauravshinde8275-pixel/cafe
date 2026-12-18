import { BellRing, CheckCircle2, ChefHat, Clock, MapPin, QrCode, Store, Truck, X } from 'lucide-react'

export default function KitchenAlertDrawer({ isOpen, onClose, orders, onUpdateOrderStatus }) {
  if (!isOpen) return null

  const getModeIcon = (mode) => {
    if (mode === 'delivery') return <Truck className="h-3.5 w-3.5 text-[#C45C3E]" />
    if (mode === 'dinein') return <QrCode className="h-3.5 w-3.5 text-[#C45C3E]" />
    return <Store className="h-3.5 w-3.5 text-[#C45C3E]" />
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#1D110C]/55 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-xl flex-col border-l border-[#DFCBB3] bg-[#FAF5EE] text-[#2B1B14] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5D4BE] bg-[#2B1B14] px-6 py-5 text-[#FAF5EE]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C45C3E] text-white">
              <BellRing className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold">
                Staff Order Alert Console
              </h2>
              <p className="text-xs text-[#D5C2AE]">
                Instant alerts when customers order · Mark Preparing → Ready
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[#E5D4BE] hover:bg-white/10 cursor-pointer"
            aria-label="Close kitchen console"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Orders List */}
        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {orders.map((order) => {
            const isNew = order.status === 'New'
            const isPreparing = order.status === 'Preparing'
            const isReady = order.status === 'Ready'

            return (
              <div
                key={order.id}
                className={`rounded-2xl border bg-white p-5 shadow-sm transition-all ${
                  isNew
                    ? 'border-[#C45C3E] ring-2 ring-[#C45C3E]/20'
                    : isPreparing
                    ? 'border-amber-500/60'
                    : 'border-[#3D6B4F]/40 bg-[#F4FAF6]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-display text-lg font-bold text-[#2B1B14]">
                        #{order.id}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                          isNew
                            ? 'bg-[#C45C3E] text-white'
                            : isPreparing
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-[#2E6B3E] text-white'
                        }`}
                      >
                        {order.status}
                      </span>
                      <span className="text-xs text-[#7A5C4D]">{order.placedAt}</span>
                    </div>

                    <p className="mt-1 text-sm font-semibold text-[#2B1B14]">
                      {order.customerName} · <span className="font-normal text-[#6E5346]">{order.phone}</span>
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-base font-bold text-[#2B1B14]">₹{order.total}</p>
                    <p className="text-[11px] text-[#6E5346]">{order.paymentMethod}</p>
                  </div>
                </div>

                {/* Fulfillment Details */}
                <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl bg-[#FAF5EE] px-3.5 py-2 text-xs text-[#462B1E]">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    {getModeIcon(order.mode)}
                    {order.schedule}
                  </span>
                  {order.address && (
                    <span className="inline-flex items-center gap-1 text-[#6E5346]">
                      <MapPin className="h-3 w-3" />
                      {order.address}
                    </span>
                  )}
                </div>

                {/* Items */}
                <ul className="mt-3 space-y-1 border-t border-[#F1E6D6] pt-3 text-xs text-[#462B1E]">
                  {order.items.map((item, idx) => (
                    <li key={idx} className="flex justify-between">
                      <span>
                        <strong>{item.qty}×</strong> {item.name}
                      </span>
                      <span>₹{item.qty * item.price}</span>
                    </li>
                  ))}
                </ul>

                {/* Staff Status Action Buttons */}
                <div className="mt-4 flex items-center gap-2.5 border-t border-[#F1E6D6] pt-3.5">
                  <button
                    type="button"
                    disabled={isPreparing || isReady}
                    onClick={() => onUpdateOrderStatus(order.id, 'Preparing')}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold transition-all cursor-pointer ${
                      isNew
                        ? 'bg-amber-600 text-white hover:bg-amber-700'
                        : 'bg-[#F1E6D6] text-[#8E7060] opacity-60 cursor-not-allowed'
                    }`}
                  >
                    <ChefHat className="h-3.5 w-3.5" />
                    <span>Mark Preparing</span>
                  </button>

                  <button
                    type="button"
                    disabled={isReady}
                    onClick={() => onUpdateOrderStatus(order.id, 'Ready')}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold transition-all cursor-pointer ${
                      !isReady
                        ? 'bg-[#2E6B3E] text-white hover:bg-[#235430]'
                        : 'bg-[#2E6B3E]/15 text-[#2E6B3E] cursor-default'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{isReady ? 'Ready (Customer Notified)' : 'Mark Ready'}</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        <div className="border-t border-[#E5D4BE] bg-white px-6 py-3.5 text-xs text-[#6E5346]">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#C45C3E]" />
            <span>
              Tip: Place a test order in the checkout modal to watch an instant alert appear here.
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
