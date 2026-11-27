import React, { useState, useMemo, useEffect } from 'react';
import { 
  ExternalLink, 
  Github, 
  Search, 
  Sparkles, 
  Code2, 
  Globe, 
  Server, 
  Shield, 
  Layers, 
  Smartphone,
  Camera,
  Images,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalGallery, setModalGallery] = useState(null);

  // Close gallery on Escape key, navigate with Arrow keys
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!modalGallery) return;
      if (e.key === 'Escape') setModalGallery(null);
      if (e.key === 'ArrowRight') {
        setModalGallery((prev) => ({
          ...prev,
          currentIndex: (prev.currentIndex + 1) % prev.images.length,
        }));
      }
      if (e.key === 'ArrowLeft') {
        setModalGallery((prev) => ({
          ...prev,
          currentIndex: (prev.currentIndex - 1 + prev.images.length) % prev.images.length,
        }));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalGallery]);

  const projects = [
    {
      id: 1,
      title: 'Wevili – Plantation Management Platform',
      description: 'A microservices-based full-stack platform digitizing plantation estate data, automated cost analysis, and daily muster workflows. Containerized with Docker with automated CI/CD deployments to DigitalOcean via GitHub Actions, integrating CrewAI for intelligent estate analytics.',
      image: '/assets/projects/wevili-manager.png',
      gallery: [
        { url: '/assets/projects/wevili-manager.png', caption: 'Manager Executive Dashboard & Crop Performance Analytics' },
        { url: '/assets/projects/wevili-field-officer.png', caption: 'Field Officer Center with Real-Time AI Weather & Yield Analytics' },
        { url: '/assets/projects/wevili-muster.png', caption: 'Daily Morning & Evening Muster Management (Labor & Tasks)' },
        { url: '/assets/projects/wevili-clerk.png', caption: 'Chief Clerk Operational Overview & Cost Analysis' },
        { url: '/assets/projects/wevili-login.png', caption: 'Secure Plantation Portal Authentication & Workspace Login' },
      ],
      fallbackIcon: 'Layers',
      technologies: ['React', 'Spring Boot', 'PostgreSQL', 'Docker', 'GitHub Actions', 'DigitalOcean', 'CrewAI', 'Microservices'],
      category: 'Full Stack',
      secondaryCategory: 'AI / Intelligent Systems',
      github: 'https://github.com/Isurusajan',
      demo: 'https://www.wevili.com',
      featured: true,
    },
    {
      id: 2,
      title: 'AttendWatch – Biometric Attendance SaaS',
      description: 'A multi-tenant attendance management platform integrating local web-based biometric fingerprint scanning. Features secured role-based dashboards, tenant data isolation, and automated Docker CI/CD deployments to DigitalOcean.',
      image: '/assets/projects/attendwatch-hardware.png',
      gallery: [
        { url: '/assets/projects/attendwatch-hardware.png', caption: 'Hardware Fingerprint Sensor & Real-time Live Matching' },
        { url: '/assets/projects/attendwatch-dashboard.png', caption: 'Executive Attendance Analytics & Overview Dashboard' },
        { url: '/assets/projects/attendwatch-calendar.png', caption: 'Interactive Shift & Attendance Monthly Calendar' },
        { url: '/assets/projects/attendwatch-enroll.png', caption: 'Biometric Enrollment & Live Scanner Verification' },
        { url: '/assets/projects/attendwatch-protocol.png', caption: 'Web-to-Device Custom Protocol Handler (fingerprint://)' },
      ],
      fallbackIcon: 'Shield',
      technologies: ['React', 'Spring Boot', 'PostgreSQL', 'Docker', 'GitHub Actions', 'DigitalOcean', 'Biometrics', 'Multi-tenant'],
      category: 'Full Stack',
      secondaryCategory: null,
      github: 'https://github.com/Isurusajan',
      demo: 'https://www.attendwatch.com',
      featured: true,
    },
    {
      id: 3,
      title: 'Dalupotha – Tea Estate Management & Logistics',
      description: 'A comprehensive tea estate operations platform featuring an offline-first React Native mobile app for field data collection with Infobip push notifications, paired with a manager web portal for live logistics monitoring, automated financial payouts, and inventory control.',
      image: '/assets/projects/dalupotha-gateway.png',
      gallery: [
        { url: '/assets/projects/dalupotha-gateway.png', caption: 'Factory Digital Gateway & Scale Terminal Integration' },
        { url: '/assets/projects/dalupotha-agent-app.png', caption: 'Transport Agent Offline-First Mobile App (Live Leaf Weighing & GPS Sync)' },
        { url: '/assets/projects/dalupotha-approvals.png', caption: 'Web Manager Portal: Financial Advances, Inventory & Leaf Approvals' },
        { url: '/assets/projects/dalupotha-farmer-app.png', caption: 'Smallholder / Farmer Mobile Financial Overview (Yield & Advance Ledger)' },
        { url: '/assets/projects/dalupotha-supplier-login.png', caption: 'Secure Smallholder Supplier Mobile Authentication Portal' },
      ],
      fallbackIcon: 'Smartphone',
      technologies: ['Java Spring Boot', 'React.js', 'React Native', 'Supabase', 'PostgreSQL', 'Docker', 'Infobip'],
      category: 'Full Stack',
      secondaryCategory: 'Mobile',
      github: 'https://github.com/Isurusajan',
      demo: 'http://188.166.231.80',
      featured: true,
    },
    {
      id: 4,
      title: 'Multi-Camera Person Re-Identification (Re-ID) System',
      description: 'An end-to-end computer vision pipeline solving cross-camera identity tracking across CCTV networks in real time (25+ FPS on CPU). Integrates YOLOv8 and ByteTrack with MobileNetV3 appearance embeddings and torso/legs color histograms, featuring an automated forensic dossier with multi-angle snapshots and transition logging.',
      image: '/assets/projects/person-reid.png',
      gallery: [
        { url: '/assets/projects/reid-dual-cam.png', caption: 'Dual-Camera Real-Time Re-ID Tracking Pipeline (25+ FPS on CPU)' },
        { url: '/assets/projects/reid-forensic-dossier.png', caption: 'Automated Forensic Dossier & Cross-Camera Transition Logging' },
        { url: '/assets/projects/reid-events-log.png', caption: 'Live Event Log, Re-ID Match Confidence & Timestamped Tracking' },
        { url: '/assets/projects/reid-registry.png', caption: 'Person Identity Registry & Global ID Re-Identification Mapping' },
        { url: '/assets/projects/reid-tuning-feed.png', caption: 'Streamlit Control Panel & Appearance Matching Parameter Tuning' },
      ],
      fallbackIcon: 'Camera',
      technologies: ['Python', 'PyTorch', 'YOLOv8', 'OpenCV', 'MobileNetV3', 'ByteTrack', 'Streamlit'],
      category: 'AI / Intelligent Systems',
      secondaryCategory: 'Full Stack',
      github: 'https://github.com/isurusajan/multi-camera-person-reid',
      demo: 'https://multi-camera-person-reid-f43czf5ksklhutz8kzezrw.streamlit.app/',
      featured: true,
    },
    {
      id: 5,
      title: 'Mian_Taste – Smart Restaurant Management System',
      description: 'A comprehensive full-stack restaurant platform built with the MERN stack for Grand Minato Restaurant. Features real-time order tracking, QR code table ordering, table reservations, kitchen display system, inventory tracking, and an analytics dashboard with Socket.io integration.',
      image: '/assets/projects/miantaste.png',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Recharts', 'Tailwind CSS', 'AWS'],
      category: 'Full Stack',
      secondaryCategory: null,
      github: 'https://github.com/Shashmi07/Mian_Taste.git',
      demo: 'http://mian-taste-restaurant.s3-website-us-east-1.amazonaws.com/',
      featured: true,
    },
    {
      id: 6,
      title: 'AI Study Buddy',
      description: 'An intelligent learning platform powered by Google Gemini AI that transforms study materials into interactive quizzes and competitive learning sessions. Features real-time multiplayer battles, smart content generation, and personalized performance analytics.',
      image: '/assets/projects/studybuddy.png',
      technologies: ['React', 'Node.js', 'MongoDB', 'Google Gemini API', 'Socket.IO', 'Tailwind CSS', 'AWS Amplify', 'Cloudinary'],
      category: 'AI / Intelligent Systems',
      secondaryCategory: 'Full Stack',
      github: 'https://github.com/Isurusajan/Ai-Study-Buddy.git',
      demo: 'https://main.d1dg86wxbzr6zt.amplifyapp.com',
      featured: true,
    },
    {
      id: 7,
      title: 'Theater Seat Booking System',
      description: 'A full-stack cinema seat reservation platform built with React, Spring Boot, and MongoDB. Enables movie browsing, showtime selection, interactive real-time seat reservation, and simulated Stripe checkout processing.',
      image: '/assets/projects/seat booking.png',
      technologies: ['React', 'Spring Boot', 'Java', 'MongoDB', 'Stripe', 'Tailwind CSS'],
      category: 'Full Stack',
      secondaryCategory: null,
      github: 'https://github.com/Isurusajan/Theater-Seat-Booking-System.git',
      demo: null,
      featured: false,
    },
    {
      id: 8,
      title: 'Conference Management System (ITUM)',
      description: 'A web-based conference management system streamlining organization and administration of academic symposiums. Supports participant registration, session scheduling, QR code attendance check-in, and automated reporting.',
      image: '/assets/projects/conference management.png',
      technologies: ['HTML5', 'JavaScript', 'CSS3', 'PHP', 'MySQL'],
      category: 'Frontend',
      secondaryCategory: null,
      github: 'https://github.com/Isurusajan/Conference-management-itum-website',
      demo: null,
      featured: false,
    },
    {
      id: 9,
      title: 'AI Image Generator',
      description: 'A full-stack generative AI application allowing users to synthesize high-resolution imagery from natural language prompts. Integrates Replicate API models with a MERN stack backend and responsive gallery interface.',
      image: '/assets/projects/image generator.png',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Replicate API', 'Tailwind CSS'],
      category: 'AI / Intelligent Systems',
      secondaryCategory: 'Full Stack',
      github: 'https://github.com/Isurusajan/Image-generator.git',
      demo: null,
      featured: false,
    },
  ];

  const categories = ['All', 'Full Stack', 'AI / Intelligent Systems', 'Mobile', 'Frontend'];

  // Filter & Search logic
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        activeFilter === 'All' ||
        project.category === activeFilter ||
        project.secondaryCategory === activeFilter;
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
                  <div 
                    onClick={() => {
                      if (project.gallery && project.gallery.length > 0) {
                        setModalGallery({
                          title: project.title,
                          images: project.gallery,
                          currentIndex: 0,
                        });
                      }
                    }}
                    className={`relative overflow-hidden aspect-video bg-gradient-to-br from-slate-950 via-[#0a1224] to-slate-950 flex items-center justify-center ${
                      project.gallery ? 'cursor-pointer' : ''
                    }`}
                  >
                    {/* Stylized Fallback Cover */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center select-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950/60 to-slate-950">
                      <div className="w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-cyan-400 mb-2 shadow-lg shadow-blue-500/10 group-hover:scale-110 transition-transform duration-300">
                        {project.fallbackIcon === 'Shield' ? (
                          <Shield size={26} />
                        ) : project.fallbackIcon === 'Smartphone' ? (
                          <Smartphone size={26} />
                        ) : project.fallbackIcon === 'Camera' ? (
                          <Camera size={26} />
                        ) : (
                          <Layers size={26} />
                        )}
                      </div>
                      <span className="text-xs font-mono font-medium text-slate-400 max-w-[200px] truncate">
                        {project.title.split('–')[0]}
                      </span>
                    </div>

                    {project.image && (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 relative z-10"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent z-10 pointer-events-none" />
                    
                    {/* Category pill */}
                    <div className="absolute top-3 left-3 z-20">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-slate-950/80 backdrop-blur-md text-cyan-300 border border-slate-700/60 shadow">
                        {project.category}
                      </span>
                    </div>

                    {/* Featured star */}
                    {project.featured && (
                      <div className="absolute top-3 right-3 z-20">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 backdrop-blur-md flex items-center gap-1">
                          <Sparkles size={11} /> Featured
                        </span>
                      </div>
                    )}

                    {/* Gallery Badge */}
                    {project.gallery && project.gallery.length > 0 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setModalGallery({
                            title: project.title,
                            images: project.gallery,
                            currentIndex: 0,
                          });
                        }}
                        className="absolute bottom-3 right-3 z-20 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-slate-950/90 backdrop-blur-md text-cyan-300 border border-cyan-500/40 shadow-lg flex items-center gap-1.5 hover:bg-cyan-500/20 hover:text-white transition-all cursor-pointer"
                        title="Click to view all screenshots"
                      >
                        <Images size={13} className="text-cyan-400" />
                        <span>{project.gallery.length} Screenshots</span>
                      </button>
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

      {/* Screenshot Lightbox Modal */}
      {modalGallery && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6 animate-fadeInUp"
          onClick={() => setModalGallery(null)}
        >
          {/* Top Bar */}
          <div 
            className="flex items-center justify-between max-w-6xl w-full mx-auto pb-4 border-b border-slate-800/80 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <span className="gradient-text">{modalGallery.title}</span>
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Screenshot {modalGallery.currentIndex + 1} of {modalGallery.images.length} • {modalGallery.images[modalGallery.currentIndex].caption}
              </p>
            </div>
            
            <button
              onClick={() => setModalGallery(null)}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </div>

          {/* Main Image Stage with Next/Prev Controls */}
          <div 
            className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Prev button */}
            <button
              onClick={() => {
                setModalGallery((prev) => ({
                  ...prev,
                  currentIndex: (prev.currentIndex - 1 + prev.images.length) % prev.images.length,
                }));
              }}
              className="absolute left-2 sm:left-4 z-20 p-3 rounded-full bg-slate-950/80 hover:bg-blue-600/80 border border-slate-800 text-white shadow-xl transition-all"
              aria-label="Previous screenshot"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Main Current Screenshot */}
            <div className="max-h-[68vh] max-w-full flex items-center justify-center">
              <img
                src={modalGallery.images[modalGallery.currentIndex].url}
                alt={modalGallery.images[modalGallery.currentIndex].caption}
                className="max-h-[68vh] max-w-full object-contain rounded-xl shadow-2xl border border-slate-800/60"
              />
            </div>

            {/* Next button */}
            <button
              onClick={() => {
                setModalGallery((prev) => ({
                  ...prev,
                  currentIndex: (prev.currentIndex + 1) % prev.images.length,
                }));
              }}
              className="absolute right-2 sm:right-4 z-20 p-3 rounded-full bg-slate-950/80 hover:bg-blue-600/80 border border-slate-800 text-white shadow-xl transition-all"
              aria-label="Next screenshot"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Bottom Thumbnail Strip */}
          <div 
            className="max-w-4xl w-full mx-auto flex items-center justify-center gap-3 overflow-x-auto py-2 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            {modalGallery.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setModalGallery((prev) => ({ ...prev, currentIndex: idx }))}
                className={`relative rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 w-20 sm:w-24 aspect-video ${
                  modalGallery.currentIndex === idx
                    ? 'border-cyan-400 scale-105 shadow-md shadow-cyan-500/25'
                    : 'border-slate-800 opacity-50 hover:opacity-100'
                }`}
              >
                <img
                  src={img.url}
                  alt={img.caption}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;