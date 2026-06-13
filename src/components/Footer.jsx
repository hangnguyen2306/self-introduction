import { Mail, ArrowUp } from 'lucide-react';

const Linkedin = (props) => (
  <svg
    xmlns="http://www.w3.org/2500/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="border-t border-slate-200/60 dark:border-slate-800/40 bg-white/30 dark:bg-slate-950/20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo & Tagline */}
          <div className="text-center md:text-left">
            <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 to-violet-400 bg-clip-text text-transparent font-heading">
              Hang Nguyen.
            </span>
            <p className="text-xs sm:text-sm text-slate-450 dark:text-slate-500 mt-1 font-light max-w-sm">
              Process Engineer Manager at Dow · Antwerp, Belgium · Driving sustainability & energy transition.
            </p>
          </div>

          {/* Socials & Top Scroll */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              <a
                href="https://www.linkedin.com/in/hang-nguyen-3b1161264/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:hang.nguyen.pm@gmail.com"
                className="p-2 rounded-lg text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                aria-label="Email address"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>

            <button
              onClick={handleScrollToTop}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-850 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 transition-all cursor-pointer shadow-xs"
              aria-label="Scroll to top of page"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Copyright notice */}
        <div className="mt-8 pt-8 border-t border-slate-200/40 dark:border-slate-800/30 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-450 dark:text-slate-500">
            &copy; {new Date().getFullYear()} Hang Nguyen. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-slate-450 dark:text-slate-500">
            <span>Built with React & TailwindCSS</span>
            <span className="opacity-40">&bull;</span>
            <span>Mobile-First Design</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
