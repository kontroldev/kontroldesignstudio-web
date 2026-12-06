'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const consentKey = 'kds-cookie-consent';
const consentLifetime = 1000 * 60 * 60 * 24 * 180;

type Consent = 'accepted' | 'rejected';

function readConsent(): Consent | null {
  const saved = window.localStorage.getItem(consentKey);
  if (!saved) return null;

  try {
    const { value, expiresAt } = JSON.parse(saved) as { value: Consent; expiresAt: number };
    if ((value === 'accepted' || value === 'rejected') && expiresAt > Date.now()) return value;
  } catch {
    // A malformed or expired preference is treated as no preference.
  }

  window.localStorage.removeItem(consentKey);
  return null;
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(readConsent() === null);
  }, []);

  const saveConsent = (value: Consent) => {
    window.localStorage.setItem(consentKey, JSON.stringify({ value, expiresAt: Date.now() + consentLifetime }));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside className="cookie-consent" aria-label="Aviso de cookies" role="dialog" aria-live="polite">
      <div>
        <p className="cookie-consent-title">Tu privacidad, primero.</p>
        <p>Usamos almacenamiento técnico para recordar tus preferencias. No utilizamos cookies de publicidad ni analítica de terceros.</p>
        <Link href="/cookies" className="cookie-consent-link">Ver política de cookies</Link>
      </div>
      <div className="cookie-consent-actions">
        <button className="cookie-consent-reject" type="button" onClick={() => saveConsent('rejected')}>Rechazar</button>
        <button className="cookie-consent-accept" type="button" onClick={() => saveConsent('accepted')}>Aceptar</button>
      </div>
    </aside>
  );
}
