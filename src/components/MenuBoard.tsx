import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import {
  MAIN_SAUSAGES,
  SAUCE_ITEMS,
  SEASONING_ITEMS,
  SIDE_ITEMS,
  TOPPING_ITEMS,
} from '../data/menu';
import { BuilderPreset } from './HotDogBuilder';

type MenuHighlightFilter = 'all' | 'favorite' | 'veg';

interface MenuBoardProps {
  onSelectMainForBuilder: (preset: BuilderPreset) => void;
}

const FILTER_TABS: { id: MenuHighlightFilter; label: string }[] = [
  { id: 'all', label: 'Full Menu' },
  { id: 'favorite', label: '★ Most Favorite' },
  { id: 'veg', label: 'Veg / Vegan' },
];

export function MenuBoard({ onSelectMainForBuilder }: MenuBoardProps) {
  const [filter, setFilter] = useState<MenuHighlightFilter>('all');

  const isHighlighted = (opts: { isFavorite?: boolean; isVegan?: boolean; dietary?: 'veg' | 'non-veg' }) => {
    if (filter === 'all') return true;
    if (filter === 'favorite') return Boolean(opts.isFavorite);
    if (filter === 'veg') return opts.dietary === 'veg' || Boolean(opts.isVegan);
    return true;
  };

  const handlePreviewMain = (sausageId: string) => {
    onSelectMainForBuilder({
      sausageId,
      nonce: Date.now(),
    });
    document.getElementById('builder')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="menu" className="bg-slate-950 text-white py-14 sm:py-18">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Section Header + Filter Switcher */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src="/assets/aistudio/image_bbc41c1a.png"
              alt="Turbo Dogs official logo"
              referrerPolicy="no-referrer"
              className="w-24 sm:w-28 h-auto rounded-xl border border-white/15 shrink-0 object-contain bg-[#414AF0]"
            />
            <div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#62FF00] tracking-tight">
                THE OFFICIAL 3-STEP MENU
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                Same vibrant boards from our Kalkere stand. <span className="text-[#62FF00] font-bold">★</span> marks our most favorite picks.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-900 border border-white/15 self-start md:self-auto">
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#62FF00] text-slate-950'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Card Color-Coded Menu Boards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* BOARD 1: BLUE & LIME — STEP 1 PICK YOUR MAINS & SIDES */}
          <div className="lg:col-span-5 rounded-2xl bg-[#414AF0] p-6 sm:p-7 flex flex-col justify-between gap-8 border border-white/15">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-extrabold text-xs tracking-wider uppercase text-white/80">
                  Step 1
                </span>
                <span className="text-xs font-semibold text-white/90">
                  <span className="text-[#62FF00]">★</span> most favorite
                </span>
              </div>

              {/* Pick Your Mains */}
              <div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#62FF00] tracking-tight mb-4">
                  PICK YOUR MAINS
                </h3>
                <ul className="space-y-3.5">
                  {MAIN_SAUSAGES.map((main) => {
                    const match = isHighlighted({
                      isFavorite: main.isFavorite,
                      isVegan: main.isVegan,
                      dietary: main.dietary,
                    });
                    return (
                      <li
                        key={main.id}
                        className={`flex items-start justify-between gap-3 transition-opacity duration-150 ${
                          match ? 'opacity-100' : 'opacity-30'
                        }`}
                      >
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => handlePreviewMain(main.id)}
                            className="group text-left font-bold text-base text-white hover:text-[#62FF00] transition-colors cursor-pointer inline-flex items-baseline gap-1.5"
                          >
                            <span>{main.name}</span>
                            {main.isFavorite && (
                              <span className="text-[#62FF00]" aria-label="Most favorite">
                                ★
                              </span>
                            )}
                            <SlidersHorizontal className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 inline" />
                          </button>
                        </div>
                        <span className="font-display font-extrabold text-base text-white tabular-nums shrink-0">
                          ₹{main.price}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Pick Your Sides */}
              <div className="pt-2 border-t border-white/15">
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#62FF00] tracking-tight mb-4">
                  PICK YOUR SIDES
                </h3>
                <ul className="space-y-2.5">
                  {SIDE_ITEMS.map((side) => {
                    const match = isHighlighted({
                      isFavorite: side.isFavorite,
                      isVegan: side.isVegan,
                      dietary: side.dietary,
                    });
                    return (
                      <li
                        key={side.id}
                        className={`flex items-baseline justify-between gap-3 text-sm sm:text-base transition-opacity duration-150 ${
                          match ? 'opacity-100' : 'opacity-30'
                        }`}
                      >
                        <span className="font-semibold text-white">
                          {side.name}
                          {side.pieceCount && (
                            <span className="text-xs font-normal text-white/80 ml-1.5 tabular-nums">
                              ({side.pieceCount})
                            </span>
                          )}
                          {side.isFavorite && (
                            <span className="text-[#62FF00] ml-1.5" aria-label="Most favorite">
                              ★
                            </span>
                          )}
                        </span>
                        <span className="font-display font-bold text-white tabular-nums shrink-0">
                          ₹{side.price}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <p className="font-display font-extrabold text-3xl text-[#62FF00] tracking-tight pt-2">
              STEP 1
            </p>
          </div>

          {/* BOARD 2: HOT PINK — STEP 2 PICK YOUR SAUCES (ANY 2) */}
          <div className="lg:col-span-3 rounded-2xl bg-[#F43B86] p-6 sm:p-7 flex flex-col justify-between gap-6 border border-white/15">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 text-white">
                <span className="font-display font-extrabold text-xs tracking-wider uppercase text-slate-950/80">
                  Step 2
                </span>
                <span className="font-display font-extrabold text-xs tracking-wide uppercase">
                  (ANY 2)
                </span>
              </div>

              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight leading-none">
                PICK YOUR SAUCES
              </h3>

              <ul className="space-y-2 pt-2">
                {SAUCE_ITEMS.map((sauce) => {
                  const match = isHighlighted({
                    isFavorite: sauce.isFavorite,
                    isVegan: sauce.isVegan,
                    dietary: sauce.isVegan ? 'veg' : 'non-veg',
                  });
                  return (
                    <li
                      key={sauce.id}
                      className={`text-sm sm:text-base font-bold text-white flex items-center justify-between gap-2 transition-opacity duration-150 ${
                        match ? 'opacity-100' : 'opacity-30'
                      }`}
                    >
                      <span>{sauce.name}</span>
                      {sauce.isFavorite && (
                        <span
                          className="text-[#2E36C9] text-base"
                          title="Most favorite"
                          aria-label="Most favorite"
                        >
                          ★
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <p className="font-display font-extrabold text-4xl text-slate-950 tracking-tight pt-2">
              STEP 2
            </p>
          </div>

          {/* BOARD 3: ELECTRIC LIME — STEP 3 PICK YOUR TOPPINGS & SEASONING */}
          <div className="lg:col-span-4 rounded-2xl bg-[#62FF00] text-slate-950 p-6 sm:p-7 flex flex-col justify-between gap-6 border border-slate-900/10">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-extrabold text-xs tracking-wider uppercase text-[#414AF0]">
                  Step 3
                </span>
                <span className="text-xs font-bold text-slate-900">
                  <span className="text-[#414AF0]">★</span> most favorite
                </span>
              </div>

              <div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#414AF0] tracking-tight leading-tight mb-4">
                  PICK YOUR TOPPINGS
                </h3>
                <ul className="space-y-2.5">
                  {TOPPING_ITEMS.map((topping) => {
                    const match = isHighlighted({
                      isFavorite: topping.isFavorite,
                      isVegan: topping.isVegan,
                      dietary: topping.dietary,
                    });
                    return (
                      <li
                        key={topping.id}
                        className={`flex items-baseline justify-between gap-3 text-sm sm:text-base font-bold transition-opacity duration-150 ${
                          match ? 'opacity-100' : 'opacity-30'
                        }`}
                      >
                        <span className="text-slate-950">
                          {topping.name}
                          {topping.isFavorite && (
                            <span
                              className="text-[#414AF0] ml-1.5"
                              aria-label="Most favorite"
                            >
                              ★
                            </span>
                          )}
                        </span>
                        <span className="font-display font-extrabold text-slate-950 tabular-nums shrink-0">
                          ₹{topping.price}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-2 border-t border-slate-950/15">
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#414AF0] tracking-tight mb-3">
                  PICK YOUR SEASONING
                </h3>
                <ul className="space-y-2">
                  {SEASONING_ITEMS.map((seasoning) => {
                    const match = isHighlighted({
                      isFavorite: false,
                      isVegan: seasoning.isVegan,
                      dietary: 'veg',
                    });
                    return (
                      <li
                        key={seasoning.id}
                        className={`flex items-baseline justify-between gap-3 text-sm sm:text-base font-bold transition-opacity duration-150 ${
                          match ? 'opacity-100' : 'opacity-30'
                        }`}
                      >
                        <span>{seasoning.name}</span>
                        <span className="font-display font-extrabold tabular-nums shrink-0">
                          ₹{seasoning.price}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <p className="font-display font-extrabold text-4xl text-[#414AF0] tracking-tight pt-2">
              STEP 3
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
