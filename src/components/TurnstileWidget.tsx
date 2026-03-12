import { useEffect, useRef, useCallback } from "react";

const TURNSTILE_SITE_KEY = "0x4AAAAAACpw3bujquVWcj5x";

interface TurnstileWidgetProps {
  onVerify: (token: string) => void;
  onExpire?: () => void;
  className?: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const getWindow = () => window as any;

const TurnstileWidget = ({ onVerify, onExpire, className }: TurnstileWidgetProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  const renderWidget = useCallback(() => {
    const w = getWindow();
    if (!containerRef.current || !w.turnstile) return;
    if (widgetIdRef.current) {
      w.turnstile.remove(widgetIdRef.current);
      widgetIdRef.current = null;
    }
    widgetIdRef.current = w.turnstile.render(containerRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      callback: onVerify,
      "expired-callback": onExpire,
      theme: "light",
    });
  }, [onVerify, onExpire]);

  useEffect(() => {
    const w = getWindow();
    if (!document.querySelector('script[src*="turnstile"]')) {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.onload = () => renderWidget();
      document.head.appendChild(script);
    } else if (w.turnstile) {
      renderWidget();
    } else {
      const interval = setInterval(() => {
        if (getWindow().turnstile) {
          clearInterval(interval);
          renderWidget();
        }
      }, 100);
      return () => clearInterval(interval);
    }
  }, [renderWidget]);

  return <div ref={containerRef} className={className} />;
};

export const resetTurnstile = () => {
  const w = getWindow();
  if (w.turnstile) {
    w.turnstile.reset();
  }
};

export default TurnstileWidget;
