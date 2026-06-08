"use client";

import { motion } from "framer-motion";
import { Star, Sparkles, Briefcase } from "lucide-react";

export default function Experience() {
  const experienceItems = [
    {
      title: "Software Engineer Intern",
      organization: "Yuga Yatra Retail (OPC) Pvt. Ltd.",
      duration: "May 2026 – Present",
      type: "Internship",
      icon: <Star className="w-5 h-5" />,
      description: "Developed responsive web interfaces using Cursor AI and Firebase Studio; contributed to live client projects on Upwork and e-commerce portals for Amazon.in and Flipkart.",
      techStack: "Cursor AI, Firebase Studio, Web Interfaces"
    },
    {
      title: "Web Development & Designing Intern",
      organization: "Oasis Infobyte",
      duration: "May 2026 – Present",
      type: "Internship",
      icon: <Sparkles className="w-5 h-5" />,
      description: "Built responsive web interfaces using HTML5, CSS3, and JavaScript under an ISO 9001:2015 certified organisation, applying UI/UX design principles through hands-on project assignments.",
      techStack: "HTML5, CSS3, JavaScript, UI/UX"
    }
  ];

  return (
    <section id="experience" className="py-24 bg-white dark:bg-[#020817] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-orange-50 dark:from-orange-950/20 to-transparent opacity-50 pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 font-medium text-sm mb-4"
          >
            <Briefcase className="w-4 h-4" />
            My Career Path
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white"
          >
            Professional <span className="text-orange-500">Experience</span>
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
            A timeline of my professional experience, internships, and roles that contribute to my growth as a software engineer.
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="space-y-8">
            {experienceItems.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-8 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md dark:hover:shadow-slate-800/50 transition-shadow relative overflow-hidden group"
              >
                {/* Accent border left */}
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-orange-200 dark:bg-orange-900 group-hover:bg-orange-500 transition-colors"></div>

                <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                  <div className="w-14 h-14 rounded-full bg-orange-50 dark:bg-slate-900 flex items-center justify-center text-orange-500 shrink-0 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                      <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{item.title}</h3>
                      <span className="inline-block px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium rounded-full shrink-0">
                        {item.duration}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <h4 className="text-orange-500 font-medium">{item.organization}</h4>
                      <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                      <span className="text-sm text-slate-500 dark:text-slate-400">{item.type}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-3">
                      {item.description}
                    </p>
                    <div className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      <span className="text-slate-800 dark:text-slate-200">Skills:</span> {item.techStack}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
