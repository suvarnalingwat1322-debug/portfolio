"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { portfolioData } from '../data/portfolioData';
import { Briefcase } from 'lucide-react';

export const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionTitle title="Internship Experience" subtitle="Where I've applied my skills in the real world." />
        
        <div className="max-w-4xl mx-auto space-y-8">
          {portfolioData.internships.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 md:p-10 rounded-3xl flex flex-col md:flex-row gap-8 relative overflow-hidden"
            >
              <div className="md:w-1/3 border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0 md:pr-8">
                <div className="text-cyan-400 mb-4 bg-cyan-400/10 w-12 h-12 rounded-xl flex items-center justify-center">
                  <Briefcase size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{exp.role}</h3>
                <p className="text-xl text-purple-400 font-medium mb-2">{exp.company}</p>
                <p className="text-slate-500 text-sm">{exp.duration}</p>
              </div>
              
              <div className="md:w-2/3 space-y-6">
                <p className="text-slate-300 leading-relaxed">{exp.responsibilities}</p>
                
                <div>
                  <h4 className="text-sm text-slate-500 font-medium mb-3 uppercase tracking-wider">Highlights</h4>
                  <ul className="grid grid-cols-2 gap-2">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-center gap-2 text-slate-300 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                   <h4 className="text-sm text-slate-500 font-medium mb-3 uppercase tracking-wider">Skills Learned</h4>
                   <div className="flex flex-wrap gap-2">
                     {exp.skillsLearned.map((skill, i) => (
                       <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-slate-400">
                         {skill}
                       </span>
                     ))}
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
