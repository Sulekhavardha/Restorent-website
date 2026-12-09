import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Phone, MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Preloader from './components/motion/Preloader';
import ScrollProgress from './components/motion/ScrollProgress';
import HomePage from './pages/HomePage';
import { BRAND_INFO } from './data/restaurantData';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const RestaurantPage = lazy(() => import('./pages/RestaurantPage'));
const Rangrezza3Page = lazy(() => import('./pages/Rangrezza3Page'));
const BanquetHallPage = lazy(() => import('./pages/BanquetHallPage'));
const NeuronsPage = lazy(() => import('./pages/NeuronsPage'));
const JantaFridgePage = lazy(() => import('./pages/JantaFridgePage'));
const RuhaniRooftopPage = lazy(() => import('./pages/RuhaniRooftopPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NbkPortfolioPage = lazy(() => import('./pages/NbkPortfolioPage'));
const ShifatPortfolioPage = lazy(() => import('./pages/ShifatPortfolioPage'));
const MaccadoPage = lazy(() => import('./pages/MaccadoPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

function AppShell() {
  const { pathname } = useLocation();
  const isNbkRoute =
    pathname.startsWith('/nbk') ||
    pathname.startsWith('/shifat') ||
    pathname.startsWith('/maccado');

  return (
    <>
      <ScrollToTop />
      {!isNbkRoute && <Preloader />}
      {!isNbkRoute && <ScrollProgress />}

      <div className="min-h-screen bg-[#FFFDF9] text-[#231812] flex flex-col overflow-x-clip">
        {!isNbkRoute && <Navbar />}
        <main className="flex-1">
          <Suspense fallback={<div className="min-h-screen bg-[#050508]" />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/menu" element={<RestaurantPage />} />
              <Route path="/restaurant" element={<RestaurantPage />} />
              <Route path="/dining-pods" element={<Rangrezza3Page />} />
              <Route path="/rangrezza-3" element={<Rangrezza3Page />} />
              <Route path="/banquet-hall" element={<BanquetHallPage />} />
              <Route path="/neurons" element={<NeuronsPage />} />
              <Route path="/neurons-restrobar" element={<NeuronsPage />} />
              <Route path="/janta-fridge" element={<JantaFridgePage />} />
              <Route path="/ruhani-rooftop" element={<RuhaniRooftopPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/nbk" element={<NbkPortfolioPage />} />
              <Route path="/shifat" element={<ShifatPortfolioPage />} />
              <Route path="/maccado" element={<MaccadoPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </Suspense>
        </main>
        {!isNbkRoute && <Footer />}

        {/* Floating Quick Concierge Actions (WhatsApp & Call) */}
        {!isNbkRoute && (
          <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
            <a
              href="https://wa.me/916394752711"
              target="_blank"
              rel="noreferrer"
              aria-label="Chat on WhatsApp"
              className="w-12 h-12 rounded-full bg-[#1F9D55] hover:bg-[#178244] text-white shadow-xl flex items-center justify-center transition-transform hover:scale-105"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <a
              href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
              aria-label="Call Rangrezza"
              className="w-12 h-12 rounded-full bg-[#C95B2B] hover:bg-[#B0491E] text-white shadow-xl flex items-center justify-center transition-transform hover:scale-105"
            >
              <Phone className="w-5 h-5" />
            </a>
          </div>
        )}
      </div>
    </>
  );
}
