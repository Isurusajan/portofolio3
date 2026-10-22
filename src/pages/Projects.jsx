import React, { useState, useMemo } from 'react';
import { ExternalLink, Github, Search, Sparkles, Code2, Globe } from 'lucide-react';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const projects = [
    {
      id: 1,
      title: 'Mian_Taste - Smart Restaurant Management System',
      description: 'A comprehensive full-stack restaurant platform built with the MERN stack for Grand Minato Restaurant. Features real-time order tracking, QR code table ordering, table reservations, kitchen display system, inventory tracking, and an analytics dashboard with Socket.io integration.',
      image: '/assets/projects/miantaste.png',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Recharts', 'Tailwind CSS', 'AWS'],
      category: 'Full Stack',
      github: 'https://github.com/Shashmi07/Mian_Taste.git',
      demo: 'http://mian-taste-restaurant.s3-website-us-east-1.amazonaws.com/',
      featured: true,
    },
    {
      id: 2,
      title: 'AI Study Buddy',
      description: 'An intelligent learning platform powered by Google Gemini AI that transforms study materials into interactive quizzes and competitive learning sessions. Features real-time multiplayer battles, smart content generation, and personalized performance analytics.',
      image: '/assets/projects/studybuddy.png',
      technologies: ['React', 'Node.js', 'MongoDB', 'Google Gemini API', 'Socket.IO', 'Tailwind CSS', 'AWS Amplify', 'Cloudinary'],
      category: 'AI / Intelligent Systems',
      github: 'https://github.com/Isurusajan/Ai-Study-Buddy.git',
      demo: 'https://main.d1dg86wxbzr6zt.amplifyapp.com',
      featured: true,
    },
    {
      id: 3,
      title: 'Theater Seat Booking System',
      description: 'A full-stack cinema seat reservation platform built with React, Spring Boot, and MongoDB. Enables movie browsing, showtime selection, interactive real-time seat reservation, and simulated Stripe checkout processing.',
      image: '/assets/projects/seat booking.png',
      technologies: ['React', 'Spring Boot', 'Java', 'MongoDB', 'Stripe', 'Tailwind CSS'],
      category: 'Full Stack',
      github: 'https://github.com/Isurusajan/Theater-Seat-Booking-System.git',
      demo: null, // Cleanly marked as repository/in-progress
      featured: true,
    },
    {
      id: 4,
      title: 'Conference Management System (ITUM)',
      description: 'A web-based conference management system streamlining organization and administration of academic symposiums. Supports participant registration, session scheduling, QR code attendance check-in, and automated reporting.',
      image: '/assets/projects/conference management.png',
      technologies: ['HTML5', 'JavaScript', 'CSS3', 'PHP', 'MySQL'],
      category: 'Frontend',
      github: 'https://github.com/Isurusajan/Conference-management-itum-website',
      demo: null,
      featured: false,
    },
    {
      id: 5,
      title: 'AI Image Generator',
      description: 'A full-stack generative AI application allowing users to synthesize high-resolution imagery from natural language prompts. Integrates Replicate API models with a MERN stack backend and responsive gallery interface.',
      image: '/assets/projects/image generator.png',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Replicate API', 'Tailwind CSS'],
      category: 'AI / Intelligent Systems',
      github: 'https://github.com/Isurusajan/Image-generator.git',
      demo: null,
      featured: true,
    },
  ];

  const categories = ['All', 'Full Stack', 'AI / Intelligent Systems', 'Frontend'];

  // Filter & Search logic
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        activeFilter === 'All' || project.category === activeFilter;
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [projects, activeFilter, searchQuery]);

  return (
    <section className="section-padding min-h-screen relative">
      {/* Background ambient glow */}
      <div className="absolute top-20 right-1/4 w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="container-width px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-blue-500/30 text-cyan-300 text-xs font-mono font-medium">
            <Sparkles size={13} className="text-cyan-400" />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Featured <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            A curated collection of web applications, AI integrations, and full-stack systems built with passion and precision.
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="glass-card p-4 sm:p-5 rounded-2xl mb-12 border border-slate-800 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, tech (e.g. React)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500/50 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-slate-300"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 w-full md:w-auto">
              {categories.map((cat) => {
                const isActive = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 border border-blue-500'
                        : 'text-slate-400 hover:text-white bg-slate-950/50 hover:bg-slate-800/60 border border-slate-800/80'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-800/60 px-1">
            <span>
              Showing <strong className="text-slate-300">{filteredProjects.length}</strong> of {projects.length} projects
            </span>
            {searchQuery && (
              <span>Filter applied: &quot;{searchQuery}&quot;</span>
            )}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="glass-card p-12 text-center rounded-2xl border border-slate-800 space-y-4">
            <p className="text-slate-400 text-base">No projects found matching your query.</p>
            <button
              onClick={() => {
                setActiveFilter('All');
                setSearchQuery('');
              }}
              className="px-5 py-2 rounded-xl bg-blue-600/30 border border-blue-500/40 text-cyan-300 text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="glass-card rounded-2xl overflow-hidden card-hover group flex flex-col justify-between"
              >
                <div>
                  {/* Image container */}
                  <div className="relative overflow-hidden aspect-video bg-slate-950">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        // fallback if local image has whitespace/missing
                        e.target.style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                    
                    {/* Category pill */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-slate-950/80 backdrop-blur-md text-cyan-300 border border-slate-700/60 shadow">
                        {project.category}
                      </span>
                    </div>

                    {/* Featured star */}
                    {project.featured && (
                      <div className="absolute top-3 right-3">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 backdrop-blur-md flex items-center gap-1">
                          <Sparkles size={11} /> Featured
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tech stack badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-950/60 text-slate-300 border border-slate-800/80 hover:border-slate-700 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card footer action buttons */}
                <div className="p-6 pt-0 mt-2 border-t border-slate-800/60 flex items-center justify-between gap-3 pt-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950/70 hover:bg-slate-800/80 border border-slate-800 text-xs font-semibold text-slate-200 hover:text-white transition-all duration-200"
                    aria-label={`View ${project.title} GitHub repo`}
                  >
                    <Github size={15} />
                    <span>Source Code</span>
                  </a>

                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-xs font-semibold shadow-md shadow-blue-500/20 transition-all duration-200"
                      aria-label={`View ${project.title} live demo`}
                    >
                      <Globe size={15} />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <span className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-950/40 border border-slate-800/60 text-slate-500 text-xs font-medium cursor-not-allowed">
                      <span>Demo In Prep</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;