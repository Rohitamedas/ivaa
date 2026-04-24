import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles, Heart, Star, Award } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Premium Quality",
      description: "We use only the finest products and techniques for lasting results"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Personalized Care",
      description: "Each client receives individual attention and customized designs"
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Expert Artistry",
      description: "Skilled nail artist with years of experience and creativity"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Hygiene First",
      description: "Strict sanitization protocols for your safety and comfort"
    }
  ];

  return (
    <section id="about" ref={ref} className="py-20 bg-white">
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
            ABOUT US
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl font-serif font-bold text-dark mb-6"
          >
            Where Art Meets Elegance
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="text-lg text-dark/70 max-w-2xl mx-auto"
          >
            At Nailed with Ivaa, we believe your nails are a canvas for self-expression. 
            Our passion is creating beautiful, unique nail art that reflects your personality and style.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-primary rounded-2xl p-6 text-center hover:shadow-xl transition-all"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full text-accent mb-4 shadow-lg"
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl font-serif font-bold text-dark mb-2">
                {feature.title}
              </h3>
              <p className="text-dark/70">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9 }}
          className="bg-gradient-to-br from-accent to-accent/80 rounded-3xl p-8 md:p-12 text-white text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
          </div>
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Special Offer! 🎉
            </h3>
            <p className="text-xl mb-6">
              Book now and get 2 finger nail art complimentary
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-white text-accent px-8 py-4 rounded-full font-medium hover:bg-white/90 transition-all shadow-lg"
            >
              Claim Your Offer
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
