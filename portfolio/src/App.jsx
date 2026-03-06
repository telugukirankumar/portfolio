import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Cloud, 
  Server, 
  GitBranch, 
  Code, 
  Cpu, 
  Mail, 
  Github, 
  Linkedin, 
  ExternalLink,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';

// ✅ FIX 1: Removed unused `Database` import (was causing lint warning)

// --- Mock Data ---

const skills = [
  { category: "Cloud Providers", items: ["AWS (EC2, S3, RDS, VPC)", "Azure (Basics)"], icon: <Cloud className="w-6 h-6 text-cyan-400" /> },
  { category: "Containerization & Orchestration", items: ["Docker", "Docker Compose", "Kubernetes (Familiar)"], icon: <Server className="w-6 h-6 text-cyan-400" /> },
  { category: "CI/CD & Version Control", items: ["Git", "GitHub Actions", "Jenkins", "GitLab CI"], icon: <GitBranch className="w-6 h-6 text-cyan-400" /> },
  { category: "Infrastructure as Code (IaC)", items: ["Terraform", "Ansible (Basics)"], icon: <Terminal className="w-6 h-6 text-cyan-400" /> },
  { category: "Operating Systems & Scripting", items: ["Linux (Ubuntu, CentOS)", "Bash Scripting", "Python"], icon: <Code className="w-6 h-6 text-cyan-400" /> },
  { category: "Monitoring & Logging", items: ["Prometheus", "Grafana", "CloudWatch"], icon: <Cpu className="w-6 h-6 text-cyan-400" /> },
];

