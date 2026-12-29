import React, { useEffect } from 'react';
import { HashRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig, motion } from 'framer-motion';
import { ItineraryProvider } from './context/Itinerary';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ItineraryTray from './components/ItineraryTray';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Tickets from './pages/Tickets';
import Park from './pages/Park';

/** Cada página surge aos poucos sobre a anterior. */
const Pages: React.FC = () => {
  const { pathname } = useLocation();
  return (
    <motion.main key={pathname} className="flex-grow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ingressos" element={<Tickets />} />
        <Route path="/ingressos/:slug" element={<Park />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </motion.main>
  );
};

function App() {
  // Tira a logo de carregamento (index.html) quando as letras do site já chegaram.
  useEffect(() => {
    const open = () => document.documentElement.classList.add('ready');
    const limit = window.setTimeout(open, 1500);
    document.fonts.ready.then(open);
    return () => clearTimeout(limit);
  }, []);

  return (
    <HashRouter>
      <MotionConfig reducedMotion="user">
        <ItineraryProvider>
          <ScrollToTop />
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <Pages />
            <Footer />
          </div>
          <FloatingWhatsApp />
          <ItineraryTray />
        </ItineraryProvider>
      </MotionConfig>
    </HashRouter>
  );
}

export default App;
