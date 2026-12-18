export default function KineticMarquee() {
  const words = [
    'MATCHA RITUAL',
    'CARAMEL COLD BREW',
    'ESTATE FLAT WHITE',
    'BURNT BASQUE',
    'SOURDOUGH CROISSANTS',
    '60-SEC UPI PAY',
    '9 AM OFFICE PRE-ORDERS',
  ]

  return (
    <div className="overflow-hidden border-b border-white/10 bg-[#0D0806] py-5">
      <div className="animate-marquee items-center gap-10">
        {[...words, ...words].map((word, idx) => (
          <div key={idx} className="flex items-center gap-10">
            <span
              className={`font-poster text-4xl tracking-wider transition-colors ${
                idx % 2 === 0
                  ? 'text-white/85'
                  : 'text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.4)]'
              }`}
            >
              {word}
            </span>
            <span className="text-lg text-[#C45C3E]">✦</span>
          </div>
        ))}
      </div>
    </div>
  )
}
