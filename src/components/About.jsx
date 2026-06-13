import React from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, Flame, TrendingUp, Globe } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: <FlaskConical className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
      title: 'Process Engineering',
      description: 'Deep technical expertise in chemical process design, simulation, thermodynamics, and equipment specification for large-scale industrial facilities.'
    },
    {
      icon: <Flame className="w-6 h-6 text-violet-600 dark:text-violet-400" />,
      title: 'Sustainability & Hydrogen',
      description: 'Key contributor to the Terneuzen Path2Zero Hydrogen facility project, driving the energy transition through innovative low-carbon engineering solutions.'
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
      title: 'Capital Project Leadership',
      description: 'Proven ability to lead process engineering teams through mid-to-large capital projects, delivering high-quality engineering outputs under time pressure.'
    },
    {
      icon: <Globe className="w-6 h-6 text-violet-600 dark:text-violet-400" />,
      title: 'Multilingual & International',
      description: 'Fluent in English, French, and Vietnamese with elementary Dutch — enabling effective collaboration across international engineering teams and global clients.'
    }
  ];

  return (
    <section id="about" className="py-20 sm:py-28 bg-white/50 dark:bg-slate-900/30">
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
            About Me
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
            I combine rigorous technical engineering expertise with a genuine passion for sustainable energy and collaborative team leadership.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Detailed Narrative */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6 text-slate-600 dark:text-slate-350 leading-relaxed font-light text-base sm:text-lg"
          >
            <p>
              As a <strong className="font-semibold text-slate-900 dark:text-white">Process Engineer Manager at Dow</strong>, I bring a strong technical foundation combined with hands-on experience leading complex engineering initiatives in the chemical and energy industries. My work spans process design, equipment engineering, and large-scale capital project execution.
            </p>
            <p>
              I hold a degree from <strong className="font-semibold text-slate-900 dark:text-white">IFP School</strong> (Institut Français du Pétrole), and have built my career across prominent industrial environments in Belgium and the Netherlands. I've contributed to landmark sustainability projects including Dow's <strong className="font-semibold text-slate-900 dark:text-white">Path2Zero Hydrogen facility in Terneuzen</strong> — one of the most ambitious green hydrogen initiatives in Europe.
            </p>
            <p>
              My strength lies not only in technical rigor, but in my interpersonal effectiveness — working cross-functionally, mentoring team members, and building trust across diverse international teams. Whether reviewing detailed engineering documents or collaborating with project leadership, I bring precision, care, and energy to everything I do.
            </p>

            {/* Sub-interests grid */}
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white tracking-wider uppercase mb-3 font-heading">
                Beyond the Lab
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {['Hydrogen Economy', 'Sustainable Chemistry', 'Energy Transition', 'Process Safety', 'Team Mentoring', 'Cross-cultural Collaboration'].map((interest) => (
                  <span 
                    key={interest}
                    className="px-3 py-1 text-xs sm:text-sm rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Core pillars grid */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {highlights.map((highlight, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl glass border hover:border-indigo-500/30 dark:hover:border-indigo-400/20 hover:-translate-y-1 transition-all duration-350"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 mb-4">
                  {highlight.icon}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-2 font-heading">
                  {highlight.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-550 dark:text-slate-400 font-light leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
