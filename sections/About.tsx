"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { portfolioData } from '../data/portfolioData';

export const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionTitle title="About Me" subtitle="My journey into the world of design." />
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-8 relative overflow-hidden group"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
             <h3 className="text-2xl font-bold mb-4 text-white">Who am I?</h3>
             <p className="text-slate-300 leading-relaxed mb-6">
               {portfolioData.personalInfo.summary}
             </p>
             <div className="flex gap-4">
                <div className="glass px-4 py-2 rounded-lg text-sm text-cyan-400 font-medium border border-cyan-500/30">
                  {portfolioData.personalInfo.education}
                </div>
             </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass p-6 rounded-2xl border-l-4 border-l-purple-500">
              <h4 className="text-xl font-semibold mb-2 text-white">Why UI/UX Design?</h4>
              <p className="text-slate-400">I believe design is not just how it looks, but how it works. I am driven by the desire to make technology accessible and enjoyable for everyone.</p>
            </div>
            <div className="glass p-6 rounded-2xl border-l-4 border-l-blue-500">
              <h4 className="text-xl font-semibold mb-2 text-white">Career Goals</h4>
              <p className="text-slate-400">Seeking an internship or entry-level role where I can apply my skills in user research and prototyping while learning from experienced professionals.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
