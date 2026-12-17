"use client";
import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Building2,
  Package,
  Briefcase,
  Monitor,
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
  Info,
  Minus,
  Plus,
} from "lucide-react";

const MIN_AREA = 1500;
const MAX_AREA = 8000;
const INTERIOR_RATE_PER_SQFT = 1200;
const GST_RATE = 0.18;
const INVENTORY_RATE_PER_SQFT = 1700;
const FRANCHISE_FEE = 300000; // GST Included
const POS_COST_PER_LOGIN = 100000;
const AGREEMENT_TERM_YEARS = 10;

const FocoCalculator = ({ openModal }) => {
  const router = useRouter();
  const [area, setArea] = useState(MIN_AREA);
  const [logins, setLogins] = useState(1);

  const clampedArea = Math.min(Math.max(Number(area) || MIN_AREA, MIN_AREA), MAX_AREA);

  const storeTier = useMemo(() => {
    if (clampedArea <= 3000) {
      return {
        name: "Supermarket",
        badge: "Supermarket Format (1,500 – 3,000 sq ft)",
      };
    } else if (clampedArea <= 5000) {
      return {
        name: "Large Supermarket",
        badge: "Large Supermarket (3,001 – 5,000 sq ft)",
      };
    }
    return {
      name: "Hyper Supermarket",
      badge: "Hyper Supermarket (5,001 – 8,000 sq ft)",
    };
  }, [clampedArea]);

  const costs = useMemo(() => {
    const interiorBase = clampedArea * INTERIOR_RATE_PER_SQFT;
    const interiorGst = Math.round(interiorBase * GST_RATE);
    const interiorTotal = interiorBase + interiorGst;
    const inventory = clampedArea * INVENTORY_RATE_PER_SQFT;
    const franchiseFee = FRANCHISE_FEE;
    const posSoftware = logins * POS_COST_PER_LOGIN;
    const total = interiorTotal + inventory + franchiseFee + posSoftware;

    return {
      interiorBase,
      interiorGst,
      interiorTotal,
      inventory,
      franchiseFee,
      posSoftware,
      total,
    };
  }, [clampedArea, logins]);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat("en-IN").format(Math.round(val));
  };

  const handleAreaChange = (e) => {
    setArea(e.target.value);
  };

  const handleAreaBlur = () => {
    if (!area || Number(area) < MIN_AREA) setArea(MIN_AREA);
    else if (Number(area) > MAX_AREA) setArea(MAX_AREA);
  };

  const handleContactClick = () => {
    router.push("/contact");
  };

  const sliderPercent = ((clampedArea - MIN_AREA) / (MAX_AREA - MIN_AREA)) * 100;

  return (
    <section id="foco-calculator" className="bg-gray-50/50 py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Heading & Subtitle */}
        <div className="text-center mb-6 sm:mb-8">
          <span className="inline-block px-3 py-1 rounded-full bg-red-50 border border-red-100 text-[#b00000] text-xs font-bold tracking-wider uppercase mb-2">
            Franchise Owned, Company Operated
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#b00000] mb-2 px-2">
            Calculate Your{" "}
            <span className="text-black">FOCO Model Investment</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-600 max-w-4xl mx-auto px-4">
            Investor provides capital investment &amp; rent (if any), while the company manages all store operations in a complete supermarket format (min. 1,500 sq. ft.).
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-5 sm:p-7 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Left Column: Store Size Selector, POS Logins & Model Overview */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-xs font-bold tracking-wider text-gray-400 uppercase">
                  STORE REQUIREMENTS (MIN. 1,500 SQ. FT.)
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-0.5">
                  Choose Your Supermarket Size
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Drag the slider or type your preferred area in sq ft to get a live FOCO investment estimate.
                </p>
              </div>

              {/* Slider Component with Floating Tooltip Indicator */}
              <div className="pt-5 pb-1">
                <div className="relative mb-2.5">
                  <div
                    className="absolute -top-8 transform -translate-x-1/2 bg-[#b00000] text-white text-xs font-bold px-2.5 py-0.5 rounded shadow pointer-events-none whitespace-nowrap"
                    style={{ left: `${sliderPercent}%` }}
                  >
                    {clampedArea} sq ft
                    <div className="w-2 h-2 bg-[#b00000] rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2"></div>
                  </div>

                  <input
                    type="range"
                    min={MIN_AREA}
                    max={MAX_AREA}
                    step={10}
                    value={clampedArea}
                    onChange={(e) => setArea(Number(e.target.value))}
                    className="w-full h-2 rounded-lg appearance-none cursor-pointer foco-range-slider"
                    style={{
                      background: `linear-gradient(to right, #b00000 0%, #b00000 ${sliderPercent}%, #e5e7eb ${sliderPercent}%, #e5e7eb 100%)`,
                    }}
                  />
                </div>

                <div className="flex justify-between text-xs font-semibold text-gray-400">
                  <span>1,500 sq ft</span>
                  <span>8,000 sq ft</span>
                </div>
              </div>

              {/* Area Input Box & Supermarket Format Badge */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center border border-gray-300 focus-within:border-[#b00000] rounded-xl px-3 py-1.5 bg-gray-50/50">
                  <input
                    type="number"
                    value={area}
                    onChange={handleAreaChange}
                    onBlur={handleAreaBlur}
                    min={MIN_AREA}
                    max={MAX_AREA}
                    className="w-20 text-base font-bold text-gray-900 bg-transparent focus:outline-none"
                  />
                  <span className="text-xs font-semibold text-gray-500 pl-1">sq ft</span>
                </div>

                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-red-50 border border-red-100 text-xs sm:text-sm font-semibold text-[#b00000]">
                  <span className="w-2 h-2 rounded-full bg-[#b00000] animate-pulse"></span>
                  <span>{storeTier.badge}</span>
                </div>
              </div>

              {/* Quick Format Switch Tabs */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                {[
                  { name: "Supermarket", sqft: 1500, range: "1,500 sq ft" },
                  { name: "Large Mart", sqft: 3500, range: "3,500 sq ft" },
                  { name: "Hyper Mart", sqft: 5500, range: "5,500 sq ft" },
                ].map((preset) => {
                  const isActive =
                    (preset.name === "Supermarket" && clampedArea <= 3000) ||
                    (preset.name === "Large Mart" && clampedArea > 3000 && clampedArea <= 5000) ||
                    (preset.name === "Hyper Mart" && clampedArea > 5000);
                  return (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => setArea(preset.sqft)}
                      className={`p-2 rounded-xl text-center border transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#b00000] text-white border-[#b00000] shadow-sm"
                          : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                      }`}
                    >
                      <div className="text-xs font-bold leading-tight">{preset.name}</div>
                      <div className={`text-[10px] mt-0.5 ${isActive ? "text-red-100" : "text-gray-500"}`}>
                        {preset.range}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* POS Software Login Selector */}
              <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50/80 border border-gray-100">
                <div>
                  <span className="text-xs sm:text-sm font-semibold text-gray-900 block leading-tight">
                    POS Software Logins
                  </span>
                  <span className="text-[11px] text-gray-500">
                    ₹1,00,000 per login
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Decrease POS logins"
                    onClick={() => setLogins((prev) => Math.max(1, prev - 1))}
                    disabled={logins <= 1}
                    className="w-8 h-8 rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-700 hover:bg-gray-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-8 text-center text-sm font-bold text-gray-900">
                    {logins}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase POS logins"
                    onClick={() => setLogins((prev) => Math.min(10, prev + 1))}
                    disabled={logins >= 10}
                    className="w-8 h-8 rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-700 hover:bg-gray-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Model Overview & Highlights */}
              <div className="pt-2 border-t border-gray-100">
                <span className="text-xs font-bold tracking-wider text-gray-400 uppercase block mb-2">
                  FOCO MODEL OVERVIEW
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-gray-700">
                  {[
                    "Franchise Owned, Company Operated",
                    "Company Manages All Operations",
                    "Investor Provides Capital & Rent",
                    "Min. 1,500 sq. ft. Supermarket",
                    "Complete Product Assortment",
                    "10 Years Agreement Term",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-[#b00000] shrink-0" />
                      <span className="truncate">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Investment Structure Breakdown Cards */}
            <div className="lg:col-span-6 space-y-2.5">
              {/* Item 1: Store Interior Setup */}
              <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50/80 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-red-100/70 flex items-center justify-center text-[#b00000] shrink-0">
                    <Building2 size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-semibold text-gray-900 leading-tight">
                      Store Interior Setup
                    </h4>
                    <p className="text-[11px] text-gray-400">
                      ₹1,200 / sq. ft. + 18% GST
                    </p>
                  </div>
                </div>
                <span className="text-sm sm:text-base font-bold text-gray-900">
                  ₹{formatCurrency(costs.interiorTotal)}
                </span>
              </div>

              {/* Item 2: Inventory Investment */}
              <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50/80 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-red-100/70 flex items-center justify-center text-[#b00000] shrink-0">
                    <Package size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-semibold text-gray-900 leading-tight">
                      Inventory Investment
                    </h4>
                    <p className="text-[11px] text-gray-400">
                      ₹1,700 / sq. ft. • Complete assortment
                    </p>
                  </div>
                </div>
                <span className="text-sm sm:text-base font-bold text-gray-900">
                  ₹{formatCurrency(costs.inventory)}
                </span>
              </div>

              {/* Item 3: Franchise Fee */}
              <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50/80 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-red-100/70 flex items-center justify-center text-[#b00000] shrink-0">
                    <Briefcase size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-semibold text-gray-900 leading-tight">
                      Franchise Fee
                    </h4>
                    <p className="text-[11px] text-gray-400">GST Included</p>
                  </div>
                </div>
                <span className="text-sm sm:text-base font-bold text-gray-900">
                  ₹{formatCurrency(costs.franchiseFee)}
                </span>
              </div>

              {/* Item 4: POS Software */}
              <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50/80 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-red-100/70 flex items-center justify-center text-[#b00000] shrink-0">
                    <Monitor size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-semibold text-gray-900 leading-tight">
                      POS Software
                    </h4>
                    <p className="text-[11px] text-gray-400">
                      ₹1,00,000 per login × {logins} {logins === 1 ? "login" : "logins"}
                    </p>
                  </div>
                </div>
                <span className="text-sm sm:text-base font-bold text-gray-900">
                  ₹{formatCurrency(costs.posSoftware)}
                </span>
              </div>

              {/* Item 5: Franchise Agreement Term */}
              <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50/80 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-red-100/70 flex items-center justify-center text-[#b00000] shrink-0">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-semibold text-gray-900 leading-tight">
                      Franchise Agreement Term
                    </h4>
                    <p className="text-[11px] text-gray-400">
                      Company-operated retail agreement
                    </p>
                  </div>
                </div>
                <span className="text-sm sm:text-base font-bold text-gray-900">
                  {AGREEMENT_TERM_YEARS} Years
                </span>
              </div>

              {/* Estimated FOCO Investment Box */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#b00000] to-[#8f0000] text-white p-4 sm:p-5 shadow-md">
                <div className="relative z-10 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-red-200">
                      <Building2 size={14} />
                      <span>ESTIMATED FOCO INVESTMENT</span>
                    </div>
                    <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mt-0.5">
                      ₹{formatCurrency(costs.total)}
                    </div>
                    <p className="text-xs text-red-100 mt-1">
                      Agreement Term: <span className="font-semibold text-white">{AGREEMENT_TERM_YEARS} Years</span> • Format: <span className="font-semibold text-white">{storeTier.name} ({clampedArea} sq ft)</span>
                    </p>
                  </div>
                </div>
                <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-white/10 pointer-events-none"></div>
              </div>

              {/* Disclaimer */}
              <div className="flex items-center gap-1.5 text-[11px] text-gray-400 px-1">
                <Info size={12} className="shrink-0 text-gray-400" />
                <span>
                  Final numbers may vary slightly based on city, store condition, rent (if any), and scope.
                </span>
              </div>

              {/* CTA Button */}
              <button
                onClick={handleContactClick}
                type="button"
                className="w-full bg-[#111827] hover:bg-[#b00000] text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 shadow hover:shadow-lg flex items-center justify-center gap-2 text-xs sm:text-sm cursor-pointer tracking-wide"
              >
                <PhoneCall size={16} />
                <span>CONTACT US FOR FOCO PLAN</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .foco-range-slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #ffffff;
          border: 3px solid #b00000;
          cursor: pointer;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
          transition: transform 0.1s ease;
        }

        .foco-range-slider::-webkit-slider-thumb:hover {
          transform: scale(1.15);
        }

        .foco-range-slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #ffffff;
          border: 3px solid #b00000;
          cursor: pointer;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </section>
  );
};

export default FocoCalculator;
