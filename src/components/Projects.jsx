import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, X, ArrowUpRight, CheckCircle2, AlertCircle, Cpu, BarChart3 } from 'lucide-react';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalTab, setModalTab] = useState('overview');

  const filters = ['All', 'Sustainability', 'Process Design', 'Capital Projects'];

  const projectsData = [
    {
      id: 1,
      title: 'Path2Zero Hydrogen Facility – Terneuzen',
      category: 'Sustainability',
      tagline: 'Core process engineering resource for Dow\'s landmark green hydrogen facility in Terneuzen, the Netherlands — one of Europe\'s most ambitious decarbonization projects.',
      problem: 'Dow\'s Terneuzen site is one of the largest petrochemical complexes in Europe. To meet its net-zero 2050 commitments and Path2Zero goals, the site required comprehensive engineering feasibility studies, detailed process design, and technical validation for a new large-scale green hydrogen production facility — a first-of-its-kind integration in the region.',
      solution: 'Served as the key core process engineering resource on the owner team. Collaborated on exploring all engineering details of the hydrogen facility: electrolysis system design, heat integration, P&ID development, engineering document review, and interface management across multiple contractor teams. Delivered engineering inputs under significant time pressure while maintaining exceptional quality.',
      results: [
        'Delivered comprehensive process engineering documentation for the Terneuzen Path2Zero Hydrogen facility design phase.',
        'Explored and validated all engineering details of the future hydrogen facility alongside the project team.',
        'Recognized by senior project management for outstanding technical capabilities and generating substantial project value.',
        'Demonstrated potential for business development through technical depth and stakeholder engagement across the project.',
        'Contributed positively to team culture and collaboration, described as "putting smiles on co-workers\' faces" under pressure.'
      ],
      metrics: { primary: 'Path2Zero', label: 'Dow Decarbonization' },
      tech: ['Hydrogen Engineering', 'Electrolysis Systems', 'P&ID', 'Heat Integration', 'Process Simulation', 'Sustainability'],
      visualColor: 'from-emerald-600 to-teal-650'
    },
    {
      id: 2,
      title: 'Dow Sustainability Capital Project',
      category: 'Capital Projects',
      tagline: 'Led process engineering deliverables as one of only two engineers in the owner team for a major Dow sustainability capital project.',
      problem: 'A critical Dow sustainability program required rigorous process engineering from the owner side, with a very lean team — only two process engineers assigned to cover the full process engineering scope. This demanded exceptional technical breadth, coordination with contractors, and the ability to deliver complex engineering outputs with minimal internal support.',
      solution: 'Provided full process engineering coverage across the project\'s scope as part of the owner\'s engineering team. Responsibilities included process design reviews, equipment specification verification, engineering contractor management, and technical document review. Also provided critical interpersonal support to team members, ensuring effective collaboration under pressure.',
      results: [
        'Successfully managed all process engineering deliverables with only two-person owner-side process engineering coverage.',
        'Demonstrated excellent analytical and technical skills across the full engineering scope of a complex capital project.',
        'Recognized by senior engineering leadership as capable of leading engineering teams for mid-to-large capital projects.',
        'Strengthened team cohesion by consistently going out of the way to help and support fellow team members.',
        'Senior lead process engineer explicitly stated: "I will want to work with her again."'
      ],
      metrics: { primary: '2-Person', label: 'Owner Engineering Team' },
      tech: ['Capital Project Execution', 'Process Engineering', 'Owner Team', 'Contractor Management', 'HAZOP', 'Equipment Design'],
      visualColor: 'from-indigo-600 to-violet-650'
    },
    {
      id: 3,
      title: 'Chemical Plant Process Optimization',
      category: 'Process Design',
      tagline: 'Process and operations engineering focused on continuous improvement, safety systems, and production optimization in a complex chemical manufacturing environment.',
      problem: 'Large-scale chemical plants in the Netherlands face ongoing challenges in production efficiency, energy consumption, and process safety. Optimizing distillation columns, heat exchangers, and reaction systems while maintaining rigorous safety standards requires deep process knowledge and systematic improvement methodologies.',
      solution: 'Applied process engineering expertise and IFP School training in thermodynamics and process simulation to identify and resolve operational bottlenecks. Contributed to HAZOP reviews, process safety management, and continuous improvement initiatives. Worked cross-functionally with operations, maintenance, and technical teams to implement process changes and optimize production throughput.',
      results: [
        'Applied advanced thermodynamics and process simulation knowledge to optimize plant operations and energy usage.',
        'Contributed to process safety improvements through systematic HAZOP facilitation and safety review participation.',
        'Built deep hands-on experience in chemical manufacturing operations, equipment reliability, and process troubleshooting.',
        'Developed strong cross-functional collaboration skills working across operations, maintenance, and engineering disciplines.',
        'Established the technical foundation for subsequent leadership roles in large capital projects at Dow.'
      ],
      metrics: { primary: 'Continuous', label: 'Process Improvement' },
      tech: ['Process Optimization', 'HAZOP', 'Distillation', 'Heat Integration', 'Plant Operations', 'Safety Systems'],
      visualColor: 'from-blue-600 to-indigo-650'
    }
  ];

  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 sm:py-28">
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
            Featured Projects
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
            A deep dive into engineering case studies — from green hydrogen facilities to large capital project execution at Dow.
          </motion.p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 sm:mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-300 relative cursor-pointer ${
                activeFilter === filter
                  ? 'text-white bg-indigo-650 dark:bg-indigo-500 shadow-sm'
                  : 'text-slate-600 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-900'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="group rounded-2xl glass border overflow-hidden flex flex-col h-full hover:shadow-lg transition-all duration-300"
              >
                {/* Header visual block */}
                <div className={`h-40 bg-gradient-to-r ${project.visualColor} p-6 flex flex-col justify-between text-white relative`}>
                  <span className="px-2.5 py-1 text-[10px] sm:text-xs font-semibold bg-white/20 backdrop-blur-md rounded-md uppercase tracking-wider self-start">
                    {project.category}
                  </span>
                  
                  {/* Big stats callout in card header */}
                  <div className="flex items-baseline gap-1.5 self-end">
                    <span className="text-3xl font-extrabold font-heading">{project.metrics.primary}</span>
                    <span className="text-xs font-medium text-white/80">{project.metrics.label}</span>
                  </div>
                </div>

                {/* Content body */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300 font-heading">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-550 dark:text-slate-400 font-light leading-relaxed mb-6">
                      {project.tagline}
                    </p>
                  </div>

                  <div>
                    {/* Tech keywords */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tech.slice(0, 3).map((t) => (
                        <span key={t} className="px-2 py-0.5 text-[10px] rounded bg-slate-100 dark:bg-slate-800 text-slate-650 dark:text-slate-350">
                          {t}
                        </span>
                      ))}
                      {project.tech.length > 3 && (
                        <span className="px-2 py-0.5 text-[10px] rounded bg-slate-100 dark:bg-slate-800 text-slate-450 dark:text-slate-500 font-semibold">
                          +{project.tech.length - 3} more
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => { setSelectedProject(project); setModalTab('overview'); }}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-900/50 transition-all duration-350 cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      View Case Study
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Deep Dive Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', stiffness: 280, damping: 25 }}
              className="relative w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-3xl glass border bg-white dark:bg-slate-950 shadow-2xl z-10 flex flex-col"
            >
              {/* Modal Header banner */}
              <div className={`p-6 sm:p-8 bg-gradient-to-r ${selectedProject.visualColor} text-white flex justify-between items-start sticky top-0 z-20`}>
                <div>
                  <span className="px-2 py-0.5 text-[10px] font-bold bg-white/25 rounded-md uppercase tracking-wider">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-xl sm:text-3xl font-extrabold mt-3 font-heading">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Content layout */}
              <div className="p-6 sm:p-8 flex-grow">
                {/* Tabs for Case Study Section */}
                <div className="flex border-b border-slate-200 dark:border-slate-800 mb-6 gap-4 overflow-x-auto">
                  {[
                    { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
                    { id: 'problem', label: 'The Challenge', icon: <AlertCircle className="w-4 h-4" /> },
                    { id: 'solution', label: 'The Approach', icon: <Cpu className="w-4 h-4" /> },
                    { id: 'metrics', label: 'Key Results', icon: <CheckCircle2 className="w-4 h-4" /> }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setModalTab(tab.id)}
                      className={`pb-3 text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors relative cursor-pointer shrink-0 ${
                        modalTab === tab.id
                          ? 'text-indigo-650 dark:text-indigo-400'
                          : 'text-slate-450 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-350'
                      }`}
                    >
                      {tab.icon}
                      {tab.label}
                      {modalTab === tab.id && (
                        <motion.span 
                          layoutId="activeModalTabLine"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-650 dark:bg-indigo-400 rounded-full"
                        />
                      )}
                    </button>
                  ))}
                </div>

                {/* Tab Content Display */}
                <div className="min-h-56 sm:min-h-64 text-slate-650 dark:text-slate-350 leading-relaxed font-light text-sm sm:text-base">
                  {modalTab === 'overview' && (
                    <div className="space-y-4">
                      <p>{selectedProject.tagline}</p>
                      <div className="grid grid-cols-2 gap-4 pt-4">
                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border">
                          <span className="block text-slate-450 dark:text-slate-500 text-xs uppercase font-semibold">Project Highlight</span>
                          <span className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 font-heading mt-1 block">
                            {selectedProject.metrics.primary}
                          </span>
                          <span className="text-xs text-slate-550 dark:text-slate-450 mt-1 block">{selectedProject.metrics.label}</span>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border">
                          <span className="block text-slate-450 dark:text-slate-500 text-xs uppercase font-semibold">Engineering Domain</span>
                          <span className="text-lg font-bold text-slate-900 dark:text-white font-heading mt-2 block">
                            {selectedProject.category === 'Sustainability' ? 'Green Hydrogen & Decarbonization' : selectedProject.category === 'Capital Projects' ? 'Capital Project Execution' : 'Process Design & Optimization'}
                          </span>
                        </div>
                      </div>
                      <div className="pt-4">
                        <span className="block text-xs uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500 mb-2">Engineering Disciplines</span>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedProject.tech.map((t) => (
                            <span key={t} className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-750 dark:text-slate-300 font-medium">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {modalTab === 'problem' && (
                    <div className="space-y-4">
                      <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-heading">Background & Engineering Challenges</h4>
                      <p>{selectedProject.problem}</p>
                      <div className="p-4 border-l-4 border-amber-500 bg-amber-500/5 rounded-r-xl mt-4">
                        <span className="font-semibold text-slate-900 dark:text-amber-300 text-sm block">Core Engineering Constraint</span>
                        <p className="text-xs sm:text-sm mt-1">Required maintaining operational continuity and safety compliance while delivering innovative engineering designs under strict project timelines and resource constraints.</p>
                      </div>
                    </div>
                  )}

                  {modalTab === 'solution' && (
                    <div className="space-y-4">
                      <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-heading">Engineering Approach & Execution</h4>
                      <p>{selectedProject.solution}</p>
                      <ul className="space-y-2.5 pt-2">
                        <li className="flex items-start gap-2.5 text-xs sm:text-sm font-light">
                          <span className="w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0 mt-2" />
                          Collaborated closely with contractor engineering teams to align process design requirements and verify deliverables.
                        </li>
                        <li className="flex items-start gap-2.5 text-xs sm:text-sm font-light">
                          <span className="w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0 mt-2" />
                          Applied systematic process simulation and thermodynamic modeling to validate design assumptions and optimize system performance.
                        </li>
                      </ul>
                    </div>
                  )}

                  {modalTab === 'metrics' && (
                    <div className="space-y-4">
                      <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-heading">Engineering Impact & Outcomes</h4>
                      <ul className="space-y-3.5">
                        {selectedProject.results.map((result, idx) => (
                          <li key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-indigo-50/20 dark:bg-indigo-950/10 border border-indigo-100/50 dark:border-indigo-900/30">
                            <CheckCircle2 className="w-5 h-5 text-indigo-650 dark:text-indigo-400 shrink-0 mt-0.5" />
                            <span className="text-slate-750 dark:text-slate-350 text-sm sm:text-base leading-relaxed">{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
