"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { portfolioData } from '../data/portfolioData';
import { ExternalLink } from 'lucide-react';
import Image from 'next/image';

const projectImages: Record<string, string> = {
  "biometric-attendance": "/images/biometric.png",
  "wildguard": "https://images.unsplash.com/photo-1555529771-835f59fc5efe?q=80&w=1200&auto=format&fit=crop",
  "ecommerce-redesign": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
  "mobile-consistency": "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=1200&auto=format&fit=crop",
  "smart-mail": "https://images.unsplash.com/photo-1596526131083-e8c638c9c6c7?q=80&w=1200&auto=format&fit=crop",
  "landing-page-ux": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop"
};

export const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionTitle title="Featured Projects" subtitle="A selection of my recent UX case studies and UI designs." />
        
        <div className="space-y-32">
          {portfolioData.projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}
            >
              {/* Image Section */}
              <div className="w-full lg:w-[55%] relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
                <div className="relative aspect-[4/3] glass rounded-[2rem] overflow-hidden bg-slate-900 border border-white/10 shadow-2xl transform transition-transform duration-500 group-hover:scale-[1.02]">
                  <Image
                    src={projectImages[project.id] || "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1200&auto=format&fit=crop"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Overlay for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent opacity-80" />
                  
                  {/* Floating Mockup Feel */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 glass rounded-xl border border-white/10 backdrop-blur-md opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                    <p className="text-white text-sm font-medium flex items-center justify-between">
                      {project.title} Preview <ExternalLink size={16} className="text-cyan-400" />
                    </p>
                  </div>
                </div>
              </div>

              {/* Project Info Section */}
              <div className="w-full lg:w-[45%] space-y-8">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-4 text-xs font-semibold tracking-wider uppercase">
                    {project.category}
                  </div>
                  <h3 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-lg leading-relaxed">
                    {project.overview}
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10">
                  <div className="space-y-2">
                    <h5 className="text-sm font-semibold text-purple-400 uppercase tracking-wider">The Problem</h5>
                    <p className="text-slate-300 text-sm leading-relaxed">{project.problemStatement}</p>
                  </div>
                  <div className="space-y-2">
                    <h5 className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">The Impact</h5>
                    <p className="text-slate-300 text-sm leading-relaxed">{project.impactResults}</p>
                  </div>
                </div>

                <div className="pt-6">
                  <button className="group/btn relative inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-all overflow-hidden">
                    <span className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-400 opacity-0 group-hover/btn:opacity-20 transition-opacity" />
                    View Full Case Study 
                    <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
