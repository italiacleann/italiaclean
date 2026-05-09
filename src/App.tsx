import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ConfigProvider } from "antd";
import GoogleAnalyticsTracker from "./components/GoogleAnalyticsTracker";
import ScrollToTop from "./components/ScrollToTop";
import Layout from "./components/Layout";
import { LanguageProvider } from "./contexts/LanguageContext";
import LanguageModal from "./components/LanguageModal";

// -- Eager-loaded: Landing page (Google Ads traffic) --
// These load immediately � no spinner for ad visitors
import EndOfLeaseCleaningLanding from "./pages/EndOfLeaseCleaningLanding";
import BookingConfirmed from "./pages/BookingConfirmed";

// -- Lazy-loaded: Everything else --
// These split into separate chunks so the landing page stays fast

// Public pages
const Index = lazy(() => import("./pages/Index"));
const Services = lazy(() => import("./pages/Services"));
const Book = lazy(() => import("./pages/Book"));
const Contact = lazy(() => import("./pages/Contact"));
const About = lazy(() => import("./pages/About"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const LicensedInsured = lazy(() => import("./pages/LicensedInsured"));
const InstantQuote = lazy(() => import("./pages/InstantQuote"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const ThankYou = lazy(() => import("./pages/ThankYou"));

// Service pages
const EndOfLeaseCleaning = lazy(() => import("./pages/EndOfLeaseCleaning"));
const TileGroutCleaning = lazy(() => import("./pages/TileGroutCleaning"));
const CarpetCleaning = lazy(() => import("./pages/CarpetCleaning"));
const ResidentialCleaning = lazy(() => import("./pages/ResidentialCleaning"));
const CommercialCleaning = lazy(() => import("./pages/CommercialCleaning"));
const DeepCleaning = lazy(() => import("./pages/DeepCleaning"));
const SolarPanelCleaning = lazy(() => import("./pages/SolarPanelCleaning"));
const PressureWashing = lazy(() => import("./pages/PressureWashing"));
const WindowCleaning = lazy(() => import("./pages/WindowCleaning"));

// Other landing pages
const RegularCleaningLanding = lazy(() => import("./pages/RegularCleaningLanding"));
const DeepCleaningLanding = lazy(() => import("./pages/DeepCleaningLanding"));

// Admin pages (heavy: antd, recharts, admin layouts)
const LoginPage = lazy(() => import("./pages/admin/v2/LoginPage"));
const DashboardPage = lazy(() => import("./pages/admin/v2/DashboardPage"));
const BookingsPage = lazy(() => import("./pages/admin/v2/BookingsPage"));
const BookingDetailPage = lazy(() => import("./pages/admin/v2/BookingDetailPage"));
const CleanersPage = lazy(() => import("./pages/admin/v2/CleanersPage"));
const CleanerDetailPage = lazy(() => import("./pages/admin/v2/CleanerDetailPage"));
const CustomersPage = lazy(() => import("./pages/admin/v2/CustomersPage"));
const CustomerDetailPage = lazy(() => import("./pages/admin/v2/CustomerDetailPage"));
const AnalyticsPage = lazy(() => import("./pages/admin/v2/AnalyticsPage"));
const SettingsPage = lazy(() => import("./pages/admin/v2/SettingsPage"));
const SubscribersPage = lazy(() => import("./pages/admin/v2/SubscribersPage"));
const MessagesPage = lazy(() => import("./pages/admin/v2/MessagesPage"));
const QuotesPage = lazy(() => import("./pages/admin/v2/QuotesPage"));
const AdsLeadsPage = lazy(() => import("./pages/admin/v2/AdsLeadsPage"));
const AdsBookingsPage = lazy(() => import("./pages/admin/v2/AdsBookingsPage"));
const SimpleAdmin = lazy(() => import("./pages/SimpleAdmin"));
const ProtectedRoute = lazy(() => import("./components/ProtectedRoute"));

// Minimal loading fallback
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="w-8 h-8 border-3 border-[#1F7A63] border-t-transparent rounded-full animate-spin" />
  </div>
);

function App() {
  const queryClient = new QueryClient();

  return (
    <LanguageProvider>
    <LanguageModal />
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#1F7A63",
          colorSuccess: "#1F7A63",
          colorInfo: "#3B82F6",
          colorWarning: "#FFC857",
          colorError: "#EF4444",
          borderRadius: 8,
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          fontSize: 14,
          controlHeight: 44,
        },
        components: {
          Button: {
            controlHeight: 44,
            fontWeight: 600,
            primaryShadow: "0 2px 8px rgba(16, 185, 129, 0.3)",
          },
          Input: {
            controlHeight: 44,
          },
          Select: {
            controlHeight: 44,
          },
          Card: {
            borderRadiusLG: 12,
          },
          Steps: {
            colorPrimary: "#1F7A63",
          },
        },
      }}
    >
      <QueryClientProvider client={queryClient}>
        <HelmetProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <ScrollToTop />
              <GoogleAnalyticsTracker />
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  {/* Global Layout Wrapper */}
                  <Route element={<Layout />}>
                    {/* Public Routes */}
                    <Route path="/" element={<Index />} />
                    <Route path="/services/:service" element={<Services />} />
                    <Route path="/services/end-of-lease" element={<EndOfLeaseCleaning />} />
                    <Route path="/services/tile-grout" element={<TileGroutCleaning />} />
                    <Route path="/services/carpet" element={<CarpetCleaning />} />
                    <Route path="/services/residential" element={<ResidentialCleaning />} />
                    <Route path="/services/commercial" element={<CommercialCleaning />} />
                    <Route path="/services/deep-cleaning" element={<DeepCleaning />} />
                    <Route path="/services/solar-panel" element={<SolarPanelCleaning />} />
                    <Route path="/services/pressure-washing" element={<PressureWashing />} />
                    <Route path="/services/window-cleaning" element={<WindowCleaning />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/blog/:slug" element={<BlogPost />} />
                    <Route path="/get-quote" element={<InstantQuote />} />
                    {/* Old quote form archived - redirect to instant pricing */}
                    <Route path="/quote" element={<Navigate to="/get-quote" replace />} />
                    <Route path="/book" element={<Book />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                    <Route path="/terms-of-service" element={<TermsOfService />} />
                    <Route path="/licensed-insured" element={<LicensedInsured />} />
                    <Route path="/admin/simple" element={<SimpleAdmin />} />

                    {/* Landing Pages for Google Ads — noindexed, separate from organic pages */}
                    <Route path="/ad/end-of-lease-cleaning" element={<EndOfLeaseCleaningLanding />} />
                    {/* Redirect old URL to new /ad/ path */}
                    <Route path="/end-of-lease-cleaning" element={<Navigate to="/ad/end-of-lease-cleaning" replace />} />
                    <Route path="/regular-cleaning" element={<RegularCleaningLanding />} />
                    <Route path="/deep-cleaning" element={<DeepCleaningLanding />} />

                    {/* Conversion Tracking Pages */}
                    <Route path="/booking-confirmed" element={<BookingConfirmed />} />
                    <Route path="/thank-you" element={<ThankYou />} />

                    {/* Admin Routes - New v2 Dashboard */}
                    <Route path="/admin/login" element={<LoginPage />} />
                    <Route path="/admin/dashboard" element={
                      <ProtectedRoute>
                        <DashboardPage />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/instant-bookings" element={
                      <ProtectedRoute>
                        <BookingsPage />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/booking/:id" element={
                      <ProtectedRoute>
                        <BookingDetailPage />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/cleaners" element={
                      <ProtectedRoute>
                        <CleanersPage />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/cleaner/:id" element={
                      <ProtectedRoute>
                        <CleanerDetailPage />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/customers" element={
                      <ProtectedRoute>
                        <CustomersPage />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/customer/:id" element={
                      <ProtectedRoute>
                        <CustomerDetailPage />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/analytics" element={
                      <ProtectedRoute>
                        <AnalyticsPage />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/settings" element={
                      <ProtectedRoute>
                        <SettingsPage />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/subscribers" element={
                      <ProtectedRoute>
                        <SubscribersPage />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/contacts" element={
                      <ProtectedRoute>
                        <MessagesPage />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/ads-leads" element={
                      <ProtectedRoute>
                        <AdsLeadsPage />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/ads-bookings" element={
                      <ProtectedRoute>
                        <AdsBookingsPage />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/bookings" element={<Navigate to="/admin/instant-bookings" replace />} />
                    <Route path="/admin/quotes" element={
                      <ProtectedRoute>
                        <QuotesPage />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

                    {/* Fallback */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Route>
                </Routes>
              </Suspense>
            </BrowserRouter>
          </TooltipProvider>
        </HelmetProvider>
      </QueryClientProvider>
    </ConfigProvider>
    </LanguageProvider>
  );
}

export default App;