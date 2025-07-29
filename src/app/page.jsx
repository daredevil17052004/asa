// 'use client';

// import { useState, useEffect, useRef } from 'react';
// import Image from 'next/image';
// import { 
//   Github, 
//   Linkedin, 
//   Mail, 
//   Code, 
//   Server, 
//   Users, 
//   ChevronDown, 
//   ExternalLink, 
//   MapPin, 
//   Calendar, 
//   GraduationCap,
//   Award,
//   Briefcase,
//   Download,
//   Phone,
//   Globe
// } from 'lucide-react';

// export default function Portfolio() {
//   const [activeSection, setActiveSection] = useState('home');
//   const [isLoaded, setIsLoaded] = useState(false);
//   const [scrollY, setScrollY] = useState(0);
//   const observerRef = useRef();

//   useEffect(() => {
//     setIsLoaded(true);
    
//     // Parallax scroll effect
//     const handleScroll = () => setScrollY(window.scrollY);
//     window.addEventListener('scroll', handleScroll);
    
//     // Intersection Observer for active section
//     observerRef.current = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setActiveSection(entry.target.id);
//           }
//         });
//       },
//       { threshold: 0.5 }
//     );

//     document.querySelectorAll('section[id]').forEach((section) => {
//       observerRef.current.observe(section);
//     });

//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//       if (observerRef.current) {
//         observerRef.current.disconnect();
//       }
//     };
//   }, []);

//   const scrollToSection = (sectionId) => {
//     const element = document.getElementById(sectionId);
//     element?.scrollIntoView({ behavior: 'smooth' });
//   };

//   const skills = [
//     { 
//       category: 'DevOps & Cloud',
//       items: [
//         { name: 'AWS/Azure/GCP', level: 85, icon: '☁️' },
//         { name: 'Docker & Kubernetes', level: 90, icon: '🐳' },
//         { name: 'CI/CD Pipelines', level: 88, icon: '⚡' },
//         { name: 'Terraform/Ansible', level: 82, icon: '🔧' },
//       ]
//     },
//     {
//       category: 'Programming',
//       items: [
//         { name: 'Python', level: 85, icon: '🐍' },
//         { name: 'JavaScript/Node.js', level: 80, icon: '📦' },
//         { name: 'Go/Rust', level: 70, icon: '⚙️' },
//         { name: 'Shell Scripting', level: 90, icon: '💻' },
//       ]
//     },
//     {
//       category: 'Frontend',
//       items: [
//         { name: 'React/Next.js', level: 85, icon: '⚛️' },
//         { name: 'TypeScript', level: 78, icon: '📘' },
//         { name: 'Tailwind CSS', level: 90, icon: '🎨' },
//         { name: 'Vue.js', level: 70, icon: '💚' },
//       ]
//     },
//     {
//       category: 'Developer Relations',
//       items: [
//         { name: 'Technical Writing', level: 92, icon: '📝' },
//         { name: 'Community Building', level: 88, icon: '🤝' },
//         { name: 'Public Speaking', level: 80, icon: '🎤' },
//         { name: 'Content Creation', level: 85, icon: '📹' },
//       ]
//     }
//   ];

