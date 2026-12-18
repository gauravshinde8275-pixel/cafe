import { useState } from 'react'
import {
  Banknote,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  Gift,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  QrCode,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Truck,
  X,
} from 'lucide-react'
import { CAFE_INFO, CHECKOUT_ADDONS } from '../data/cafeData'
import DietaryBadge from './DietaryBadge'

const PICKUP_SLOTS = [
  'ASAP (~12 mins)',
  'Pre-order · 8:30 AM (Office)',
  'Pre-order · 9:00 AM (Office)',
  'Pre-order · 9:30 AM (Office)',
  'Pre-order · 5:00 PM (Evening)',
]

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  subtotal,
  activeTable,
  loyaltyOrdersCount,
  onAdd,
  onRemove,
  onAddAddon,
  onPlaceOrder,
  confirmedOrder,
  onOpenKitchen,
}) {
  const [mode, setMode] = useState(activeTable ? 'dinein' : 'pickup')
  const [schedule, setSchedule] = useState(PICKUP_SLOTS[0])
  const [tableNumber, setTableNumber] = useState(activeTable || '4')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('UPI (GPay / PhonePe)')
  const [whatsappOptIn, setWhatsappOptIn] = useState(true)
  const [formError, setFormError] = useState('')

  if (!isOpen) return null

  const packagingFee = mode === 'delivery' ? CAFE_INFO.packagingCharge : 0
  const loyaltyDiscount = loyaltyOrdersCount > 0 && loyaltyOrdersCount % 8 === 7 ? 180 : 0
  const grandTotal = Math.max(0, subtotal + packagingFee - loyaltyDiscount)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) {
      setFormError('Please enter your name so we can label your order.')
      return
    }
    const cleanDigits = phone.replace(/\D/g, '')
    if (cleanDigits.length < 10) {
      setFormError('Please enter a valid 10-digit WhatsApp / SMS phone number.')
      return
    }
    if (mode === 'delivery' && !address.trim()) {
      setFormError('Please enter your delivery address within 4 km of Indiranagar.')
      return
    }
    setFormError('')

    onPlaceOrder({
      customerName: name.trim(),
      phone: phone.trim(),
      mode,
      schedule:
        mode === 'dinein'
          ? `Table #${tableNumber} · ~10 mins`
          : mode === 'delivery'
          ? 'Delivery · 25–30 mins'
          : schedule,
      tableNumber: mode === 'dinein' ? tableNumber : null,
      address: mode === 'delivery' ? address.trim() : '',
      paymentMethod,
      whatsappOptIn,
      packagingFee,
      loyaltyDiscount,
      total: grandTotal,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D110C]/65 p-6 backdrop-blur-sm">
      <div className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-[#DFCBB3] bg-[#FAF5EE] text-[#2B1B14] shadow-2xl">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between border-b border-[#E5D4BE] bg-white px-7 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C45C3E]/15 text-[#C45C3E]">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-[#2B1B14]">
                {confirmedOrder ? `Order #${confirmedOrder.id} Confirmed` : 'Direct Checkout'}
              </h2>
              <p className="text-xs text-[#6E5346]">
                {confirmedOrder
                  ? 'WhatsApp confirmation sent · Kitchen alert triggered'
                  : 'Pay by UPI, Card, or Cash on Delivery in under 60 seconds'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[#5A4034] transition-colors hover:bg-[#F1E6D6] cursor-pointer"
            aria-label="Close checkout"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Confirmed Order View */}
        {confirmedOrder ? (
          <div className="grid max-h-[calc(90vh-74px)] grid-cols-12 gap-8 overflow-y-auto p-8">
            <div className="col-span-7 space-y-6">
              <div className="rounded-2xl border border-[#3D6B4F]/30 bg-[#3D6B4F]/10 p-6">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="mt-0.5 h-8 w-8 shrink-0 text-[#2E6B3E]" />
                  <div>
                    <span className="inline-block rounded-full bg-[#2E6B3E] px-3 py-0.5 text-[11px] font-bold text-white uppercase">
                      Live Status: {confirmedOrder.status}
                    </span>
                    <h3 className="font-display mt-2 text-2xl font-semibold text-[#2B1B14]">
                      Thank you, {confirmedOrder.customerName}!
                    </h3>
                    <p className="mt-1 text-sm text-[#462B1E]">
                      Estimated time:{' '}
                      <strong className="text-[#2B1B14]">{confirmedOrder.schedule}</strong> · Paid via{' '}
                      <strong>{confirmedOrder.paymentMethod}</strong>.
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp / SMS Confirmation Preview */}
              <div className="rounded-2xl border border-[#E5D4BE] bg-white p-5 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#25804B]">
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp / SMS Confirmation Preview</span>
                  </div>
                  <span className="text-[11px] text-[#7A5C4D]">Sent to {confirmedOrder.phone}</span>
                </div>
                <div className="rounded-xl bg-[#EEF7F1] p-4 text-xs leading-relaxed text-[#1F3A28]">
                  <p className="font-bold">
                    Hearth &amp; Brew — Order #{confirmedOrder.id} Confirmed ☕
                  </p>
                  <p className="mt-1">
                    Hi {confirmedOrder.customerName}, we&apos;ve received your order (₹
                    {confirmedOrder.total}). Mode: <strong>{confirmedOrder.schedule}</strong>.
                  </p>
                  <p className="mt-1">
                    Current status: <strong>{confirmedOrder.status}</strong>. We&apos;ll ping you
                    the moment it&apos;s Ready!
                  </p>
                </div>
              </div>

              {/* Loyalty Stamp Update */}
              <div className="flex items-center justify-between rounded-2xl border border-[#E5D4BE] bg-[#F4E9DA] p-5">
                <div className="flex items-center gap-3">
                  <Gift className="h-6 w-6 text-[#C45C3E]" />
                  <div>
                    <p className="text-sm font-bold text-[#2B1B14]">
                      +1 Loyalty Stamp Added ({loyaltyOrdersCount % 8 || 8}/8)
                    </p>
                    <p className="text-xs text-[#6E5346]">
                      Collect 8 direct orders for a complimentary drink of your choice.
                    </p>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  {[...Array(8)].map((_, i) => (
                    <span
                      key={i}
                      className={`h-3.5 w-3.5 rounded-full border ${
                        i < (loyaltyOrdersCount % 8 || 8)
                          ? 'border-[#C45C3E] bg-[#C45C3E]'
                          : 'border-[#C9B299] bg-white'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="col-span-5 flex flex-col justify-between rounded-2xl border border-[#E5D4BE] bg-white p-6">
              <div>
                <h4 className="font-display text-lg font-semibold text-[#2B1B14]">
                  Order Summary
                </h4>
                <div className="mt-4 space-y-2.5 border-b border-[#F1E6D6] pb-4 text-sm">
                  {confirmedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-[#462B1E]">
                      <span>
                        {item.qty}× {item.name}
                      </span>
                      <span className="font-semibold">₹{item.price * item.qty}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex justify-between text-base font-bold text-[#2B1B14]">
                  <span>Total</span>
                  <span>₹{confirmedOrder.total}</span>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    onClose()
                    onOpenKitchen()
                  }}
                  className="w-full rounded-full bg-[#2B1B14] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#462B1E] cursor-pointer"
                >
                  Open Kitchen Staff View (Mark Preparing / Ready) →
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full rounded-full border border-[#DFCBB3] bg-white px-5 py-2.5 text-sm font-semibold text-[#462B1E] hover:bg-[#FAF5EE] cursor-pointer"
                >
                  Back to Cafe Page
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Active Cart + Checkout Form */
          <form
            onSubmit={handleSubmit}
            className="grid max-h-[calc(90vh-74px)] grid-cols-12 gap-7 overflow-y-auto p-7"
          >
            {/* Left Column: Cart Items + Checkout Add-ons */}
            <div className="col-span-5 space-y-5">
              <div className="rounded-2xl border border-[#E5D4BE] bg-white p-5">
                <h3 className="font-display text-lg font-semibold text-[#2B1B14]">
                  Your Basket ({cartItems.reduce((sum, i) => sum + i.qty, 0)})
                </h3>

                {cartItems.length === 0 ? (
                  <p className="mt-3 text-sm text-[#6E5346]">
                    Your basket is empty. Add an item from the menu to get started.
                  </p>
                ) : (
                  <div className="mt-4 space-y-3.5">
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 border-b border-[#F5ECE0] pb-3 last:border-none last:pb-0"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <DietaryBadge type={item.dietary} showLabel={false} />
                            <p className="truncate text-sm font-semibold text-[#2B1B14]">
                              {item.name}
                            </p>
                          </div>
                          <p className="mt-0.5 text-xs text-[#7A5C4D]">
                            ₹{item.price} each
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="inline-flex items-center gap-2 rounded-full border border-[#DFCBB3] bg-[#FAF5EE] px-2 py-1">
                            <button
                              type="button"
                              onClick={() => onRemove(item)}
                              className="rounded-full p-0.5 text-[#462B1E] hover:bg-[#E5D4BE] cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-4 text-center text-xs font-bold text-[#2B1B14]">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onAdd(item)}
                              className="rounded-full p-0.5 text-[#462B1E] hover:bg-[#E5D4BE] cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="w-12 text-right text-sm font-bold text-[#2B1B14]">
                            ₹{item.price * item.qty}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Totals Breakdown */}
                <div className="mt-4 space-y-1.5 border-t border-[#E5D4BE] pt-3 text-xs text-[#5A4034]">
                  <div className="flex justify-between">
                    <span>Item subtotal</span>
                    <span className="font-semibold text-[#2B1B14]">₹{subtotal}</span>
                  </div>
                  {packagingFee > 0 && (
                    <div className="flex justify-between">
                      <span>Eco-friendly delivery packaging</span>
                      <span className="font-semibold text-[#2B1B14]">₹{packagingFee}</span>
                    </div>
                  )}
                  {loyaltyDiscount > 0 && (
                    <div className="flex justify-between font-semibold text-[#2E6B3E]">
                      <span>8th Order Loyalty Free Drink Perk</span>
                      <span>-₹{loyaltyDiscount}</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-2 text-base font-bold text-[#2B1B14]">
                    <span>To Pay</span>
                    <span>₹{grandTotal}</span>
                  </div>
                </div>
              </div>

              {/* Add-on Upsell Prompt ("Add a cookie?") */}
              <div className="rounded-2xl border border-[#C45C3E]/30 bg-[#FFF9F2] p-4">
                <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-[#A6482D]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Quick Checkout Add-ons</span>
                </div>
                <div className="space-y-2.5">
                  {CHECKOUT_ADDONS.map((addon) => (
                    <div
                      key={addon.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#E5D4BE] bg-white p-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <img
                          src={addon.image}
                          alt={addon.prompt}
                          className="h-11 w-11 rounded-lg object-cover"
                        />
                        <div>
                          <p className="text-xs font-bold text-[#2B1B14]">{addon.prompt}</p>
                          <p className="text-[11px] text-[#7A5C4D]">
                            ₹{addon.price}{' '}
                            <span className="line-through opacity-60">₹{addon.originalPrice}</span>
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onAddAddon(addon.menuItemId)}
                        className="shrink-0 rounded-full bg-[#F1E6D6] px-3 py-1.5 text-xs font-bold text-[#2B1B14] hover:bg-[#C45C3E] hover:text-white cursor-pointer"
                      >
                        + Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Fulfillment + Customer Details + UPI Payment */}
            <div className="col-span-7 space-y-5">
              {/* Step 1: Fulfillment Mode */}
              <div className="rounded-2xl border border-[#E5D4BE] bg-white p-5">
                <h3 className="text-xs font-bold tracking-wider text-[#7A5C4D] uppercase">
                  1. Choose Order Type
                </h3>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {[
                    { id: 'pickup', label: 'Pickup', sub: 'Ready in ~12 mins', Icon: Store },
                    { id: 'delivery', label: 'Delivery', sub: 'Within 4 km (+₹20)', Icon: Truck },
                    { id: 'dinein', label: 'Dine-in (Table QR)', sub: 'Served to table', Icon: QrCode },
                  ].map(({ id, label, sub, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setMode(id)}
                      className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all cursor-pointer ${
                        mode === id
                          ? 'border-[#C45C3E] bg-[#C45C3E]/10 ring-1 ring-[#C45C3E]'
                          : 'border-[#E5D4BE] bg-[#FAF5EE]/60 hover:border-[#C9B299]'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 ${
                          mode === id ? 'text-[#C45C3E]' : 'text-[#6E5346]'
                        }`}
                      />
                      <span className="mt-2 text-xs font-bold text-[#2B1B14]">{label}</span>
                      <span className="text-[11px] text-[#7A5C4D]">{sub}</span>
                    </button>
                  ))}
                </div>

                {/* Pickup Schedule / Pre-order for office crowds OR Table Number */}
                {mode === 'pickup' && (
                  <div className="mt-4">
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#462B1E]">
                      <CalendarClock className="h-3.5 w-3.5 text-[#C45C3E]" />
                      <span>Pickup Time (ASAP or Pre-order for office morning)</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {PICKUP_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSchedule(slot)}
                          className={`rounded-full border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                            schedule === slot
                              ? 'border-[#2B1B14] bg-[#2B1B14] text-white'
                              : 'border-[#DFCBB3] bg-[#FAF5EE] text-[#462B1E]'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {mode === 'dinein' && (
                  <div className="mt-4 flex items-center gap-3">
                    <label className="text-xs font-semibold text-[#462B1E]">
                      Your Table Number:
                    </label>
                    <select
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      className="rounded-xl border border-[#DFCBB3] bg-[#FAF5EE] px-3 py-1.5 text-xs font-bold text-[#2B1B14]"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <option key={num} value={String(num)}>
                          Table #{num}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Step 2: Customer Details */}
              <div className="rounded-2xl border border-[#E5D4BE] bg-white p-5">
                <h3 className="text-xs font-bold tracking-wider text-[#7A5C4D] uppercase">
                  2. Your Details
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-3.5">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#462B1E]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Siddharth Rao"
                      className="w-full rounded-xl border border-[#DFCBB3] bg-[#FAF5EE] px-3.5 py-2 text-sm text-[#2B1B14] focus:border-[#C45C3E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#462B1E]">
                      Phone (WhatsApp / SMS updates)
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 98450 12345"
                      className="w-full rounded-xl border border-[#DFCBB3] bg-[#FAF5EE] px-3.5 py-2 text-sm text-[#2B1B14] focus:border-[#C45C3E] focus:outline-none"
                    />
                  </div>
                </div>

                {mode === 'delivery' && (
                  <div className="mt-3.5">
                    <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#462B1E]">
                      <MapPin className="h-3.5 w-3.5 text-[#C45C3E]" />
                      <span>Delivery Address (Indiranagar / within 4 km)</span>
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Flat / House No., Street, Landmark"
                      className="w-full rounded-xl border border-[#DFCBB3] bg-[#FAF5EE] px-3.5 py-2 text-sm text-[#2B1B14] focus:border-[#C45C3E] focus:outline-none"
                    />
                  </div>
                )}

                <label className="mt-3.5 flex cursor-pointer items-center gap-2.5 text-xs text-[#5A4034]">
                  <input
                    type="checkbox"
                    checked={whatsappOptIn}
                    onChange={(e) => setWhatsappOptIn(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#C45C3E]"
                  />
                  <span>
                    Send me slow-hour coffee offers &amp; loyalty stamps on WhatsApp (optional)
                  </span>
                </label>
              </div>

              {/* Step 3: Payment */}
              <div className="rounded-2xl border border-[#E5D4BE] bg-white p-5">
                <h3 className="text-xs font-bold tracking-wider text-[#7A5C4D] uppercase">
                  3. Pay Quickly
                </h3>

                <div className="mt-3 grid grid-cols-3 gap-3">
                  {[
                    { id: 'UPI (GPay / PhonePe)', label: 'UPI Apps', sub: 'GPay · PhonePe · Paytm', Icon: Smartphone },
                    { id: 'Card', label: 'Credit / Debit', sub: 'Visa · Mastercard · RuPay', Icon: CreditCard },
                    { id: 'Cash on Delivery / Counter', label: 'Cash', sub: 'On delivery or counter', Icon: Banknote },
                  ].map(({ id, label, sub, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPaymentMethod(id)}
                      className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all cursor-pointer ${
                        paymentMethod === id
                          ? 'border-[#C45C3E] bg-[#C45C3E]/10 ring-1 ring-[#C45C3E]'
                          : 'border-[#E5D4BE] bg-[#FAF5EE]/60 hover:border-[#C9B299]'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 ${
                          paymentMethod === id ? 'text-[#C45C3E]' : 'text-[#6E5346]'
                        }`}
                      />
                      <span className="mt-2 text-xs font-bold text-[#2B1B14]">{label}</span>
                      <span className="text-[11px] text-[#7A5C4D]">{sub}</span>
                    </button>
                  ))}
                </div>

                {paymentMethod.startsWith('UPI') && (
                  <div className="mt-3.5 flex items-center justify-between rounded-xl border border-[#E5D4BE] bg-[#FAF5EE] px-4 py-3">
                    <div>
                      <p className="text-xs font-bold text-[#2B1B14]">
                        Instant UPI Pay · {CAFE_INFO.upiId}
                      </p>
                      <p className="text-[11px] text-[#6E5346]">
                        Zero convenience fee · Click below to complete ₹{grandTotal} UPI payment
                      </p>
                    </div>
                    <span className="rounded-lg bg-[#2E6B3E]/15 px-2.5 py-1 text-[11px] font-bold text-[#2E6B3E]">
                      BHIM / UPI Verified
                    </span>
                  </div>
                )}

                {formError && (
                  <p className="mt-3 rounded-xl bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={cartItems.length === 0}
                  className="mt-4 w-full rounded-full bg-[#C45C3E] py-3.5 text-sm font-bold text-white shadow-md shadow-[#C45C3E]/20 transition-all hover:bg-[#A6482D] disabled:opacity-50 cursor-pointer"
                >
                  Place Order &amp; Pay ₹{grandTotal} →
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
