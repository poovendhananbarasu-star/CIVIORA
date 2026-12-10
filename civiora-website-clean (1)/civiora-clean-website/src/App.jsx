import { useState, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import CookieBanner from './components/CookieBanner';
import MagneticCursor from './components/effects/MagneticCursor';
import whatsappIcon from './assets/whatsapp.png';

// Eagerly loaded primary routes: eliminates lazy-chunk roundtrips & layout shifts (CLS) on direct visits
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import PathwaysPage from './pages/PathwaysPage';
import FounderPage from './pages/FounderPage';
import ContactPage from './pages/ContactPage';
import OurProductAndServicesPage from './pages/OurProductAndServicesPage';

// Code-split heavy & secondary routes to eliminate main-thread blocking (TBT) on core pages
const SinglePreviewPage = lazy(() => import('./pages/SinglePreviewPage'));
const TrainingDevelopmentPage = lazy(() => import('./pages/TrainingDevelopmentPage'));
const BlogListingPage = lazy(() => import('./pages/BlogListingPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsConditionsPage = lazy(() => import('./pages/TermsConditionsPage'));
const CancellationRefundPolicyPage = lazy(() => import('./pages/CancellationRefundPolicyPage'));
const GrievanceSupportPage = lazy(() => import('./pages/GrievanceSupportPage'));

function RouteLoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-mist" aria-busy="true">
      <div 
        className="w-9 h-9 rounded-full border-2 border-gold-400 border-t-transparent animate-spin" 
        role="status" 
        aria-label="Loading page content..." 
      />
    </div>
  );
}

export function AppLayout({ mobileMenuOpen, setMobileMenuOpen, ssrPages }) {
  const [cookieBannerOpen, setCookieBannerOpen] = useState(false);
  const location = useLocation();
  const isInstitutionalLanding = 
    location.pathname === '/institutional-partnership' || 
    location.pathname === '/preview' || 
    location.pathname === '/landing';

  const Pages = {
    SinglePreviewPage: ssrPages?.SinglePreviewPage || SinglePreviewPage,
    TrainingDevelopmentPage: ssrPages?.TrainingDevelopmentPage || TrainingDevelopmentPage,
    BlogListingPage: ssrPages?.BlogListingPage || BlogListingPage,
    BlogPostPage: ssrPages?.BlogPostPage || BlogPostPage,
    NotFoundPage: ssrPages?.NotFoundPage || NotFoundPage,
    PrivacyPolicyPage: ssrPages?.PrivacyPolicyPage || PrivacyPolicyPage,
    TermsConditionsPage: ssrPages?.TermsConditionsPage || TermsConditionsPage,
    CancellationRefundPolicyPage: ssrPages?.CancellationRefundPolicyPage || CancellationRefundPolicyPage,
    GrievanceSupportPage: ssrPages?.GrievanceSupportPage || GrievanceSupportPage,
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-mist text-ink font-body">
      {!isInstitutionalLanding && (
        <Navbar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      )}
      <main id="main-content" className="flex-grow">
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/our-product-and-services" element={<OurProductAndServicesPage />} />
            <Route path="/who-we-are" element={<Navigate to="/about#who-we-work-with" replace />} />
            <Route path="/ecosystem" element={<Navigate to="/about#partnership-ecosystem" replace />} />
            <Route path="/pathways" element={<PathwaysPage />} />
            <Route path="/how-it-works" element={<Navigate to="/about#how-we-work" replace />} />
            <Route path="/why-civiora" element={<Navigate to="/about#why-civiora" replace />} />
            <Route path="/network" element={<Navigate to="/about#partnership-ecosystem" replace />} />
            <Route path="/founder" element={<FounderPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/landing" element={<Navigate to="/institutional-partnership" replace />} />
            <Route path="/preview" element={<Navigate to="/institutional-partnership" replace />} />
            <Route path="/institutional-partnership" element={<Pages.SinglePreviewPage />} />
            <Route path="/training-development" element={<Pages.TrainingDevelopmentPage />} />
            <Route path="/blog" element={<Pages.BlogListingPage />} />
            <Route path="/blog/:slug" element={<Pages.BlogPostPage />} />
            <Route path="/privacy-policy" element={<Pages.PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<Pages.TermsConditionsPage />} />
            <Route path="/cancellation-refund-policy" element={<Pages.CancellationRefundPolicyPage />} />
            <Route path="/grievance-support" element={<Pages.GrievanceSupportPage />} />
            <Route path="*" element={<Pages.NotFoundPage />} />
          </Routes>
          {!isInstitutionalLanding && <Footer />}
        </Suspense>
      </main>

      {/* Accessible Floating WhatsApp Button - Prevents mobile collision with CookieBanner */}
      <a
        href="https://wa.me/918150003810"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Civiora on WhatsApp"
        title="Chat with Civiora on WhatsApp"
        className={`fixed right-4 sm:right-6 z-40 items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl shadow-2xl active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40 group whatsapp-pulse-btn ${
          cookieBannerOpen ? 'bottom-[calc(env(safe-area-inset-bottom)+14rem)] sm:bottom-6' : 'bottom-[calc(env(safe-area-inset-bottom)+1.5rem)] sm:bottom-6'
        } ${
          mobileMenuOpen ? 'hidden' : 'flex'
        }`}
      >
        <img
          src={whatsappIcon}
          alt="WhatsApp"
          loading="lazy"
          decoding="async"
          width="56"
          height="56"
          className="w-full h-full object-contain rounded-2xl drop-shadow-md transition-transform duration-300"
        />
      </a>

      {/* Explicit Cookie Consent Banner */}
      <CookieBanner onVisibilityChange={setCookieBannerOpen} />

      {/* Responsive Glowing Magnetic Cursor */}
      <MagneticCursor />


    </div>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      {/* Accessible keyboard skip link */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-gold-500 focus:text-navy-950 focus:rounded-md focus:font-semibold focus:shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>
      <AppLayout mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
    </Router>
  );
}