//   const projects = [
//     {
//       title: "Multi-Cloud Infrastructure Automation",
//       description: "Built a comprehensive infrastructure-as-code solution supporting AWS, Azure, and GCP with automated disaster recovery and cost optimization.",
//       tech: ["Terraform", "AWS", "Azure", "GitHub Actions", "Prometheus"],
//       link: "https://github.com/username/multi-cloud-iac",
//       image: "/api/placeholder/400/250",
//       featured: true
//     },
//     {
//       title: "Developer Community Platform",
//       description: "Created a full-stack platform for developer communities with real-time chat, event management, and resource sharing capabilities.",
//       tech: ["Next.js", "Node.js", "Socket.io", "PostgreSQL", "Redis"],
//       link: "https://github.com/username/dev-community",
//       image: "/api/placeholder/400/250",
//       featured: true
//     },
//     {
//       title: "Kubernetes Monitoring Stack",
//       description: "Deployed comprehensive observability solution with custom dashboards, alerting, and distributed tracing for microservices.",
//       tech: ["Kubernetes", "Prometheus", "Grafana", "Jaeger", "Helm"],
//       link: "https://github.com/username/k8s-monitoring",
//       image: "/api/placeholder/400/250",
//       featured: false
//     },
//     {
//       title: "API Gateway with Rate Limiting",
//       description: "Developed a high-performance API gateway with intelligent rate limiting, caching, and API analytics dashboard.",
//       tech: ["Go", "Redis", "Docker", "Nginx", "React"],
//       link: "https://github.com/username/api-gateway",
//       image: "/api/placeholder/400/250",
//       featured: false
//     },
//     {
//       title: "Automated Testing Pipeline",
//       description: "Implemented comprehensive testing automation with unit, integration, and e2e testing across multiple environments.",
//       tech: ["Jest", "Cypress", "GitHub Actions", "Docker", "SonarQube"],
//       link: "https://github.com/username/test-automation",
//       image: "/api/placeholder/400/250",
//       featured: false
//     },
//     {
//       title: "Developer Documentation Hub",
//       description: "Built an interactive documentation platform with code examples, API playground, and community contributions.",
//       tech: ["Docusaurus", "MDX", "Algolia", "Vercel", "TypeScript"],
//       link: "https://github.com/username/docs-hub",
//       image: "/api/placeholder/400/250",
//       featured: false
//     }
//   ];

//   const experiences = [
//     {
//       role: "DevOps Engineering Intern",
//       company: "TechCorp Solutions",
//       duration: "Jun 2024 - Present",
//       location: "Remote",
//       description: [
//         "Implemented CI/CD pipelines reducing deployment time by 60%",
//         "Automated infrastructure provisioning using Terraform and Ansible",
//         "Optimized cloud costs by 35% through resource monitoring and rightsizing",
//         "Led migration of legacy applications to containerized environments"
//       ],
//       tech: ["AWS", "Docker", "Kubernetes", "Terraform", "Jenkins"]
//     },
//     {
//       role: "Developer Relations Volunteer",
//       company: "Open Source India",
//       duration: "Jan 2024 - Present",
//       location: "Hybrid",
//       description: [
//         "Created technical content reaching 10K+ developers monthly",
//         "Organized and spoke at 5+ developer meetups and conferences",
//         "Built developer onboarding resources and sample applications",
//         "Managed community of 500+ active developers across platforms"
//       ],
//       tech: ["Technical Writing", "Community Management", "Public Speaking"]
//     },
//     {
//       role: "Full Stack Developer Intern",
//       company: "StartupXYZ",
//       duration: "May 2023 - Aug 2023",
//       location: "Jaipur, Rajasthan",
//       description: [
//         "Developed responsive web applications using React and Node.js",
//         "Integrated third-party APIs and payment gateways",
//         "Implemented real-time features using WebSocket connections",
//         "Collaborated with design team to ensure pixel-perfect UI implementation"
//       ],
//       tech: ["React", "Node.js", "MongoDB", "Socket.io", "Stripe API"]
//     }
//   ];

//   const achievements = [
//     {
//       title: "AWS Certified Solutions Architect",
//       organization: "Amazon Web Services",
//       date: "2024",
//       icon: "🏆"
//     },
//     {
//       title: "Winner - National DevOps Hackathon",
//       organization: "DevOps India",
//       date: "2024",
//       icon: "🥇"
//     },
//     {
//       title: "Google Cloud Professional DevOps Engineer",
//       organization: "Google Cloud",
//       date: "2023",
//       icon: "☁️"
//     },
//     {
//       title: "Best Technical Content Creator",
//       organization: "Dev Community Awards",
//       date: "2023",
//       icon: "✍️"
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-x-hidden">
//       {/* Animated Background Elements */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div 
//           className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
//           style={{ transform: `translateY(${scrollY * 0.1}px)` }}
//         ></div>
//         <div 
//           className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
//           style={{ transform: `translateY(${scrollY * -0.1}px)` }}
//         ></div>
//         <div 
//           className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"
//           style={{ transform: `translate(-50%, -50%) translateY(${scrollY * 0.05}px)` }}
//         ></div>
//       </div>

