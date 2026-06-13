import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Briefcase, Award, ChevronDown, ChevronUp, GraduationCap } from 'lucide-react';

export default function Journey() {
  const [expandedIndex, setExpandedIndex] = useState(0);

  const careerData = [
    {
      role: 'Process Engineer Manager',
      company: 'Dow',
      period: '2020 - Present',
      location: 'Terneuzen, Zeeland, Netherlands',
      type: 'work',
      summary: 'Leading process engineering activities for Dow\'s large-scale chemical and sustainability projects in the Netherlands. Core contributor to the Path2Zero Hydrogen facility — one of Europe\'s most ambitious low-carbon hydrogen initiatives.',
      metrics: [
        'Served as key core process engineering resource on the Terneuzen Path2Zero Hydrogen facility, exploring all engineering details of the future green hydrogen facility.',
        'Delivered high-quality engineering input and processed extensive design documentation under considerable time pressure with outstanding technical precision.',
        'Demonstrated strong potential for business development alongside deep technical engineering capabilities, recognized by senior project leadership.',
        'Led cross-functional collaboration with multiple stakeholder teams, combining technical depth with effective interpersonal communication.'
      ],
      skills: ['Process Design', 'Hydrogen Engineering', 'Sustainability Projects', 'Capital Project Execution', 'P&ID Review', 'Team Leadership']
    },
    {
      role: 'Senior Process Engineer',
      company: 'Dow',
      period: '2016 - 2020',
      location: 'Terneuzen, Zeeland, Netherlands',
      type: 'work',
      summary: 'Executed process engineering deliverables for Dow\'s sustainability and capital investment programs. Collaborated closely with owner teams on complex process design, equipment sizing, and HAZOP facilitation.',
      metrics: [
        'Worked as one of two process engineers in an owner team on a major Dow sustainability project, providing full engineering coverage across process scope.',
        'Demonstrated excellent analytical and technical skills in resolving process design challenges and delivering engineering documentation.',
        'Recognized for going above and beyond in supporting fellow team members, consistently fostering a collaborative and inclusive engineering culture.',
        'Capable of leading a team of process engineers for mid-to-large size capital projects, as recognized by senior colleagues.'
      ],
      skills: ['Process Engineering', 'Analytical Skills', 'HAZOP', 'Equipment Design', 'Team Collaboration', 'Technical Documentation']
    },
    {
      role: 'Process / Operations Engineer',
      company: 'Chemical Industry (Geleen, Netherlands)',
      period: '2012 - 2016',
      location: 'Geleen, Limburg, Netherlands',
      type: 'work',
      summary: 'Early-career process and operations engineering role in the Netherlands\' chemical manufacturing sector. Developed foundational expertise in process operations, safety systems, and continuous improvement in a production environment.',
      metrics: [
        'Built expertise in chemical process operations, plant operations monitoring, and process optimization.',
        'Applied IFP School training in thermodynamics and process simulation to real-world engineering challenges.',
        'Developed strong safety awareness and process risk management capabilities in a high-stakes manufacturing environment.',
        'Established cross-functional collaboration skills across operations, maintenance, and engineering teams.'
      ],
      skills: ['Operations Engineering', 'Process Optimization', 'Process Safety', 'Plant Operations', 'Continuous Improvement', 'Chemical Manufacturing']
    },
    {
      role: 'Master\'s – Petroleum Refining & Petrochemicals',
      company: 'IFP School (Institut Français du Pétrole)',
      period: '2011 – 2012',
      location: 'Paris, France',
      type: 'education',
      summary: 'Specialized postgraduate training at IFP School, one of Europe\'s leading institutions for energy and engineering. Focused on petroleum refining, petrochemical processes, and energy systems design.',
      metrics: [
        'Completed specialized engineering curriculum in petroleum refining processes and petrochemical manufacturing.',
        'Trained in process simulation tools, thermodynamic modeling, and energy system optimization.',
        'Graduated from one of Europe\'s most prestigious engineering institutes for energy professionals.',
        'Built the foundation for a career spanning chemical engineering, sustainability, and hydrogen energy transition.'
      ],
      skills: ['Petroleum Refining', 'Petrochemicals', 'Process Simulation', 'Thermodynamics', 'Energy Systems', 'Engineering Design']
    },
    {
      role: 'Bachelor\'s – Chemical / Engineering Sciences',
      company: 'University (Belgium)',
      period: '2006 – 2011',
      location: 'Belgium',
      type: 'education',
      summary: 'Five-year engineering degree providing a rigorous foundation in chemical engineering, mathematics, physics, and materials science. Formed the academic base for a distinguished career in industrial process engineering.',
      metrics: [
        'Completed a 5-year rigorous engineering program covering mathematics, chemistry, physics, and engineering sciences.',
        'Built a strong analytical and scientific foundation applied throughout a career in process and chemical engineering.',
        'Developed multilingual academic competencies, studying in both French and Dutch environments.',
        'Graduated with the technical grounding to pursue specialized postgraduate studies at IFP School in France.'
      ],
      skills: ['Chemical Engineering', 'Mathematics', 'Physics', 'Materials Science', 'Engineering Sciences', 'Laboratory Work']
    }
  ];

  return (
    <section id="journey" className="py-20 sm:py-28 bg-white/50 dark:bg-slate-900/30">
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
            Career Journey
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
            A timeline of professional impact, education milestones, and the evolution of my engineering expertise. Click on any role to see details.
          </motion.p>
        </div>

        {/* Timeline container */}
        <div className="relative timeline-track max-w-4xl mx-auto">
          {careerData.map((item, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <div 
                key={index}
                className="mb-8 md:mb-12 relative flex flex-col md:flex-row md:justify-between items-start md:items-center w-full"
              >
                {/* Visual marker dot */}
                <div className={`absolute md:left-1/2 left-5 -translate-x-1/2 w-10 h-10 rounded-full glass border shadow-sm flex items-center justify-center z-10 ${item.type === 'education' ? 'text-violet-600 dark:text-violet-400' : 'text-indigo-600 dark:text-indigo-400'}`}>
                  {item.type === 'education' ? <GraduationCap className="w-4 h-4" /> : <Briefcase className="w-4 h-4" />}
                </div>

                {/* Left side spacer for alternate layout on desktop */}
                <div className={`hidden md:block w-[calc(50%-2rem)] ${index % 2 === 0 ? 'order-1' : 'order-2 text-right'}`}>
                  <div className="px-4">
                    <span className={`inline-flex items-center gap-1 text-sm font-semibold px-3 py-1 rounded-full border ${item.type === 'education' ? 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/30 border-violet-100 dark:border-violet-900/40' : 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/30 border-indigo-100 dark:border-indigo-900/40'}`}>
                      <Calendar className="w-3.5 h-3.5" />
                      {item.period}
                    </span>
                  </div>
                </div>

                {/* Timeline Card */}
                <motion.div 
                  layout
                  className={`w-full md:w-[calc(50%-2rem)] pl-12 md:pl-0 ${index % 2 === 0 ? 'order-2' : 'order-1'}`}
                >
                  <div 
                    onClick={() => setExpandedIndex(isExpanded ? -1 : index)}
                    className="p-6 rounded-2xl glass border hover:border-slate-300 dark:hover:border-slate-700 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        {/* Period tag for mobile */}
                        <div className="md:hidden mb-2 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/30 px-2 py-0.5 rounded-full border border-indigo-100 dark:border-indigo-900/40">
                          {item.period}
                        </div>
                        {/* Type badge */}
                        {item.type === 'education' && (
                          <div className="mb-2 inline-flex items-center gap-1 text-[10px] font-bold text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/30 px-2 py-0.5 rounded-md border border-violet-100 dark:border-violet-900/40 uppercase tracking-wider">
                            Education
                          </div>
                        )}
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white font-heading">
                          {item.role}
                        </h3>
                        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1">
                          {item.company}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">{item.location}</p>
                      </div>
                      <button className="text-slate-450 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors p-1">
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </button>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-350 mt-4 leading-relaxed font-light">
                      {item.summary}
                    </p>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden mt-4 pt-4 border-t border-slate-200/50 dark:border-slate-800/50"
                        >
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3 flex items-center gap-1.5 font-heading">
                            <Award className="w-4 h-4 text-violet-500" />
                            Key Achievements & Impact
                          </h4>
                          <ul className="space-y-2.5 mb-5">
                            {item.metrics.map((metric, mIdx) => (
                              <li key={mIdx} className="text-xs sm:text-sm text-slate-650 dark:text-slate-350 font-light flex items-start gap-2 leading-relaxed">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 shrink-0 mt-2" />
                                {metric}
                              </li>
                            ))}
                          </ul>

                          <div className="flex flex-wrap gap-1.5">
                            {item.skills.map((s) => (
                              <span key={s} className="px-2 py-0.5 text-[10px] sm:text-xs rounded-md bg-slate-150 dark:bg-slate-800 text-slate-600 dark:text-slate-350 border border-slate-200 dark:border-slate-700/40">
                                {s}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
