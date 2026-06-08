"use client";

import { motion } from "framer-motion";
import { Award, Medal, ExternalLink } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Certifications() {
  const certifications = [
    {
      title: "C Programming",
      organization: "Infosys Springboard",
      icon: <Award className="w-8 h-8" />,
      image: "/C_Programming_Certificate.jpg",
      link: "/C_Programming_Certificate.jpg"
    },
    {
      title: "Python Programming",
      organization: "Infosys Springboard",
      icon: <Award className="w-8 h-8" />,
      image: "/Python_Programming_Certificate.jpg",
      link: "/Python_Programming_Certificate.jpg"
    },
    {
      title: "MYSQL",
      organization: "Infosys Springboard",
      icon: <Award className="w-8 h-8" />,
      image: "/MYSQL_Certificate.pdf",
      link: "/MYSQL_Certificate.pdf"
    }
  ];

  return (
    <section id="certifications" className="py-24 bg-slate-50 dark:bg-slate-900/50 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 font-medium text-sm mb-4"
          >
            <Medal className="w-4 h-4" />
            Continuous Learning
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white"
          >
            Licenses & <span className="text-orange-500">Certifications</span>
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
            Official certifications and courses I have completed to enhance my technical skills and knowledge.
          </motion.p>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
          {certifications.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md dark:hover:shadow-slate-800/50 transition-all hover:-translate-y-2 flex flex-col items-center text-center group h-full"
            >
              {item.image ? (
                item.image.endsWith('.pdf') ? (
                  <div className="w-full h-40 relative rounded-xl overflow-hidden mb-6 border border-slate-200 dark:border-slate-600 shadow-sm group-hover:shadow-md transition-shadow shrink-0 bg-white dark:bg-slate-900 flex items-center justify-center">
                    <div className="absolute inset-0 pointer-events-none z-10 transition-transform duration-500 group-hover:scale-105 flex items-center justify-center">
                      <iframe src={`${item.image}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`} className="w-full h-[150%] -mt-[25%] pointer-events-none" frameBorder="0" scrolling="no" />
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-40 relative rounded-xl overflow-hidden mb-6 border border-slate-200 dark:border-slate-600 shadow-sm group-hover:shadow-md transition-shadow shrink-0">
                    <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                )
              ) : (
                <div className="w-20 h-20 rounded-full bg-orange-50 dark:bg-slate-900 flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 shrink-0">
                  {item.icon}
                </div>
              )}
              
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">{item.title}</h3>
              <p className="text-orange-500 font-medium mb-auto">{item.organization}</p>
              
              {item.link && (
                <Button variant="outline" className="mt-6 w-full dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700" asChild>
                  <a href={item.link} target="_blank" rel="noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2 text-slate-500 dark:text-slate-400" />
                    View Certificate
                  </a>
                </Button>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
