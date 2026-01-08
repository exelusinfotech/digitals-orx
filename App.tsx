import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { HeroPage } from './components/HeroPage';
import { WhyChooseUsPage } from './components/WhyChooseUsPage';
import { GrowthTipsPage } from './components/GrowthTipsPage';
import { ServicesPage } from './components/ServicesPage';
import { BookingPage } from './components/BookingPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { ChatBot } from './components/ChatBot';
import { ServiceDetail } from './components/ServiceDetail';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="bg-black text-white min-h-screen font-sans selection:bg-orx-blue1 selection:text-white">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HeroPage />} />
            <Route path="/why-us" element={<WhyChooseUsPage />} />
            <Route path="/growth-tips" element={<GrowthTipsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/service/:id" element={<ServiceDetail />} />
          </Routes>
        </main>
        <Footer />
        <ChatBot />
      </div>
    </Router>
  );
};

export default App;
