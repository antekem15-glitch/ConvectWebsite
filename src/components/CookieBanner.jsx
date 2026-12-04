import React, { useState, useEffect } from 'react';

function loadClarity() {
  if (typeof window === 'undefined' || window.clarity) return;
  (function (c, l, a, r, i, t, y) {
    c[a] =
      c[a] ||
      function () {
        (c[a].q = c[a].q || []).push(arguments);
      };
    t = l.createElement(r);
    t.async = 1;
    t.src = 'https://www.clarity.ms/tag/' + i;
    y = l.getElementsByTagName(r)[0];
    y.parentNode.insertBefore(t, y);
  })(window, document, 'clarity', 'script', 'znslqz7dgk');
}

export default function CookieBanner({ content, jurisdiction }) {
  const [visible, setVisible] = useState(false);
  const storageKey = `veltor_cookie_consent_${jurisdiction}`;

  useEffect(() => {
    const consent = localStorage.getItem(storageKey);
    if (!consent) {
      setVisible(true);
    } else if (consent === 'all') {
      loadClarity();
    }

    const handleShowBanner = () => {
      setVisible(true);
    };

    window.addEventListener('show-cookie-banner', handleShowBanner);
    return () => window.removeEventListener('show-cookie-banner', handleShowBanner);
  }, [storageKey]);

  const handleAccept = () => {
    localStorage.setItem(storageKey, 'all');
    loadClarity();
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