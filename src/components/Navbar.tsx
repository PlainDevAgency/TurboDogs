import { MapPin } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-[#414AF0]/95 backdrop-blur-md border-b border-white/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element Brand Wordmark */}
        <a
          href="#top"
          className="font-display font-extrabold text-2xl tracking-tight text-[#62FF00] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62FF00] rounded"
        >
          TURBO DOGS
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-white/90"
        >
          <a
            href="#builder"
            className="hover:text-[#62FF00] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62FF00] rounded px-1 py-0.5"
          >
            DIY Builder
          </a>
          <a
            href="#menu"
            className="hover:text-[#62FF00] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62FF00] rounded px-1 py-0.5"
          >
            Full Menu
          </a>
          <a
            href="#reviews"
            className="hover:text-[#62FF00] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62FF00] rounded px-1 py-0.5"
          >
            Reviews
          </a>
          <a
            href="#visit"
            className="hover:text-[#62FF00] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62FF00] rounded px-1 py-0.5"
          >
            Location
          </a>
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center shrink-0">
          <a
            href="#visit"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#62FF00] hover:bg-[#52DB00] text-slate-950 text-sm font-bold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <MapPin className="w-4 h-4 shrink-0" />
            <span>Visit Stand</span>
          </a>
        </div>
      </div>
    </header>
  );
}
