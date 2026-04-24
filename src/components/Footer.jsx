import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Instagram, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    'Gel Polish',
    'Extensions',
    'Russian Mani Pedi',
    'Russian Extensions',
    'Refill/Overlays',
    'Removals',
  ];

  return (
    <footer className="bg-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 mb-4"
            >
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                <span className="text-xl text-white font-serif font-bold">N</span>
              </div>
              <span className="text-xl font-serif font-bold">
                Nailed with Ivaa
              </span>
            </motion.div>
            <p className="text-white/70 mb-4 leading-relaxed">
              Transform your nails into stunning works of art. Experience luxury nail care with expert services.
            </p>
            <div className="flex items-center space-x-4">
              <motion.a
                href="https://www.instagram.com/nailed_by_ivaa?igsh=MThzMXpnMzYwZHN0YQ=="
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors"
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a
                href="tel:+919967274032"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors"
              >
                <Phone size={20} />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-accent transition-colors inline-block hover:translate-x-1 transform"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-white/70 hover:text-accent transition-colors inline-block hover:translate-x-1 transform"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone size={18} className="mt-1 flex-shrink-0 text-accent" />
                <a
                  href="tel:+919967274032"
                  className="text-white/70 hover:text-accent transition-colors"
                >
                  +91 9967274032
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-accent" />
                <a
                  href="https://maps.app.goo.gl/woRET2tvtHDAesBt8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-accent transition-colors"
                >
                  View Location on Map
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Instagram size={18} className="mt-1 flex-shrink-0 text-accent" />
                <a
                  href="https://www.instagram.com/nailed_by_ivaa?igsh=MThzMXpnMzYwZHN0YQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-accent transition-colors"
                >
                  @nailed_by_ivaa
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Special Offer Banner */}
        <div className="bg-accent/20 rounded-2xl p-6 mb-8 text-center border border-accent/30">
          <p className="text-lg">
            <span className="font-bold">Special Offer:</span> Book now and get{' '}
            <span className="text-accent font-bold">2 finger nail art complimentary!</span>
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-white/60 text-sm text-center md:text-left">
              © {currentYear} Nailed with Ivaa. All rights reserved.
            </p>
            <p className="text-white/60 text-sm flex items-center space-x-1">
              <span>Made with</span>
              <Heart size={16} fill="#8B4C5C" className="text-accent" />
              <span>for beautiful nails</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
