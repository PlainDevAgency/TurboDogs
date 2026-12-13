import { RefObject, useEffect, useMemo, useState } from 'react';
import { Check, Copy, RotateCcw, Shuffle } from 'lucide-react';
import {
  INCLUDED_SAUCE_LIMIT,
  MAIN_SAUSAGES,
  SAUCE_ITEMS,
  SEASONING_ITEMS,
  TOPPING_ITEMS,
} from '../data/menu';

export interface BuilderPreset {
  sausageId: string;
  nonce: number;
}

interface HotDogBuilderProps {
  preset: BuilderPreset | null;
  builderAnchorRef: RefObject<HTMLDivElement | null>;
}

export function HotDogBuilder({ preset, builderAnchorRef }: HotDogBuilderProps) {
  const [sausageId, setSausageId] = useState<string>('chicken-sausage');
  const [sauceIds, setSauceIds] = useState<string[]>(['garlic-mayo', 'cheese-jalapeno']);
  const [toppingIds, setToppingIds] = useState<string[]>(['fried-onion', 'roasted-garlic']);
  const [seasoningIds, setSeasoningIds] = useState<string[]>(['jamaican-jerk']);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (!preset) return;
    setSausageId(preset.sausageId);
  }, [preset]);

  const selectedSausage = useMemo(
    () => MAIN_SAUSAGES.find((s) => s.id === sausageId) ?? MAIN_SAUSAGES[0],
    [sausageId]
  );

  const selectedSauces = useMemo(
    () => SAUCE_ITEMS.filter((s) => sauceIds.includes(s.id)),
    [sauceIds]
  );

  const selectedToppings = useMemo(
    () => TOPPING_ITEMS.filter((t) => toppingIds.includes(t.id)),
    [toppingIds]
  );

  const selectedSeasonings = useMemo(
    () => SEASONING_ITEMS.filter((s) => seasoningIds.includes(s.id)),
    [seasoningIds]
  );

  const toppingsTotal = selectedToppings.reduce((sum, t) => sum + t.price, 0);
  const seasoningTotal = selectedSeasonings.reduce((sum, s) => sum + s.price, 0);
  const estimatedPrice = selectedSausage.price + toppingsTotal + seasoningTotal;

  const toggleSauce = (id: string) => {
    setSauceIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      // Enforce "ANY 2" rule by replacing the oldest pick when 2 are already chosen
      if (prev.length >= INCLUDED_SAUCE_LIMIT) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const toggleTopping = (id: string) => {
    setToppingIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSeasoning = (id: string) => {
    setSeasoningIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleReset = () => {
    setSausageId('chicken-sausage');
    setSauceIds(['garlic-mayo', 'cheese-jalapeno']);
    setToppingIds([]);
    setSeasoningIds([]);
  };

  const handleRandomize = () => {
    const randSausage =
      MAIN_SAUSAGES[Math.floor(Math.random() * MAIN_SAUSAGES.length)];
    const shuffledSauces = [...SAUCE_ITEMS].sort(() => Math.random() - 0.5);
    const shuffledToppings = [...TOPPING_ITEMS]
      .sort(() => Math.random() - 0.5)
      .slice(0, 2 + Math.floor(Math.random() * 2));
    const randSeasoning =
      SEASONING_ITEMS[Math.floor(Math.random() * SEASONING_ITEMS.length)];

    setSausageId(randSausage.id);
    setSauceIds(shuffledSauces.slice(0, 2).map((s) => s.id));
    setToppingIds(shuffledToppings.map((t) => t.id));
    setSeasoningIds(Math.random() > 0.35 ? [randSeasoning.id] : []);
  };

  const handleCopyCombo = async () => {
    const summaryLines = [
      `Turbo Dogs DIY Combo (₹${estimatedPrice})`,
      `Step 1 Main: ${selectedSausage.name} (₹${selectedSausage.price})`,
      `Step 2 Sauces: ${
        selectedSauces.length > 0
          ? selectedSauces.map((s) => s.name).join(', ')
          : 'None'
      }`,
      `Step 3 Toppings: ${
        selectedToppings.length > 0
          ? selectedToppings.map((t) => `${t.name} (+₹${t.price})`).join(', ')
          : 'None'
      }`,
      `Seasoning: ${
        selectedSeasonings.length > 0
          ? selectedSeasonings.map((s) => `${s.name} (+₹${s.price})`).join(', ')
          : 'None'
      }`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryLines);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  return (
    <section id="builder" className="bg-slate-50 py-14 sm:py-18 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8 mb-10">
          {/* Left-side landing pad where the Hero mascot walks down to */}
          <div
            ref={builderAnchorRef}
            aria-hidden="true"
            className="w-44 h-44 sm:w-52 sm:h-52 shrink-0 rounded-full border-2 border-dashed border-[#414AF0]/35 bg-[#414AF0]/5 mx-auto sm:mx-0"
          />

          <div className="space-y-2 flex-1">
            <p className="text-xs font-bold tracking-wider uppercase text-[#414AF0]">
              Interactive Menu Explorer
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight text-balance">
              Design Your 3-Step Turbo Dog
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl">
              Mix and match our exact stand mains, any 2 included sauces, toppings, and seasonings to
              plan your custom hot dog before visiting.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Live Preview Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <div className="relative rounded-xl bg-[#414AF0] p-6 overflow-hidden">
              <div className="flex items-center justify-between text-xs font-semibold text-white/90 mb-3">
                <span>
                  {selectedSausage.isVegan ? 'Vegan-Friendly Base ★' : 'Grilled on Soft Fluffy Bun'}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleRandomize}
                    className="inline-flex items-center gap-1 text-[#62FF00] hover:text-white transition-colors cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>Surprise Me</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 text-white/80 hover:text-[#62FF00] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              {/* Bespoke Live Hot Dog SVG Illustration */}
              <div className="flex items-center justify-center py-4">
                <svg
                  viewBox="0 0 360 190"
                  className="w-full max-w-[320px] h-auto drop-shadow-[0_14px_18px_rgba(15,23,42,0.35)]"
                  role="img"
                  aria-label={`Custom hot dog preview with ${selectedSausage.name}`}
                >
                  {/* Back Soft Fluffy Bun */}
                  <rect
                    x="32"
                    y="48"
                    width="296"
                    height="62"
                    rx="31"
                    fill="#F4A949"
                    stroke="#1E293B"
                    strokeWidth="4"
                  />

                  {/* Egg Wrap Layer (when Egg Wrapped Chicken Sausage is chosen) */}
                  {selectedSausage.wrapStyle === 'egg' && (
                    <rect
                      x="26"
                      y="62"
                      width="308"
                      height="56"
                      rx="28"
                      fill="#FDE047"
                      stroke="#CA8A04"
                      strokeWidth="3"
                    />
                  )}

                  {/* Sausage Core */}
                  <rect
                    x="18"
                    y="68"
                    width="324"
                    height="50"
                    rx="25"
                    fill={selectedSausage.colorHex}
                    stroke="#1E293B"
                    strokeWidth="4"
                  />

                  {/* Bacon Wrap or Grill Marks */}
                  {selectedSausage.wrapStyle === 'bacon' ? (
                    <g stroke="#7F1D1D" strokeWidth="7" strokeLinecap="round" opacity="0.88">
                      <line x1="65" y1="71" x2="82" y2="115" />
                      <line x1="115" y1="71" x2="132" y2="115" />
                      <line x1="165" y1="71" x2="182" y2="115" />
                      <line x1="215" y1="71" x2="232" y2="115" />
                      <line x1="265" y1="71" x2="282" y2="115" />
                    </g>
                  ) : (
                    <g stroke="#451A03" strokeWidth="3.5" strokeLinecap="round" opacity="0.4">
                      <line x1="85" y1="76" x2="96" y2="96" />
                      <line x1="145" y1="76" x2="156" y2="96" />
                      <line x1="205" y1="76" x2="216" y2="96" />
                      <line x1="265" y1="76" x2="276" y2="96" />
                    </g>
                  )}

                  {/* Step 3 Toppings */}
                  {toppingIds.includes('scrambled-egg') && (
                    <path
                      d="M52 84 Q 76 70, 100 84 T 148 84 T 196 84 T 244 84 T 292 84"
                      fill="none"
                      stroke="#FDE047"
                      strokeWidth="9"
                      strokeLinecap="round"
                    />
                  )}

                  {toppingIds.includes('boiled-egg') && (
                    <g>
                      <circle cx="95" cy="79" r="9" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
                      <circle cx="95" cy="79" r="4.5" fill="#FACC15" />
                      <circle cx="180" cy="78" r="9" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
                      <circle cx="180" cy="78" r="4.5" fill="#FACC15" />
                      <circle cx="265" cy="79" r="9" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
                      <circle cx="265" cy="79" r="4.5" fill="#FACC15" />
                    </g>
                  )}

                  {toppingIds.includes('chopped-onions') && (
                    <g fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1">
                      <rect x="64" y="74" width="7" height="7" rx="1.5" />
                      <rect x="120" y="78" width="7" height="7" rx="1.5" />
                      <rect x="172" y="73" width="7" height="7" rx="1.5" />
                      <rect x="228" y="77" width="7" height="7" rx="1.5" />
                      <rect x="282" y="74" width="7" height="7" rx="1.5" />
                    </g>
                  )}

                  {toppingIds.includes('fried-onion') && (
                    <g stroke="#B45309" strokeWidth="3.5" strokeLinecap="round">
                      <line x1="74" y1="73" x2="90" y2="80" />
                      <line x1="128" y1="79" x2="145" y2="72" />
                      <line x1="184" y1="73" x2="202" y2="80" />
                      <line x1="238" y1="79" x2="256" y2="72" />
                      <line x1="286" y1="73" x2="302" y2="79" />
                    </g>
                  )}

                  {toppingIds.includes('roasted-garlic') && (
                    <g fill="#FDE68A" stroke="#D97706" strokeWidth="1.5">
                      <ellipse cx="82" cy="82" rx="5" ry="3.5" />
                      <ellipse cx="148" cy="78" rx="5" ry="3.5" />
                      <ellipse cx="212" cy="82" rx="5" ry="3.5" />
                      <ellipse cx="274" cy="78" rx="5" ry="3.5" />
                    </g>
                  )}

                  {toppingIds.includes('chopped-jalapeno') && (
                    <g fill="#16A34A" stroke="#052E16" strokeWidth="2">
                      <circle cx="105" cy="80" r="5" />
                      <circle cx="164" cy="83" r="5" />
                      <circle cx="222" cy="78" r="5" />
                      <circle cx="278" cy="82" r="5" />
                    </g>
                  )}

                  {toppingIds.includes('chopped-gherkins') && (
                    <g fill="#15803D" stroke="#064E3B" strokeWidth="1.5">
                      <rect x="70" y="80" width="9" height="5" rx="2" />
                      <rect x="136" y="77" width="9" height="5" rx="2" />
                      <rect x="198" y="81" width="9" height="5" rx="2" />
                      <rect x="255" y="77" width="9" height="5" rx="2" />
                    </g>
                  )}

                  {/* Step 2 Sauce Squiggles */}
                  {selectedSauces.map((sauce, index) => {
                    const yOffset = 80 + index * 7;
                    const xStart = 44 + index * 8;
                    return (
                      <path
                        key={sauce.id}
                        d={`M ${xStart} ${yOffset} Q ${xStart + 22} ${yOffset - 11}, ${xStart + 44} ${yOffset} T ${xStart + 88} ${yOffset} T ${xStart + 132} ${yOffset} T ${xStart + 176} ${yOffset} T ${xStart + 220} ${yOffset} T ${xStart + 256} ${yOffset}`}
                        fill="none"
                        stroke={sauce.colorHex}
                        strokeWidth="5.5"
                        strokeLinecap="round"
                      />
                    );
                  })}

                  {/* Step 3 Seasoning Dust */}
                  {selectedSeasonings.length > 0 && (
                    <g fill={selectedSeasonings[0].colorHex}>
                      <circle cx="72" cy="74" r="2" />
                      <circle cx="96" cy="86" r="2" />
                      <circle cx="132" cy="74" r="2" />
                      <circle cx="160" cy="85" r="2" />
                      <circle cx="192" cy="74" r="2" />
                      <circle cx="224" cy="85" r="2" />
                      <circle cx="262" cy="75" r="2" />
                      <circle cx="292" cy="84" r="2" />
                    </g>
                  )}

                  {/* Front Soft Bun Lip */}
                  <rect
                    x="32"
                    y="102"
                    width="296"
                    height="46"
                    rx="23"
                    fill="#F4A949"
                    stroke="#1E293B"
                    strokeWidth="4"
                  />
                  <line
                    x1="64"
                    y1="133"
                    x2="296"
                    y2="133"
                    stroke="#FDE68A"
                    strokeWidth="4"
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                </svg>
              </div>
            </div>

            {/* Stand Total & Summary */}
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900">
                    {selectedSausage.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Includes soft fluffy bun + any 2 sauces
                  </p>
                </div>
                <span className="font-display font-extrabold text-2xl text-[#414AF0] tabular-nums shrink-0">
                  ₹{estimatedPrice}
                </span>
              </div>

              <div className="text-xs text-slate-600 space-y-1.5 pt-2 border-t border-slate-100">
                <p>
                  <span className="font-semibold text-slate-900">Step 2 Sauces (Any 2): </span>
                  {selectedSauces.length > 0
                    ? selectedSauces.map((s) => s.name).join(', ')
                    : 'Pick up to 2 sauces'}
                </p>
                <p>
                  <span className="font-semibold text-slate-900">Step 3 Toppings: </span>
                  {selectedToppings.length > 0
                    ? selectedToppings.map((t) => t.name).join(', ')
                    : 'None'}
                </p>
                <p>
                  <span className="font-semibold text-slate-900">Seasoning: </span>
                  {selectedSeasonings.length > 0
                    ? selectedSeasonings.map((s) => s.name).join(', ')
                    : 'None'}
                </p>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyCombo}
                  className="flex-1 py-3 px-4 rounded-xl bg-[#62FF00] hover:bg-[#52DB00] text-slate-950 font-display font-extrabold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Combo Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Combo for Stand</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right 3-Step Interactive Customizer */}
          <div className="lg:col-span-7 space-y-8">
            {/* STEP 1: PICK YOUR MAINS */}
            <div className="space-y-3">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display font-bold text-lg text-slate-900">
                  Step 1 · Pick Your Main
                </h3>
                <span className="text-xs font-medium text-slate-500">★ Most favorite</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MAIN_SAUSAGES.map((sausage) => {
                  const active = sausage.id === sausageId;
                  return (
                    <button
                      key={sausage.id}
                      type="button"
                      onClick={() => setSausageId(sausage.id)}
                      className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer ${
                        active
                          ? 'bg-[#414AF0] text-white border-[#414AF0] shadow-sm'
                          : 'bg-white text-slate-900 border-slate-200 hover:border-[#414AF0]/50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold text-sm flex items-center gap-1.5">
                          <span>{sausage.name}</span>
                          {sausage.isFavorite && (
                            <span
                              title="Most favorite"
                              className={active ? 'text-[#62FF00]' : 'text-[#414AF0]'}
                            >
                              ★
                            </span>
                          )}
                        </span>
                        <span
                          className={`text-sm font-bold tabular-nums shrink-0 ${
                            active ? 'text-[#62FF00]' : 'text-[#414AF0]'
                          }`}
                        >
                          ₹{sausage.price}
                        </span>
                      </div>
                      <p
                        className={`text-xs mt-1.5 leading-relaxed ${
                          active ? 'text-white/85' : 'text-slate-600'
                        }`}
                      >
                        {sausage.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 2: PICK YOUR SAUCES (ANY 2) */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display font-bold text-lg text-slate-900">
                  Step 2 · Pick Your Sauces (Any 2 Included)
                </h3>
                <span className="text-xs font-semibold text-[#F43B86] tabular-nums">
                  {selectedSauces.length} / {INCLUDED_SAUCE_LIMIT} selected
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {SAUCE_ITEMS.map((sauce) => {
                  const active = sauceIds.includes(sauce.id);
                  return (
                    <button
                      key={sauce.id}
                      type="button"
                      onClick={() => toggleSauce(sauce.id)}
                      className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-colors duration-150 cursor-pointer text-left ${
                        active
                          ? 'bg-[#F43B86] border-[#F43B86] text-white font-bold'
                          : 'bg-white border-slate-200 text-slate-800 hover:border-[#F43B86]/50'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-3 h-3 rounded-full border border-black/20 shrink-0"
                          style={{ backgroundColor: sauce.colorHex }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{sauce.name}</span>
                      </span>
                      {sauce.isFavorite && (
                        <span
                          className={`shrink-0 ${
                            active ? 'text-white' : 'text-[#414AF0]'
                          }`}
                          title="Most favorite"
                        >
                          ★
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 3: PICK YOUR TOPPINGS & SEASONING */}
            <div className="space-y-4">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display font-bold text-lg text-slate-900">
                  Step 3 · Pick Your Toppings &amp; Seasoning
                </h3>
                <span className="text-xs font-medium text-slate-500">
                  Optional add-ons
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {TOPPING_ITEMS.map((topping) => {
                  const active = toppingIds.includes(topping.id);
                  return (
                    <button
                      key={topping.id}
                      type="button"
                      onClick={() => toggleTopping(topping.id)}
                      className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-sm transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'bg-[#62FF00]/25 border-[#414AF0] text-slate-950 font-semibold'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                            active
                              ? 'bg-[#414AF0] border-[#414AF0] text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {active && <Check className="w-3.5 h-3.5" />}
                        </span>
                        <span>
                          {topping.name}
                          {topping.isFavorite && (
                            <span className="ml-1 text-[#414AF0]" title="Most favorite">
                              ★
                            </span>
                          )}
                        </span>
                      </span>
                      <span className="font-bold text-xs text-[#414AF0] tabular-nums shrink-0">
                        +₹{topping.price}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Seasonings */}
              <div className="pt-1">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Pick Your Seasoning
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SEASONING_ITEMS.map((seasoning) => {
                    const active = seasoningIds.includes(seasoning.id);
                    return (
                      <button
                        key={seasoning.id}
                        type="button"
                        onClick={() => toggleSeasoning(seasoning.id)}
                        className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-sm transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'bg-[#414AF0] border-[#414AF0] text-white font-semibold'
                            : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300'
                        }`}
                      >
                        <span>{seasoning.name}</span>
                        <span
                          className={`font-bold text-xs tabular-nums ${
                            active ? 'text-[#62FF00]' : 'text-[#414AF0]'
                          }`}
                        >
                          +₹{seasoning.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
