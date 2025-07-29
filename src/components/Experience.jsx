import { Calendar, MapPin, Briefcase } from 'lucide-react';

export default function ExperienceSection() {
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
      tech: ["AWS", "Docker", "Kubernetes", "Terraform", "Jenkins"],
      current: true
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
      tech: ["Technical Writing", "Community Management", "Public Speaking"],
      current: true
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
      tech: ["React", "Node.js", "MongoDB", "Socket.io", "Stripe API"],
      current: false
    }
  ];

  const education = [
    {
      degree: "Bachelor of Technology (BTech)",
      institution: "JECRC University",
      duration: "2022 - 2026",
      location: "Jaipur, Rajasthan",
      details: "Computer Science Engineering • CGPA: 8.5/10",
      highlights: [
        "Focus on Cloud Computing and DevOps",
        "Active member of Developer Student Club",
        "Led technical workshops and hackathons"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
          Experience & Education
        </h2>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Experience Timeline */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Briefcase className="w-6 h-6 text-emerald-400" />
              Professional Experience
            </h3>
            
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-400 via-blue-400 to-teal-400"></div>
              
              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <div key={index} className="relative pl-12">
                    {/* Timeline Dot */}
                    <div className={`absolute left-2 w-4 h-4 rounded-full border-2 ${
                      exp.current 
                        ? 'bg-emerald-400 border-emerald-400 animate-pulse' 
                        : 'bg-blue-400 border-blue-400'
                    }`}></div>
                    
                    <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                        <div>
                          <h4 className="text-xl font-bold text-white mb-1">{exp.role}</h4>
                          <p className="text-emerald-300 font-semibold mb-2">{exp.company}</p>
                        </div>
                        <div className="flex flex-col md:text-right gap-1">
                          <div className="flex items-center gap-2 text-sm text-gray-400">
                            <Calendar className="w-4 h-4" />
                            {exp.duration}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-400">
                            <MapPin className="w-4 h-4" />
                            {exp.location}
                          </div>
                        </div>
                      </div>
                      
                      <ul className="space-y-2 mb-4 text-gray-300">
                        {exp.description.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start gap-2">
                            <span className="text-emerald-400 mt-1">•</span>
                            <span className="text-sm leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <div className="flex flex-wrap gap-2">
                        {exp.tech.map((tech, techIndex) => (
                          <span 
                            key={techIndex} 
                            className="px-3 py-1 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 border border-emerald-400/30 rounded-full text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Education & Certifications */}
          <div className="space-y-8">
            {/* Education */}
            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <svg className="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
                </svg>
                Education
              </h3>
              
              {education.map((edu, index) => (
                <div key={index} className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-6">
                  <h4 className="text-lg font-bold text-white mb-2">{edu.degree}</h4>
                  <p className="text-blue-300 font-semibold mb-2">{edu.institution}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {edu.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {edu.location}
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm mb-3">{edu.details}</p>
                  
                  <ul className="space-y-1">
                    {edu.highlights.map((highlight, hIndex) => (
                      <li key={hIndex} className="flex items-start gap-2 text-sm text-gray-300">
                        <span className="text-blue-400 mt-1">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            {/* Certifications */}
            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <svg className="w-6 h-6 text-teal-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                Certifications
              </h3>
              
              <div className="space-y-4">
                {[
                  { name: "AWS Solutions Architect", org: "Amazon", year: "2024", color: "from-orange-400 to-red-400" },
                  { name: "Google Cloud DevOps Engineer", org: "Google", year: "2023", color: "from-blue-400 to-indigo-400" },
                  { name: "Kubernetes Administrator", org: "CNCF", year: "2023", color: "from-purple-400 to-pink-400" }
                ].map((cert, index) => (
                  <div key={index} className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all duration-300">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${cert.color}`}></div>
                      <div className="flex-1">
                        <h5 className="font-semibold text-sm text-white">{cert.name}</h5>
                        <p className="text-xs text-gray-400">{cert.org} • {cert.year}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}