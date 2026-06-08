"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

export default function Education() {
  const educationData = [
    {
      degree: "B.Tech in Computer Science (AI & ML)",
      institution: "Jodhpur Institute of Engineering and Technology",
      location: "Jodhpur, Rajasthan",
      duration: "2025 – Present",
      description: "GPA: 8.63 (till 4th sem.). Focusing on Artificial Intelligence, Machine Learning, and Software Engineering.",
    },
    {
      degree: "12th Grade",
      institution: "Shree Shyam School",
      location: "Nawa City, Rajasthan",
      duration: "2024",
      description: "Graduated with an excellent score of 93.80%, demonstrating a strong academic foundation.",
    },
    {
      degree: "10th Grade",
      institution: "Shree Shyam School",
      location: "Nawa City, Rajasthan",
      duration: "2022",
      description: "Completed secondary education with an outstanding score of 91.17%.",
    }
  ];

  return (
    <section id="education" className="py-24 bg-slate-50 dark:bg-slate-900/50 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white"
          >
            My <span className="text-orange-500">Education</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "80px" }}
            viewport={{ once: true }}
            className="h-1 bg-orange-500 mx-auto rounded-full"
          />
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-orange-200 dark:bg-orange-900/50 transform md:-translate-x-1/2 hidden md:block"></div>

          <div className="space-y-12">
            {educationData.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 w-10 h-10 rounded-full bg-white dark:bg-slate-900 border-4 border-orange-500 transform -translate-x-1/2 flex items-center justify-center z-10 hidden md:flex shadow-md">
                  <GraduationCap className="w-5 h-5 text-orange-500" />
                </div>

                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>
                  <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md dark:hover:shadow-slate-800/50 transition-shadow relative">
                    {/* Mobile icon */}
                    <div className="md:hidden w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-500 flex items-center justify-center mb-4">
                      <GraduationCap className="w-5 h-5" />
                    </div>

                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">{item.degree}</h3>
                    <h4 className="text-lg font-medium text-orange-500 mb-4">{item.institution}</h4>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-sm text-slate-500 dark:text-slate-400 mb-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        <span>{item.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                    
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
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
