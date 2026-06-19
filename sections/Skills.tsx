"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { portfolioData } from '../data/portfolioData';
import { PenTool, Code, Layout, Lightbulb } from 'lucide-react';

const SkillCard = ({ title, skills, icon: Icon, delay }: { title: string, skills: string[], icon: any, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ y: -5 }}
    className="glass p-8 rounded-3xl flex flex-col h-full"
  >
    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-cyan-400">
      <Icon size={28} />
    </div>
    <h3 className="text-xl font-bold mb-4 text-white">{title}</h3>
    <div className="flex flex-wrap gap-2 mt-auto">
      {skills.map((skill, index) => (
        <span 
          key={index} 
          className="px-3 py-1 text-sm rounded-full bg-slate-800 text-slate-300 border border-slate-700 hover:border-cyan-500/50 transition-colors"
        >
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
);

export const Skills = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionTitle title="Skills & Expertise" subtitle="Tools and technologies I use to bring ideas to life." />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SkillCard 
            title="UI/UX Design" 
            skills={portfolioData.skills.uiux} 
            icon={Layout} 
            delay={0} 
          />
          <SkillCard 
            title="Design Tools" 
            skills={portfolioData.skills.tools} 
            icon={PenTool} 
            delay={0.1} 
          />
          <SkillCard 
            title="Frontend" 
            skills={portfolioData.skills.frontend} 
            icon={Code} 
            delay={0.2} 
          />
          <SkillCard 
            title="Soft Skills" 
            skills={portfolioData.skills.softSkills} 
            icon={Lightbulb} 
            delay={0.3} 
          />
        </div>
      </div>
    </section>
  );
};
