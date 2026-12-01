import React from 'react';

export default function PricingMatrix({ content, onSelectTier }) {
  const [coreTier, heroTier, enterpriseTier] = content.tiers;

  return (
    <section id="pricing" className="py-24 bg-[#0B0F17] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-blue-400">
            {content.eyebrow}
          </h2>
          <p className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
            {content.heading}
          </p>
          <p className="mt-4 text-slate-400 text-sm sm:text-base">
            {content.lead}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">

          <div className="p-7 sm:p-8 rounded-2xl bg-[#1E293B] border border-slate-800 flex flex-col justify-between text-left">
            <div>
              <div className="text-xs uppercase font-bold tracking-wider text-slate-400">{coreTier.badge}</div>
              <h3 className="text-2xl font-bold text-white mt-1">{coreTier.name}</h3>
              <p className="text-sm text-slate-400 mt-2">{coreTier.desc}</p>
              <div className="mt-6 mb-8">
                <span className="text-4xl font-extrabold text-white">{coreTier.price}</span>
                <span className="text-slate-400 text-xs sm:text-sm ml-2">{content.vatNote}</span>
              </div>
              <ul className="space-y-3.5 text-sm text-slate-300">
                {coreTier.features.map((f, idx) => (
                  <li key={idx} className={`flex items-start gap-3 ${f.ok ? '' : 'text-slate-400'}`}>
                    <span className={f.ok ? 'text-blue-400 font-bold shrink-0' : 'shrink-0'}>{f.ok ? '✓' : '✕'}</span>
                    <span className="leading-snug">{f.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onSelectTier(coreTier.value)}
              className="mt-8 w-full py-3.5 px-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition-colors border border-slate-700 cursor-pointer text-sm"
            >
              {coreTier.cta}
            </button>
          </div>

          <div className="relative p-7 sm:p-8 rounded-2xl bg-gradient-to-b from-[#1E293B] to-[#111827] border-2 border-blue-500 shadow-2xl shadow-blue-500/10 flex flex-col justify-between text-left">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-blue-600 text-white font-bold text-[11px] uppercase tracking-widest rounded-full shadow whitespace-nowrap">
              {heroTier.pill}
            </div>
            <div>
              <div className="text-xs uppercase font-bold tracking-wider text-blue-400">{heroTier.badge}</div>
              <h3 className="text-2xl font-bold text-white mt-1">{heroTier.name}</h3>
              <p className="text-sm text-slate-300 mt-2">{heroTier.desc}</p>
              <div className="mt-6 mb-8">
                <span className="text-4xl font-extrabold text-white">{heroTier.price}</span>
                <span className="text-slate-400 text-xs sm:text-sm ml-2">{content.vatNote}</span>
              </div>
              <ul className="space-y-3.5 text-sm text-slate-200">
                {heroTier.features.map((f, idx) => (
                  <li key={idx} className={`flex items-start gap-3 ${idx === 0 ? 'text-emerald-400 font-semibold' : ''}`}>
                    <span className="text-emerald-400 font-bold shrink-0">✓</span>
                    <span className="leading-snug">{f.strong ? <strong>{f.text}</strong> : f.text}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-3.5 rounded-xl bg-blue-950/40 border border-blue-800/50 text-xs text-blue-200 leading-relaxed">
                {heroTier.roiBox}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onSelectTier(heroTier.value)}
              className="mt-8 w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition-all shadow-lg shadow-blue-600/30 cursor-pointer text-sm"
            >
              {heroTier.cta}
            </button>
          </div>

          <div className="p-7 sm:p-8 rounded-2xl bg-[#1E293B] border border-slate-800 flex flex-col justify-between text-left">
            <div>
              <div className="text-xs uppercase font-bold tracking-wider text-slate-400">{enterpriseTier.badge}</div>
              <h3 className="text-2xl font-bold text-white mt-1">{enterpriseTier.name}</h3>
              <p className="text-sm text-slate-400 mt-2">{enterpriseTier.desc}</p>
              <div className="mt-6 mb-8">
                <span className="text-4xl font-extrabold text-white">{enterpriseTier.price}</span>
                <span className="text-slate-400 text-xs sm:text-sm ml-2">{content.vatNote}</span>
              </div>
              <ul className="space-y-3.5 text-sm text-slate-300">
                {enterpriseTier.features.map((f, idx) => (
                  <li key={idx} className={`flex items-start gap-3 ${idx === 0 ? 'text-emerald-400 font-semibold' : ''}`}>
                    <span className="text-blue-400 font-bold shrink-0">✓</span>
                    <span className="leading-snug">{f.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onSelectTier(enterpriseTier.value)}
              className="mt-8 w-full py-3.5 px-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition-colors border border-slate-700 cursor-pointer text-sm"
            >
              {enterpriseTier.cta}
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}