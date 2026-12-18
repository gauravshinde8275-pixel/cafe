import { QrCode, X } from 'lucide-react'

export default function TableQRModal({ isOpen, onClose, activeTable, onSelectTable }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D110C]/65 p-6 backdrop-blur-sm">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[#DFCBB3] bg-[#FAF5EE] text-[#2B1B14] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E5D4BE] bg-white px-6 py-4">
          <div className="flex items-center gap-2.5">
            <QrCode className="h-5 w-5 text-[#C45C3E]" />
            <h2 className="font-display text-xl font-semibold text-[#2B1B14]">
              Table QR Dine-in Mode
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-[#5A4034] hover:bg-[#F1E6D6] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-6">
          <p className="text-sm leading-relaxed text-[#5A4034]">
            Each cafe table has a sticker linking to <code className="rounded bg-[#E5D4BE]/60 px-1.5 py-0.5 text-xs">?table=4</code>.
            Picking a table below switches checkout directly into Table QR service.
          </p>

          <div className="grid grid-cols-3 gap-2.5">
            {[1, 2, 3, 4, 5, 6].map((num) => {
              const selected = activeTable === String(num)
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    onSelectTable(String(num))
                    onClose()
                  }}
                  className={`flex flex-col items-center rounded-2xl border p-3.5 transition-all cursor-pointer ${
                    selected
                      ? 'border-[#C45C3E] bg-[#C45C3E] text-white shadow-sm'
                      : 'border-[#DFCBB3] bg-white text-[#2B1B14] hover:border-[#C45C3E]'
                  }`}
                >
                  <QrCode className="h-6 w-6 opacity-85" />
                  <span className="mt-1.5 text-xs font-bold">Table #{num}</span>
                </button>
              )
            })}
          </div>

          {activeTable && (
            <button
              type="button"
              onClick={() => {
                onSelectTable(null)
                onClose()
              }}
              className="w-full rounded-full border border-[#DFCBB3] bg-white py-2.5 text-xs font-bold text-[#5A4034] hover:bg-[#F1E6D6] cursor-pointer"
            >
              Exit Table #{activeTable} Mode (Return to Pickup / Delivery)
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
