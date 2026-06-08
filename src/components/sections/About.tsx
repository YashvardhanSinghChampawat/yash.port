"use client";

import { motion } from "framer-motion";
import { User, Target, Zap, Heart } from "lucide-react";

export default function About() {
  const cards = [
    {
      icon: <User className="w-6 h-6 text-orange-500" />,
      title: "Who I Am",
      description: "A B.Tech CSE (AI & ML) student at JIET, Jodhpur, with hands-on experience in full-stack web development."
    },
    {
      icon: <Target className="w-6 h-6 text-orange-500" />,
      title: "My Expertise",
      description: "Building responsive and scalable web applications using React.js, Next.js, Tailwind CSS, and REST APIs."
    },
    {
      icon: <Zap className="w-6 h-6 text-orange-500" />,
      title: "Core Foundation",
      description: "Strong understanding of Data Structures & Algorithms, Object-Oriented Programming, and database management."
    },
    {
      icon: <Heart className="w-6 h-6 text-orange-500" />,
      title: "My Approach",
      description: "Applying UI/UX design principles and modern web technologies to deliver production-grade applications."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-[#020817]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white"
          >
            About <span className="text-orange-500">Me</span>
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
            I am a passionate software engineer with a strong foundation in full-stack web development and AI/ML. 
            My journey is driven by a commitment to building responsive, scalable applications and continuously exploring modern web technologies.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.2 }}
              className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 hover:shadow-lg dark:hover:shadow-slate-800/50 transition-all hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">{card.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
