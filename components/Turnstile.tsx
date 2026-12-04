'use client';

import { useEffect, useRef, useState } from 'react';

// Cloudflare Turnstile bot check. Renders nothing until NEXT_PUBLIC_TURNSTILE_SITE_KEY is set.
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type TurnstileApi = {
  render: (el: HTMLElement, o: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
    __tsLoading?: Promise<void>;
  }
}

function load() {
  if (window.turnstile) return Promise.resolve();
  window.__tsLoading ??= new Promise<void>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject();
    document.head.appendChild(s);
  });
  return window.__tsLoading;
}

export const turnstileEnabled = Boolean(SITE_KEY);

export default function Turnstile({ onToken, dark = false, resetKey = 0 }: { onToken: (t: string) => void; dark?: boolean; resetKey?: number }) {
  const el = useRef<HTMLDivElement>(null);
  const id = useRef<string | null>(null);

  useEffect(() => {
    if (!SITE_KEY || !el.current) return;
    let gone = false;
    load()
      .then(() => {
        if (gone || !el.current || !window.turnstile) return;
        id.current = window.turnstile.render(el.current, {
          sitekey: SITE_KEY,
          theme: dark ? 'dark' : 'light',
          size: 'flexible',
          appearance: 'interaction-only', // invisible for most people; only shows a checkbox if Cloudflare is unsure
          callback: (t: string) => onToken(t),
          'expired-callback': () => onToken(''),
          'error-callback': () => onToken(''),
        });
      })
      .catch(() => {});
    return () => {
      gone = true;
      if (id.current && window.turnstile) window.turnstile.remove(id.current);
      id.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dark]);

  useEffect(() => {
    if (resetKey && id.current && window.turnstile) window.turnstile.reset(id.current);
  }, [resetKey]);

  if (!SITE_KEY) return null;
  return <div ref={el} className="w-full empty:hidden" />;
}

// Off-screen field that people never see; bots that fill every input reveal themselves.
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

/** Shared form state: bot token, open time, sending flag. */
export function useBotCheck() {
  const [token, setToken] = useState('');
  const [openedAt] = useState(() => Date.now());
  const [resetKey, setResetKey] = useState(0);
  return {
    token,
    setToken,
    openedAt,
    ready: !turnstileEnabled || Boolean(token),
    resetKey,
    reset: () => {
      setToken('');
      setResetKey((k) => k + 1);
    },
  };
}
