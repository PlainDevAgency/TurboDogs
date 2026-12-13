import { Clock, ExternalLink, MapPin, Phone, Star } from 'lucide-react';
import {
  CUSTOMER_REVIEWS,
  RATING_DISTRIBUTION,
  STORE_INFO,
} from '../data/menu';

export function ReviewsAndLocation() {
  const maxCount = Math.max(...RATING_DISTRIBUTION.map((r) => r.count), 1);

  return (
    <>
      {/* Reviews & Rating Summary */}
      <section id="reviews" className="bg-white py-14 sm:py-18 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Rating Overview */}
            <div className="lg:col-span-4 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#414AF0]">
                  Customer Love
                </p>
                <h2 className="font-display font-extrabold text-3xl text-slate-900 tracking-tight mt-1">
                  Rated {STORE_INFO.rating} in Kalkere
                </h2>
              </div>

              <div className="flex items-center gap-5">
                <div>
                  <span className="font-display font-extrabold text-5xl text-slate-900 tabular-nums">
                    {STORE_INFO.rating}
                  </span>
                  <div className="flex items-center gap-1 mt-1.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-[#414AF0] text-[#414AF0]"
                      />
                    ))}
                  </div>
                  <p className="text-xs text-slate-500 mt-1 tabular-nums">
                    {STORE_INFO.reviewCount} verified reviews
                  </p>
                </div>

                <div className="flex-1 space-y-1.5">
                  {RATING_DISTRIBUTION.map((row) => (
                    <div key={row.stars} className="flex items-center gap-2 text-xs">
                      <span className="w-3 text-slate-600 font-semibold tabular-nums">
                        {row.stars}
                      </span>
                      <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#414AF0]"
                          style={{ width: `${(row.count / maxCount) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">
                Most praised for: <span className="font-semibold text-slate-800">Jamaican Jerk</span>
                {' · '}
                <span className="font-semibold text-slate-800">Soft Fluffy Buns</span>
                {' · '}
                <span className="font-semibold text-slate-800">DIY Sauces</span>
              </p>
            </div>

            {/* Right Review Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              {CUSTOMER_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-3.5 h-3.5 fill-[#414AF0] text-[#414AF0]"
                          />
                        ))}
                      </div>
                      <span className="text-xs font-semibold text-[#155932]">
                        {review.highlightTag}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200/80">
                    <p className="font-display font-bold text-sm text-slate-900">
                      {review.author}
                    </p>
                    <p className="text-xs text-slate-500">{review.meta}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Visit Us / Kalkere Storefront Footer Section */}
      <footer id="visit" className="bg-slate-950 text-white">
        <div className="h-2.5 w-full bg-storefront-grid" aria-hidden="true" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Storefront Photo */}
            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-white/15 bg-slate-900">
              <img
                src="/assets/aistudio/image_b650cd99.png"
                alt="Turbo Dogs Kalkere green brick storefront in Bengaluru"
                referrerPolicy="no-referrer"
                className="w-full h-64 lg:h-full object-cover"
              />
            </div>

            {/* Store Info & Actions */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6 bg-slate-900/70 rounded-2xl border border-white/10 p-6 sm:p-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#62FF00]">
                    VISIT TURBO DOGS
                  </h2>
                  <span className="text-xs font-medium text-white/75">
                    Dine-in · Kerbside pickup · Zomato
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 text-sm text-slate-300">
                  <div className="space-y-1.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#62FF00]" />
                      Address
                    </p>
                    <p className="leading-relaxed text-white">
                      {STORE_INFO.addressLine1}
                      <br />
                      {STORE_INFO.addressLine2}
                    </p>
                    <p className="text-xs text-slate-400">Plus Code: {STORE_INFO.plusCode}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#62FF00]" />
                        Hours
                      </p>
                      <p className="text-white font-medium">{STORE_INFO.hoursStatus}</p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#62FF00]" />
                        Phone
                      </p>
                      <a
                        href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
                        className="text-white font-semibold hover:text-[#62FF00] transition-colors tabular-nums"
                      >
                        {STORE_INFO.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=2MHH%2BWF+Bengaluru+Karnataka"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#62FF00] hover:bg-[#52DB00] text-slate-950 font-bold text-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Stand</span>
                </a>
                <span className="ml-auto text-xs text-slate-500">
                  © {new Date().getFullYear()} Turbo Dogs · Kalkere, Bengaluru
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
