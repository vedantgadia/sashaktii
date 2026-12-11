import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Component, lazy, Suspense, type ErrorInfo, type ReactNode } from "react";
import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

// Preserve any old /free-resources/:slug links by redirecting to /resources/:slug.
const LegacyResourceRedirect = () => {
  const { slug } = useParams();
  return <Navigate to={slug ? `/resources/${slug}` : "/resources"} replace />;
};

const Index = lazy(() => import("./pages/Index"));
const About = lazy(() => import("./pages/About"));
const FreeResources = lazy(() => import("./pages/FreeResources"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Webinar = lazy(() => import("./pages/Webinar"));
const PositiveCyclePlan = lazy(() => import("./pages/PositiveCyclePlan"));
const Testimonials = lazy(() => import("./pages/Testimonials"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Contact = lazy(() => import("./pages/Contact"));
const Community = lazy(() => import("./pages/Community"));
const Partnership = lazy(() => import("./pages/Partnership"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const Disclaimer = lazy(() => import("./pages/Disclaimer"));
const NotFound = lazy(() => import("./pages/NotFound"));
const CompatibilityCheck = lazy(() => import("./pages/CompatibilityCheck"));
const Events = lazy(() => import("./pages/Events"));

const AppLoading = () => (
  <main className="flex min-h-screen items-center justify-center bg-background px-6 text-center text-foreground" aria-busy="true">
    <section className="space-y-3">
      <p className="font-serif text-4xl font-semibold text-primary">SaShaktii</p>
      <p className="text-muted-foreground">Loading your space...</p>
    </section>
  </main>
);

class AppErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("App render failed", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen items-center justify-center bg-background px-6 text-center text-foreground">
          <section className="max-w-md space-y-4">
            <h1 className="font-serif text-4xl font-semibold text-primary">SaShaktii</h1>
            <p className="text-muted-foreground">Something did not load correctly. Please refresh the page.</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Refresh
            </button>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}

const App = () => (
  <AppErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <ScrollToTop />
          <Suspense fallback={<AppLoading />}>
            <main id="main">
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<About />} />
                <Route path="/resources" element={<FreeResources />} />
                <Route path="/resources/:slug" element={<ProductDetail />} />
                {/* Legacy redirects, keep old shared links working */}
                <Route path="/free-resources" element={<Navigate to="/resources" replace />} />
                <Route path="/free-resources/:slug" element={<LegacyResourceRedirect />} />
                <Route path="/webinar" element={<Webinar />} />
                <Route path="/positive-cycle-plan" element={<PositiveCyclePlan />} />
                {/* Old booking link: send anyone using it to the current session page */}
                <Route path="/emotional-mapping-call" element={<Navigate to="/positive-cycle-plan" replace />} />
                <Route path="/testimonials" element={<Testimonials />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/community" element={<Community />} />
                <Route path="/partnership" element={<Partnership />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/disclaimer" element={<Disclaimer />} />
                <Route path="/compatibility-check" element={<CompatibilityCheck />} />
                <Route path="/events" element={<Events />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </AppErrorBoundary>
);

export default App;
