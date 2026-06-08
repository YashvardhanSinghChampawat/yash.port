"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      title: "TechHire AI | SaaS Platform",
      description: "A production-grade full-stack SaaS delivering an ATS Resume Builder, AI Portfolio Generator, and Interview Prep Hub for CS students.",
      features: [
        "Google Gemini AI Integration",
        "Razorpay Payment Gateway",
        "Supabase Authentication",
        "Hiring Analytics Dashboards"
      ],
      techStack: ["Next.js 16", "React 19", "Supabase", "Gemini AI", "Framer Motion"],
      image: "/techhire-banner.png",
      githubLink: "https://github.com/YashvardhanSinghChampawat",
      liveDemo: "#", // Add link if available
      gradient: "from-orange-500 to-amber-500"
    },
    {
      title: "MovieStack | Recommendation App",
      description: "A full-stack movie platform with semantic recommendations, live catalog, voice interaction, and secure user authentication.",
      features: [
        "Gemini AI Semantic Recommendations",
        "TMDB API v3 Integration",
        "Web Speech API Voice Interaction",
        "Zustand State Management"
      ],
      techStack: ["Next.js 14", "TypeScript", "Node.js", "Express.js", "PostgreSQL"],
      image: "/moviestack-banner.png",
      githubLink: "https://github.com/YashvardhanSinghChampawat",
      liveDemo: "#",
      gradient: "from-amber-500 to-yellow-500"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-600 font-medium text-sm mb-4"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            Primary Highlights
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white"
          >
            Featured <span className="text-orange-500">Projects</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "80px" }}
            viewport={{ once: true }}
            className="h-1 bg-orange-500 mx-auto rounded-full mb-8"
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
          >
            Here are some of the major projects I've built, showcasing my ability to solve real-world problems through software and hardware engineering.
          </motion.p>
        </div>

        <div className="flex flex-col gap-12 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-xl dark:hover:shadow-slate-800/50 hover:border-orange-200 dark:hover:border-orange-900 transition-all duration-300 group flex flex-col md:flex-row"
            >
              {/* Project Visual/Banner */}
              <div className="w-full md:w-2/5 relative bg-slate-100 dark:bg-slate-900 flex items-center justify-center min-h-[250px] overflow-hidden group-hover:bg-slate-200 dark:group-hover:bg-slate-950 transition-colors">
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill 
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                
                <div className={`absolute inset-0 opacity-20 bg-gradient-to-br ${project.gradient} mix-blend-overlay transition-opacity group-hover:opacity-40`}></div>
                
                {/* Decorative Elements */}
                <div className="absolute top-4 left-4 flex gap-1.5 z-10">
                  <div className="w-3 h-3 rounded-full bg-red-400 shadow-sm border border-white/20"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400 shadow-sm border border-white/20"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400 shadow-sm border border-white/20"></div>
                </div>
              </div>

              {/* Project Details */}
              <div className="w-full md:w-3/5 p-8 md:p-10 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4 group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {project.description}
                  </p>
                  
                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-3 uppercase tracking-wider">Key Features</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {project.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                          <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mr-2"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.techStack.map((tech, tIndex) => (
                      <span 
                        key={tIndex} 
                        className="px-3 py-1 bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-xs font-medium rounded-full border border-slate-200 dark:border-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-100 dark:border-slate-700 mt-auto">
                  <Button variant="default" asChild className="group/btn">
                    <a href={project.githubLink} target="_blank" rel="noreferrer">
                      <FaGithub className="mr-2 w-4 h-4" />
                      View Source
                    </a>
                  </Button>
                  {project.liveDemo !== "#" && (
                    <Button variant="outline" asChild>
                      <a href={project.liveDemo} target="_blank" rel="noreferrer">
                        <ExternalLink className="mr-2 w-4 h-4" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
