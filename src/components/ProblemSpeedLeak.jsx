import React, { useState, useEffect } from 'react';

export default function ProblemSpeedLeak({ content, locale }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [ticketValue, setTicketValue] = useState(content.niches[0].defaultTicket);
  const [lostPerMonth, setLostPerMonth] = useState(content.niches[0].lostDealsMonth);

  useEffect(() => {
    const current = content.niches[selectedIdx] || content.niches[0];
    setTicketValue(current.defaultTicket);
    setLostPerMonth(current.lostDealsMonth);
  }, [content, selectedIdx]);

  const activeNiche = content.niches[selectedIdx] || content.niches[0];
  const currency = locale === 'en-GB' ? 'GBP' : 'EUR';

  const handleNicheChange = (idx) => {
    setSelectedIdx(idx);
    setTicketValue(content.niches[idx].defaultTicket);
    setLostPerMonth(content.niches[idx].lostDealsMonth);
  };

  const monthlyLoss = ticketValue * lostPerMonth;
  const annualLoss = monthlyLoss * 12;

  const formatMoney = (val) =>
    new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <section id="problem" className="py-24 bg-[#0B0F17] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-red-500">
              {content.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              {content.heading}
            </h2>
            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              {content.bodyBeforeStrong}{' '}
              <strong>{content.bodyStrong}</strong>
            </p>

            <div className="space-y-4 pt-1">
              <div className="p-4 rounded-xl bg-[#1E293B] border border-slate-800">
                <div className="text-white font-bold text-sm mb-1">{content.fact1Title}</div>
                <div className="text-xs text-slate-300 leading-relaxed">
                  {content.fact1Body}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#1E293B] border border-slate-800">
                <div className="text-white font-bold text-sm mb-1">{content.fact2Title}</div>
                <div className="text-xs text-slate-300 leading-relaxed">
                  {content.fact2Body}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#1E293B] border border-slate-800 shadow-2xl text-left">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
              <h3 className="text-lg font-bold text-white">{content.calcTitle}</h3>
              <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                {content.calcBadge}
              </span>
            </div>

            <div className="space-y-6">
              <div>
                <div className="block text-xs font-semibold text-slate-200 mb-2">
                  {content.step1Label}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {content.niches.map((niche, idx) => (
                    <button
                      key={niche.id}
                      type="button"
                      onClick={() => handleNicheChange(idx)}
                      className={`p-3 rounded-lg text-xs font-bold transition-all text-left border cursor-pointer ${
                        selectedIdx === idx
                          ? 'border-blue-500 bg-blue-950/60 text-white shadow-sm'
                          : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:text-white hover:border-slate-700'
                      }`}
                    >
                      {niche.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2 font-medium">
                  <label htmlFor="ticket-slider" className="text-slate-200">
                    {content.step2Label}
                  </label>
                  <span className="text-emerald-400 font-bold text-base">{formatMoney(ticketValue)}</span>
                </div>
                <input
                  id="ticket-slider"
                  aria-label={content.sliderAria}
                  type="range"
                  min={activeNiche.min}
                  max={activeNiche.max}
                  step={activeNiche.step}
                  value={ticketValue}
                  onChange={(e) => setTicketValue(Number(e.target.value))}
                  className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-xs text-slate-300 mt-1 font-medium">
                  <span>{formatMoney(activeNiche.min)}</span>
                  <span className="text-slate-400">{content.adjustHint}</span>
                  <span>{formatMoney(activeNiche.max)}</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2 font-medium">
                  <span className="text-slate-200">{content.step3Label}</span>
                  <span className="text-red-400 font-bold text-base">
                    {lostPerMonth} {lostPerMonth === 1 ? content.dealSingular : content.dealPlural}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setLostPerMonth(num)}
                      className={`py-2 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                        lostPerMonth === num
                          ? 'border-red-500 bg-red-950/60 text-white'
                          : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:text-white'
                      }`}
                    >
                      {num} {num === 1 ? content.dealShortSingular : content.dealShortPlural} {content.perMonthSuffix}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-xl bg-red-950/25 border border-red-900/40 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-red-300 font-semibold">
                      {content.annualLossLabel}
                    </div>
                    <div className="text-3xl sm:text-4xl font-black text-red-400 mt-0.5 tracking-tight">
                      - {formatMoney(annualLoss)}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-300 block">{content.monthlyLossLabel}</span>
                    <span className="text-sm font-bold text-red-300">- {formatMoney(monthlyLoss)}</span>
                  </div>
                </div>

                <div className="text-[12px] text-slate-200 pt-3 border-t border-red-900/40 leading-relaxed">
                  {content.counterNote}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}