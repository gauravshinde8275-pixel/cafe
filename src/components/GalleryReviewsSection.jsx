import { ExternalLink, Heart, Instagram, Star } from 'lucide-react'
import { CAFE_INFO, GALLERY_ITEMS, GOOGLE_REVIEWS } from '../data/cafeData'

export default function GalleryReviewsSection() {
  return (
    <>
      {/* Gallery & Instagram Feed */}
      <section id="gallery" className="border-t border-white/10 bg-[#150D09] py-16">
        <div className="mx-auto max-w-7xl px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#FDBA74] uppercase">
                From the Bar &amp; Tables
              </p>
              <h2 className="font-poster mt-1 text-5xl tracking-wide text-white">
                INSIDE HEARTH &amp; BREW
              </h2>
            </div>

            <a
              href={`https://instagram.com/${CAFE_INFO.instagramHandle.replace('@', '')}`}
              target="_blank"
              rel="noreferrer"
              className="btn-shiny inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur-md transition-all hover:bg-white/20"
            >
              <Instagram className="h-4 w-4 text-[#FDBA74]" />
              <span>Follow {CAFE_INFO.instagramHandle}</span>
              <ExternalLink className="h-3 w-3 opacity-70" />
            </a>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {GALLERY_ITEMS.map((tile) => (
              <div
                key={tile.id}
                className="card-sheen group relative h-56 overflow-hidden rounded-3xl border border-white/15 bg-black/40"
              >
                <img
                  src={tile.image}
                  alt={tile.caption}
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 ${tile.position}`}
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/25 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="text-xs font-medium leading-snug text-white">{tile.caption}</p>
                  <div className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-[#FDBA74]">
                    <Heart className="h-3 w-3 fill-current" />
                    <span>{tile.likes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Reviews */}
      <section id="reviews" className="border-t border-white/10 bg-[#1B110C] py-16">
        <div className="mx-auto max-w-7xl px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#FDBA74] uppercase">
                Neighbourhood Love
              </p>
              <h2 className="font-poster mt-1 text-5xl tracking-wide text-white">
                GOOGLE REVIEWS
              </h2>
            </div>

            <div className="glass-panel flex items-center gap-3 rounded-2xl px-5 py-2.5">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className="text-sm text-white">
                <span className="font-bold">4.9 / 5.0</span>{' '}
                <span className="text-white/65">· 342 Google Reviews</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-5">
            {GOOGLE_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="glass-card card-sheen flex flex-col justify-between rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-0.5">
                      {[...Array(review.rating)].map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[11px] font-medium text-white/50">
                      {review.timeAgo}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-white/85">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-3.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-[#C45C3E] to-[#6E2C1B] text-xs font-bold text-white">
                    {review.author
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">{review.author}</p>
                    <p className="text-[11px] text-white/55">{review.badge}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
