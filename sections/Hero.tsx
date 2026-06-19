"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/Button';
import { portfolioData } from '../data/portfolioData';
import { ArrowRight, Download, Mail, MousePointer2 } from 'lucide-react';
import Image from 'next/image';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[128px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12">
        {/* Left Content */}
        <div className="flex-1 text-left lg:pr-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 mb-6 text-sm font-medium uppercase tracking-wider"
          >
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
            {portfolioData.personalInfo.role}
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight text-white"
          >
            Designing Meaningful <br/>
            <span className="text-gradient">Digital Experiences</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg lg:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed"
          >
            Based in {portfolioData.personalInfo.location}. Open to internships and entry-level roles. <br/>
            Passionate about intuitive, user-centered, and accessible digital products.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#projects">
              <Button variant="primary" icon={<ArrowRight size={18} />}>
                View Projects
              </Button>
            </a>
            <a href="/resume.pdf" download>
              <Button variant="secondary" icon={<Download size={18} />}>
                Download Resume
              </Button>
            </a>
            <a href="#contact">
              <Button variant="outline" icon={<Mail size={18} />}>
                Contact Me
              </Button>
            </a>
          </motion.div>
        </div>

        {/* Right Illustration */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex-1 relative w-full aspect-square max-w-lg lg:max-w-none"
        >
          {/* Main Image */}
          <div className="relative w-full h-full rounded-full lg:rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl z-10 p-2 glass">
             <div className="relative w-full h-full rounded-full lg:rounded-[2.5rem] overflow-hidden bg-slate-900">
                <Image 
                  src="/images/hero.png" 
                  alt="Suvarna Lingwat - UI/UX Designer" 
                  fill 
                  className="object-cover"
                  priority
                />
             </div>
          </div>

          {/* Floating UI Elements */}
          <motion.div 
            animate={{ y: [-10, 10, -10] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 glass p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3 border border-purple-500/30"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-cyan-400" />
            <div>
              <p className="text-xs text-slate-400 font-medium">Color Palette</p>
              <p className="text-sm font-bold text-white">#ModernUI</p>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [10, -10, 10] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="absolute -bottom-10 -left-10 glass p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3 border border-cyan-500/30"
          >
            <MousePointer2 className="text-cyan-400 w-6 h-6" />
            <div>
              <p className="text-xs text-slate-400 font-medium">Auto Layout</p>
              <p className="text-sm font-bold text-white">Figma Config</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
