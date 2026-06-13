import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Mail, MapPin } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center py-12 sm:py-20 overflow-hidden"
    >
      {/* Background blobs for premium depth */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-300/20 dark:bg-indigo-900/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-300/20 dark:bg-violet-900/10 rounded-full filter blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Main Copy */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left z-10"
          >
            {/* Location Tag */}
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 border border-indigo-100 text-indigo-700 dark:bg-indigo-950/40 dark:border-indigo-900/50 dark:text-indigo-400 mb-6"
            >
              <MapPin className="w-3 h-3" />
              Antwerp, Belgium · Open to Opportunities
            </motion.div>

            {/* Title */}
            <motion.h1 
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight font-heading"
            >
              Engineering the{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-500 dark:from-indigo-400 dark:via-violet-400 dark:to-indigo-300 bg-clip-text text-transparent">
                Future of Energy
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              variants={itemVariants}
              className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-350 max-w-2xl font-light leading-relaxed"
            >
              Hi, I'm <strong className="font-semibold text-slate-900 dark:text-white">Hang Nguyen</strong>. 
              A Process Engineer Manager at <strong className="font-semibold text-slate-900 dark:text-white">Dow</strong> with a strong technical background in process engineering, sustainable energy, and leading cross-functional capital projects in the chemical industry.
            </motion.p>

            {/* Language Badges */}
            <motion.div
              variants={itemVariants}
              className="mt-5 flex flex-wrap gap-2 justify-center lg:justify-start"
            >
              {[
                { lang: 'English', level: 'Professional' },
                { lang: 'French', level: 'Professional' },
                { lang: 'Dutch', level: 'Elementary' },
                { lang: 'Vietnamese', level: 'Native' },
              ].map(({ lang, level }) => (
                <span key={lang} className="inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-700">
                  {lang} <span className="text-slate-400 dark:text-slate-500">· {level}</span>
                </span>
              ))}
            </motion.div>

            {/* Actions */}
            <motion.div 
              variants={itemVariants}
              className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start w-full sm:w-auto"
            >
              <button
                onClick={() => handleScrollTo('projects')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-white bg-indigo-600 hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400 font-semibold shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleScrollTo('contact'); }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-semibold hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </a>

              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-semibold hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                Download Resume
              </a>
            </motion.div>
          </motion.div>

          {/* Interactive Monogram Profile Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 80, damping: 18, delay: 0.3 }}
            className="lg:col-span-5 flex justify-center items-center"
          >
            <div className="relative w-72 h-72 sm:w-85 sm:h-85 flex items-center justify-center">
              {/* Outer spinning border */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-indigo-500/30 dark:border-indigo-400/20"
              />

              {/* Orbiting particles */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-4 rounded-full border border-violet-500/20 dark:border-violet-400/10"
              />

              {/* Glassmorphic card frame */}
              <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-indigo-500/10 via-transparent to-violet-500/10 blur-xl pointer-events-none" />
              
              {/* Main Avatar Container */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                className="relative w-60 h-60 sm:w-72 sm:h-72 rounded-full overflow-hidden glass shadow-2xl flex flex-col items-center justify-center border-4 border-white dark:border-slate-900"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 to-violet-600/5 dark:from-indigo-950/20 dark:to-violet-950/20" />
                
                {/* Monogram branding */}
                <div className="z-10 flex flex-col items-center">
                  <span className="text-6xl sm:text-7xl font-extrabold tracking-widest bg-gradient-to-tr from-indigo-600 via-violet-600 to-indigo-500 dark:from-indigo-400 dark:via-violet-400 dark:to-indigo-300 bg-clip-text text-transparent font-heading">
                    HN
                  </span>
                  <div className="w-12 h-1 bg-indigo-500 dark:bg-indigo-400 rounded-full mt-4" />
                  <span className="text-xs sm:text-sm font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase mt-3">
                    Process Engineer
                  </span>
                  <span className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">
                    Dow · Antwerp
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
