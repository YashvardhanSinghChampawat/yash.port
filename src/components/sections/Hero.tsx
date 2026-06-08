"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download, Mail, ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="min-h-[90vh] flex items-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-40 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <motion.div 
            className="flex-1 text-center md:text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block px-4 py-1.5 rounded-full bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 font-medium text-sm mb-6 border border-orange-100 dark:border-orange-900/50 shadow-sm"
            >
              👋 Welcome to my portfolio
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              Hi, I'm <br className="hidden md:block" />
              <span className="text-gradient">Yashvardhan Singh</span>
            </h1>
            
            <h2 className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 font-medium mb-6 h-8">
              Full-Stack Developer & AI/ML Enthusiast
            </h2>
            
            <p className="text-slate-500 dark:text-slate-400 text-lg mb-8 max-w-2xl mx-auto md:mx-0 leading-relaxed">
              B.Tech CSE(AI/ML) student with hands-on experience building responsive and scalable web applications using React.js, Tailwind CSS, and REST APIs.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mb-10">
              <Button size="lg" className="w-full sm:w-auto group" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
                View Projects
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                <a href="/Yashvardhan_Singh_Champawat_Resume.pdf" download>
                  <Download className="mr-2 w-4 h-4" />
                  Download Resume
                </a>
              </Button>
            </div>
            
            <div className="flex items-center justify-center md:justify-start gap-4">
              <a href="https://github.com/YashvardhanSinghChampawat" target="_blank" rel="noreferrer" className="p-3 bg-white dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-300 hover:text-orange-500 dark:hover:text-orange-500 shadow-sm border border-slate-100 dark:border-slate-700 transition-all hover:shadow-md hover:-translate-y-1">
                <FaGithub className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com/in/yashvardhan-singh-b31800328" target="_blank" rel="noreferrer" className="p-3 bg-white dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-300 hover:text-orange-500 dark:hover:text-orange-500 shadow-sm border border-slate-100 dark:border-slate-700 transition-all hover:shadow-md hover:-translate-y-1">
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a href="mailto:yashschampwat@gmail.com" className="p-3 bg-white dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-300 hover:text-orange-500 dark:hover:text-orange-500 shadow-sm border border-slate-100 dark:border-slate-700 transition-all hover:shadow-md hover:-translate-y-1">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
          
          {/* Image */}
          <motion.div 
            className="flex-1 flex justify-center md:justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
              {/* Decorative rings */}
              <div className="absolute inset-0 rounded-full border-2 border-orange-100 dark:border-orange-900/30 animate-[spin_10s_linear_infinite]"></div>
              <div className="absolute inset-4 rounded-full border border-dashed border-orange-300 dark:border-orange-700/50 animate-[spin_15s_linear_infinite_reverse]"></div>
              
              <div className="absolute inset-8 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl bg-orange-50 dark:bg-slate-800 flex items-center justify-center">
                <Image 
                  src="/profile-newest.png" 
                  alt="Yashvardhan Singh" 
                  fill 
                  className="object-cover"
                  priority
                />
              </div>
              
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-12 -left-6 glass px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 text-slate-800 dark:text-slate-200"
              >
                🎓 B.Tech AI & ML
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
