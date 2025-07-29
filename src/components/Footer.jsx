import { 
  Github, 
  Linkedin, 
  Mail, 
  Globe, 
  Twitter, 
  Heart, 
  ArrowUp,
  MapPin,
  Phone
} from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'GitHub', icon: Github, url: 'https://github.com/username', color: 'hover:text-gray-300' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com/in/username', color: 'hover:text-blue-400' },
    { name: 'Twitter', icon: Twitter, url: 'https://twitter.com/username', color: 'hover:text-sky-400' },
    { name: 'Website', icon: Globe, url: 'https://yourwebsite.com', color: 'hover:text-emerald-400' },
    { name: 'Email', icon: Mail, url: 'mailto:contact@example.com', color: 'hover:text-red-400' }
  ];

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    'DevOps Consulting',
    'Cloud Architecture',
    'CI/CD Implementation',
    'Technical Writing',
    'Developer Training',
    'Community Building'
  ];

  return (
    <footer className="relative bg-gradient-to-b from-slate-900/50 to-black border-t border-white/10">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-400/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent mb-4">
                &lt;DevOps/&gt;
              </h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                Passionate DevOps Engineer and Developer Relations enthusiast building scalable cloud solutions and fostering developer communities.
              </p>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span className="text-sm">Jaipur, Rajasthan, India</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Mail className="w-4 h-4 text-blue-400" />
                <a href="mailto:contact@example.com" className="text-sm hover:text-white transition-colors">
                  contact@example.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Phone className="w-4 h-4 text-teal-400" />
                <span className="text-sm">+91 XXXXX XXXXX</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 backdrop-blur-md bg-white/5 border border-white/10 rounded-full transition-all duration-300 hover:scale-110 hover:bg-white/10 ${social.color}`}
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-emerald-300 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index} className="text-gray-400 text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter/CTA */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Stay Updated</h4>
            <p className="text-gray-400 text-sm mb-4">
              Get the latest updates on DevOps trends, tutorials, and community events.
            </p>
            
            <div className="space-y-4">
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-l-lg text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition-colors"
                />
                <button className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-r-lg hover:from-emerald-400 hover:to-blue-400 transition-all duration-300">
                  <Mail className="w-4 h-4" />
                </button>
              </div>
              
              <div className="flex gap-2">
                <button className="flex-1 px-4 py-2 backdrop-blur-md bg-white/5 border border-white/10 rounded-lg text-sm hover:bg-white/10 transition-all duration-300">
                  Download Resume
                </button>
                <button className="flex-1 px-4 py-2 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-lg text-sm hover:from-emerald-400 hover:to-blue-400 transition-all duration-300">
                  Let's Connect
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10"></div>

        {/* Bottom Footer */}
        <div className="py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-400 animate-pulse" />
            <span>by DevOps Engineer</span>
            <span>© {currentYear}</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex gap-4 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            </div>
            
            <button
              onClick={scrollToTop}
              className="p-2 backdrop-blur-md bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all duration-300 hover:scale-110"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tech Stack Footer */}
        <div className="border-t border-white/10 py-4">
          <div className="flex flex-wrap justify-center items-center gap-2 text-xs text-gray-500">
            <span>Built with</span>
            <span className="px-2 py-1 bg-white/5 rounded-full">React</span>
            <span className="px-2 py-1 bg-white/5 rounded-full">Next.js</span>
            <span className="px-2 py-1 bg-white/5 rounded-full">Tailwind CSS</span>
            <span className="px-2 py-1 bg-white/5 rounded-full">Framer Motion</span>
            <span>and deployed with</span>
            <span className="px-2 py-1 bg-white/5 rounded-full">Vercel</span>
          </div>
        </div>
      </div>
    </footer>
  );
}   