import { RefObject } from 'react';
import { ArrowDown, Clock, MapPin, Phone, Star } from 'lucide-react';
import { STORE_INFO } from '../data/menu';

interface HeroSectionProps {
  heroAnchorRef: RefObject<HTMLDivElement | null>;
}

export function HeroSection({ heroAnchorRef }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative bg-[#414AF0] text-white border-b-4 border-[#62FF00]"
    >
      {/* Storefront green-brick accent stripe */}
      <div className="h-2.5 w-full bg-storefront-grid" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-center">
          {/* Left Column: Business Story, Metadata & CTAs */}
          <div className="md:col-span-7 space-y-5">
            {/* Clean unboxed metadata row */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-white/90">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#62FF00]">
                <Star className="w-4 h-4 fill-[#62FF00] text-[#62FF00]" />
                <span className="tabular-nums">{STORE_INFO.rating}</span>
                <span className="text-white/85 font-normal">
                  ({STORE_INFO.reviewCount} reviews)
                </span>
              </span>
              <span aria-hidden="true" className="text-white/45">
                ·
              </span>
              <span className="tabular-nums">{STORE_INFO.priceRange}</span>
              <span aria-hidden="true" className="text-white/45">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#62FF00]" />
                {STORE_INFO.hoursStatus}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display font-extrabold text-[clamp(2.25rem,4.5vw,4rem)] leading-[0.98] tracking-tight text-balance">
                <span className="text-[#62FF00] block">SOFT BUNS.</span>
                <span className="text-white block">SMOKY SAUSAGES.</span>
                <span className="text-[#62FF00] block">SINFUL SAUCES.</span>
              </h1>
              <p className="text-base text-white/90 max-w-xl leading-relaxed">
                Kalkere&apos;s neighborhood DIY hot dog stand. Pick your sausage, choose any 2
                signature sauces, stack fresh toppings &amp; seasonings, and enjoy piping hot at
                our stand or via kerbside pickup.
              </p>
            </div>

            {/* Business Service Info */}
            <div className="space-y-1.5 text-xs sm:text-sm text-white/85">
              <p className="font-semibold text-[#62FF00]">
                Dine-in · Kerbside pickup · Available on Zomato
              </p>
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#62FF00] shrink-0" />
                <span>{STORE_INFO.addressLine1}, Kalkere, Bengaluru</span>
              </p>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#62FF00] hover:bg-[#52DB00] text-slate-950 font-display font-extrabold text-sm sm:text-base tracking-tight transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Explore Full Menu</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href="#builder"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62FF00]"
              >
                Try DIY Dog Preview
              </a>
              <a
                href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-[#62FF00] transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#62FF00]" />
                <span className="tabular-nums">{STORE_INFO.phone}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Hero Mascot Anchor */}
          <div className="md:col-span-5 flex flex-col items-center justify-center relative min-h-[260px] md:min-h-[340px]">
            <div
              ref={heroAnchorRef}
              aria-hidden="true"
              className="w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full border-2 border-dashed border-[#62FF00]/45 bg-[#2E36C9]/50"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