const projects = [
  {
    title: "Automated CI/CD Pipeline",
    description: "Designed and implemented a continuous integration and deployment pipeline using Jenkins and GitHub Webhooks. Automated the testing and containerization of a Node.js application, pushing artifacts to Docker Hub and deploying to an AWS EC2 instance.",
    tech: ["Jenkins", "Docker", "AWS EC2", "Node.js", "Bash"],
    githubLink: "https://github.com/https://telugukirankumar",   // ✅ FIX 3: Replace with your real GitHub link
    liveLink: "#"
  },
  {
    title: "Scalable AWS Infrastructure via Terraform",
    description: "Provisioned a highly available 3-tier web architecture on AWS using Terraform. Included VPC creation, public/private subnets, Auto Scaling Groups, and Application Load Balancers to ensure zero-downtime deployments.",
    tech: ["Terraform", "AWS VPC", "AWS ALB", "EC2"],
    githubLink: "https://github.com/YOUR_USERNAME/YOUR_REPO",   // ✅ FIX 3: Replace with your real GitHub link
    liveLink: "#"
  },
  {
    title: "Microservices Containerization",
    description: "Migrated a legacy monolithic application into a microservices architecture. Wrote Dockerfiles for Python and React services, and orchestrated local development environments using Docker Compose.",
    tech: ["Docker", "Docker Compose", "Python", "Nginx"],
    githubLink: "https://github.com/YOUR_USERNAME/YOUR_REPO",   // ✅ FIX 3: Replace with your real GitHub link
    liveLink: "#"
  }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-cyan-500 selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/90 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="text-xl font-bold text-white flex items-center gap-2">
            <Terminal className="w-6 h-6 text-cyan-500" />
            <span>DevOps<span className="text-cyan-500">Fresher</span></span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
            {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="hover:text-cyan-400 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-slate-300 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 border-t border-slate-800 shadow-xl py-4 flex flex-col items-center gap-4">
            {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-slate-300 hover:text-cyan-400 transition-colors w-full py-2"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-900/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-900/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="container mx-auto px-6 md:px-12 z-10">
          <div className="max-w-3xl">
            <p className="text-cyan-500 font-mono mb-4 flex items-center gap-2">
              <span className="text-slate-500">&gt;</span> Hello World, I am
            </p>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
              Telugu Kiran Kumar.
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-400 mb-8">
              I build scalable infrastructure.
            </h2>
            <p className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed max-w-2xl">
              I'm an aspiring DevOps Engineer passionate about automation, cloud architecture, and building robust CI/CD pipelines. Transforming manual processes into seamless, efficient workflows.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => scrollToSection('projects')}
                className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-3 rounded-md font-medium transition-all shadow-lg shadow-cyan-900/50 flex items-center gap-2"
              >
                View My Work
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="border border-slate-700 hover:border-cyan-500 hover:text-cyan-400 px-8 py-3 rounded-md font-medium transition-all"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <button onClick={() => scrollToSection('about')} className="text-slate-500 hover:text-cyan-400">
            <ChevronDown className="w-8 h-8" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-cyan-500 font-mono text-xl">01.</span> About Me
              </h2>
              <div className="space-y-4 text-slate-400 leading-relaxed text-lg">
                <p>
                  My journey into tech started with a fascination for Linux operating systems and shell scripting. I quickly realized that writing code is only half the battle; delivering it reliably and at scale is where the real magic happens.
                </p>
                <p>
                  As a recent graduate, I've dedicated my time to bridging the gap between development and operations. I love turning complex architectural requirements into declarative code using tools like Terraform and Docker.
                </p>
                <p>
                  When I'm not writing bash scripts or debugging pipeline failures, you can find me exploring new open-source CNCF projects, configuring my home lab, or reading up on the latest cloud security practices.
                </p>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center relative">
              <div className="w-72 h-72 md:w-80 md:h-80 relative group">
                {/* Decorative border */}
                <div className="absolute inset-0 border-2 border-cyan-500 translate-x-4 translate-y-4 rounded-lg transition-transform group-hover:translate-x-2 group-hover:translate-y-2"></div>
                {/* 
                  ✅ FIX 2: Place your image file inside the `public/` folder of your React project.
                  For CRA: /public/IMG-20250508-WA0000.jpg
                  For Vite: /public/IMG-20250508-WA0000.jpg
                  Then reference it as just the filename (no path prefix needed).
                */}
                <div className="absolute inset-0 bg-slate-800 rounded-lg overflow-hidden flex items-center justify-center border border-slate-700">
                  <img 
                    src="/IMG-20250508-WA0000.jpg" 
                    alt="Telugu Kiran Kumar" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    onError={(e) => {
                      e.target.onerror = null; 
                      e.target.src = "https://ui-avatars.com/api/?name=Telugu+Kiran+Kumar&size=400&background=1e293b&color=06b6d4";
                    }}
                  />
                  <div className="absolute inset-0 bg-cyan-900/20 mix-blend-overlay pointer-events-none"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 flex items-center gap-3">
            <span className="text-cyan-500 font-mono text-xl">02.</span> Tech Arsenal
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skillset, index) => (
              <div key={index} className="bg-slate-900/80 border border-slate-800 p-6 rounded-xl hover:border-cyan-500/50 transition-colors group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-slate-950 rounded-lg group-hover:bg-cyan-950/30 transition-colors">
                    {skillset.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white">{skillset.category}</h3>
                </div>
                <ul className="space-y-2">
                  {skillset.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-slate-400">
                      <span className="text-cyan-500 text-sm">▹</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 flex items-center gap-3">
            <span className="text-cyan-500 font-mono text-xl">03.</span> Featured Projects
          </h2>
          
          <div className="space-y-16">
            {projects.map((project, index) => (
              <div key={index} className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 items-center`}>
                
                {/* Project Image Placeholder */}
                <div className="w-full lg:w-3/5 h-64 md:h-80 bg-slate-800 rounded-xl border border-slate-700 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-slate-900/80 flex flex-col items-center justify-center p-8 text-center group-hover:bg-slate-900/60 transition-colors">
                      <Code className="w-16 h-16 text-slate-600 mb-4" />
                      <p className="text-slate-500 font-mono text-sm">Architecture Diagram / Terminal Output Placeholder</p>
                  </div>
                </div>

                {/* Project Details */}
                <div className={`w-full lg:w-2/5 flex flex-col ${index % 2 !== 0 ? 'lg:items-start' : 'lg:items-end text-left lg:text-right'}`}>
                  <p className="text-cyan-400 font-mono text-sm mb-2">Featured Project</p>
                  <h3 className="text-2xl font-bold text-white mb-4 hover:text-cyan-400 transition-colors cursor-pointer">
                    {project.title}
                  </h3>
                  <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 text-slate-300 shadow-xl mb-6 relative z-10 w-full">
                    <p>{project.description}</p>
                  </div>
                  <ul className={`flex flex-wrap gap-3 font-mono text-sm text-slate-400 mb-6 ${index % 2 !== 0 ? 'justify-start' : 'justify-start lg:justify-end'}`}>
                    {project.tech.map((tech, i) => (
                      <li key={i} className="bg-slate-900 px-3 py-1 rounded-full border border-slate-700">{tech}</li>
                    ))}
                  </ul>
                  {/* ✅ FIX 3: Separated githubLink and liveLink for correct icon usage */}
                  <div className="flex gap-4">
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
                      <Github className="w-6 h-6" />
                    </a>
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
                      <ExternalLink className="w-6 h-6" />
                    </a>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32">
        <div className="container mx-auto px-6 md:px-12 text-center max-w-2xl">
          <p className="text-cyan-500 font-mono mb-4">04. What's Next?</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Get In Touch</h2>
          <p className="text-slate-400 text-lg mb-10 leading-relaxed">
            I'm currently looking for junior or entry-level DevOps Engineer roles. Whether you have a position available, a question, or just want to talk about infrastructure, my inbox is always open.
          </p>
          {/* ✅ FIX 4: Replace with your real email address */}
          <a 
            href="mailto:telugukiran@example.com"
            className="inline-block border border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 px-8 py-4 rounded-md font-mono text-sm transition-all"
          >
            Say Hello
          </a>
        </div>
      </section>

      {/* Footer */}
      {/* ✅ FIX 5: Replace # with your real GitHub and LinkedIn profile URLs */}
      <footer className="py-8 text-center text-slate-500 font-mono text-sm border-t border-slate-800">
        <div className="flex justify-center gap-6 mb-4">
          <a href="https://github.com/YOUR_USERNAME" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href="https://linkedin.com/in/YOUR_PROFILE" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="mailto:telugukiran@example.com" className="hover:text-cyan-400 transition-colors">
            <Mail className="w-5 h-5" />
          </a>
        </div>
        <p>Built with React & Tailwind CSS</p>
        <p className="mt-2 text-xs">Designed for a DevOps Fresher</p>
      </footer>

    </div>
  );
}
