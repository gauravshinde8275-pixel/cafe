import { useState } from 'react'
import { Cake, CheckCircle2, X } from 'lucide-react'
import { CAFE_INFO } from '../data/cafeData'

export default function BulkOrderModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    eventType: 'Office Coffee & Croissant Box (10–30 pax)',
    date: '',
    notes: '',
  })

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) return
    setSubmitted(true)
  }

  const handleClose = () => {
    setSubmitted(false)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D110C]/65 p-6 backdrop-blur-sm">
      <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-[#DFCBB3] bg-[#FAF5EE] text-[#2B1B14] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E5D4BE] bg-white px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Cake className="h-5 w-5 text-[#C45C3E]" />
            <h2 className="font-display text-xl font-semibold text-[#2B1B14]">
              Gift, Cake &amp; Bulk Office Orders
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-full p-1.5 text-[#5A4034] hover:bg-[#F1E6D6] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="space-y-4 text-center py-4">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#2E6B3E]" />
              <h3 className="font-display text-2xl font-semibold text-[#2B1B14]">
                Request Received!
              </h3>
              <p className="text-sm text-[#5A4034]">
                Thanks, <strong>{form.name}</strong>. Our head baker &amp; cafe manager will reach out on{' '}
                <strong>{form.phone}</strong> within 2 hours with a custom quote.
              </p>
              <a
                href={`https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Hi Hearth & Brew! Bulk inquiry from ${form.name} for ${form.eventType} (${form.date || 'flexible date'}).`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block rounded-full bg-[#25804B] px-6 py-2.5 text-xs font-bold text-white"
              >
                Also share on WhatsApp
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#462B1E]">
                  What are you planning?
                </label>
                <select
                  value={form.eventType}
                  onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCBB3] bg-white px-3.5 py-2.5 text-sm text-[#2B1B14]"
                >
                  <option>Office Coffee &amp; Croissant Box (10–30 pax)</option>
                  <option>Whole Burnt Basque Cheesecake (1 kg)</option>
                  <option>Birthday / Event Pastry Assortment</option>
                  <option>Corporate Gift Hampers (Coffee Beans + Cookies)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#462B1E]">
                    Your Name
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Priya Nair"
                    className="w-full rounded-xl border border-[#DFCBB3] bg-white px-3.5 py-2 text-sm text-[#2B1B14]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#462B1E]">
                    WhatsApp / Phone
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="98450 12345"
                    className="w-full rounded-xl border border-[#DFCBB3] bg-white px-3.5 py-2 text-sm text-[#2B1B14]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#462B1E]">
                  Needed By (Date &amp; Time)
                </label>
                <input
                  type="text"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  placeholder="e.g. Friday 9:00 AM"
                  className="w-full rounded-xl border border-[#DFCBB3] bg-white px-3.5 py-2 text-sm text-[#2B1B14]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#462B1E]">
                  Headcount / Dietary Notes
                </label>
                <textarea
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="e.g. 15 veg sandwiches, 2 oat milk flasks, happy birthday message..."
                  className="w-full rounded-xl border border-[#DFCBB3] bg-white px-3.5 py-2 text-sm text-[#2B1B14]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#C45C3E] py-3 text-sm font-bold text-white hover:bg-[#A6482D] cursor-pointer"
              >
                Send Catering / Cake Request
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
