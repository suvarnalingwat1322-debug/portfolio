"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { portfolioData } from '../data/portfolioData';
import { Award } from 'lucide-react';

export const Certifications = () => {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionTitle title="Certifications" subtitle="Continuous learning and skill development." />
        
        <div className="max-w-3xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 transform md:-translate-x-1/2" />
          
          <div className="space-y-12">
            {portfolioData.certifications.map((cert, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center justify-between relative ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-cyan-400 transform -translate-x-[7px] md:-translate-x-1/2 shadow-[0_0_15px_rgba(34,211,238,0.5)] z-10" />
                
                <div className="w-full md:w-[calc(50%-2rem)] pl-12 md:pl-0">
                  <div className={`glass p-6 rounded-2xl flex flex-col ${index % 2 === 0 ? 'md:items-start' : 'md:items-end md:text-right'}`}>
                    <div className="flex items-center gap-2 text-purple-400 mb-2">
                      <Award size={18} />
                      <span className="font-semibold">{cert.year}</span>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-1">{cert.title}</h4>
                    <p className="text-slate-400 text-sm">{cert.issuer}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
