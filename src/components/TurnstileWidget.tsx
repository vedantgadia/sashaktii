import { useEffect, useRef, useCallback, useState } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

const TURNSTILE_SITE_KEY = "0x4AAAAAACpw3bujquVWcj5x";
const LOAD_TIMEOUT_MS = 8000;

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
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  const renderWidget = useCallback(() => {
    const w = getWindow();
    if (!containerRef.current || !w.turnstile) return;
    if (widgetIdRef.current) {
      try { w.turnstile.remove(widgetIdRef.current); } catch {}
      widgetIdRef.current = null;
    }
    try {
      widgetIdRef.current = w.turnstile.render(containerRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        callback: (token: string) => {
          setStatus("ready");
          onVerify(token);
        },
        "expired-callback": onExpire,
        "error-callback": () => setStatus("error"),
        theme: "light",
      });
      // Widget rendered, but still waiting for user to solve
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, [onVerify, onExpire]);

  useEffect(() => {
    setStatus("loading");
    const w = getWindow();

    const timeoutId = setTimeout(() => {
      if (status === "loading") {
        setStatus("error");
      }
    }, LOAD_TIMEOUT_MS);

    if (!document.querySelector('script[src*="turnstile"]')) {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.onload = () => {
        clearTimeout(timeoutId);
        renderWidget();
      };
      script.onerror = () => {
        clearTimeout(timeoutId);
        setStatus("error");
      };
      document.head.appendChild(script);
    } else if (w.turnstile) {
      clearTimeout(timeoutId);
      renderWidget();
    } else {
      const interval = setInterval(() => {
        if (getWindow().turnstile) {
          clearInterval(interval);
          clearTimeout(timeoutId);
          renderWidget();
        }
      }, 100);
      return () => {
        clearInterval(interval);
        clearTimeout(timeoutId);
      };
    }

    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [renderWidget]);

  const handleRetry = () => {
    setStatus("loading");
    // Remove existing script and re-add
    const existingScript = document.querySelector('script[src*="turnstile"]');
    if (existingScript) existingScript.remove();
    const w = getWindow();
    if (w.turnstile && widgetIdRef.current) {
      try { w.turnstile.remove(widgetIdRef.current); } catch {}
      widgetIdRef.current = null;
    }
    delete w.turnstile;

    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = () => renderWidget();
    script.onerror = () => setStatus("error");
    document.head.appendChild(script);

    setTimeout(() => {
      if (status === "loading") setStatus("error");
    }, LOAD_TIMEOUT_MS);
  };

  return (
    <div className={className}>
      {status === "loading" && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground py-3">
          <RefreshCw className="h-4 w-4 animate-spin" />
          Loading verification…
        </div>
      )}
      <div ref={containerRef} style={{ display: status === "error" ? "none" : undefined }} />
      {status === "error" && (
        <div className="flex flex-col items-center gap-3 py-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <AlertCircle className="h-4 w-4 text-destructive" />
            Verification failed to load
          </div>
          <Button type="button" variant="outline" size="sm" onClick={handleRetry} className="gap-2">
            <RefreshCw className="h-3 w-3" /> Retry
          </Button>
          <p className="text-xs text-muted-foreground text-center max-w-xs">
            If this keeps happening, please try on the{" "}
            <a href="https://sashaktii.lovable.app/compatibility-check" target="_blank" rel="noopener noreferrer" className="text-primary underline">
              published site
            </a>{" "}
            or contact us directly.
          </p>
        </div>
      )}
    </div>
  );
};

export const resetTurnstile = () => {
  const w = getWindow();
  if (w.turnstile) {
    try { w.turnstile.reset(); } catch {}
  }
};

export default TurnstileWidget;
