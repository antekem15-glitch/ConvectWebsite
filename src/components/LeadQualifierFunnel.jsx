import React, { useState, useEffect } from 'react';

export default function LeadQualifierFunnel({ content, jurisdiction, selectedPlan, onResetPlan }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    industry: '',
    ticketSize: '',
    fullName: '',
    company: '',
    workEmail: '',
    phone: '',
    privacyAccepted: false,
    marketingOptIn: false,
  });
  const [status, setStatus] = useState({ loading: false, success: false, error: null });

  useEffect(() => {
    setFormData((prev) => ({ ...prev, industry: '', ticketSize: '' }));
  }, [jurisdiction]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.privacyAccepted) {
      setStatus({ loading: false, success: false, error: content.privacyError });
      return;
    }

    setStatus({ loading: true, error: null, success: false });

    const payload = {
      source: 'VELTOR Qualifier',
      jurisdiction,
      submittedAt: new Date().toISOString(),
      industry: formData.industry,
      averageDealSize: formData.ticketSize,
      preferredTier: selectedPlan || 'Undecided',
      marketingOptIn: Boolean(formData.marketingOptIn),
      contact: {
        fullName: formData.fullName,
        company: formData.company,
        workEmail: formData.workEmail,
        phone: formData.phone,
      },
    };

    try {
      const webhookUrl = import.meta.env.VITE_MAKE_WEBHOOK_URL;
      if (!webhookUrl) {
        await new Promise((resolve) => setTimeout(resolve, 800));
      } else {
        const response = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!response.ok) {
          throw new Error('Submission failed');
        }
      }
      setStatus({ loading: false, success: true, error: null });
    } catch {
      setStatus({
        loading: false,
        success: false,
        error: content.networkError,
      });
    }
  };

  if (status.success) {
    return (
      <section id="funnel" className="py-24 bg-[#111827] text-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/40">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-extrabold text-white">{content.successTitle}</h2>
          <p className="mt-4 text-slate-300">{content.successBody}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="funnel" className="py-24 bg-[#111827] text-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">

        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            {content.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
            {content.heading}
          </h2>
          {selectedPlan && (
            <div className="mt-3 inline-flex items-center gap-2 text-xs bg-blue-950/70 border border-blue-800 text-blue-300 px-3 py-1 rounded-full">
              <span>{content.selectedPlanPrefix} <strong>{selectedPlan}</strong></span>
              <button type="button" onClick={onResetPlan} className="hover:text-white underline cursor-pointer">
                {content.changePlan}
              </button>
            </div>
          )}
        </div>

        <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-2xl">
          <div className="flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
            <span className={`text-xs font-bold ${step >= 1 ? 'text-blue-400' : 'text-slate-400'}`}>{content.step1Tab}</span>
            <span className={`text-xs font-bold ${step >= 2 ? 'text-blue-400' : 'text-slate-400'}`}>{content.step2Tab}</span>
            <span className={`text-xs font-bold ${step >= 3 ? 'text-blue-400' : 'text-slate-400'}`}>{content.step3Tab}</span>
          </div>

          {step === 1 && (
            <div>
              <h3 className="text-xl font-bold mb-4">{content.step1Title}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {content.industries.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setFormData((prev) => ({ ...prev, industry: item }));
                      setStep(2);
                    }}
                    className="p-5 rounded-xl border border-slate-700 bg-slate-900/60 hover:border-blue-500 hover:bg-slate-900 transition-all text-left font-semibold text-sm cursor-pointer"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 className="text-xl font-bold mb-4">{content.step2Title}</h3>
              <div className="space-y-3 mb-6">
                {content.ticketSizes.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, ticketSize: val }))}
                    className={`w-full p-4 rounded-xl border text-left text-sm font-semibold transition-all cursor-pointer ${
                      formData.ticketSize === val
                        ? 'border-blue-500 bg-blue-950/40 text-white'
                        : 'border-slate-700 bg-slate-900/40 text-slate-300'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/3 py-3 rounded-lg border border-slate-700 text-slate-400 hover:text-white cursor-pointer"
                >
                  {content.backBtn}
                </button>
                <button
                  type="button"
                  disabled={!formData.ticketSize}
                  onClick={() => setStep(3)}
                  className="w-2/3 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white font-bold cursor-pointer"
                >
                  {content.toStep3Btn}
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-xl font-bold mb-4">{content.step3Title}</h3>

              <div>
                <label htmlFor="veltor-fullname" className="block text-xs font-semibold text-slate-300 mb-1">
                  {content.nameLabel}
                </label>
                <input
                  id="veltor-fullname"
                  required
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
                  placeholder={content.namePlaceholder}
                  className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="veltor-company" className="block text-xs font-semibold text-slate-300 mb-1">
                    {content.companyLabel}
                  </label>
                  <input
                    id="veltor-company"
                    required
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData((prev) => ({ ...prev, company: e.target.value }))}
                    placeholder={content.companyPlaceholder}
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="veltor-phone" className="block text-xs font-semibold text-slate-300 mb-1">
                    {content.phoneLabel}
                  </label>
                  <input
                    id="veltor-phone"
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder={content.phonePlaceholder}
                    className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="veltor-email" className="block text-xs font-semibold text-slate-300 mb-1">
                  {content.emailLabel}
                </label>
                <input
                  id="veltor-email"
                  required
                  type="email"
                  value={formData.workEmail}
                  onChange={(e) => setFormData((prev) => ({ ...prev, workEmail: e.target.value }))}
                  placeholder={content.emailPlaceholder}
                  className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="space-y-3 pt-2">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    required
                    type="checkbox"
                    checked={formData.privacyAccepted}
                    onChange={(e) => setFormData((prev) => ({ ...prev, privacyAccepted: e.target.checked }))}
                    className="mt-1 rounded bg-slate-900 border-slate-700 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs text-slate-300 leading-relaxed">{content.privacyConsent}</span>
                </label>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.marketingOptIn}
                    onChange={(e) => setFormData((prev) => ({ ...prev, marketingOptIn: e.target.checked }))}
                    className="mt-1 rounded bg-slate-900 border-slate-700 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs text-slate-400 leading-relaxed">{content.newsletterConsent}</span>
                </label>
              </div>

              {status.error && (
                <div role="alert" className="p-3 bg-red-950/40 border border-red-800 text-red-300 text-xs rounded-lg">
                  {status.error}
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-1/3 py-3 rounded-lg border border-slate-700 text-slate-400 hover:text-white cursor-pointer"
                >
                  {content.backBtn}
                </button>
                <button
                  type="submit"
                  disabled={status.loading}
                  className="w-2/3 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold transition-all shadow-lg shadow-emerald-600/20 cursor-pointer"
                >
                  {status.loading ? content.submittingBtn : content.submitBtn}
                </button>
              </div>
            </form>
          )}

        </div>

      </div>
    </section>
  );
}