//       {/* Navigation */}
//       <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${isLoaded ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
//         <div className="backdrop-blur-md bg-white/5 border-b border-white/10">
//           <div className="max-w-7xl mx-auto px-6 py-4">
//             <div className="flex justify-between items-center">
//               <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
//                 &lt;DevOps/&gt;
//               </div>
//               <div className="hidden md:flex space-x-8">
//                 {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((item) => (
//                   <button
//                     key={item}
//                     onClick={() => scrollToSection(item)}
//                     className={`capitalize transition-all duration-300 hover:text-cyan-300 relative ${
//                       activeSection === item ? 'text-cyan-300' : 'text-white/80'
//                     }`}
//                   >
//                     {item}
//                     {activeSection === item && (
//                       <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full"></div>
//                     )}
//                   </button>
//                 ))}
//               </div>
//               <div className="md:hidden">
//                 <button className="text-white/80 hover:text-white">
//                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                   </svg>
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
//         <div className={`text-center transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
//           <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-3xl p-12 mx-4 shadow-2xl max-w-4xl">
//             <div className="w-40 h-40 mx-auto mb-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 p-1 animate-pulse">
//               <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-6xl">
//                 👨‍💻
//               </div>
//             </div>
            
//             <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
//               DevOps Engineer
//             </h1>
            
//             <p className="text-xl md:text-2xl text-gray-300 mb-4">
//               Final Year BTech Student at JECRC University
//             </p>
            
//             <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
//               Passionate about cloud infrastructure, automation, and developer relations. 
//               Building scalable solutions and fostering developer communities.
//             </p>

//             <div className="flex flex-wrap justify-center gap-4 mb-8">
//               <div className="flex items-center gap-2 backdrop-blur-md bg-white/10 px-4 py-2 rounded-full border border-white/20">
//                 <MapPin className="w-4 h-4 text-cyan-400" />
//                 <span className="text-sm">Jaipur, Rajasthan</span>
//               </div>
//               <div className="flex items-center gap-2 backdrop-blur-md bg-white/10 px-4 py-2 rounded-full border border-white/20">
//                 <GraduationCap className="w-4 h-4 text-purple-400" />
//                 <span className="text-sm">BTech 3rd Year</span>
//               </div>
//               <div className="flex items-center gap-2 backdrop-blur-md bg-white/10 px-4 py-2 rounded-full border border-white/20">
//                 <Briefcase className="w-4 h-4 text-pink-400" />
//                 <span className="text-sm">DevOps & DevRel</span>
//               </div>
//             </div>
            
//             <div className="flex justify-center space-x-6 mb-8">
//               <a href="https://github.com" className="p-3 backdrop-blur-md bg-white/10 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110">
//                 <Github className="w-6 h-6" />
//               </a>
//               <a href="https://linkedin.com" className="p-3 backdrop-blur-md bg-white/10 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110">
//                 <Linkedin className="w-6 h-6" />
//               </a>
//               <a href="mailto:contact@example.com" className="p-3 backdrop-blur-md bg-white/10 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110">
//                 <Mail className="w-6 h-6" />
//               </a>
//               <a href="https://website.com" className="p-3 backdrop-blur-md bg-white/10 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110">
//                 <Globe className="w-6 h-6" />
//               </a>
//             </div>

//             <div className="flex flex-col sm:flex-row justify-center gap-4">
//               <button 
//                 onClick={() => scrollToSection('projects')}
//                 className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full font-semibold hover:from-cyan-400 hover:to-purple-400 transition-all duration-300 hover:scale-105 hover:shadow-lg"
//               >
//                 View My Work
//               </button>
//               <button className="px-8 py-4 backdrop-blur-md bg-white/10 border border-white/20 rounded-full font-semibold hover:bg-white/20 transition-all duration-300 hover:scale-105 flex items-center gap-2">
//                 <Download className="w-5 h-5" />
//                 Download Resume
//               </button>
//             </div>
//           </div>
//         </div>
        
//         <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
//           <ChevronDown className="w-8 h-8 text-white/60" />
//         </div>
//       </section>

//       {/* About Section */}
//       <section id="about" className="py-20 px-6">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
//             About Me
//           </h2>
          
