import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Github, Linkedin, Mail, Code2, Sparkles, Database, Layers, ExternalLink } from 'lucide-react';
import porto from '../assets/porto.jpg';

const Home = () => {
  // Roles for Typewriter Effect
  const roles = [
    'Full Stack Developer',
    'Spring Boot & Microservices Specialist',
    'React & React Native Developer',
    'IT Undergraduate @ ITUM Moratuwa',
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 45 : 90;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(fullText.substring(0, displayText.length + 1));
        if (displayText === fullText) {
          setTimeout(() => setIsDeleting(true), 1600);
        }
      } else {
        setDisplayText(fullText.substring(0, displayText.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentRoleIndex]);

  // Featured projects preview
  const featuredTeasers = [
    {
      title: 'Wevili',
      subtitle: 'Plantation Management Platform (Spring Boot + Docker + CrewAI)',
      category: 'Full Stack',
      link: '/projects',
    },
    {
      title: 'AttendWatch',
      subtitle: 'Biometric Attendance Platform (Multi-tenant + DigitalOcean)',
      category: 'Full Stack',
      link: '/projects',
    },
    {
      title: 'Person Re-ID System',
      subtitle: 'Multi-Camera Person Tracking & Surveillance (YOLOv8 + PyTorch)',
      category: 'AI / CV',
      link: '/projects',
    },
    {
      title: 'Dalupotha Estate',
      subtitle: 'Tea Estate Logistics & Mobile App (React Native + Spring Boot)',
      category: 'Mobile & Web',
      link: '/projects',
    },
  ];

  return (
    <section className="section-padding min-h-screen flex flex-col justify-center relative overflow-hidden">
      {/* Ambient background decoration */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-blue-600/10 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute top-2/3 right-10 w-[350px] h-[350px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="container-width px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center pt-4 pb-12">
          
          {/* Hero Content Left Column */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-card border border-emerald-500/30 text-emerald-300 text-xs font-medium shadow-lg shadow-emerald-500/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span>Open for Internships & Collaborations</span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <p className="text-slate-400 font-mono text-sm tracking-wide">
                HELLO WORLD, I'M
              </p>
              <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
                Isuru Sajan
              </h1>
              <div className="min-h-[44px] sm:min-h-[52px] flex items-center justify-center lg:justify-start">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-bold gradient-text">
                  {displayText}
                </span>
                <span className="ml-1 text-2xl sm:text-3xl lg:text-4xl text-cyan-400 animate-pulse">
                  |
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Passionate software engineering undergraduate from the{' '}
              <span className="text-white font-medium">Institute of Technology, University of Moratuwa</span>. 
              I design and engineer performant, responsive web applications with modern tech stacks, 
              focusing on clean architecture and seamless user experiences.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                to="/projects"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-cyan-500/35 hover:-translate-y-0.5 transition-all duration-200"
                aria-label="View projects"
              >
                <span>View My Work</span>
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href="/assets/resume.pdf"
                download="Isuru_Sajan_Resume.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-xl glass-card text-slate-200 font-semibold hover:text-white hover:border-cyan-500/40 hover:-translate-y-0.5 transition-all duration-200"
                aria-label="Download resume"
              >
                <Download size={18} className="mr-2 text-cyan-400" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links & Micro Info */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4 border-t border-slate-800/80">
              <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold font-mono">
                Connect:
              </span>
              <div className="flex items-center space-x-3">
                <a
                  href="https://github.com/Isurusajan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 glass-card rounded-lg text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all duration-200 hover:scale-105"
                  aria-label="GitHub profile"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/isuru-sajan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 glass-card rounded-lg text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all duration-200 hover:scale-105"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin size={20} />
                </a>
                <Link
                  to="/contact"
                  className="p-2.5 glass-card rounded-lg text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all duration-200 hover:scale-105"
                  aria-label="Contact directly"
                >
                  <Mail size={20} />
                </Link>
              </div>
            </div>
          </div>

          {/* Hero Avatar Right Column */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative w-72 h-72 sm:w-88 sm:h-88">
              
              {/* Outer decorative gradient ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600 via-cyan-400 to-indigo-500 animate-spin-slow blur-[3px] opacity-75"></div>
              
              {/* Main Avatar wrapper */}
              <div className="absolute inset-1.5 rounded-full bg-[#070b14] overflow-hidden p-1 shadow-2xl">
                <img
                  src={porto}
                  alt="Isuru Sajan - Full Stack Developer"
                  className="w-full h-full object-cover rounded-full hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Floating tech badge 1: React */}
              <div className="absolute -top-3 -right-2 glass-card px-3 py-1.5 rounded-full flex items-center gap-2 border border-blue-500/40 shadow-lg shadow-blue-500/10 animate-float">
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-xs font-semibold text-slate-200">React.js</span>
              </div>

              {/* Floating tech badge 2: Spring Boot */}
              <div className="absolute -bottom-3 -left-3 glass-card px-3 py-1.5 rounded-full flex items-center gap-2 border border-emerald-500/40 shadow-lg shadow-emerald-500/10 animate-float-reverse">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-semibold text-slate-200">Spring Boot</span>
              </div>

              {/* Floating tech badge 3: Node & Mongo */}
              <div className="absolute top-1/2 -left-6 glass-card px-3 py-1.5 rounded-full flex items-center gap-2 border border-teal-500/40 shadow-lg shadow-teal-500/10 animate-float hidden sm:flex">
                <div className="w-2.5 h-2.5 rounded-full bg-teal-400" />
                <span className="text-xs font-semibold text-slate-200">Node / MERN</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {[
            { number: '9+', label: 'Projects Built', desc: 'Full Stack, AI & Mobile' },
            { number: '1+', label: 'Years Experience', desc: 'Hands-on Production Dev' },
            { number: '3+', label: 'Team Collaborations', desc: 'Agile, Docker & CI/CD' },
            { number: 'ITUM', label: 'Moratuwa Campus', desc: 'Information Technology' },
          ].map((stat, index) => (
            <div
              key={index}
              className="glass-card p-5 sm:p-6 rounded-2xl hover:border-cyan-500/40 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="text-2xl sm:text-4xl font-extrabold gradient-text mb-1">
                {stat.number}
              </div>
              <div className="text-white text-sm font-semibold mb-0.5">
                {stat.label}
              </div>
              <div className="text-slate-400 text-xs">
                {stat.desc}
              </div>
            </div>
          ))}
        </div>

        {/* Featured Projects Highlight Strip */}
        <div className="mt-16 glass-card p-6 sm:p-8 rounded-2xl border border-slate-800">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-slate-800/80 gap-4">
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest font-semibold">Featured Highlights</span>
              <h2 className="text-2xl font-bold text-white mt-1">Top Engineering Work</h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <span>Explore all projects</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-6">
            {featuredTeasers.map((p, idx) => (
              <Link
                key={idx}
                to={p.link}
                className="group p-4 rounded-xl bg-slate-950/50 border border-slate-800/60 hover:border-cyan-500/40 hover:bg-slate-900/60 transition-all duration-200"
              >
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span className="px-2 py-0.5 rounded bg-blue-500/10 text-cyan-400 font-mono font-medium">
                    {p.category}
                  </span>
                  <ExternalLink size={14} className="group-hover:text-cyan-400 transition-colors" />
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {p.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  {p.subtitle}
                </p>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Home;