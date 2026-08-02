import { Github, Linkedin, Mail, Cloud, ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        <div className="flex flex-col items-center md:items-start">
          <a href="#home" className="flex items-center gap-2 mb-4 group">
            <div className="p-2 bg-blue-600 rounded-lg text-white group-hover:bg-orange-500 transition-colors">
              <Cloud className="w-5 h-5" />
            </div>
            <span className="font-bold text-xl text-slate-900 dark:text-white tracking-tight">Vivian<span className="text-blue-600 dark:text-orange-400">.</span></span>
          </a>
          <p className="text-slate-500 dark:text-slate-400 text-sm text-center md:text-left max-w-xs">
            Building secure, scalable, and reliable cloud solutions with AWS.
          </p>
        </div>

        <div className="flex gap-4">
          <a href="https://github.com/viviancheruiyot260-sys" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-50 dark:bg-slate-900 rounded-full text-slate-600 dark:text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:text-blue-400 dark:hover:bg-blue-900/30 transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href="https://www.linkedin.com/in/vivian-cheruiyot" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-50 dark:bg-slate-900 rounded-full text-slate-600 dark:text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:text-blue-400 dark:hover:bg-blue-900/30 transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="mailto:viviancheruiyot260@gmail.com" className="p-3 bg-slate-50 dark:bg-slate-900 rounded-full text-slate-600 dark:text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:text-blue-400 dark:hover:bg-blue-900/30 transition-colors">
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          &copy; {new Date().getFullYear()} Vivian Cheruiyot. All rights reserved.
        </p>
        <button 
          onClick={scrollToTop}
          className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          Back to top <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}