//           <div className="grid md:grid-cols-2 gap-12 items-center">
//             <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-8">
//               <h3 className="text-2xl font-bold mb-6 text-cyan-300">My Journey</h3>
//               <p className="text-gray-300 leading-relaxed mb-6">
//                 Currently pursuing my Bachelor's in Technology at JECRC University, I'm passionate about bridging the gap between development and operations. My journey in DevOps started with a curiosity about automation and has evolved into a deep understanding of cloud infrastructure and developer advocacy.
//               </p>
//               <p className="text-gray-300 leading-relaxed">
//                 As a Developer Relations enthusiast, I love creating content, speaking at events, and helping fellow developers navigate the complex world of modern software deployment and infrastructure management.
//               </p>
              
//               <div className="mt-8 grid grid-cols-2 gap-4">
//                 <div className="text-center p-4 backdrop-blur-md bg-white/10 rounded-xl border border-white/10">
//                   <div className="text-2xl font-bold text-cyan-400">50+</div>
//                   <div className="text-sm text-gray-400">Projects Completed</div>
//                 </div>
//                 <div className="text-center p-4 backdrop-blur-md bg-white/10 rounded-xl border border-white/10">
//                   <div className="text-2xl font-bold text-purple-400">10K+</div>
//                   <div className="text-sm text-gray-400">Developers Reached</div>
//                 </div>
//               </div>
//             </div>
            
//             <div className="space-y-6">
//               <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-6">
//                 <div className="flex items-center gap-4 mb-4">
//                   <div className="p-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg">
//                     <Server className="w-6 h-6" />
//                   </div>
//                   <div>
//                     <h4 className="text-xl font-semibold">DevOps Expertise</h4>
//                     <p className="text-gray-400">Infrastructure automation & cloud architecture</p>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-6">
//                 <div className="flex items-center gap-4 mb-4">
//                   <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
//                     <Users className="w-6 h-6" />
//                   </div>
//                   <div>
//                     <h4 className="text-xl font-semibold">Developer Relations</h4>
//                     <p className="text-gray-400">Community building & technical content creation</p>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-6">
//                 <div className="flex items-center gap-4 mb-4">
//                   <div className="p-3 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg">
//                     <Code className="w-6 h-6" />
//                   </div>
//                   <div>
//                     <h4 className="text-xl font-semibold">Full Stack Development</h4>
//                     <p className="text-gray-400">Modern web technologies & frameworks</p>
//                   </div>
//                 </div>
//               </div>

//               {/* Achievements */}
//               <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-6">
//                 <h4 className="text-xl font-semibold mb-4 flex items-center gap-2">
//                   <Award className="w-5 h-5 text-yellow-400" />
//                   Recent Achievements
//                 </h4>
//                 <div className="space-y-3">
//                   {achievements.slice(0, 2).map((achievement, index) => (
//                     <div key={index} className="flex items-center gap-3 p-3 backdrop-blur-md bg-white/5 rounded-lg border border-white/10">
//                       <span className="text-2xl">{achievement.icon}</span>
//                       <div>
//                         <div className="font-medium text-sm">{achievement.title}</div>
//                         <div className="text-xs text-gray-400">{achievement.organization} • {achievement.date}</div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Skills Section */}
//       <section id="skills" className="py-20 px-6">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
//             Skills & Technologies
//           </h2>
          
//           <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
//             {skills.map((skillCategory, categoryIndex) => (
//               <div key={categoryIndex} className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300">
//                 <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent">
//                   {skillCategory.category}
//                 </h3>
//                 <div className="space-y-6">
//                   {skillCategory.items.map((skill, skillIndex) => (
//                     <div key={skillIndex} className="group">
//                       <div className="flex justify-between items-center mb-2">
//                         <div className="flex items-center gap-3">
//                           <span className="text-2xl">{skill.icon}</span>
//                           <span className="font-medium">{skill.name}</span>
//                         </div>
//                         <span className="text-sm text-gray-400">{skill.level}%</span>
//                       </div>
//                       <div className="w-full bg-gray-700/50 rounded-full h-2 overflow-hidden">
//                         <div 
//                           className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full transition-all duration-1000 ease-out group-hover:from-cyan-300 group-hover:to-purple-400"
//                           style={{ width: `${skill.level}%` }}
//                         ></div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Projects Section */}
//       <section id="projects" className="py-20 px-6">
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
//             Featured Projects
//           </h2>
          
