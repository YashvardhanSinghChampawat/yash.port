"use client";

import { motion } from "framer-motion";
import { Code2, Database, Layout, Terminal, Server, Cpu } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Terminal className="w-5 h-5 text-orange-500" />,
      skills: [
        { name: "JavaScript / TypeScript", level: 90 },
        { name: "Java", level: 85 },
        { name: "Python", level: 85 },
        { name: "C", level: 80 },
      ]
    },
    {
      title: "Frontend Development",
      icon: <Layout className="w-5 h-5 text-orange-500" />,
      skills: [
        { name: "React.js / Next.js", level: 95 },
        { name: "Tailwind CSS", level: 95 },
        { name: "HTML5 / CSS3", level: 90 },
        { name: "Responsive Design", level: 90 },
      ]
    },
    {
      title: "Backend & Databases",
      icon: <Database className="w-5 h-5 text-orange-500" />,
      skills: [
        { name: "REST API Integration", level: 85 },
        { name: "MySQL / PostgreSQL", level: 85 },
        { name: "Node.js / Express", level: 75 },
      ]
    },
    {
      title: "Development Tools",
      icon: <Code2 className="w-5 h-5 text-orange-500" />,
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "VS Code / Cursor", level: 95 },
        { name: "Vercel / Supabase", level: 85 },
      ]
    },
    {
      title: "Core Concepts",
      icon: <Cpu className="w-5 h-5 text-orange-500" />,
      skills: [
        { name: "Data Structures & Algorithms", level: 85 },
        { name: "Object-Oriented Programming", level: 90 },
        { name: "Computer Networks", level: 80 },
        { name: "Web Technologies", level: 90 },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-white dark:bg-[#020817]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white"
          >
            Technical <span className="text-orange-500">Skills</span>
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
            A comprehensive overview of my technical expertise, programming languages, and tools I use to bring ideas to life.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 hover:shadow-lg dark:hover:shadow-slate-800/50 transition-all"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-lg shadow-sm flex items-center justify-center">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">{category.title}</h3>
              </div>

              <div className="space-y-5">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-1.5 text-sm font-medium">
                      <span className="text-slate-700 dark:text-slate-300">{skill.name}</span>
                      <span className="text-orange-500">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (skillIndex * 0.1) }}
                        className="h-full bg-gradient-to-r from-orange-400 to-orange-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
