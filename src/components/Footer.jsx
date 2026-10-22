import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050811]/90 backdrop-blur-xl text-white pt-16 pb-12 border-t border-slate-800/80">
      <div className="container-width px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800/60">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="inline-block text-2xl font-bold tracking-tight">
              <span className="gradient-text">Isuru Sajan</span>
            </Link>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Full Stack Developer & IT Undergraduate at Institute of Technology, University of Moratuwa. 
              Passionate about engineering scalable web applications and clean digital experiences.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://github.com/Isurusajan"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 glass-card rounded-lg text-slate-300 hover:text-blue-400 hover:border-blue-500/40 transition-all duration-200"
                aria-label="GitHub Profile"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/isuru-sajan/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 glass-card rounded-lg text-slate-300 hover:text-blue-400 hover:border-blue-500/40 transition-all duration-200"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="mailto:isurusajan9@gmail.com"
                className="p-2.5 glass-card rounded-lg text-slate-300 hover:text-blue-400 hover:border-blue-500/40 transition-all duration-200"
                aria-label="Send Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-200 tracking-wider uppercase">Navigation</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-400 transition-colors">About & Skills</Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-blue-400 transition-colors">Featured Projects</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-400 transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Status & Back to Top */}
          <div className="space-y-4 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-semibold text-slate-200 tracking-wider uppercase mb-2">Status</h4>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>Open for Internships</span>
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-blue-400 transition-colors w-fit pt-4"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {currentYear} Isuru Sajan. Built with React & Tailwind CSS.</p>
          <p className="flex items-center gap-1">
            Engineered with <Heart size={13} className="text-red-400 fill-red-400/20" /> in Sri Lanka
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;