import React, { useState, useEffect } from 'react';

export default function LegalFooter({ content, jurisdiction }) {
  const [modalKey, setModalKey] = useState(null); // 'impressum' | 'datenschutz' | 'accessibility' | null

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setModalKey(null);
      }
    };

    if (modalKey) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [modalKey]);

  const activeModal = modalKey ? content.modals[modalKey] : null;
  const storageKey = `veltor_cookie_consent_${jurisdiction}`;

  return (
    <footer className="bg-[#0B0F17] border-t border-slate-800 text-slate-400 text-sm py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-14 text-left">

          <div className="md:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2.5 text-xl font-black tracking-[0.18em] text-white">
              <img
                src="/favicon.svg"
                alt=""
                aria-hidden="true"
                className="w-7 h-7 object-contain"
              />
              <span>VELTOR</span>
          </div>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              {content.brandDesc}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E293B] border border-slate-800 text-xs text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>{content.complianceBadge}</span>
            </div>
          </div>

          <div className="md:col-span-3 text-left">
            <h4 className="font-semibold text-xs uppercase tracking-widest mb-4 text-slate-300">
              {content.colTitle}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => setModalKey('impressum')}
                  className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors cursor-pointer text-left"
                >
                  <span className="text-slate-500 group-hover:text-blue-400 transition-colors">›</span>
                  <span>{content.imprintLink}</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setModalKey('datenschutz')}
                  className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors cursor-pointer text-left"
                >
                  <span className="text-slate-500 group-hover:text-blue-400 transition-colors">›</span>
                  <span>{content.privacyLink}</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setModalKey('accessibility')}
                  className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors cursor-pointer text-left"
                >
                  <span className="text-slate-500 group-hover:text-blue-400 transition-colors">›</span>
                  <span>{content.accessibilityLink}</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    localStorage.removeItem(storageKey);
                    window.dispatchEvent(new Event('show-cookie-banner'));
                  }}
                  className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors cursor-pointer text-left"
                >
                  <span className="text-slate-500 group-hover:text-blue-400 transition-colors">›</span>
                  <span>{content.revokeCookiesLink}</span>
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 text-left">
            <h4 className="font-semibold text-xs uppercase tracking-widest mb-4 text-slate-300">
              {content.locationTitle}
            </h4>
            <address className="not-italic text-slate-400 text-sm leading-relaxed space-y-1">
              <div className="font-medium text-slate-300">{content.addressLine1}</div>
              <div>{content.addressLine2}</div>
              <div>{content.addressLine3}</div>
            </address>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>© {new Date().getFullYear()} {content.copyright}</div>
          <div>{content.tagline}</div>
        </div>

      </div>

      {activeModal && (
        <div
          onClick={() => setModalKey(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="veltor-legal-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="bg-[#1E293B] text-slate-200 border border-slate-700 max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-xl p-6 sm:p-8 shadow-2xl text-left"
          >
            <div className="flex justify-between items-center pb-4 border-b border-slate-700 mb-6">
              <h3 id="veltor-legal-modal-title" className="text-lg font-bold text-white">
                {activeModal.title}
              </h3>
              <button
                type="button"
                onClick={() => setModalKey(null)}
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label={content.closeAria}
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs leading-relaxed">
              {activeModal.blocks.map((block, idx) => (
                <div key={idx}>
                  <strong className="text-white block mb-1">{block.heading}</strong>
                  <div className="whitespace-pre-line text-slate-300">{block.text}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-4 border-t border-slate-700 flex justify-end">
              <button
                type="button"
                onClick={() => setModalKey(null)}
                className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
              >
                {content.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}