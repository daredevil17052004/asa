'use client';
import React, { useEffect, useRef, memo } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  GraduationCap,
  Briefcase,
  Github,
  Linkedin,
  Mail,
  Globe,
  Download,
  ChevronDown,
} from 'lucide-react';
import Image from 'next/image';

const HeroSection = () => {
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            document.body.dataset.activeSection = entry.target.id;
          }
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observerRef.current.observe(section);
    });

    return () => {
      observerRef.current.disconnect();
    };
  }, []);

  const socialLinks = [
    { href: 'https://github.com', icon: Github },
    { href: 'https://linkedin.com', icon: Linkedin },
    { href: 'mailto:contact@example.com', icon: Mail },
    { href: 'https://website.com', icon: Globe },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center  relative   ">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="w-full max-w-7xl flex flex-col md:flex-row items-center justify-between gap-12"
      >
        {/* IMAGE LEFT SIDE */}
        {/* <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-60 h-60 md:w-96 md:h-96 rounded-full bg-gradient-to-r from-[var(--primary-2)] to-[var(--secondary-2)] p-1"
        >
          <div className="w-full h-full rounded-full bg-slate-800 overflow-hidden flex items-center justify-center">
            <Image
              src="/m.jpeg"
              alt="Profile"
              width={400}
              height={400}
              className="rounded-none object-cover w-full h-full"
            />
          </div>
        </motion.div> */}
        <div className=''>
          <div className="p-2 w-full border-[5px] border-[var(--primary-2)] rounded-full shadow-2xl/30 shadow-green-100  bg-[var(--background-2)]">
            <div className="p-2 border-2 border-[var(--secondary-2)] rounded-full">
              <Image
                src="/qw.jpg" // replace with your image path
                alt="Framed Photo"
                width={400}
                height={400}
                className="rounded-full"
              />
            </div>
          </div>
        </div>


        {/* TEXT RIGHT SIDE */}
        <div className="text-center md:text-left flex-1 ">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-[var(--primary-2)] bg-clip-text text-transparent">
            DevRel Engineer
          </h1>

          <p className="text-xl md:text-2xl font-semibold text-[var(--accent-2)] mb-2">
            Third Year BTech Student at JECRC University
          </p>

          <p className="text-lg text-[var(--text-2)] mb-6 max-w-2xl leading-relaxed">
            Passionate about cloud infrastructure, automation, and developer relations.
            Building scalable solutions and fostering developer communities.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-6">
            <InfoTag icon={MapPin} text="Jaipur, Rajasthan" color="text-[var(--primary-2)]" />
            <InfoTag icon={GraduationCap} text="BTech 3rd Year" color="text-[var(--secondary-800)]" />
            <InfoTag icon={Briefcase} text="DevOps & DevRel" color="text-[var(--primary-2)]" />
          </div>

          <div className="flex justify-center md:justify-start space-x-6 mb-6">
            {socialLinks.map(({ href, icon: Icon }, index) => (
              <motion.a
                key={index}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="p-3 backdrop-blur-md bg-white/10 rounded-full border border-white/20 hover:bg-white/20 transition-all"
              >
                <Icon className="w-6 h-6 text-[var(--primary-2)]" />
              </motion.a>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.00 }}
              onClick={() => scrollToSection('projects')}
              className="px-8 py-3 bg-[var(--secondary-2)] rounded-full hover:bg-[var(--background-2)] border border-transparent  hover:border hover:border-[var(--secondary-2)] hover:cursor-pointer  transition-all duration-300"
            >
              View My Work
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.00 }}
              className="px-8 py-3 bg-[var(--background-2)] rounded-full hover:bg-[var(--secondary-2)] border border-[var(--secondary-2)]  hover:border hover:border-[var(--secondary-2)] hover:cursor-pointer  transition-all duration-300 flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Download Resume
            </motion.button>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{
          repeat: Infinity,
          duration: 2,
          ease: 'easeInOut',
        }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <ChevronDown className="w-8 h-8 text-white/60" />
      </motion.div>
    </section>
  );

};

export default memo(HeroSection);

// Helper Components
const InfoTag = memo(({ icon: Icon, text, color }) => (
  <div className="flex items-center gap-2 backdrop-blur-md bg-white/10 px-4 py-2 rounded-full border border-white/20">
    <Icon className={`w-4 h-4 ${color}`} />
    <span className="text-sm">{text}</span>
  </div>
));

// Scroll util
const scrollToSection = (id) => {
  const section = document.getElementById(id);
  if (section) section.scrollIntoView({ behavior: 'smooth' });
};
