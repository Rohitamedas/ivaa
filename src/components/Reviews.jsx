import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Reviews = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    {
      name: "Priya Sharma",
      rating: 5,
      text: "Absolutely love my nails! Ivaa is so talented and professional. The gel polish lasted for weeks and looked amazing. Highly recommend!",
      service: "Gel Polish",
      date: "2 weeks ago"
    },
    {
      name: "Ananya Patel",
      rating: 5,
      text: "Best nail extensions I've ever had! The quality is outstanding and Ivaa really listens to what you want. The studio is clean and the vibe is so relaxing.",
      service: "Extensions",
      date: "1 month ago"
    },
    {
      name: "Sneha Reddy",
      rating: 5,
      text: "The Russian manicure is worth every penny! My nails have never looked better. Ivaa's attention to detail is incredible. I'm a regular customer now!",
      service: "Russian Mani Pedi",
      date: "3 weeks ago"
    },
    {
      name: "Kavya Mehta",
      rating: 5,
      text: "Amazing nail art! I showed Ivaa a design I liked and she recreated it perfectly. The complimentary nail art offer is such a bonus. Love this place!",
      service: "Nail Art",
      date: "1 week ago"
    },
    {
      name: "Riya Gupta",
      rating: 5,
      text: "Professional, hygienic, and beautiful results every time. Ivaa is a true artist and makes you feel so comfortable. My go-to place for all nail services!",
      service: "Refill/Overlays",
      date: "2 months ago"
    }
  ];

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="reviews" ref={ref} className="py-20 bg-primary relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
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
            TESTIMONIALS
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl font-serif font-bold text-dark mb-6"
          >
            What Our Clients Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="text-lg text-dark/70 max-w-2xl mx-auto"
          >
            Don't just take our word for it - hear from our happy clients
          </motion.p>
        </motion.div>

        {/* Desktop View - Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="#8B4C5C" className="text-accent" />
                  ))}
                </div>
                <Quote className="text-accent/20" size={32} />
              </div>
              <p className="text-dark/80 mb-4 leading-relaxed">
                "{review.text}"
              </p>
              <div className="border-t border-dark/10 pt-4">
                <p className="font-semibold text-dark">{review.name}</p>
                <p className="text-sm text-accent">{review.service}</p>
                <p className="text-xs text-dark/50 mt-1">{review.date}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile View - Carousel */}
        <div className="md:hidden relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl p-6 shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-1">
                {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                  <Star key={i} size={18} fill="#8B4C5C" className="text-accent" />
                ))}
              </div>
              <Quote className="text-accent/20" size={32} />
            </div>
            <p className="text-dark/80 mb-4 leading-relaxed min-h-[120px]">
              "{reviews[currentIndex].text}"
            </p>
            <div className="border-t border-dark/10 pt-4">
              <p className="font-semibold text-dark">{reviews[currentIndex].name}</p>
              <p className="text-sm text-accent">{reviews[currentIndex].service}</p>
              <p className="text-xs text-dark/50 mt-1">{reviews[currentIndex].date}</p>
            </div>
          </motion.div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center space-x-4 mt-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevReview}
              className="bg-white text-accent p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
            >
              <ChevronLeft size={24} />
            </motion.button>
            <div className="flex space-x-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? 'bg-accent w-8' : 'bg-accent/30'
                  }`}
                />
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextReview}
              className="bg-white text-accent p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
            >
              <ChevronRight size={24} />
            </motion.button>
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="text-center mt-12"
        >
          <p className="text-dark/70 mb-4">Want to share your experience?</p>
          <motion.a
            href="https://www.instagram.com/nailed_by_ivaa?igsh=MThzMXpnMzYwZHN0YQ=="
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-accent text-white px-8 py-3 rounded-full font-medium hover:bg-accent/90 transition-all shadow-lg"
          >
            Leave a Review on Instagram
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Reviews;
