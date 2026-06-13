import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Process Engineering', 'Project & Safety', 'Sustainability & Energy', 'Tools & Software', 'Leadership & Soft Skills'];

  const skillsData = [
    // Process Engineering
    { name: 'Process Design & Simulation', category: 'Process Engineering', level: 'Expert' },
    { name: 'Thermodynamics & Heat Transfer', category: 'Process Engineering', level: 'Expert' },
    { name: 'Equipment Sizing & Specification', category: 'Process Engineering', level: 'Senior' },
    { name: 'P&ID Development & Review', category: 'Process Engineering', level: 'Expert' },
    { name: 'Mass & Energy Balances', category: 'Process Engineering', level: 'Expert' },
    { name: 'Distillation & Separation', category: 'Process Engineering', level: 'Senior' },

    // Project & Safety
    { name: 'Capital Project Execution', category: 'Project & Safety', level: 'Senior' },
    { name: 'HAZOP Facilitation', category: 'Project & Safety', level: 'Senior' },
    { name: 'Process Safety Management', category: 'Project & Safety', level: 'Senior' },
    { name: 'LOPA (Layer of Protection Analysis)', category: 'Project & Safety', level: 'Proficient' },
    { name: 'Engineering Document Review', category: 'Project & Safety', level: 'Expert' },
    { name: 'Change Management (MOC)', category: 'Project & Safety', level: 'Expert' },

    // Sustainability & Energy
    { name: 'Hydrogen Process Engineering', category: 'Sustainability & Energy', level: 'Senior' },
    { name: 'Green Energy Transition', category: 'Sustainability & Energy', level: 'Expert' },
    { name: 'Carbon Footprint Reduction', category: 'Sustainability & Energy', level: 'Proficient' },
    { name: 'Sustainability Project Delivery', category: 'Sustainability & Energy', level: 'Senior' },
    { name: 'Electrolysis & H2 Systems', category: 'Sustainability & Energy', level: 'Proficient' },
    { name: 'Industrial Decarbonization', category: 'Sustainability & Energy', level: 'Proficient' },

    // Tools & Software
    { name: 'Aspen HYSYS / Plus', category: 'Tools & Software', level: 'Expert' },
    { name: 'AutoCAD / Plant Design', category: 'Tools & Software', level: 'Senior' },
    { name: 'Microsoft Office Suite', category: 'Tools & Software', level: 'Expert' },
    { name: 'SAP Plant Maintenance', category: 'Tools & Software', level: 'Proficient' },
    { name: 'Data Analysis (Excel/Python)', category: 'Tools & Software', level: 'Proficient' },

    // Leadership & Soft Skills
    { name: 'Cross-functional Team Leadership', category: 'Leadership & Soft Skills', level: 'Senior' },
    { name: 'Stakeholder Communication', category: 'Leadership & Soft Skills', level: 'Expert' },
    { name: 'Multilingual Collaboration (EN/FR/VN)', category: 'Leadership & Soft Skills', level: 'Expert' },
    { name: 'Mentoring & Team Development', category: 'Leadership & Soft Skills', level: 'Senior' },
    { name: 'Technical Report Writing', category: 'Leadership & Soft Skills', level: 'Expert' },
    { name: 'Client & Business Development', category: 'Leadership & Soft Skills', level: 'Proficient' },
  ];

  const filteredSkills = activeCategory === 'All' 
    ? skillsData 
    : skillsData.filter(skill => skill.category === activeCategory);

  const getLevelColor = (level) => {
    switch (level) {
      case 'Senior':
        return 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 border-indigo-100 dark:border-indigo-900/40';
      case 'Expert':
        return 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/40 border-violet-100 dark:border-violet-900/40';
      default:
        return 'text-slate-650 dark:text-slate-350 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700/40';
    }
  };

  return (
    <section id="skills" className="py-20 sm:py-28">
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
            Skills & Expertise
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
            A curated toolkit spanning process simulation, safety engineering, hydrogen energy systems, and cross-functional leadership built over a decade in the chemical industry.
          </motion.p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 sm:mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-300 relative cursor-pointer ${
                activeCategory === category
                  ? 'text-white bg-indigo-650 dark:bg-indigo-500 shadow-sm'
                  : 'text-slate-600 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-900'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skill Chips Grid */}
        <motion.div 
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                key={skill.name}
                className="p-4 rounded-xl glass border flex items-center justify-between group hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {skill.name}
                  </span>
                  <span className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500">
                    {skill.category}
                  </span>
                </div>
                <span className={`px-2 py-0.5 text-[10px] sm:text-xs font-semibold rounded-md border ${getLevelColor(skill.level)}`}>
                  {skill.level}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
