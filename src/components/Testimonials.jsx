import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      quote: "I worked with Hang on one of Dow's sustainability projects. I was her lead process engineer. We were only 2 process engineers in the owner team. Hang is an excellent process engineer with great analytical and technical skills. My observation was that Hang is capable to lead a team of process engineers to execute a mid to large size capital project. Her best quality though is her interpersonal effectiveness — she gets along very well and goes out of her way to help other struggling team members. I will want to work with her again.",
      author: "Rey Ashu",
      role: "Lead Process Engineer",
      company: "Dow",
      avatarInitials: "RA",
      context: "Dow Sustainability Project"
    },
    {
      quote: "I have worked with Hang for the Terneuzen Path2Zero Hydrogen facility project. Hang has been our key core process engineering resource, and together we explored all the engineering details of the future facility. Hang played an important role and was able to process the many design documents assigned to her and deliver high quality engineering input under considerable time pressure. Hang has outstanding technical capabilities and generates substantial value for the projects in her portfolio. As well as she has the potential for business development. Above all, Hang is enjoyable to team up with and puts smiles on co-workers' faces!",
      author: "Daniël Heijnen",
      role: "Senior Engineering Lead",
      company: "Path2Zero Project – Terneuzen",
      avatarInitials: "DH",
      context: "Path2Zero Hydrogen Facility"
    }
  ];

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-white/50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-heading"
          >
            Recommendations
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-16 h-1 bg-indigo-600 dark:bg-indigo-400 mx-auto mt-4 rounded-full origin-left"
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-650 dark:text-slate-350"
          >
            Verified endorsements from senior engineering colleagues at Dow, shared directly on LinkedIn.
          </motion.p>
        </div>

        {/* Context badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/40">
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            Sourced from LinkedIn Recommendations
          </span>
        </motion.div>

        {/* Carousel Slider Card */}
        <div className="max-w-4xl mx-auto relative px-4 sm:px-12">
          
          {/* Main Card Container */}
          <div className="relative overflow-hidden min-h-[400px] sm:min-h-[320px] p-8 sm:p-12 rounded-3xl glass border shadow-md flex items-center">
            
            {/* Huge decorative quote icon in background */}
            <Quote className="absolute -top-4 -left-4 w-32 h-32 text-indigo-500/5 dark:text-indigo-400/5 pointer-events-none rotate-180" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="w-full flex flex-col justify-between"
              >
                {/* Project context chip */}
                <div className="mb-4">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/30">
                    {testimonials[currentIndex].context}
                  </span>
                </div>

                {/* Quote Text */}
                <p className="text-base sm:text-lg text-slate-650 dark:text-slate-350 italic font-light leading-relaxed mb-8">
                  "{testimonials[currentIndex].quote}"
                </p>

                {/* Author Metadata */}
                <div className="flex items-center gap-4">
                  {/* Circular avatar monogram */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 text-white font-bold flex items-center justify-center font-heading text-sm shadow-sm shrink-0">
                    {testimonials[currentIndex].avatarInitials}
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg leading-tight font-heading">
                      {testimonials[currentIndex].author}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      {testimonials[currentIndex].role} @ <strong className="font-semibold text-slate-700 dark:text-slate-300">{testimonials[currentIndex].company}</strong>
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center mt-6 px-2">
            
            {/* Page indicator dot tracking */}
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx 
                      ? 'w-6 bg-indigo-600 dark:bg-indigo-400' 
                      : 'bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors shadow-xs cursor-pointer"
                aria-label="Previous recommendation"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors shadow-xs cursor-pointer"
                aria-label="Next recommendation"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
