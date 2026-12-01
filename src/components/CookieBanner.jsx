import React, { useState, useEffect } from 'react';

export default function CookieBanner({ content, jurisdiction }) {
  const [visible, setVisible] = useState(false);
  const storageKey = `veltor_cookie_consent_${jurisdiction}`;

  useEffect(() => {
    const consent = localStorage.getItem(storageKey);
    if (!consent) {
      setVisible(true);
    }

    const handleShowBanner = () => {
      setVisible(true);
    };

    window.addEventListener('show-cookie-banner', handleShowBanner);
    return () => window.removeEventListener('show-cookie-banner', handleShowBanner);
  }, [storageKey]);

  const handleAccept = () => {
    localStorage.setItem(storageKey, 'all');
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem(storageKey, 'essential');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={content.ariaLabel}
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 p-6 rounded-xl bg-[#1E293B] border border-slate-700 shadow-2xl text-white"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="w-2 h-2 rounded-full bg-blue-500" />
        <h4 className="text-sm font-bold">{content.title}</h4>
      </div>
      <p className="text-xs text-slate-300 leading-relaxed">
        {content.body}
      </p>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={handleDecline}
          className="py-2 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 text-xs font-bold transition-colors cursor-pointer"
        >
          {content.rejectAll}
        </button>
        <button
          type="button"
          onClick={handleAccept}
          className="py-2 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors cursor-pointer"
        >
          {content.acceptAll}
        </button>
      </div>
    </div>
  );
}