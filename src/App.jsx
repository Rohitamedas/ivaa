import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-primary"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.2, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden bg-white shadow-2xl">
                <img
                  src="/logo.png"
                  alt="Nailed with Ivaa Logo"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.className = 'w-24 h-24 mx-auto mb-4 rounded-full bg-accent flex items-center justify-center';
                    e.target.parentElement.innerHTML = '<span class="text-4xl text-white font-serif">N</span>';
                  }}
                />
              </div>
              <h2 className="text-2xl font-serif text-accent">Nailed with Ivaa</h2>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <div className="bg-primary">
          <Navbar />
          <Hero />
          <About />
          <Services />
          <Gallery />
          <Reviews />
          <Contact />
          <Footer />
          <WhatsAppButton />
        </div>
      )}
    </>
  );
}

export default App;
