import React from 'react';
import Link from 'next/link';
import { portfolioData } from '../data/portfolioData';

export const Footer = () => {
  return (
    <footer className="border-t border-border mt-24 py-12 bg-background/50 backdrop-blur-sm relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold tracking-tighter mb-4 text-foreground">Suvarna.</h3>
            <p className="text-muted-foreground max-w-sm">
              Designing intuitive, accessible, and user-centered digital products through research, creativity, and thoughtful problem-solving.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-muted-foreground hover:text-cyan-400 transition-colors">About</Link></li>
              <li><Link href="/projects" className="text-muted-foreground hover:text-cyan-400 transition-colors">Projects</Link></li>
              <li><Link href="/resume" className="text-muted-foreground hover:text-cyan-400 transition-colors">Resume</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-cyan-400 transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Connect</h4>
            <ul className="space-y-2">
              <li><a href={portfolioData.personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-blue-400 transition-colors">LinkedIn</a></li>
              <li><a href={portfolioData.personalInfo.github} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-white transition-colors">GitHub</a></li>
              <li><a href={`mailto:${portfolioData.personalInfo.email}`} className="text-muted-foreground hover:text-purple-400 transition-colors">Email</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} Suvarna Lingwat. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm mt-2 md:mt-0">
            Built with Next.js 15, TypeScript & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
};
