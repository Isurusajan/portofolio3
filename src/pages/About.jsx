import React from 'react';
import { 
  Code2, 
  Database, 
  Globe, 
  Layers, 
  GraduationCap, 
  CheckCircle2, 
  Sparkles, 
  Terminal, 
  Cpu, 
  Workflow 
} from 'lucide-react';

const About = () => {
  const skillCategories = [
    {
      category: 'Frontend Engineering',
      icon: Globe,
      color: 'from-blue-500/20 to-cyan-500/10 text-cyan-400 border-cyan-500/30',
      technologies: ['React.js', 'React Native', 'Tailwind CSS', 'JavaScript (ES6+)', 'TypeScript', 'HTML5 / CSS3', 'Vite'],
    },
    {
      category: 'Backend & APIs',
      icon: Database,
      color: 'from-emerald-500/20 to-teal-500/10 text-emerald-400 border-emerald-500/30',
      technologies: ['Java', 'Spring Boot', 'Node.js', 'Express.js', 'Python', 'RESTful APIs', 'Microservices', 'Socket.io'],
    },
    {
      category: 'Databases & Cloud',
      icon: Layers,
      color: 'from-purple-500/20 to-indigo-500/10 text-purple-400 border-purple-500/30',
      technologies: ['PostgreSQL', 'MongoDB', 'Supabase', 'MySQL', 'DigitalOcean', 'AWS (S3 / Amplify)', 'Docker'],
    },
    {
      category: 'DevOps & AI Tools',
      icon: Terminal,
      color: 'from-amber-500/20 to-orange-500/10 text-amber-400 border-amber-500/30',
      technologies: ['Git & GitHub Actions', 'Docker CI/CD', 'PyTorch & YOLOv8', 'OpenCV', 'Postman', 'Streamlit', 'CrewAI'],
    },
  ];

  const highlights = [
    {
      title: 'Quick Adaptability',
      description: 'Quickly grasp new frameworks, libraries, and design patterns to solve real business challenges.',
    },
    {
      title: 'Full Stack Perspective',
      description: 'Comfortable working across the entire stack, from responsive UI design to database schemas.',
    },
    {
      title: 'Team-First Mindset',
      description: 'Experienced in collaborative student projects using Git branches, code reviews, and Agile sprints.',
    },
    {
      title: 'Code Quality Focus',
      description: 'Committed to writing readable, maintainable, modular, and self-documenting code.',
    },
  ];

  return (
    <section className="section-padding min-h-screen relative">
      {/* Background ambient light */}
      <div className="absolute top-40 left-10 w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="container-width px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-blue-500/30 text-cyan-300 text-xs font-mono font-medium">
            <Sparkles size={13} className="text-cyan-400" />
            <span>BACKGROUND & COMPETENCIES</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            About <span className="gradient-text">Me</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            A driven developer crafting digital products with modern web technologies and clean architecture.
          </p>
        </div>

        {/* Story & Education Grid */}
        <div className="grid lg:grid-cols-12 gap-8 mb-16 items-start">
          
          {/* Personal Journey */}
          <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-6">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800/80">
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-cyan-400">
                <Workflow size={22} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Engineering Journey</h2>
                <p className="text-xs text-slate-400 font-mono">From Curiosity to Real-World Code</p>
              </div>
            </div>

            <div className="text-slate-300 text-sm sm:text-base leading-relaxed space-y-4">
              <p>
                My passion for software engineering started with curiosity about how the systems and digital tools 
                we use every day function behind the scenes. Over the course of my academic journey, I transitioned 
                from theoretical concepts to building end-to-end full-stack applications.
              </p>
              <p>
                I thrive in the intersection of <strong className="text-white">interactive frontend engineering</strong> and 
                <strong className="text-white"> scalable backend microservices</strong>. Whether it’s integrating real-time 
                WebSockets for live order management, working with Gemini AI APIs, or implementing payment flows, 
                I enjoy engineering solutions that solve practical problems.
              </p>
              <p>
                As I prepare to take on my <strong className="text-cyan-400">Software Engineering Internship</strong>, 
                I am eager to contribute fresh energy, strong foundational skills, and a dedication to continuous growth.
              </p>
            </div>
          </div>

          {/* Education Card */}
          <div className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-6">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800/80">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
                <GraduationCap size={22} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Education</h2>
                <p className="text-xs text-slate-400 font-mono">Academic Foundation</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-blue-500/10 text-cyan-400 font-medium">
                    Higher National Diploma / NDT
                  </span>
                  <span className="text-xs text-slate-500 font-mono">Undergraduate</span>
                </div>
                <h3 className="text-base font-bold text-white leading-snug">
                  Institute of Technology, University of Moratuwa (ITUM)
                </h3>
                <p className="text-xs text-slate-300">
                  Specialization: <strong>Information Technology</strong>
                </p>
                <div className="pt-2 text-xs text-slate-400 border-t border-slate-800/60">
                  <span className="font-semibold text-slate-300">Core Coursework:</span> Data Structures & Algorithms, Object-Oriented Programming (Java), Web Development, Database Management (DBMS), Systems Analysis & Design.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Skills Section */}
        <div className="mb-16">
          <div className="text-center mb-10 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Technical <span className="gradient-text">Skills & Technologies</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">Languages, frameworks, and developer tools in my tech stack</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((group, idx) => {
              const Icon = group.icon;
              return (
                <div
                  key={idx}
                  className="glass-card p-6 rounded-2xl card-hover border border-slate-800 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-5">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${group.color} border`}>
                        <Icon size={20} />
                      </div>
                      <h3 className="text-base font-bold text-white">{group.category}</h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.technologies.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-slate-950/70 text-slate-300 border border-slate-800 hover:border-cyan-500/40 hover:text-white transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* What I Bring to the Table */}
        <div className="glass-card p-6 sm:p-10 rounded-2xl border border-slate-800">
          <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
            <h2 className="text-2xl font-bold text-white">What I Bring to the Team</h2>
            <p className="text-xs sm:text-sm text-slate-400">Core strengths I bring as a software engineering candidate</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <div key={index} className="p-4 rounded-xl bg-slate-950/50 border border-slate-800/70 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 size={18} />
                  <h4 className="text-sm font-bold text-white">{item.title}</h4>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;

