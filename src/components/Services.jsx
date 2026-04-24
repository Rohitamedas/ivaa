import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles, Clock, Star } from 'lucide-react';

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      name: "GEL POLISH",
      price: "599",
      originalPrice: "349",
      duration: "45 min",
      popular: false,
      description: "Long-lasting gel polish in stunning colors"
    },
    {
      name: "EXTENSIONS",
      price: "2599",
      originalPrice: "999",
      duration: "2 hours",
      popular: true,
      description: "Beautiful nail extensions for length and style"
    },
    {
      name: "RUSSIAN MANI PEDI",
      price: "999",
      originalPrice: "899",
      duration: "90 min",
      popular: false,
      description: "Premium Russian manicure and pedicure"
    },
    {
      name: "RUSSIAN EXTENSIONS",
      price: "999",
      originalPrice: "899",
      duration: "2.5 hours",
      popular: false,
      description: "Advanced Russian technique extensions"
    },
    {
      name: "REFILL/OVERLAYS",
      price: "1499",
      originalPrice: "899",
      duration: "90 min",
      popular: false,
      description: "Maintain your beautiful extensions"
    },
    {
      name: "REMOVALS",
      price: "359",
      originalPrice: "149",
      duration: "30 min",
      popular: false,
      description: "Safe and gentle nail removal service"
    }
  ];

  return (
    <section id="services" ref={ref} className="py-20 bg-primary">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block text-accent font-medium mb-4"
          >
            OUR SERVICES
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl font-serif font-bold text-dark mb-6"
          >
            Premium Nail Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="text-lg text-dark/70 max-w-2xl mx-auto"
          >
            Discover our range of professional nail services, crafted with precision and care
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all ${
                service.popular ? 'ring-2 ring-accent' : ''
              }`}
            >
              {service.popular && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.8 + index * 0.1, type: "spring" }}
                  className="absolute -top-3 -right-3 bg-accent text-white px-4 py-1 rounded-full text-sm font-medium flex items-center space-x-1"
                >
                  <Star size={14} fill="white" />
                  <span>Popular</span>
                </motion.div>
              )}

              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-serif font-bold text-dark mb-2">
                    {service.name}
                  </h3>
                  <p className="text-sm text-dark/60 mb-3">
                    {service.description}
                  </p>
                  <div className="flex items-center space-x-2 text-dark/60 text-sm">
                    <Clock size={16} />
                    <span>{service.duration}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-end justify-between pt-4 border-t border-dark/10">
                <div>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-3xl font-bold text-accent">
                      ₹{service.price}
                    </span>
                    <span className="text-lg text-dark/40 line-through">
                      ₹{service.originalPrice}
                    </span>
                  </div>
                  <p className="text-xs text-dark/60 mt-1">Starting price</p>
                </div>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-accent text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-accent/90 transition-colors"
                >
                  Book Now
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Special Offer Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1.2 }}
          className="bg-gradient-to-r from-secondary to-accent/60 rounded-2xl p-8 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"
            />
          </div>
          <div className="relative z-10">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Sparkles className="text-dark" size={24} />
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-dark">
                Special Promotion
              </h3>
              <Sparkles className="text-dark" size={24} />
            </div>
            <p className="text-lg text-dark/80 mb-2">
              Book now and get <span className="font-bold">2 finger nail art complimentary!</span>
            </p>
            <p className="text-sm text-dark/70">
              Limited time offer - Don't miss out on this amazing deal
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