//           {/* Featured Projects */}
//           <div className="grid md:grid-cols-2 gap-8 mb-12">
//             {projects.filter(project => project.featured).map((project, index) => (
//               <div key={index} className="group backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300 hover:scale-105">
//                 <div className="aspect-video bg-gradient-to-br from-cyan-500/20 to-purple-500/20 relative overflow-hidden">
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
//                   <div className="absolute bottom-4 left-4 right-4">
//                     <h3 className="text-xl font-bold mb-2">{project.title}</h3>
//                     <div className="flex flex-wrap gap-2">
//                       {project.tech.slice(0, 3).map((tech, techIndex) => (
//                         <span key={techIndex} className="px-2 py-1 bg-black/50 rounded-full text-xs backdrop-blur-sm">
//                           {tech}
//                         </span>
//                       ))}
//                       {project.tech.length > 3 && (
//                         <span className="px-2 py-1 bg-black/50 rounded-full text-xs backdrop-blur-sm">
//                           +{project.tech.length - 3} more
//                         </span>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//                 <div className="p-6">
//                   <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
//                   <div className="flex justify-between items-center">
//                     <div className="flex flex-wrap gap-2">
//                       {project.tech.map((tech, techIndex) => (
//                         <span key={techIndex} className="px-3 py-1 bg-white/10 rounded-full text-xs border border-white/20">
//                           {tech}
//                         </span>
//                       ))}
//                     </div>
//                     <a 
//                       href={project.link} 
//                       className="p-2 backdrop-blur-md bg-white/10 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110"
//                       target="_blank"
//                       rel="noopener noreferrer"
//                     >
//                       <ExternalLink className="w-5 h-5" />
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Other Projects Grid */}
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {projects.filter(project => !project.featured).map((project, index) => (
//               <div key={index} className="group backdrop-blur-lg bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105">
//                 <div className="flex justify-between items-start mb-4">
//                   <h3 className="text-lg font-bold group-hover:text-cyan-300 transition-colors">{project.title}</h3>
//                   <a 
//                     href={project.link} 
//                     className="p-2 backdrop-blur-md bg-white/10 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                   >
//                     <ExternalLink className="w-4 h-4" />
//                   </a>
//                 </div>
//                 <p className="text-gray-300 text-sm mb-4 leading-relaxed">{project.description}</p>
//                 <div className="flex flex-wrap gap-2">
//                   {project.tech.slice(0, 3).map((tech, techIndex) => (
//                     <span key={techIndex} className="px-2 py-1 bg-white/10 rounded-full text-xs border border-white/20">
//                       {tech}
//                     </span>
//                   ))}
//                   {project.tech.length > 3 && (
//                     <span className="px-2 py-1 bg-white/10 rounded-full text-xs border border-white/20">
//                       +{project.tech.length - 3}
//                     </span>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="text-center mt-12">
//             <a 
//               href="https://github.com/username" 
//               className="inline-flex items-center gap-2 px-8 py-4 backdrop-blur-md bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300 hover:scale-105"
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               <Github className="w-5 h-5" />
//               View All Projects on GitHub
//             </a>
//           </div>
//         </div>
//       </section>

// </div>
//   )
// }

'use client';

import { useState, useEffect, useRef } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Code, 
  Server, 
  Users, 
  ChevronDown, 
  ExternalLink, 
  MapPin, 
  Calendar, 
  GraduationCap,
  Award,
  Briefcase,
  Download,
  Phone,
  Globe,
  Send,
  CheckCircle
} from 'lucide-react';
import ExperienceSection from '@/components/Experience';
import Footer from '@/components/Footer';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const observerRef = useRef();

  useEffect(() => {
    setIsLoaded(true);
    
    // Parallax scroll effect
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    
    // Intersection Observer for active section
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observerRef.current.observe(section);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const skills = [
    { 
      category: 'DevOps & Cloud',
      items: [
        { name: 'AWS/Azure/GCP', level: 85, icon: '☁️' },
        { name: 'Docker & Kubernetes', level: 90, icon: '🐳' },
        { name: 'CI/CD Pipelines', level: 88, icon: '⚡' },
        { name: 'Terraform/Ansible', level: 82, icon: '🔧' },
      ]
    },
    {
      category: 'Programming',
      items: [
        { name: 'Python', level: 85, icon: '🐍' },
        { name: 'JavaScript/Node.js', level: 80, icon: '📦' },
        { name: 'Go/Rust', level: 70, icon: '⚙️' },
        { name: 'Shell Scripting', level: 90, icon: '💻' },
      ]
    },
    {
      category: 'Frontend',
      items: [
        { name: 'React/Next.js', level: 85, icon: '⚛️' },
        { name: 'TypeScript', level: 78, icon: '📘' },
        { name: 'Tailwind CSS', level: 90, icon: '🎨' },
        { name: 'Vue.js', level: 70, icon: '💚' },
      ]
    },
    {
      category: 'Developer Relations',
      items: [
        { name: 'Technical Writing', level: 92, icon: '📝' },
        { name: 'Community Building', level: 88, icon: '🤝' },
        { name: 'Public Speaking', level: 80, icon: '🎤' },
        { name: 'Content Creation', level: 85, icon: '📹' },
      ]
    }
  ];

  const projects = [
    {
      title: "Multi-Cloud Infrastructure Automation",
      description: "Built a comprehensive infrastructure-as-code solution supporting AWS, Azure, and GCP with automated disaster recovery and cost optimization.",
      tech: ["Terraform", "AWS", "Azure", "GitHub Actions", "Prometheus"],
      link: "https://github.com/username/multi-cloud-iac",
      featured: true
    },
    {
      title: "Developer Community Platform",
      description: "Created a full-stack platform for developer communities with real-time chat, event management, and resource sharing capabilities.",
      tech: ["Next.js", "Node.js", "Socket.io", "PostgreSQL", "Redis"],
      link: "https://github.com/username/dev-community",
      featured: true
    },
    {
      title: "Kubernetes Monitoring Stack",
      description: "Deployed comprehensive observability solution with custom dashboards, alerting, and distributed tracing for microservices.",
      tech: ["Kubernetes", "Prometheus", "Grafana", "Jaeger", "Helm"],
      link: "https://github.com/username/k8s-monitoring",
      featured: false
    },
    {
      title: "API Gateway with Rate Limiting",
      description: "Developed a high-performance API gateway with intelligent rate limiting, caching, and API analytics dashboard.",
      tech: ["Go", "Redis", "Docker", "Nginx", "React"],
      link: "https://github.com/username/api-gateway",
      featured: false
    },
    {
      title: "Automated Testing Pipeline",
      description: "Implemented comprehensive testing automation with unit, integration, and e2e testing across multiple environments.",
      tech: ["Jest", "Cypress", "GitHub Actions", "Docker", "SonarQube"],
      link: "https://github.com/username/test-automation",
      featured: false
    },
    {
      title: "Developer Documentation Hub",
      description: "Built an interactive documentation platform with code examples, API playground, and community contributions.",
      tech: ["Docusaurus", "MDX", "Algolia", "Vercel", "TypeScript"],
      link: "https://github.com/username/docs-hub",
      featured: false
    }
  ];

  const experiences = [
    {
      role: "DevOps Engineering Intern",
      company: "TechCorp Solutions",
      duration: "Jun 2024 - Present",
      location: "Remote",
      description: [
        "Implemented CI/CD pipelines reducing deployment time by 60%",
        "Automated infrastructure provisioning using Terraform and Ansible",
        "Optimized cloud costs by 35% through resource monitoring and rightsizing",
        "Led migration of legacy applications to containerized environments"
      ],
      tech: ["AWS", "Docker", "Kubernetes", "Terraform", "Jenkins"]
    },
    {
      role: "Developer Relations Volunteer",
      company: "Open Source India",
      duration: "Jan 2024 - Present",
      location: "Hybrid",
      description: [
        "Created technical content reaching 10K+ developers monthly",
        "Organized and spoke at 5+ developer meetups and conferences",
        "Built developer onboarding resources and sample applications",
        "Managed community of 500+ active developers across platforms"
      ],
      tech: ["Technical Writing", "Community Management", "Public Speaking"]
    },
    {
      role: "Full Stack Developer Intern",
      company: "StartupXYZ",
      duration: "May 2023 - Aug 2023",
      location: "Jaipur, Rajasthan",
      description: [
        "Developed responsive web applications using React and Node.js",
        "Integrated third-party APIs and payment gateways",
        "Implemented real-time features using WebSocket connections",
        "Collaborated with design team to ensure pixel-perfect UI implementation"
      ],
      tech: ["React", "Node.js", "MongoDB", "Socket.io", "Stripe API"]
    }
  ];

  const achievements = [
    {
      title: "AWS Certified Solutions Architect",
      organization: "Amazon Web Services",
      date: "2024",
      icon: "🏆"
    },
    {
      title: "Winner - National DevOps Hackathon",
      organization: "DevOps India",
      date: "2024",
      icon: "🥇"
    },
    {
      title: "Google Cloud Professional DevOps Engineer",
      organization: "Google Cloud",
      date: "2023",
      icon: "☁️"
    },
    {
      title: "Best Technical Content Creator",
      organization: "Dev Community Awards",
      date: "2023",
      icon: "✍️"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-emerald-900 to-slate-900 text-white overflow-x-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        ></div>
        <div 
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
          style={{ transform: `translateY(${scrollY * -0.1}px)` }}
        ></div>
        <div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-teal-400 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"
          style={{ transform: `translate(-50%, -50%) translateY(${scrollY * 0.05}px)` }}
        ></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${isLoaded ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
        <div className="backdrop-blur-md bg-white/5 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex justify-between items-center">
              <div className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
                &lt;DevOps/&gt;
              </div>
              <div className="hidden md:flex space-x-8">
                {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`capitalize transition-all duration-300 hover:text-emerald-300 relative ${
                      activeSection === item ? 'text-emerald-300' : 'text-white/80'
                    }`}
                  >
                    {item}
                    {activeSection === item && (
                      <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-400 to-blue-400 rounded-full"></div>
                    )}
                  </button>
                ))}
              </div>
              <div className="md:hidden">
                <button className="text-white/80 hover:text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
        <div className={`text-center transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-3xl p-12 mx-4 shadow-2xl max-w-4xl">
            <div className="w-40 h-40 mx-auto mb-8 rounded-full bg-gradient-to-r from-emerald-400 to-blue-500 p-1 animate-pulse">
              <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-6xl">
                👨‍💻
              </div>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-emerald-400 via-blue-400 to-teal-400 bg-clip-text text-transparent animate-pulse">
              DevOps Engineer
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-4">
              Final Year BTech Student at JECRC University
            </p>
            
            <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
              Passionate about cloud infrastructure, automation, and developer relations. 
              Building scalable solutions and fostering developer communities.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <div className="flex items-center gap-2 backdrop-blur-md bg-white/10 px-4 py-2 rounded-full border border-white/20">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span className="text-sm">Jaipur, Rajasthan</span>
              </div>
              <div className="flex items-center gap-2 backdrop-blur-md bg-white/10 px-4 py-2 rounded-full border border-white/20">
                <GraduationCap className="w-4 h-4 text-blue-400" />
                <span className="text-sm">BTech 3rd Year</span>
              </div>
              <div className="flex items-center gap-2 backdrop-blur-md bg-white/10 px-4 py-2 rounded-full border border-white/20">
                <Briefcase className="w-4 h-4 text-teal-400" />
                <span className="text-sm">DevOps & DevRel</span>
              </div>
            </div>
            
            <div className="flex justify-center space-x-6 mb-8">
              <a href="https://github.com" className="p-3 backdrop-blur-md bg-white/10 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://linkedin.com" className="p-3 backdrop-blur-md bg-white/10 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="mailto:contact@example.com" className="p-3 backdrop-blur-md bg-white/10 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110">
                <Mail className="w-6 h-6" />
              </a>
              <a href="https://website.com" className="p-3 backdrop-blur-md bg-white/10 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110">
                <Globe className="w-6 h-6" />
              </a>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                onClick={() => scrollToSection('projects')}
                className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full font-semibold hover:from-emerald-400 hover:to-blue-400 transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                View My Work
              </button>
              <button className="px-8 py-4 backdrop-blur-md bg-white/10 border border-white/20 rounded-full font-semibold hover:bg-white/20 transition-all duration-300 hover:scale-105 flex items-center gap-2">
                <Download className="w-5 h-5" />
                Download Resume
              </button>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/60" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
            About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-emerald-300">My Journey</h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                Currently pursuing my Bachelor's in Technology at JECRC University, I'm passionate about bridging the gap between development and operations. My journey in DevOps started with a curiosity about automation and has evolved into a deep understanding of cloud infrastructure and developer advocacy.
              </p>
              <p className="text-gray-300 leading-relaxed">
                As a Developer Relations enthusiast, I love creating content, speaking at events, and helping fellow developers navigate the complex world of modern software deployment and infrastructure management.
              </p>
              
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="text-center p-4 backdrop-blur-md bg-white/10 rounded-xl border border-white/10">
                  <div className="text-2xl font-bold text-emerald-400">50+</div>
                  <div className="text-sm text-gray-400">Projects Completed</div>
                </div>
                <div className="text-center p-4 backdrop-blur-md bg-white/10 rounded-xl border border-white/10">
                  <div className="text-2xl font-bold text-blue-400">10K+</div>
                  <div className="text-sm text-gray-400">Developers Reached</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg">
                    <Server className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold">DevOps Expertise</h4>
                    <p className="text-gray-400">Infrastructure automation & cloud architecture</p>
                  </div>
                </div>
              </div>
              
              <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold">Developer Relations</h4>
                    <p className="text-gray-400">Community building & technical content creation</p>
                  </div>
                </div>
              </div>
              
              <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-lg">
                    <Code className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold">Full Stack Development</h4>
                    <p className="text-gray-400">Modern web technologies & frameworks</p>
                  </div>
                </div>
              </div>

              {/* Achievements */}
              <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-6">
                <h4 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-400" />
                  Recent Achievements
                </h4>
                <div className="space-y-3">
                  {achievements.slice(0, 2).map((achievement, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 backdrop-blur-md bg-white/5 rounded-lg border border-white/10">
                      <span className="text-2xl">{achievement.icon}</span>
                      <div>
                        <div className="font-medium text-sm">{achievement.title}</div>
                        <div className="text-xs text-gray-400">{achievement.organization} • {achievement.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
            Skills & Technologies
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {skills.map((skillCategory, categoryIndex) => (
              <div key={categoryIndex} className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300">
                <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-emerald-300 to-blue-300 bg-clip-text text-transparent">
                  {skillCategory.category}
                </h3>
                <div className="space-y-6">
                  {skillCategory.items.map((skill, skillIndex) => (
                    <div key={skillIndex} className="group">
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{skill.icon}</span>
                          <span className="font-medium">{skill.name}</span>
                        </div>
                        <span className="text-sm text-gray-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700/50 rounded-full h-2 overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full transition-all duration-1000 ease-out group-hover:from-emerald-300 group-hover:to-blue-400"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          
          {/* Featured Projects */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {projects.filter(project => project.featured).map((project, index) => (
              <div key={index} className="group backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300 hover:scale-105">
                <div className="aspect-video bg-gradient-to-br from-emerald-500/20 to-blue-500/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.slice(0, 3).map((tech, techIndex) => (
                        <span key={techIndex} className="px-2 py-1 bg-black/50 rounded-full text-xs backdrop-blur-sm">
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 3 && (
                        <span className="px-2 py-1 bg-black/50 rounded-full text-xs backdrop-blur-sm">
                          +{project.tech.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex justify-between items-center">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <span key={techIndex} className="px-3 py-1 bg-white/10 rounded-full text-xs border border-white/20">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a 
                      href={project.link} 
                      className="p-2 backdrop-blur-md bg-white/10 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Other Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.filter(project => !project.featured).map((project, index) => (
              <div key={index} className="group backdrop-blur-lg bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold group-hover:text-emerald-300 transition-colors">{project.title}</h3>
                  <a 
                    href={project.link} 
                    className="p-2 backdrop-blur-md bg-white/10 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.slice(0, 3).map((tech, techIndex) => (
                    <span key={techIndex} className="px-2 py-1 bg-white/10 rounded-full text-xs border border-white/20">
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="px-2 py-1 bg-white/10 rounded-full text-xs border border-white/20">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a 
              href="https://github.com/username" 
              className="inline-flex items-center gap-2 px-8 py-4 backdrop-blur-md bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300 hover:scale-105"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-5 h-5" />
              View All Projects on GitHub
            </a>
          </div>
        </div>
      </section>

      <ExperienceSection/>
      <Footer/>

  </div>
  )
}